import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Download,
  Loader2,
  Lock,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { PictionaryCanvas, THEME_OPTIONS } from './components/PictionaryCanvas';
import {
  NURSERY_RHYME_BANK,
  RHYME_MAP,
  getClassicDefaultSlots,
  resizeRhymeSlots,
  shuffleRhymeSlots,
} from './data/nurseryRhymes';
import type {
  ClueCount,
  HostContext,
  HostTier,
  IconColorMode,
  LayoutMode,
  PaperSize,
  RhymeSlotItem,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'nursery-rhyme-emoji-pictionary-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

interface PictionaryFormState extends Record<string, unknown> {
  kicker: string;
  title: string;
  subtitle: string;
  paperSize: PaperSize;
  themeId: ThemeId;
  layoutMode: LayoutMode;
  includeAnswerKey: boolean;
  showGuestHeader: boolean;
  iconColorMode: IconColorMode;
  clueCount: ClueCount;
  items: RhymeSlotItem[];
}

const DEFAULT_FORM_STATE: PictionaryFormState = {
  kicker: 'NURSERY RHYME',
  title: 'Emoji Pictionary',
  subtitle: 'GUESS THE NURSERY RHYME WITH THE HINT BELOW!',
  paperSize: 'letter',
  themeId: 'ink-saver',
  layoutMode: 'full-page',
  includeAnswerKey: true,
  showGuestHeader: false,
  iconColorMode: 'color',
  clueCount: 15,
  items: getClassicDefaultSlots(15),
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_CLUE_COUNTS: ClueCount[] = [10, 12, 15];

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: PictionaryFormState
): PictionaryFormState {
  const kicker =
    typeof raw.kicker === 'string' ? raw.kicker.slice(0, 40) : defaults.kicker;
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 48) : defaults.title;
  const subtitle =
    typeof raw.subtitle === 'string' ? raw.subtitle.slice(0, 90) : defaults.subtitle;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;
  const layoutMode: LayoutMode =
    raw.layoutMode === 'full-page' || raw.layoutMode === 'two-up'
      ? raw.layoutMode
      : defaults.layoutMode;
  const includeAnswerKey =
    typeof raw.includeAnswerKey === 'boolean'
      ? raw.includeAnswerKey
      : defaults.includeAnswerKey;
  const showGuestHeader =
    typeof raw.showGuestHeader === 'boolean'
      ? raw.showGuestHeader
      : defaults.showGuestHeader;
  const iconColorMode: IconColorMode =
    raw.iconColorMode === 'color' || raw.iconColorMode === 'mono'
      ? raw.iconColorMode
      : defaults.iconColorMode;
  const clueCount: ClueCount =
    raw.clueCount === 10 || raw.clueCount === 12 || raw.clueCount === 15
      ? raw.clueCount
      : defaults.clueCount;

  let sanitizedItems: RhymeSlotItem[] = [];
  if (Array.isArray(raw.items)) {
    for (const candidate of raw.items) {
      if (
        candidate &&
        typeof candidate === 'object' &&
        typeof (candidate as Record<string, unknown>).rhymeId === 'string' &&
        RHYME_MAP[(candidate as Record<string, unknown>).rhymeId as string]
      ) {
        const rawCustom = (candidate as Record<string, unknown>).customAnswer;
        sanitizedItems.push({
          rhymeId: (candidate as Record<string, unknown>).rhymeId as string,
          customAnswer: typeof rawCustom === 'string' ? rawCustom.slice(0, 56) : '',
        });
      }
    }
  }

  if (sanitizedItems.length === 0) {
    sanitizedItems = getClassicDefaultSlots(clueCount);
  } else {
    sanitizedItems = resizeRhymeSlots(sanitizedItems, clueCount);
  }

  return {
    kicker,
    title,
    subtitle,
    paperSize,
    themeId,
    layoutMode,
    includeAnswerKey,
    showGuestHeader,
    iconColorMode,
    clueCount,
    items: sanitizedItems,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    kicker,
    title,
    subtitle,
    paperSize,
    themeId,
    layoutMode,
    includeAnswerKey,
    showGuestHeader,
    iconColorMode,
    clueCount,
    items,
  } = formState;

  const pageCount = includeAnswerKey ? 2 : 1;

  const updateFormField = useCallback(
    <K extends keyof PictionaryFormState>(field: K, value: PictionaryFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    setExpandedRow(null);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored Classic 15 rhymes, US Letter full-page layout, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const handleClueCountChange = useCallback(
    (nextCount: ClueCount) => {
      setFormState((prev) => ({
        ...prev,
        clueCount: nextCount,
        items: resizeRhymeSlots(prev.items, nextCount),
      }));
      setExpandedRow((prev) => (prev !== null && prev >= nextCount ? null : prev));
    },
    [setFormState]
  );

  const handleShuffleRhymes = useCallback(() => {
    setFormState((prev) => ({
      ...prev,
      items: shuffleRhymeSlots(prev.clueCount),
    }));
    setExpandedRow(null);
    showToast({
      tone: 'info',
      title: 'Shuffled nursery rhymes',
      detail: `Selected ${clueCount} randomized clues from the 30-rhyme library.`,
    });
  }, [clueCount, setFormState, showToast]);

  const handleRestoreClassic = useCallback(() => {
    setFormState((prev) => ({
      ...prev,
      items: getClassicDefaultSlots(prev.clueCount),
    }));
    setExpandedRow(null);
    showToast({
      tone: 'info',
      title: 'Classic set restored',
      detail: `Loaded the first ${clueCount} classic baby shower nursery rhymes.`,
    });
  }, [clueCount, setFormState, showToast]);

  const handleRowRhymeChange = useCallback(
    (rowIndex: number, nextRhymeId: string) => {
      setFormState((prev) => {
        const nextItems = prev.items.map((slot, idx) =>
          idx === rowIndex ? { rhymeId: nextRhymeId, customAnswer: '' } : slot
        );
        return { ...prev, items: nextItems };
      });
    },
    [setFormState]
  );

  const handleRowAnswerChange = useCallback(
    (rowIndex: number, nextAnswer: string) => {
      setFormState((prev) => {
        const nextItems = prev.items.map((slot, idx) =>
          idx === rowIndex ? { ...slot, customAnswer: nextAnswer.slice(0, 56) } : slot
        );
        return { ...prev, items: nextItems };
      });
    },
    [setFormState]
  );

  const handleMoveRow = useCallback(
    (rowIndex: number, direction: -1 | 1) => {
      const targetIndex = rowIndex + direction;
      if (targetIndex < 0 || targetIndex >= items.length) return;
      setFormState((prev) => {
        const nextItems = [...prev.items];
        const temp = nextItems[rowIndex];
        nextItems[rowIndex] = nextItems[targetIndex];
        nextItems[targetIndex] = temp;
        return { ...prev, items: nextItems };
      });
      setExpandedRow(targetIndex);
    },
    [items.length, setFormState]
  );

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(title);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Sheet Content & Layout */}
      <section aria-labelledby="section-content" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-content" className="text-xs font-semibold text-slate-900">
            1. Sheet Content &amp; Layout
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-kicker" className="text-xs font-medium text-slate-700">
              Top Kicker
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {kicker.length}/40
            </span>
          </div>
          <input
            id="sheet-kicker"
            type="text"
            value={kicker}
            maxLength={40}
            onChange={(e) => updateFormField('kicker', e.target.value)}
            placeholder="NURSERY RHYME"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-title" className="text-xs font-medium text-slate-700">
              Main Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/48
            </span>
          </div>
          <input
            id="sheet-title"
            type="text"
            value={title}
            maxLength={48}
            onChange={(e) => updateFormField('title', e.target.value)}
            placeholder="Emoji Pictionary"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-subtitle" className="text-xs font-medium text-slate-700">
              Instructions
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {subtitle.length}/90
            </span>
          </div>
          <input
            id="sheet-subtitle"
            type="text"
            value={subtitle}
            maxLength={90}
            onChange={(e) => updateFormField('subtitle', e.target.value)}
            placeholder="GUESS THE NURSERY RHYME WITH THE HINT BELOW!"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 pt-0.5">
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-slate-700 block">Sheet Layout</span>
            <div
              role="group"
              aria-label="Sheet layout"
              className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
            >
              {(
                [
                  { id: 'full-page', label: 'Full Page' },
                  { id: 'two-up', label: '2-Up Cards' },
                ] as const
              ).map((option) => {
                const active = layoutMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateFormField('layoutMode', option.id)}
                    className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      active
                        ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-slate-700 block">Emoji Icons</span>
            <div
              role="group"
              aria-label="Emoji icon color mode"
              className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
            >
              {(
                [
                  { id: 'color', label: 'Full Color' },
                  { id: 'mono', label: 'Mono Ink' },
                ] as const
              ).map((option) => {
                const active = iconColorMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateFormField('iconColorMode', option.id)}
                    className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      active
                        ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-1 pt-0.5">
          <label className="flex items-center justify-between gap-3 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
            <span className="text-xs font-medium text-slate-800">
              Include Answer Key (Page 2)
            </span>
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => updateFormField('includeAnswerKey', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-slate-900 accent-slate-900 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
            <span className="text-xs font-medium text-slate-800">
              Show Guest Name &amp; Score Line
            </span>
            <input
              type="checkbox"
              checked={showGuestHeader}
              onChange={(e) => updateFormField('showGuestHeader', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-slate-900 accent-slate-900 cursor-pointer"
            />
          </label>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Nursery Rhymes */}
      <section aria-labelledby="section-rhymes" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-rhymes" className="text-xs font-semibold text-slate-900">
            2. Nursery Rhymes
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {clueCount} of {NURSERY_RHYME_BANK.length} classics
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div
            role="group"
            aria-label="Number of clues"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-100 border border-slate-200/80 rounded-xl shrink-0"
          >
            {VALID_CLUE_COUNTS.map((countVal) => {
              const active = clueCount === countVal;
              return (
                <button
                  key={countVal}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleClueCountChange(countVal)}
                  className={`min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium font-tabular whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {countVal}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleShuffleRhymes}
              className="min-h-[34px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-xs font-medium text-slate-700 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <Shuffle className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
              <span>Shuffle</span>
            </button>

            <button
              type="button"
              onClick={handleRestoreClassic}
              className="min-h-[34px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-xs font-medium text-slate-700 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
              <span>Classic 15</span>
            </button>
          </div>
        </div>

        {/* Row-by-Row Swapper & Answer Editor */}
        <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 max-h-[300px] overflow-y-auto bg-white">
          {items.map((slot, rowIndex) => {
            const rhyme = RHYME_MAP[slot.rhymeId] ?? NURSERY_RHYME_BANK[0];
            const isExpanded = expandedRow === rowIndex;
            const effectiveAnswer = slot.customAnswer.trim() || rhyme.answer;

            return (
              <div key={`slot-${rowIndex}`} className="bg-white">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedRow(isExpanded ? null : rowIndex)}
                  className="w-full px-3 py-2 flex items-center gap-2 text-left hover:bg-slate-50/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-slate-900"
                >
                  <span className="w-5 text-[11px] font-semibold text-slate-400 font-tabular shrink-0">
                    {rowIndex + 1}.
                  </span>
                  <span className="text-xs tracking-tight shrink-0" aria-hidden="true">
                    {rhyme.previewEmoji}
                  </span>
                  <span className="text-xs font-medium text-slate-800 truncate flex-1 min-w-0">
                    {effectiveAnswer}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                </button>

                {isExpanded ? (
                  <div className="px-3 pb-3 pt-1.5 bg-slate-50/70 space-y-2.5 border-t border-slate-100">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`rhyme-select-${rowIndex}`}
                          className="text-[11px] font-medium text-slate-600"
                        >
                          Swap Rhyme Clue
                        </label>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={rowIndex === 0}
                            onClick={() => handleMoveRow(rowIndex, -1)}
                            aria-label={`Move row ${rowIndex + 1} up`}
                            className="p-1 rounded-md border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            disabled={rowIndex === items.length - 1}
                            onClick={() => handleMoveRow(rowIndex, 1)}
                            aria-label={`Move row ${rowIndex + 1} down`}
                            className="p-1 rounded-md border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ArrowDown className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <select
                        id={`rhyme-select-${rowIndex}`}
                        value={slot.rhymeId}
                        onChange={(e) => handleRowRhymeChange(rowIndex, e.target.value)}
                        className="w-full min-h-[38px] px-2.5 py-1.5 text-base lg:text-xs text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-slate-900 focus:outline-none"
                      >
                        {NURSERY_RHYME_BANK.map((option) => (
                          <option key={option.id} value={option.id}>
                            {`${option.previewEmoji}  ${option.answer}`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`rhyme-answer-${rowIndex}`}
                          className="text-[11px] font-medium text-slate-600"
                        >
                          Answer Key Label (Optional)
                        </label>
                        <span className="text-[10px] text-slate-400 font-mono font-tabular">
                          {slot.customAnswer.length}/56
                        </span>
                      </div>
                      <input
                        id={`rhyme-answer-${rowIndex}`}
                        type="text"
                        value={slot.customAnswer}
                        maxLength={56}
                        onChange={(e) => handleRowAnswerChange(rowIndex, e.target.value)}
                        placeholder={rhyme.answer}
                        className="w-full min-h-[38px] px-2.5 py-1.5 text-base lg:text-xs text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Party Prep Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–80 lb (105–216 gsm) matte cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so safe 36 pt margins, writing
          lines, and 2-Up cut guides print accurately on US Letter or A4.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Full Page or 2-Up Cards
          </strong>
          Print Full Page sheets for clipboards or choose 2-Up Cards to cut two half-sheet game
          cards per page along the center dashed line.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Host Answer Key Included
          </strong>
          Print one copy of Page 2 for the party host and multiple copies of Page 1 for guests,
          or switch Emoji Icons to Mono Ink for black-and-white printers.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Nursery Rhyme Emoji Pictionary Maker"
      toolSubtitle="Customize rhymes, emoji icons, layouts, answer key & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <PictionaryCanvas
          kicker={kicker}
          title={title}
          subtitle={subtitle}
          items={items}
          paper={paper}
          themeId={themeId}
          layoutMode={layoutMode}
          includeAnswerKey={includeAnswerKey}
          showGuestHeader={showGuestHeader}
          iconColorMode={iconColorMode}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
