import React from 'react';
import { RHYME_MAP } from '../data/nurseryRhymes';
import type {
  HostTier,
  IconColorMode,
  LayoutMode,
  PaperConfig,
  RhymeSlotItem,
  ThemeId,
  ThemeOption,
} from '../types/print';
import { VectorEmojiIcon } from './VectorEmojiIcon';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Minimalist Ink Saver',
    description: 'Clean black & white editorial layout, zero borders',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#64748B]'],
  },
  {
    id: 'sage-botanical',
    name: 'Sage Botanical',
    description: 'Soft sage tint with eucalyptus corner accents',
    isPro: true,
    swatchClasses: ['bg-[#F7FAF7]', 'bg-[#264635]', 'bg-[#7A9E89]'],
  },
  {
    id: 'warm-boho',
    name: 'Warm Boho Sand',
    description: 'Warm sand paper with espresso type & terracotta arc',
    isPro: true,
    swatchClasses: ['bg-[#FAF5EE]', 'bg-[#C66B4E]', 'bg-[#3A2B24]'],
  },
  {
    id: 'pastel-starry',
    name: 'Pastel Starry Nursery',
    description: 'Ivory nursery canvas with twilight navy & gold stars',
    isPro: true,
    swatchClasses: ['bg-[#FFFDF8]', 'bg-[#253659]', 'bg-[#C5A059]'],
  },
];

interface SheetPalette {
  pageFill: string;
  frameStroke: string | null;
  headingFill: string;
  kickerFill: string;
  subtitleFill: string;
  numberFill: string;
  lineStroke: string;
  answerFill: string;
  accentFill: string;
  accentSoft: string;
  mutedTextFill: string;
  cutLineStroke: string;
  monoInk: string;
  monoMid: string;
  monoLight: string;
  monoPaper: string;
  displayFont: string;
  sansFont: string;
}

const SHEET_PALETTES: Record<ThemeId, SheetPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    frameStroke: null,
    headingFill: '#111111',
    kickerFill: '#18181B',
    subtitleFill: '#27272A',
    numberFill: '#18181B',
    lineStroke: '#475569',
    answerFill: '#111111',
    accentFill: '#111111',
    accentSoft: '#94A3B8',
    mutedTextFill: '#64748B',
    cutLineStroke: '#94A3B8',
    monoInk: '#18181B',
    monoMid: '#64748B',
    monoLight: '#CBD5E1',
    monoPaper: '#FFFFFF',
    displayFont: '"Times", Georgia, serif',
    sansFont: '"Helvetica", Arial, sans-serif',
  },
  'sage-botanical': {
    pageFill: '#F7FAF7',
    frameStroke: '#C8D9CE',
    headingFill: '#264635',
    kickerFill: '#3F6550',
    subtitleFill: '#476956',
    numberFill: '#2F523E',
    lineStroke: '#8EA899',
    answerFill: '#264635',
    accentFill: '#5E836E',
    accentSoft: '#B9CFC1',
    mutedTextFill: '#627E6E',
    cutLineStroke: '#8EA899',
    monoInk: '#264635',
    monoMid: '#5E836E',
    monoLight: '#C8D9CE',
    monoPaper: '#F7FAF7',
    displayFont: '"Times", Georgia, serif',
    sansFont: '"Helvetica", Arial, sans-serif',
  },
  'warm-boho': {
    pageFill: '#FAF5EE',
    frameStroke: '#DFCFC0',
    headingFill: '#3A2B24',
    kickerFill: '#8D5844',
    subtitleFill: '#6B4E3F',
    numberFill: '#4A362D',
    lineStroke: '#B59B88',
    answerFill: '#3A2B24',
    accentFill: '#C66B4E',
    accentSoft: '#E2B69E',
    mutedTextFill: '#826A5C',
    cutLineStroke: '#B59B88',
    monoInk: '#3A2B24',
    monoMid: '#8D5844',
    monoLight: '#DFCFC0',
    monoPaper: '#FAF5EE',
    displayFont: '"Times", Georgia, serif',
    sansFont: '"Helvetica", Arial, sans-serif',
  },
  'pastel-starry': {
    pageFill: '#FFFDF8',
    frameStroke: '#DDE4EE',
    headingFill: '#253659',
    kickerFill: '#4A5F87',
    subtitleFill: '#4B5C7A',
    numberFill: '#253659',
    lineStroke: '#9AA8C0',
    answerFill: '#253659',
    accentFill: '#C5A059',
    accentSoft: '#E5D3A7',
    mutedTextFill: '#6B7B96',
    cutLineStroke: '#9AA8C0',
    monoInk: '#253659',
    monoMid: '#64779B',
    monoLight: '#D4DCEB',
    monoPaper: '#FFFDF8',
    displayFont: '"Times", Georgia, serif',
    sansFont: '"Helvetica", Arial, sans-serif',
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) return cleaned;
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}...`;
}

function getTitleFontSize(text: string, baseSize: number, maxUnits: number): number {
  const len = Math.max(1, text.trim().length);
  if (len <= maxUnits) return baseSize;
  return Math.max(baseSize * 0.62, baseSize * (maxUnits / len));
}

function BotanicalCorner({
  x,
  y,
  flipX = false,
  scale = 1,
  accent,
  soft,
}: {
  x: number;
  y: number;
  flipX?: boolean;
  scale?: number;
  accent: string;
  soft: string;
}) {
  const sx = flipX ? -scale : scale;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${sx.toFixed(3)}, ${scale.toFixed(3)})`}>
      <path d="M0 0C16 4 30 14 42 28" fill="none" stroke={accent} strokeWidth={1.1} />
      <ellipse cx={12} cy={7} rx={5.5} ry={2.4} transform="rotate(-24 12 7)" fill={soft} />
      <ellipse cx={21} cy={13} rx={5} ry={2.2} transform="rotate(52 21 13)" fill={accent} />
      <ellipse cx={27} cy={14} rx={5.2} ry={2.3} transform="rotate(-20 27 14)" fill={soft} />
      <ellipse cx={35} cy={22} rx={4.6} ry={2.1} transform="rotate(48 35 22)" fill={accent} />
      <ellipse cx={42} cy={27} rx={4.4} ry={2} transform="rotate(14 42 27)" fill={soft} />
    </g>
  );
}

function BohoRainbowCrest({
  cx,
  y,
  scale = 1,
  accent,
  soft,
  ink,
}: {
  cx: number;
  y: number;
  scale?: number;
  accent: string;
  soft: string;
  ink: string;
}) {
  return (
    <g transform={`translate(${cx.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      <path d="M-20 0A20 20 0 0 1 20 0" fill="none" stroke={accent} strokeWidth={1.8} />
      <path d="M-13.5 0A13.5 13.5 0 0 1 13.5 0" fill="none" stroke={soft} strokeWidth={1.6} />
      <path d="M-7 0A7 7 0 0 1 7 0" fill="none" stroke={ink} strokeWidth={1.3} />
      <circle cx={0} cy={-1} r={1.6} fill={accent} />
    </g>
  );
}

function StarryAccentCluster({
  x,
  y,
  scale = 1,
  accent,
  soft,
}: {
  x: number;
  y: number;
  scale?: number;
  accent: string;
  soft: string;
}) {
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      <path
        d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z"
        fill={accent}
      />
      <path
        d="M15 -6L16.1 -2.2L19.8 -1L16.1 0.2L15 4L13.9 0.2L10.2 -1L13.9 -2.2Z"
        fill={soft}
      />
      <circle cx={-12} cy={6} r={1.6} fill={soft} />
    </g>
  );
}

function StarryMoonCluster({
  x,
  y,
  scale = 1,
  accent,
  soft,
}: {
  x: number;
  y: number;
  scale?: number;
  accent: string;
  soft: string;
}) {
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      <path
        d="M3 -8C-3 -8 -7.5 -3.8 -7.5 1C-7.5 5.8 -3 9.2 3 8.5C-0.5 7 -2.2 4 -2.2 0.8C-2.2 -2.6 -0.5 -5.8 3 -8Z"
        fill={accent}
      />
      <path
        d="M11 -5L12 -1.8L15.2 -0.8L12 0.2L11 3.4L10 0.2L6.8 -0.8L10 -1.8Z"
        fill={soft}
      />
      <circle cx={-12} cy={-4} r={1.4} fill={soft} />
    </g>
  );
}

export interface PictionaryCanvasProps {
  kicker: string;
  title: string;
  subtitle: string;
  items: RhymeSlotItem[];
  paper: PaperConfig;
  themeId: ThemeId;
  layoutMode: LayoutMode;
  includeAnswerKey: boolean;
  showGuestHeader: boolean;
  iconColorMode: IconColorMode;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function PictionaryCanvas({
  kicker,
  title,
  subtitle,
  items,
  paper,
  themeId,
  layoutMode,
  includeAnswerKey,
  showGuestHeader,
  iconColorMode,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: PictionaryCanvasProps) {
  const palette = SHEET_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const centerX = widthPt / 2;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const resolvedItems = items.map((slot) => {
    const entry = RHYME_MAP[slot.rhymeId] ?? RHYME_MAP['baa-baa-black-sheep'];
    return {
      rhymeId: entry.id,
      icons: entry.icons,
      answer: slot.customAnswer.trim() || entry.answer,
    };
  });

  const displayKicker = clampText(kicker || 'NURSERY RHYME', 40).toUpperCase();
  const displayTitle = clampText(title || 'Emoji Pictionary', 48);
  const displaySubtitle = clampText(
    subtitle || 'GUESS THE NURSERY RHYME WITH THE HINT BELOW!',
    90
  ).toUpperCase();

  const renderThemeHeaderOrnament = (
    topY: number,
    leftX: number,
    rightX: number,
    scale: number
  ) => {
    if (themeId === 'sage-botanical') {
      return (
        <g>
          <BotanicalCorner
            x={leftX + 4}
            y={topY + 6}
            scale={scale}
            accent={palette.accentFill}
            soft={palette.accentSoft}
          />
          <BotanicalCorner
            x={rightX - 4}
            y={topY + 6}
            flipX
            scale={scale}
            accent={palette.accentFill}
            soft={palette.accentSoft}
          />
        </g>
      );
    }
    if (themeId === 'warm-boho') {
      return (
        <BohoRainbowCrest
          cx={centerX}
          y={topY + 20 * scale}
          scale={scale}
          accent={palette.accentFill}
          soft={palette.accentSoft}
          ink={palette.headingFill}
        />
      );
    }
    if (themeId === 'pastel-starry') {
      return (
        <g>
          <StarryMoonCluster
            x={leftX + 32 * scale}
            y={topY + 34 * scale}
            scale={scale}
            accent={palette.accentFill}
            soft={palette.accentSoft}
          />
          <StarryAccentCluster
            x={rightX - 32 * scale}
            y={topY + 34 * scale}
            scale={scale}
            accent={palette.accentFill}
            soft={palette.accentSoft}
          />
        </g>
      );
    }
    return null;
  };

  /** Full-Page Single Sheet (used for Full-Page Game Sheet AND Host Answer Key) */
  const renderFullSheet = (isAnswerKey: boolean) => {
    const innerX = marginPt;
    const innerY = marginPt;
    const innerW = widthPt - marginPt * 2;
    const innerH = heightPt - marginPt * 2;
    const contentPadX = 18;
    const contentLeft = innerX + contentPadX;
    const contentRight = innerX + innerW - contentPadX;
    const contentW = contentRight - contentLeft;

    const ornamentOffset = themeId === 'warm-boho' ? 14 : 0;
    const kickerY = innerY + 38 + ornamentOffset;
    const titleFontSize = getTitleFontSize(displayTitle, 41, 20);
    const titleY = kickerY + 42;
    const subtitleY = titleY + 28;

    const activeKicker = isAnswerKey
      ? `${displayKicker}  ·  ANSWER KEY`
      : displayKicker;
    const activeSubtitle = isAnswerKey
      ? `HOST ANSWER KEY  —  ${resolvedItems.length} CLASSIC NURSERY RHYMES`
      : displaySubtitle;

    const guestLineY = subtitleY + 26;
    const listTopY =
      !isAnswerKey && showGuestHeader ? guestLineY + 26 : subtitleY + 34;
    const footerY = innerY + innerH - 8;
    const listBottomY = footerY - 22;
    const availableH = Math.max(200, listBottomY - listTopY);
    const rowCount = Math.max(1, resolvedItems.length);
    const rowStep = availableH / rowCount;

    const numberColW = 24;
    const iconStartX = contentLeft + numberColW + 4;
    const lineStartX = contentLeft + Math.round(contentW * 0.44);
    const maxIconsAreaW = lineStartX - iconStartX - 14;

    return (
      <>
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Subtle minimalist outer hairline only for Pro themed sheets */}
        {palette.frameStroke ? (
          <rect
            x={innerX}
            y={innerY}
            width={innerW}
            height={innerH}
            fill="none"
            stroke={palette.frameStroke}
            strokeWidth={0.8}
          />
        ) : null}

        {/* Restrained Theme Header Accents */}
        {renderThemeHeaderOrnament(innerY + 4, innerX + 8, innerX + innerW - 8, 1)}

        {/* Header Typography */}
        <text
          x={centerX}
          y={kickerY}
          fill={palette.kickerFill}
          fontFamily={palette.sansFont}
          fontSize={13}
          fontWeight={400}
          letterSpacing={4.5}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {activeKicker}
        </text>

        <text
          x={centerX}
          y={titleY}
          fill={palette.headingFill}
          fontFamily={palette.displayFont}
          fontSize={titleFontSize}
          fontStyle="italic"
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayTitle}
        </text>

        <text
          x={centerX}
          y={subtitleY}
          fill={palette.subtitleFill}
          fontFamily={palette.sansFont}
          fontSize={8.8}
          fontWeight={600}
          letterSpacing={1.1}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {activeSubtitle}
        </text>

        {/* Optional Guest Name & Score Bar (Player Sheet Only) */}
        {!isAnswerKey && showGuestHeader ? (
          <g>
            <text
              x={contentLeft}
              y={guestLineY}
              fill={palette.mutedTextFill}
              fontFamily={palette.sansFont}
              fontSize={8.5}
              fontWeight={600}
              letterSpacing={1}
              dominantBaseline="alphabetic"
            >
              NAME:
            </text>
            <line
              x1={contentLeft + 38}
              y1={guestLineY + 2}
              x2={contentLeft + 240}
              y2={guestLineY + 2}
              stroke={palette.lineStroke}
              strokeWidth={0.8}
            />
            <text
              x={contentRight - 92}
              y={guestLineY}
              fill={palette.mutedTextFill}
              fontFamily={palette.sansFont}
              fontSize={8.5}
              fontWeight={600}
              letterSpacing={1}
              dominantBaseline="alphabetic"
            >
              SCORE:
            </text>
            <line
              x1={contentRight - 46}
              y1={guestLineY + 2}
              x2={contentRight - 22}
              y2={guestLineY + 2}
              stroke={palette.lineStroke}
              strokeWidth={0.8}
            />
            <text
              x={contentRight}
              y={guestLineY}
              fill={palette.numberFill}
              fontFamily={palette.sansFont}
              fontSize={9}
              fontWeight={600}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {`/ ${resolvedItems.length}`}
            </text>
          </g>
        ) : null}

        {/* Numbered Emoji Clue Rows */}
        {resolvedItems.map((item, idx) => {
          const rowCenterY = listTopY + idx * rowStep + rowStep * 0.5;
          const iconCount = item.icons.length;
          const baseIconSize = rowCount <= 12 ? 21 : 19.5;
          const baseGap = 3.2;
          const totalAtBase = iconCount * baseIconSize + Math.max(0, iconCount - 1) * baseGap;
          const fitScale = totalAtBase > maxIconsAreaW ? maxIconsAreaW / totalAtBase : 1;
          const iconSize = baseIconSize * fitScale;
          const iconGap = baseGap * fitScale;
          const iconTopY = rowCenterY - iconSize / 2;
          const lineY = rowCenterY + 6.5;

          return (
            <g key={`${isAnswerKey ? 'ans' : 'game'}-${idx}-${item.rhymeId}`}>
              <text
                x={contentLeft + 18}
                y={rowCenterY + 3.5}
                fill={palette.numberFill}
                fontFamily={palette.sansFont}
                fontSize={11}
                fontWeight={600}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`${idx + 1}.`}
              </text>

              {item.icons.map((iconId, iconIdx) => (
                <VectorEmojiIcon
                  key={`${idx}-${iconIdx}-${iconId}`}
                  id={iconId}
                  x={iconStartX + iconIdx * (iconSize + iconGap)}
                  y={iconTopY}
                  size={iconSize}
                  mode={iconColorMode}
                  monoInk={palette.monoInk}
                  monoMid={palette.monoMid}
                  monoLight={palette.monoLight}
                  monoPaper={palette.monoPaper}
                />
              ))}

              <line
                x1={lineStartX}
                y1={lineY}
                x2={contentRight}
                y2={lineY}
                stroke={palette.lineStroke}
                strokeWidth={0.85}
              />

              {isAnswerKey ? (
                <text
                  x={lineStartX + 4}
                  y={lineY - 4.5}
                  fill={palette.answerFill}
                  fontFamily={palette.sansFont}
                  fontSize={11.5}
                  fontWeight={600}
                  dominantBaseline="alphabetic"
                >
                  {clampText(item.answer, 40)}
                </text>
              ) : null}
            </g>
          );
        })}

        {/* Footer & Conditional Centered Watermark (Free Tier + Free Theme Only) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerY}
            fill="#94A3B8"
            fontFamily={palette.sansFont}
            fontSize={7.8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}

        {isAnswerKey ? (
          <text
            x={contentRight}
            y={footerY}
            fill={palette.mutedTextFill}
            fontFamily={palette.sansFont}
            fontSize={7.8}
            fontWeight={600}
            letterSpacing={0.8}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            ANSWER KEY
          </text>
        ) : null}
      </>
    );
  };

  /** 2-Up Half-Sheet Game Page (Two horizontal half-sheet cards stacked with dashed cut guide) */
  const renderTwoUpSheet = () => {
    const halfH = heightPt / 2;
    const outerX = marginPt;
    const cardW = widthPt - marginPt * 2;
    const cardTopOffsets = [22, halfH + 16];
    const cardH = halfH - 36;

    const leftColCount = Math.ceil(resolvedItems.length / 2);
    const leftItems = resolvedItems.slice(0, leftColCount);
    const rightItems = resolvedItems.slice(leftColCount);

    const renderHalfCard = (topY: number, cardIndex: number) => {
      const padX = 14;
      const contentLeft = outerX + padX;
      const contentRight = outerX + cardW - padX;
      const contentW = contentRight - contentLeft;
      const colGap = 20;
      const colW = (contentW - colGap) / 2;

      const ornamentOffset = themeId === 'warm-boho' ? 8 : 0;
      const kickerY = topY + 22 + ornamentOffset;
      const titleFontSize = getTitleFontSize(displayTitle, 23, 22);
      const titleY = kickerY + 24;
      const subtitleY = titleY + 15;
      const guestY = subtitleY + 14;

      const gridTopY = showGuestHeader ? guestY + 13 : subtitleY + 15;
      const gridBottomY = topY + cardH - 12;
      const gridH = Math.max(120, gridBottomY - gridTopY);
      const rowsPerCol = Math.max(1, leftItems.length);
      const rowStep = gridH / rowsPerCol;

      const renderColumn = (
        colItems: typeof resolvedItems,
        colX: number,
        indexOffset: number
      ) => {
        const numW = 16;
        const iconStartX = colX + numW + 2;
        const lineStartX = colX + Math.round(colW * 0.51);
        const maxIconsAreaW = lineStartX - iconStartX - 6;

        return colItems.map((item, localIdx) => {
          const globalIdx = indexOffset + localIdx;
          const rowCenterY = gridTopY + localIdx * rowStep + rowStep * 0.5;
          const iconCount = item.icons.length;
          const baseIconSize = 13.2;
          const baseGap = 1.8;
          const totalAtBase = iconCount * baseIconSize + Math.max(0, iconCount - 1) * baseGap;
          const fitScale = totalAtBase > maxIconsAreaW ? maxIconsAreaW / totalAtBase : 1;
          const iconSize = baseIconSize * fitScale;
          const iconGap = baseGap * fitScale;
          const iconTopY = rowCenterY - iconSize / 2;
          const lineY = rowCenterY + 4.5;

          return (
            <g key={`c${cardIndex}-r${globalIdx}-${item.rhymeId}`}>
              <text
                x={colX + 13}
                y={rowCenterY + 2.8}
                fill={palette.numberFill}
                fontFamily={palette.sansFont}
                fontSize={8.5}
                fontWeight={600}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`${globalIdx + 1}.`}
              </text>

              {item.icons.map((iconId, iconIdx) => (
                <VectorEmojiIcon
                  key={`c${cardIndex}-r${globalIdx}-i${iconIdx}`}
                  id={iconId}
                  x={iconStartX + iconIdx * (iconSize + iconGap)}
                  y={iconTopY}
                  size={iconSize}
                  mode={iconColorMode}
                  monoInk={palette.monoInk}
                  monoMid={palette.monoMid}
                  monoLight={palette.monoLight}
                  monoPaper={palette.monoPaper}
                />
              ))}

              <line
                x1={lineStartX}
                y1={lineY}
                x2={colX + colW}
                y2={lineY}
                stroke={palette.lineStroke}
                strokeWidth={0.75}
              />
            </g>
          );
        });
      };

      return (
        <g key={`half-card-${cardIndex}`}>
          {palette.frameStroke ? (
            <rect
              x={outerX}
              y={topY}
              width={cardW}
              height={cardH}
              fill="none"
              stroke={palette.frameStroke}
              strokeWidth={0.75}
            />
          ) : null}

          {renderThemeHeaderOrnament(topY + 2, outerX + 6, outerX + cardW - 6, 0.62)}

          <text
            x={centerX}
            y={kickerY}
            fill={palette.kickerFill}
            fontFamily={palette.sansFont}
            fontSize={8.5}
            fontWeight={400}
            letterSpacing={3.2}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayKicker}
          </text>

          <text
            x={centerX}
            y={titleY}
            fill={palette.headingFill}
            fontFamily={palette.displayFont}
            fontSize={titleFontSize}
            fontStyle="italic"
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayTitle}
          </text>

          <text
            x={centerX}
            y={subtitleY}
            fill={palette.subtitleFill}
            fontFamily={palette.sansFont}
            fontSize={7.2}
            fontWeight={600}
            letterSpacing={0.8}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displaySubtitle}
          </text>

          {showGuestHeader ? (
            <g>
              <text
                x={contentLeft}
                y={guestY}
                fill={palette.mutedTextFill}
                fontFamily={palette.sansFont}
                fontSize={7.2}
                fontWeight={600}
                letterSpacing={0.8}
                dominantBaseline="alphabetic"
              >
                NAME:
              </text>
              <line
                x1={contentLeft + 30}
                y1={guestY + 1.5}
                x2={contentLeft + 170}
                y2={guestY + 1.5}
                stroke={palette.lineStroke}
                strokeWidth={0.7}
              />
              <text
                x={contentRight - 72}
                y={guestY}
                fill={palette.mutedTextFill}
                fontFamily={palette.sansFont}
                fontSize={7.2}
                fontWeight={600}
                letterSpacing={0.8}
                dominantBaseline="alphabetic"
              >
                SCORE:
              </text>
              <line
                x1={contentRight - 36}
                y1={guestY + 1.5}
                x2={contentRight - 18}
                y2={guestY + 1.5}
                stroke={palette.lineStroke}
                strokeWidth={0.7}
              />
              <text
                x={contentRight}
                y={guestY}
                fill={palette.numberFill}
                fontFamily={palette.sansFont}
                fontSize={7.5}
                fontWeight={600}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`/ ${resolvedItems.length}`}
              </text>
            </g>
          ) : null}

          {renderColumn(leftItems, contentLeft, 0)}
          {renderColumn(rightItems, contentLeft + colW + colGap, leftColCount)}
        </g>
      );
    };

    return (
      <>
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {cardTopOffsets.map((topY, idx) => renderHalfCard(topY, idx))}

        {/* Horizontal Cut Guide Between Top and Bottom Half-Sheets */}
        <line
          x1={18}
          y1={halfH}
          x2={widthPt - 18}
          y2={halfH}
          stroke={palette.cutLineStroke}
          strokeWidth={0.75}
          strokeDasharray="4 4"
        />
        <text
          x={22}
          y={halfH - 3.5}
          fill={palette.mutedTextFill}
          fontFamily={palette.sansFont}
          fontSize={6.5}
          letterSpacing={0.8}
          dominantBaseline="alphabetic"
        >
          CUT HERE
        </text>

        {/* Conditional Centered Watermark (Free Tier + Free Theme Only) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={heightPt - 10}
            fill="#94A3B8"
            fontFamily={palette.sansFont}
            fontSize={7.4}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </>
    );
  };

  const pageSpecs = includeAnswerKey
    ? [
        {
          id: 'game',
          label:
            layoutMode === 'two-up'
              ? `${displayTitle} - 2-Up Game Cards`
              : `${displayTitle} - Game Sheet`,
          render: () =>
            layoutMode === 'two-up' ? renderTwoUpSheet() : renderFullSheet(false),
        },
        {
          id: 'answer-key',
          label: `${displayTitle} - Host Answer Key`,
          render: () => renderFullSheet(true),
        },
      ]
    : [
        {
          id: 'game',
          label:
            layoutMode === 'two-up'
              ? `${displayTitle} - 2-Up Game Cards`
              : `${displayTitle} - Game Sheet`,
          render: () =>
            layoutMode === 'two-up' ? renderTwoUpSheet() : renderFullSheet(false),
        },
      ];

  return (
    <>
      {pageSpecs.map((page, pageIndex) => (
        <div
          key={`${paper.id}-${page.id}`}
          className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
        >
          <svg
            ref={(el) => onRegisterSvg(pageIndex, el)}
            xmlns="http://www.w3.org/2000/svg"
            width={widthPt}
            height={heightPt}
            viewBox={`0 0 ${widthPt} ${heightPt}`}
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block"
            role="img"
            aria-label={`${page.label} (Page ${pageIndex + 1} of ${pageSpecs.length})`}
          >
            {page.render()}
          </svg>
        </div>
      ))}
    </>
  );
}
