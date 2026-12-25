import React from 'react';
import type { IconColorMode } from '../types/print';

export type EmojiIconId =
  | 'black-circle'
  | 'sheep'
  | 'bag'
  | 'spool'
  | 'farmer'
  | 'tractor'
  | 'wheat'
  | 'cow'
  | 'pig'
  | 'rooster'
  | 'duck'
  | 'baby'
  | 'eyes'
  | 'night-sky'
  | 'star'
  | 'sparkles'
  | 'egg'
  | 'brick-wall'
  | 'boom'
  | 'bandaged-face'
  | 'wheel'
  | 'bus'
  | 'repeat'
  | 'parents'
  | 'uk-flag'
  | 'bridge'
  | 'down-arrow'
  | 'crane'
  | 'tree'
  | 'dizzy'
  | 'bed'
  | 'zzz'
  | 'num-1'
  | 'num-2'
  | 'num-3'
  | 'num-5'
  | 'shoe'
  | 'lock'
  | 'moon'
  | 'violin'
  | 'cat'
  | 'dog'
  | 'shark'
  | 'cap'
  | 'woman'
  | 'man'
  | 'grandma'
  | 'grandpa'
  | 'rain-cloud'
  | 'umbrella'
  | 'point-up'
  | 'prohibited'
  | 'sun'
  | 'kid'
  | 'basketball'
  | 'ring'
  | 'rose'
  | 'monkey'
  | 'see-no-evil'
  | 'shush'
  | 'bird'
  | 'gift'
  | 'boy'
  | 'girl'
  | 'hill'
  | 'droplet'
  | 'spider'
  | 'heart'
  | 'school'
  | 'bell'
  | 'boat'
  | 'wave'
  | 'mouse'
  | 'clock'
  | 'sunglasses'
  | 'scissors'
  | 'question'
  | 'house'
  | 'clap'
  | 'cake'
  | 'fire'
  | 'ear'
  | 'nose'
  | 'foot'
  | 'muffin'
  | 'mitten'
  | 'cry-face'
  | 'pie'
  | 'crown'
  | 'bowl'
  | 'music-note';

export interface VectorEmojiIconProps {
  id: EmojiIconId;
  x: number;
  y: number;
  size: number;
  mode: IconColorMode;
  monoInk?: string;
  monoMid?: string;
  monoLight?: string;
  monoPaper?: string;
}

type Tone = 'ink' | 'dark' | 'mid' | 'light' | 'paper';

export function VectorEmojiIcon({
  id,
  x,
  y,
  size,
  mode,
  monoInk = '#1E293B',
  monoMid = '#64748B',
  monoLight = '#CBD5E1',
  monoPaper = '#FFFFFF',
}: VectorEmojiIconProps) {
  const isMono = mode === 'mono';
  const c = (colorHex: string, monoTone: Tone = 'dark'): string => {
    if (!isMono) return colorHex;
    switch (monoTone) {
      case 'ink':
        return monoInk;
      case 'dark':
        return monoInk;
      case 'mid':
        return monoMid;
      case 'light':
        return monoLight;
      case 'paper':
        return monoPaper;
    }
  };

  const renderGlyph = (): React.ReactNode => {
    switch (id) {
      case 'black-circle':
        return (
          <g>
            <circle cx={12} cy={12} r={9.5} fill={c('#18181B', 'ink')} />
            <ellipse cx={9.2} cy={8.6} rx={2.8} ry={1.7} fill={c('#52525B', 'mid')} />
          </g>
        );

      case 'sheep':
        return (
          <g>
            <rect x={8.5} y={16.5} width={2} height={4.5} rx={0.8} fill={c('#374151', 'ink')} />
            <rect x={14.5} y={16.5} width={2} height={4.5} rx={0.8} fill={c('#374151', 'ink')} />
            <circle cx={10} cy={12.5} r={4.5} fill={c('#F3F4F6', 'paper')} stroke={c('#9CA3AF', 'ink')} strokeWidth={1} />
            <circle cx={15} cy={12} r={4.5} fill={c('#F3F4F6', 'paper')} stroke={c('#9CA3AF', 'ink')} strokeWidth={1} />
            <circle cx={12.5} cy={10} r={4.2} fill={c('#FFFFFF', 'paper')} stroke={c('#9CA3AF', 'ink')} strokeWidth={1} />
            <circle cx={13} cy={14} r={3.8} fill={c('#FFFFFF', 'paper')} />
            <ellipse cx={6.2} cy={11.8} rx={3.3} ry={3.8} fill={c('#374151', 'ink')} />
            <ellipse cx={3.5} cy={10.5} rx={1.6} ry={0.9} fill={c('#1F2937', 'ink')} />
            <circle cx={5.4} cy={11.1} r={0.7} fill={c('#FFFFFF', 'paper')} />
          </g>
        );

      case 'bag':
        return (
          <g>
            <path d="M8.5 7V5.5C8.5 4 10 3 12 3C14 3 15.5 4 15.5 5.5V7" fill="none" stroke={c('#991B1B', 'ink')} strokeWidth={1.8} />
            <rect x={5.5} y={6.5} width={13} height={14.5} rx={3.5} fill={c('#DC2626', 'dark')} stroke={c('#991B1B', 'ink')} strokeWidth={0.9} />
            <path d="M5.8 11.5C8.5 13 15.5 13 18.2 11.5" fill="none" stroke={c('#991B1B', 'paper')} strokeWidth={1.1} />
            <rect x={8} y={14} width={8} height={5} rx={1.4} fill={c('#B91C1C', 'mid')} stroke={c('#FEE2E2', 'paper')} strokeWidth={0.8} />
            <line x1={9.5} y1={15.6} x2={14.5} y2={15.6} stroke={c('#FDE68A', 'paper')} strokeWidth={1.1} />
          </g>
        );

      case 'spool':
        return (
          <g>
            <rect x={6} y={4} width={12} height={3} rx={1.2} fill={c('#B45309', 'dark')} />
            <rect x={6} y={17} width={12} height={3} rx={1.2} fill={c('#B45309', 'dark')} />
            <rect x={7.5} y={7} width={9} height={10} fill={c('#0284C7', 'mid')} />
            <line x1={7.5} y1={9.5} x2={16.5} y2={9.5} stroke={c('#38BDF8', 'light')} strokeWidth={1.1} />
            <line x1={7.5} y1={12} x2={16.5} y2={12} stroke={c('#38BDF8', 'light')} strokeWidth={1.1} />
            <line x1={7.5} y1={14.5} x2={16.5} y2={14.5} stroke={c('#38BDF8', 'light')} strokeWidth={1.1} />
            <path d="M16.5 14.5C19 14.5 19.5 17 18.5 19.5" fill="none" stroke={c('#0284C7', 'ink')} strokeWidth={1.2} />
          </g>
        );

      case 'farmer':
        return (
          <g>
            <path d="M5 21C5.5 16.5 8 15 12 15C16 15 18.5 16.5 19 21Z" fill={c('#2563EB', 'dark')} />
            <path d="M9 15.5V21M15 15.5V21" stroke={c('#1D4ED8', 'ink')} strokeWidth={1.2} />
            <circle cx={12} cy={11.5} r={4.3} fill={c('#FCD34D', 'light')} stroke={c('#D97706', 'ink')} strokeWidth={0.7} />
            <ellipse cx={12} cy={7.6} rx={7.5} ry={1.9} fill={c('#EAB308', 'mid')} stroke={c('#A16207', 'ink')} strokeWidth={0.7} />
            <path d="M8 7.5C8.5 4.2 10 3.5 12 3.5C14 3.5 15.5 4.2 16 7.5Z" fill={c('#CA8A04', 'dark')} />
            <circle cx={10.5} cy={11.2} r={0.7} fill={c('#1F2937', 'ink')} />
            <circle cx={13.5} cy={11.2} r={0.7} fill={c('#1F2937', 'ink')} />
            <path d="M10.5 13.2Q12 14.3 13.5 13.2" fill="none" stroke={c('#78350F', 'ink')} strokeWidth={0.9} />
          </g>
        );

      case 'tractor':
        return (
          <g>
            <rect x={16.5} y={6.5} width={1.5} height={5} fill={c('#4B5563', 'ink')} />
            <rect x={5} y={6.5} width={7} height={6.5} rx={1} fill={c('#16A34A', 'mid')} stroke={c('#14532D', 'ink')} strokeWidth={0.8} />
            <rect x={6.4} y={7.8} width={4.2} height={3.5} fill={c('#DBEAFE', 'paper')} />
            <rect x={11} y={10.5} width={8.5} height={5.5} rx={1.2} fill={c('#15803D', 'dark')} />
            <circle cx={8} cy={16.5} r={4.2} fill={c('#1F2937', 'ink')} />
            <circle cx={8} cy={16.5} r={1.8} fill={c('#FACC15', 'paper')} />
            <circle cx={17.5} cy={18} r={2.7} fill={c('#1F2937', 'ink')} />
            <circle cx={17.5} cy={18} r={1.1} fill={c('#FACC15', 'paper')} />
          </g>
        );

      case 'wheat':
        return (
          <g>
            <path d="M6 20C9 15 13 10 18 4" fill="none" stroke={c('#CA8A04', 'ink')} strokeWidth={1.6} />
            <ellipse cx={10.5} cy={14} rx={1.6} ry={3} transform="rotate(-30 10.5 14)" fill={c('#EAB308', 'mid')} />
            <ellipse cx={13.5} cy={11} rx={1.6} ry={3} transform="rotate(-30 13.5 11)" fill={c('#FACC15', 'mid')} />
            <ellipse cx={16.5} cy={8} rx={1.5} ry={2.8} transform="rotate(-30 16.5 8)" fill={c('#EAB308', 'dark')} />
            <ellipse cx={13} cy={16} rx={1.6} ry={3} transform="rotate(35 13 16)" fill={c('#CA8A04', 'dark')} />
            <ellipse cx={15.8} cy={13} rx={1.5} ry={2.8} transform="rotate(35 15.8 13)" fill={c('#EAB308', 'mid')} />
            <ellipse cx={18} cy={10} rx={1.4} ry={2.5} transform="rotate(35 18 10)" fill={c('#FACC15', 'light')} />
          </g>
        );

      case 'cow':
        return (
          <g>
            <rect x={8} y={16} width={2} height={5} rx={0.7} fill={c('#374151', 'ink')} />
            <rect x={15} y={16} width={2} height={5} rx={0.7} fill={c('#374151', 'ink')} />
            <rect x={7} y={9.5} width={11.5} height={7.5} rx={3} fill={c('#FFFFFF', 'paper')} stroke={c('#374151', 'ink')} strokeWidth={1} />
            <circle cx={11.5} cy={12} r={2} fill={c('#1F2937', 'ink')} />
            <circle cx={15.5} cy={14.5} r={1.6} fill={c('#1F2937', 'ink')} />
            <ellipse cx={6.2} cy={10.5} rx={3.4} ry={3.2} fill={c('#FFFFFF', 'paper')} stroke={c('#374151', 'ink')} strokeWidth={1} />
            <ellipse cx={5.5} cy={12.3} rx={2.5} ry={1.5} fill={c('#F9A8D4', 'light')} />
            <circle cx={5.2} cy={9.7} r={0.7} fill={c('#1F2937', 'ink')} />
            <circle cx={7.3} cy={9.7} r={0.7} fill={c('#1F2937', 'ink')} />
            <path d="M4.2 7.8L3.5 6M8.2 7.8L8.9 6" stroke={c('#9CA3AF', 'ink')} strokeWidth={1.2} />
          </g>
        );

      case 'pig':
        return (
          <g>
            <rect x={8} y={16.5} width={2.1} height={4} rx={0.8} fill={c('#EC4899', 'dark')} />
            <rect x={14.5} y={16.5} width={2.1} height={4} rx={0.8} fill={c('#EC4899', 'dark')} />
            <ellipse cx={12.8} cy={13} rx={6.4} ry={4.8} fill={c('#F9A8D4', 'light')} stroke={c('#DB2777', 'ink')} strokeWidth={0.9} />
            <circle cx={7.5} cy={11.8} r={3.5} fill={c('#FBCFE8', 'light')} stroke={c('#DB2777', 'ink')} strokeWidth={0.9} />
            <ellipse cx={5.3} cy={12.6} rx={1.9} ry={1.4} fill={c('#F472B6', 'mid')} />
            <circle cx={4.8} cy={12.6} r={0.45} fill={c('#831843', 'ink')} />
            <circle cx={5.8} cy={12.6} r={0.45} fill={c('#831843', 'ink')} />
            <circle cx={7.4} cy={10.8} r={0.7} fill={c('#1F2937', 'ink')} />
            <polygon points="6.5,8.5 8,6.5 9.2,8.8" fill={c('#F472B6', 'mid')} />
          </g>
        );

      case 'rooster':
        return (
          <g>
            <line x1={11} y1={17} x2={10} y2={21} stroke={c('#D97706', 'ink')} strokeWidth={1.3} />
            <line x1={14} y1={17} x2={15} y2={21} stroke={c('#D97706', 'ink')} strokeWidth={1.3} />
            <path d="M14.5 10C17.5 8 20.5 9.5 20 14C18 14 16 14 15 13Z" fill={c('#15803D', 'dark')} />
            <ellipse cx={12} cy={14} rx={5.2} ry={4.2} fill={c('#FFFFFF', 'paper')} stroke={c('#9CA3AF', 'ink')} strokeWidth={0.9} />
            <circle cx={8.5} cy={9.5} r={3} fill={c('#FFFFFF', 'paper')} stroke={c('#9CA3AF', 'ink')} strokeWidth={0.9} />
            <path d="M7 6.8C7 5 8.5 4.8 9 6C9.7 4.8 11 5.5 10.6 7Z" fill={c('#DC2626', 'dark')} />
            <polygon points="5.6,9.4 3.4,10.3 5.8,11.1" fill={c('#F59E0B', 'mid')} />
            <circle cx={7.7} cy={9.1} r={0.7} fill={c('#1F2937', 'ink')} />
            <circle cx={6.4} cy={11.5} r={1} fill={c('#DC2626', 'dark')} />
          </g>
        );

      case 'duck':
        return (
          <g>
            <line x1={11} y1={17.5} x2={10.5} y2={21} stroke={c('#EA580C', 'ink')} strokeWidth={1.3} />
            <line x1={14.5} y1={17.5} x2={15} y2={21} stroke={c('#EA580C', 'ink')} strokeWidth={1.3} />
            <ellipse cx={13.5} cy={14.8} rx={5.8} ry={3.8} fill={c('#92400E', 'mid')} />
            <ellipse cx={14.2} cy={14.8} rx={3.3} ry={1.8} fill={c('#D6D3D1', 'light')} />
            <circle cx={8.5} cy={9} r={3.1} fill={c('#15803D', 'dark')} />
            <rect x={7.2} y={11.5} width={2.8} height={1.4} fill={c('#FFFFFF', 'paper')} />
            <path d="M5.6 9L3 9.8L5.8 10.7Z" fill={c('#F59E0B', 'light')} />
            <circle cx={7.8} cy={8.5} r={0.7} fill={c('#111827', 'paper')} />
          </g>
        );

      case 'baby':
        return (
          <g>
            <circle cx={4.8} cy={12.5} r={1.8} fill={c('#FDE68A', 'light')} stroke={c('#D97706', 'ink')} strokeWidth={0.7} />
            <circle cx={19.2} cy={12.5} r={1.8} fill={c('#FDE68A', 'light')} stroke={c('#D97706', 'ink')} strokeWidth={0.7} />
            <circle cx={12} cy={12.5} r={7.5} fill={c('#FDE68A', 'light')} stroke={c('#D97706', 'ink')} strokeWidth={0.8} />
            <path d="M12 5C10.5 5 10 6.5 11.4 7.3C12.8 8 13.8 6.5 12.6 5.2" fill="none" stroke={c('#92400E', 'ink')} strokeWidth={1.3} />
            <circle cx={9.4} cy={12} r={1} fill={c('#1F2937', 'ink')} />
            <circle cx={14.6} cy={12} r={1} fill={c('#1F2937', 'ink')} />
            <circle cx={7.8} cy={14} r={1.1} fill={c('#FCA5A5', 'mid')} />
            <circle cx={16.2} cy={14} r={1.1} fill={c('#FCA5A5', 'mid')} />
            <path d="M10 15.2Q12 16.8 14 15.2" fill="none" stroke={c('#92400E', 'ink')} strokeWidth={1.1} />
          </g>
        );

      case 'eyes':
        return (
          <g>
            <ellipse cx={7.8} cy={12} rx={4.2} ry={5.8} fill={c('#FFFFFF', 'paper')} stroke={c('#374151', 'ink')} strokeWidth={1.1} />
            <ellipse cx={16.2} cy={12} rx={4.2} ry={5.8} fill={c('#FFFFFF', 'paper')} stroke={c('#374151', 'ink')} strokeWidth={1.1} />
            <circle cx={6.7} cy={12.5} r={2.2} fill={c('#111827', 'ink')} />
            <circle cx={15.1} cy={12.5} r={2.2} fill={c('#111827', 'ink')} />
            <circle cx={6.1} cy={11.7} r={0.7} fill={c('#FFFFFF', 'paper')} />
            <circle cx={14.5} cy={11.7} r={0.7} fill={c('#FFFFFF', 'paper')} />
          </g>
        );

      case 'night-sky':
        return (
          <g>
            <rect x={3} y={3} width={18} height={18} rx={3} fill={c('#1E3A8A', 'ink')} />
            <circle cx={7} cy={7} r={1.1} fill={c('#FDE047', 'paper')} />
            <circle cx={16} cy={6.5} r={0.9} fill={c('#FEF08A', 'paper')} />
            <circle cx={12} cy={8.5} r={0.7} fill={c('#FFFFFF', 'paper')} />
            <rect x={5} y={13} width={4.2} height={8} fill={c('#0F172A', 'mid')} />
            <rect x={10} y={10.5} width={4.5} height={10.5} fill={c('#1E293B', 'mid')} />
            <rect x={15.2} y={14} width={3.8} height={7} fill={c('#0F172A', 'mid')} />
            <rect x={6.4} y={14.8} width={1.4} height={1.4} fill={c('#FACC15', 'paper')} />
            <rect x={11.5} y={12.5} width={1.5} height={1.5} fill={c('#FACC15', 'paper')} />
            <rect x={11.5} y={15.5} width={1.5} height={1.5} fill={c('#FACC15', 'paper')} />
          </g>
        );

      case 'star':
        return (
          <polygon
            points="12,2.5 14.9,8.5 21.5,9.4 16.7,14 17.9,20.5 12,17.4 6.1,20.5 7.3,14 2.5,9.4 9.1,8.5"
            fill={c('#FACC15', 'mid')}
            stroke={c('#CA8A04', 'ink')}
            strokeWidth={1}
          />
        );

      case 'sparkles':
        return (
          <g>
            <path d="M13 3L14.5 8.5L20 10L14.5 11.5L13 17L11.5 11.5L6 10L11.5 8.5Z" fill={c('#FACC15', 'mid')} stroke={c('#CA8A04', 'ink')} strokeWidth={0.8} />
            <path d="M6.5 13.5L7.3 16.2L10 17L7.3 17.8L6.5 20.5L5.7 17.8L3 17L5.7 16.2Z" fill={c('#FDE047', 'dark')} />
            <path d="M18.2 14.5L18.8 16.6L21 17.2L18.8 17.8L18.2 20L17.6 17.8L15.4 17.2L17.6 16.6Z" fill={c('#F59E0B', 'ink')} />
          </g>
        );

      case 'egg':
        return (
          <g>
            <path
              d="M12 3.2C8.2 3.2 5.4 9.8 5.4 14.4C5.4 18.4 8.3 21 12 21C15.7 21 18.6 18.4 18.6 14.4C18.6 9.8 15.8 3.2 12 3.2Z"
              fill={c('#FEFCE8', 'paper')}
              stroke={c('#A8A29E', 'ink')}
              strokeWidth={1.1}
            />
            <ellipse cx={9.8} cy={9.5} rx={1.4} ry={2.8} transform="rotate(14 9.8 9.5)" fill={c('#FFFFFF', 'light')} />
          </g>
        );

      case 'brick-wall':
        return (
          <g>
            <rect x={3} y={4.5} width={18} height={15} rx={1.5} fill={c('#E5E7EB', 'paper')} stroke={c('#7F1D1D', 'ink')} strokeWidth={0.9} />
            <rect x={4} y={5.5} width={7.5} height={3.8} fill={c('#B91C1C', 'dark')} />
            <rect x={12.5} y={5.5} width={7.5} height={3.8} fill={c('#DC2626', 'mid')} />
            <rect x={4} y={10.2} width={4.2} height={3.8} fill={c('#DC2626', 'mid')} />
            <rect x={9.2} y={10.2} width={6.8} height={3.8} fill={c('#991B1B', 'dark')} />
            <rect x={17} y={10.2} width={3} height={3.8} fill={c('#DC2626', 'mid')} />
            <rect x={4} y={14.9} width={7.5} height={3.8} fill={c('#991B1B', 'dark')} />
            <rect x={12.5} y={14.9} width={7.5} height={3.8} fill={c('#B91C1C', 'mid')} />
          </g>
        );

      case 'boom':
        return (
          <g>
            <polygon
              points="12,2 14.5,7.2 20,4.8 17.6,10.2 22.4,12.5 17.2,14.8 19.2,20.2 13.8,17.5 11.8,22.2 9.6,17.3 4.4,19.6 6.8,14.4 2,12 7.2,9.8 5,4.6 10.2,7.2"
              fill={c('#EF4444', 'dark')}
              stroke={c('#991B1B', 'ink')}
              strokeWidth={0.7}
            />
            <polygon
              points="12,6.2 13.8,9.6 17.5,8.8 15.5,12 17.5,15.2 13.8,14.5 12,18 10.2,14.5 6.5,15.2 8.5,12 6.5,8.8 10.2,9.6"
              fill={c('#FACC15', 'paper')}
            />
          </g>
        );

      case 'bandaged-face':
        return (
          <g>
            <circle cx={12} cy={12.5} r={8.2} fill={c('#FACC15', 'light')} stroke={c('#CA8A04', 'ink')} strokeWidth={0.9} />
            <path d="M4.6 9.5C7 5.2 13.5 4.2 18.8 6.8L19.6 9.6C14 8.2 8.5 9.2 4.3 11.4Z" fill={c('#F8FAFC', 'paper')} stroke={c('#94A3B8', 'ink')} strokeWidth={0.8} />
            <line x1={7} y1={7.8} x2={18.5} y2={8.2} stroke={c('#CBD5E1', 'mid')} strokeWidth={0.8} />
            <circle cx={9.2} cy={13} r={1.1} fill={c('#1F2937', 'ink')} />
            <circle cx={14.8} cy={13} r={1.1} fill={c('#1F2937', 'ink')} />
            <path d="M9.5 16.8Q12 15.2 14.5 16.8" fill="none" stroke={c('#78350F', 'ink')} strokeWidth={1.2} />
          </g>
        );

      case 'wheel':
        return (
          <g>
            <circle cx={12} cy={12} r={9.2} fill={c('#1F2937', 'ink')} />
            <circle cx={12} cy={12} r={5.4} fill={c('#E2E8F0', 'paper')} stroke={c('#64748B', 'mid')} strokeWidth={0.8} />
            <circle cx={12} cy={12} r={1.8} fill={c('#475569', 'ink')} />
            <line x1={12} y1={6.6} x2={12} y2={17.4} stroke={c('#475569', 'ink')} strokeWidth={1.2} />
            <line x1={6.6} y1={12} x2={17.4} y2={12} stroke={c('#475569', 'ink')} strokeWidth={1.2} />
            <line x1={8.2} y1={8.2} x2={15.8} y2={15.8} stroke={c('#475569', 'ink')} strokeWidth={1} />
            <line x1={15.8} y1={8.2} x2={8.2} y2={15.8} stroke={c('#475569', 'ink')} strokeWidth={1} />
          </g>
        );

      case 'bus':
        return (
          <g>
            <rect x={3} y={6.5} width={18} height={11} rx={2.2} fill={c('#FACC15', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.9} />
            <rect x={4.8} y={8.2} width={3.6} height={4.2} rx={0.6} fill={c('#BAE6FD', 'paper')} stroke={c('#0284C7', 'ink')} strokeWidth={0.6} />
            <rect x={9.4} y={8.2} width={3.6} height={4.2} rx={0.6} fill={c('#BAE6FD', 'paper')} stroke={c('#0284C7', 'ink')} strokeWidth={0.6} />
            <rect x={14} y={8.2} width={5.2} height={4.2} rx={0.6} fill={c('#BAE6FD', 'paper')} stroke={c('#0284C7', 'ink')} strokeWidth={0.6} />
            <line x1={3.2} y1={14.4} x2={20.8} y2={14.4} stroke={c('#1F2937', 'ink')} strokeWidth={1.1} />
            <circle cx={7.2} cy={18} r={2.3} fill={c('#1F2937', 'ink')} />
            <circle cx={7.2} cy={18} r={0.9} fill={c('#E5E7EB', 'paper')} />
            <circle cx={16.8} cy={18} r={2.3} fill={c('#1F2937', 'ink')} />
            <circle cx={16.8} cy={18} r={0.9} fill={c('#E5E7EB', 'paper')} />
          </g>
        );

      case 'repeat':
        return (
          <g>
            <rect x={3} y={3} width={18} height={18} rx={3.5} fill={c('#3B82F6', 'dark')} />
            <path d="M7.2 10.5V9C7.2 8 8 7.5 9 7.5H15.5" fill="none" stroke={c('#FFFFFF', 'paper')} strokeWidth={1.7} />
            <polygon points="15,5.6 18.2,7.5 15,9.4" fill={c('#FFFFFF', 'paper')} />
            <path d="M16.8 13.5V15C16.8 16 16 16.5 15 16.5H8.5" fill="none" stroke={c('#FFFFFF', 'paper')} strokeWidth={1.7} />
            <polygon points="9,14.6 5.8,16.5 9,18.4" fill={c('#FFFFFF', 'paper')} />
          </g>
        );

      case 'parents':
        return (
          <g>
            <circle cx={8} cy={6.8} r={2.4} fill={c('#FCD34D', 'light')} stroke={c('#92400E', 'ink')} strokeWidth={0.7} />
            <path d="M5.5 10.5H10.5L11.2 16H4.8Z" fill={c('#EC4899', 'mid')} />
            <line x1={6.8} y1={16} x2={6.8} y2={20.5} stroke={c('#92400E', 'ink')} strokeWidth={1.5} />
            <line x1={9.2} y1={16} x2={9.2} y2={20.5} stroke={c('#92400E', 'ink')} strokeWidth={1.5} />
            <circle cx={16} cy={6.8} r={2.4} fill={c('#FCD34D', 'light')} stroke={c('#92400E', 'ink')} strokeWidth={0.7} />
            <rect x={13.7} y={10.5} width={4.6} height={5.2} rx={1} fill={c('#2563EB', 'dark')} />
            <line x1={14.8} y1={15.7} x2={14.8} y2={20.5} stroke={c('#1E3A8A', 'ink')} strokeWidth={1.5} />
            <line x1={17.2} y1={15.7} x2={17.2} y2={20.5} stroke={c('#1E3A8A', 'ink')} strokeWidth={1.5} />
            <line x1={10.5} y1={13} x2={13.5} y2={13} stroke={c('#F59E0B', 'ink')} strokeWidth={1.2} />
          </g>
        );

      case 'uk-flag':
        return (
          <g>
            <rect x={3} y={5} width={18} height={14} rx={1.5} fill={c('#1D4ED8', 'dark')} stroke={c('#1E3A8A', 'ink')} strokeWidth={0.8} />
            <line x1={3.5} y1={5.5} x2={20.5} y2={18.5} stroke={c('#FFFFFF', 'paper')} strokeWidth={2.2} />
            <line x1={20.5} y1={5.5} x2={3.5} y2={18.5} stroke={c('#FFFFFF', 'paper')} strokeWidth={2.2} />
            <line x1={3.5} y1={5.5} x2={20.5} y2={18.5} stroke={c('#DC2626', 'mid')} strokeWidth={0.9} />
            <line x1={20.5} y1={5.5} x2={3.5} y2={18.5} stroke={c('#DC2626', 'mid')} strokeWidth={0.9} />
            <rect x={10.2} y={5} width={3.6} height={14} fill={c('#FFFFFF', 'paper')} />
            <rect x={3} y={10.2} width={18} height={3.6} fill={c('#FFFFFF', 'paper')} />
            <rect x={11} y={5} width={2} height={14} fill={c('#DC2626', 'ink')} />
            <rect x={3} y={11} width={18} height={2} fill={c('#DC2626', 'ink')} />
          </g>
        );

      case 'bridge':
        return (
          <g>
            <rect x={3} y={3.5} width={18} height={17} rx={2.5} fill={c('#1E293B', 'ink')} />
            <rect x={3} y={16.5} width={18} height={4} rx={1} fill={c('#1D4ED8', 'mid')} />
            <line x1={7.5} y1={6.5} x2={7.5} y2={17} stroke={c('#EF4444', 'paper')} strokeWidth={1.6} />
            <line x1={16.5} y1={6.5} x2={16.5} y2={17} stroke={c('#EF4444', 'paper')} strokeWidth={1.6} />
            <path d="M3.5 13Q7.5 7 12 13Q16.5 7 20.5 13" fill="none" stroke={c('#F87171', 'light')} strokeWidth={1.2} />
            <line x1={3.5} y1={14.5} x2={20.5} y2={14.5} stroke={c('#F97316', 'paper')} strokeWidth={1.5} />
          </g>
        );

      case 'down-arrow':
        return (
          <g>
            <rect x={3} y={3} width={18} height={18} rx={3.5} fill={c('#3B82F6', 'dark')} />
            <rect x={10.2} y={6.5} width={3.6} height={7} rx={0.6} fill={c('#FFFFFF', 'paper')} />
            <polygon points="7,12.5 17,12.5 12,18" fill={c('#FFFFFF', 'paper')} />
          </g>
        );

      case 'crane':
        return (
          <g>
            <rect x={5.5} y={18.5} width={6} height={2.2} fill={c('#475569', 'ink')} />
            <rect x={7.5} y={5} width={2.2} height={14} fill={c('#F59E0B', 'dark')} />
            <rect x={4} y={6} width={16.5} height={2.1} fill={c('#F59E0B', 'dark')} />
            <line x1={8.5} y1={5} x2={17.5} y2={6.5} stroke={c('#92400E', 'ink')} strokeWidth={0.9} />
            <line x1={17.5} y1={8} x2={17.5} y2={13.5} stroke={c('#475569', 'ink')} strokeWidth={1} />
            <rect x={15.2} y={13.5} width={4.6} height={3.5} rx={0.6} fill={c('#DC2626', 'mid')} />
          </g>
        );

      case 'tree':
        return (
          <g>
            <rect x={10.3} y={14.5} width={3.4} height={6.5} rx={0.8} fill={c('#92400E', 'ink')} />
            <circle cx={8.5} cy={11.5} r={4.6} fill={c('#16A34A', 'mid')} />
            <circle cx={15.5} cy={11.5} r={4.6} fill={c('#15803D', 'dark')} />
            <circle cx={12} cy={8} r={5} fill={c('#22C55E', 'mid')} stroke={c('#15803D', 'ink')} strokeWidth={0.7} />
          </g>
        );

      case 'dizzy':
        return (
          <g>
            <path d="M5 17C3.5 12 8.5 7 15.5 7.5C18.5 7.7 20.5 9.5 19.5 12" fill="none" stroke={c('#F59E0B', 'mid')} strokeWidth={1.6} />
            <polygon
              points="15.5,4.2 16.7,7.5 20.2,7.8 17.4,10 18.2,13.4 15.5,11.5 12.8,13.4 13.6,10 10.8,7.8 14.3,7.5"
              fill={c('#FACC15', 'dark')}
              stroke={c('#B45309', 'ink')}
              strokeWidth={0.7}
            />
          </g>
        );

      case 'bed':
        return (
          <g>
            <rect x={3.2} y={8} width={2.2} height={11.5} rx={0.6} fill={c('#78350F', 'ink')} />
            <rect x={18.6} y={12} width={2.2} height={7.5} rx={0.6} fill={c('#78350F', 'ink')} />
            <rect x={5.4} y={14.5} width={13.2} height={3} fill={c('#92400E', 'dark')} />
            <rect x={5.8} y={11.2} width={4.2} height={3.3} rx={1} fill={c('#FFFFFF', 'paper')} stroke={c('#CBD5E1', 'ink')} strokeWidth={0.7} />
            <path d="M10 11.4H18.4V14.8H10Z" fill={c('#3B82F6', 'mid')} />
          </g>
        );

      case 'zzz':
        return (
          <g>
            <text x={5} y={19.5} fill={c('#2563EB', 'mid')} fontFamily='"Helvetica", Arial, sans-serif' fontSize={7.5} fontWeight={700}>Z</text>
            <text x={10.5} y={14.5} fill={c('#1D4ED8', 'dark')} fontFamily='"Helvetica", Arial, sans-serif' fontSize={9.5} fontWeight={700}>Z</text>
            <text x={15.2} y={9.5} fill={c('#1E3A8A', 'ink')} fontFamily='"Helvetica", Arial, sans-serif' fontSize={11} fontWeight={700}>Z</text>
          </g>
        );

      case 'num-1':
      case 'num-2':
      case 'num-3':
      case 'num-5': {
        const digit = id.slice(4);
        return (
          <g>
            <rect x={3.2} y={3.2} width={17.6} height={17.6} rx={3.5} fill={c('#64748B', 'dark')} stroke={c('#334155', 'ink')} strokeWidth={0.8} />
            <text
              x={12}
              y={16.5}
              fill={c('#FFFFFF', 'paper')}
              fontFamily='"Helvetica", Arial, sans-serif'
              fontSize={13}
              fontWeight={700}
              textAnchor="middle"
            >
              {digit}
            </text>
          </g>
        );
      }

      case 'shoe':
        return (
          <g>
            <path
              d="M4 13.5V9.5L8.2 9.5L11.5 12.2C14.5 12.8 18.8 13.5 20.4 15.2C21 15.8 20.8 17.5 19.5 17.5H4V13.5Z"
              fill={c('#92400E', 'dark')}
              stroke={c('#451A03', 'ink')}
              strokeWidth={0.9}
            />
            <rect x={4} y={17.2} width={16.2} height={1.8} rx={0.6} fill={c('#451A03', 'ink')} />
            <line x1={9.8} y1={11.5} x2={11.6} y2={13} stroke={c('#FDE68A', 'paper')} strokeWidth={0.9} />
            <line x1={11.8} y1={12.4} x2={13.4} y2={13.8} stroke={c('#FDE68A', 'paper')} strokeWidth={0.9} />
          </g>
        );

      case 'lock':
        return (
          <g>
            <path d="M8 11V8C8 5.6 9.8 4 12 4C14.2 4 16 5.6 16 8V11" fill="none" stroke={c('#64748B', 'ink')} strokeWidth={2.2} />
            <rect x={5.5} y={10.5} width={13} height={10} rx={2} fill={c('#EAB308', 'mid')} stroke={c('#A16207', 'ink')} strokeWidth={0.9} />
            <circle cx={12} cy={14.8} r={1.4} fill={c('#422006', 'ink')} />
            <rect x={11.3} y={15.5} width={1.4} height={2.5} fill={c('#422006', 'ink')} />
          </g>
        );

      case 'moon':
        return (
          <path
            d="M15.8 4.2C10.5 4.2 6.8 8.2 6.8 12.8C6.8 17.5 10.7 20.4 15.8 19.8C12.5 18.2 11 15.4 11 12.2C11 8.8 12.6 5.8 15.8 4.2Z"
            fill={c('#FACC15', 'mid')}
            stroke={c('#CA8A04', 'ink')}
            strokeWidth={0.9}
          />
        );

      case 'violin':
        return (
          <g>
            <line x1={4.5} y1={19.5} x2={19.5} y2={4.5} stroke={c('#78350F', 'ink')} strokeWidth={1.1} />
            <path
              d="M9.5 11.2C7.4 11.8 6 14 7.5 16.5C9 19 11.8 18.2 13 16.2C14.2 14.2 15.2 13 13.8 11.4C12.4 9.8 11 10.6 9.5 11.2Z"
              fill={c('#B45309', 'dark')}
              stroke={c('#451A03', 'ink')}
              strokeWidth={0.8}
            />
            <line x1={13.5} y1={10.5} x2={18.5} y2={5.5} stroke={c('#451A03', 'ink')} strokeWidth={1.8} />
            <circle cx={19} cy={5} r={1.2} fill={c('#451A03', 'ink')} />
          </g>
        );

      case 'cat':
        return (
          <g>
            <polygon points="5.5,11 5.5,4.8 10.2,8" fill={c('#F59E0B', 'mid')} stroke={c('#B45309', 'ink')} strokeWidth={0.8} />
            <polygon points="18.5,11 18.5,4.8 13.8,8" fill={c('#F59E0B', 'mid')} stroke={c('#B45309', 'ink')} strokeWidth={0.8} />
            <ellipse cx={12} cy={13.5} rx={7.2} ry={6.2} fill={c('#FBBF24', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.9} />
            <circle cx={9.3} cy={12.8} r={1} fill={c('#1F2937', 'ink')} />
            <circle cx={14.7} cy={12.8} r={1} fill={c('#1F2937', 'ink')} />
            <polygon points="11,14.8 13,14.8 12,16" fill={c('#EC4899', 'ink')} />
            <line x1={4} y1={14.5} x2={7.5} y2={15} stroke={c('#78350F', 'ink')} strokeWidth={0.8} />
            <line x1={16.5} y1={15} x2={20} y2={14.5} stroke={c('#78350F', 'ink')} strokeWidth={0.8} />
          </g>
        );

      case 'dog':
        return (
          <g>
            <ellipse cx={5.5} cy={12} rx={2.5} ry={4.8} fill={c('#92400E', 'dark')} />
            <ellipse cx={18.5} cy={12} rx={2.5} ry={4.8} fill={c('#92400E', 'dark')} />
            <circle cx={12} cy={12.8} r={6.5} fill={c('#FEF3C7', 'paper')} stroke={c('#92400E', 'ink')} strokeWidth={0.9} />
            <circle cx={9.5} cy={12} r={1} fill={c('#1F2937', 'ink')} />
            <circle cx={14.5} cy={12} r={1} fill={c('#1F2937', 'ink')} />
            <ellipse cx={12} cy={14.5} rx={1.6} ry={1.1} fill={c('#1F2937', 'ink')} />
            <path d="M10.5 16.8Q12 18 13.5 16.8" fill="none" stroke={c('#92400E', 'ink')} strokeWidth={1} />
          </g>
        );

      case 'shark':
        return (
          <g>
            <polygon points="11.5,9.5 13.8,4.2 15.5,9.5" fill={c('#64748B', 'dark')} />
            <polygon points="18.2,13 21.8,9.5 21,16.5" fill={c('#64748B', 'dark')} />
            <path
              d="M3 14.5C5.2 10 11 8.8 18.8 12.2L18.5 14.8C13.5 17.5 6.8 17.5 3 14.5Z"
              fill={c('#94A3B8', 'mid')}
              stroke={c('#475569', 'ink')}
              strokeWidth={0.8}
            />
            <path d="M4.2 14.6C7.5 16.2 12 16.4 16 14.8L15.6 13.8C11.5 14.8 7.5 14.5 4.2 14.6Z" fill={c('#F8FAFC', 'paper')} />
            <circle cx={7.2} cy={12.4} r={0.8} fill={c('#0F172A', 'ink')} />
          </g>
        );

      case 'cap':
        return (
          <g>
            <path d="M5 14.5C5 9 8.2 6.5 12.5 6.5C16.8 6.5 19 9.5 19 14.5Z" fill={c('#2563EB', 'dark')} stroke={c('#1E3A8A', 'ink')} strokeWidth={0.8} />
            <path d="M4.2 14.5H19.5C21 14.5 21.5 16.8 19.2 17.2H5.5C4.2 17.2 3.8 15.8 4.2 14.5Z" fill={c('#1D4ED8', 'mid')} />
            <circle cx={12.5} cy={6.2} r={1} fill={c('#1E3A8A', 'ink')} />
          </g>
        );

      case 'woman':
        return (
          <g>
            <path d="M5.5 14C5.5 7.5 8 5 12 5C16 5 18.5 7.5 18.5 14V18.5H5.5Z" fill={c('#D97706', 'mid')} />
            <circle cx={12} cy={12.8} r={5.6} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <path d="M6.8 10.5C8.5 7.5 15.5 7.5 17.2 10.5C15 8.5 9 8.5 6.8 10.5Z" fill={c('#B45309', 'dark')} />
            <circle cx={10} cy={12.5} r={0.85} fill={c('#1F2937', 'ink')} />
            <circle cx={14} cy={12.5} r={0.85} fill={c('#1F2937', 'ink')} />
            <path d="M10.2 15.2Q12 16.5 13.8 15.2" fill="none" stroke={c('#DC2626', 'ink')} strokeWidth={1.1} />
          </g>
        );

      case 'man':
        return (
          <g>
            <circle cx={12} cy={13} r={6.2} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <path d="M6 11.2C6.2 6.8 8.8 5.2 12 5.2C15.2 5.2 17.8 6.8 18 11.2C16 9 8 9 6 11.2Z" fill={c('#78350F', 'ink')} />
            <circle cx={9.8} cy={12.8} r={0.85} fill={c('#1F2937', 'ink')} />
            <circle cx={14.2} cy={12.8} r={0.85} fill={c('#1F2937', 'ink')} />
            <path d="M10.2 15.8Q12 17 13.8 15.8" fill="none" stroke={c('#78350F', 'ink')} strokeWidth={1.1} />
          </g>
        );

      case 'grandma':
        return (
          <g>
            <circle cx={12} cy={5.2} r={2.5} fill={c('#CBD5E1', 'mid')} stroke={c('#64748B', 'ink')} strokeWidth={0.7} />
            <circle cx={12} cy={13.2} r={6.2} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <path d="M5.8 12.2C6 7.5 8.5 6.2 12 6.2C15.5 6.2 18 7.5 18.2 12.2C16.5 9.8 7.5 9.8 5.8 12.2Z" fill={c('#E2E8F0', 'light')} stroke={c('#94A3B8', 'ink')} strokeWidth={0.7} />
            <circle cx={9.6} cy={13.2} r={1.7} fill="none" stroke={c('#475569', 'ink')} strokeWidth={0.9} />
            <circle cx={14.4} cy={13.2} r={1.7} fill="none" stroke={c('#475569', 'ink')} strokeWidth={0.9} />
            <line x1={11.3} y1={13.2} x2={12.7} y2={13.2} stroke={c('#475569', 'ink')} strokeWidth={0.9} />
            <path d="M10.4 16.4Q12 17.5 13.6 16.4" fill="none" stroke={c('#92400E', 'ink')} strokeWidth={1} />
          </g>
        );

      case 'grandpa':
        return (
          <g>
            <circle cx={12} cy={13} r={6.4} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <path d="M5.6 12.2C5.8 9.2 7 8.4 7.8 9.2V12.2Z" fill={c('#CBD5E1', 'mid')} />
            <path d="M18.4 12.2C18.2 9.2 17 8.4 16.2 9.2V12.2Z" fill={c('#CBD5E1', 'mid')} />
            <circle cx={9.6} cy={12.6} r={1.6} fill="none" stroke={c('#475569', 'ink')} strokeWidth={0.9} />
            <circle cx={14.4} cy={12.6} r={1.6} fill="none" stroke={c('#475569', 'ink')} strokeWidth={0.9} />
            <line x1={11.2} y1={12.6} x2={12.8} y2={12.6} stroke={c('#475569', 'ink')} strokeWidth={0.9} />
            <path d="M9.2 16C10.5 15 13.5 15 14.8 16" fill="none" stroke={c('#94A3B8', 'ink')} strokeWidth={1.6} />
          </g>
        );

      case 'rain-cloud':
        return (
          <g>
            <path
              d="M6.8 14.2H17.6C19.5 14.2 20.8 12.8 20.8 11C20.8 9.3 19.4 8 17.8 8C17.3 5.5 15 4 12.5 4C10 4 8 5.6 7.5 7.8C5.5 8 4 9.5 4 11.4C4 13 5.2 14.2 6.8 14.2Z"
              fill={c('#CBD5E1', 'light')}
              stroke={c('#64748B', 'ink')}
              strokeWidth={0.9}
            />
            <line x1={8} y1={16.2} x2={7} y2={19.6} stroke={c('#0284C7', 'ink')} strokeWidth={1.4} />
            <line x1={12} y1={16.2} x2={11} y2={19.6} stroke={c('#0284C7', 'ink')} strokeWidth={1.4} />
            <line x1={16} y1={16.2} x2={15} y2={19.6} stroke={c('#0284C7', 'ink')} strokeWidth={1.4} />
          </g>
        );

      case 'umbrella':
        return (
          <g>
            <path d="M4 13.5C4.2 8 7.8 5.2 12 5.2C16.2 5.2 19.8 8 20 13.5Z" fill={c('#7C3AED', 'dark')} stroke={c('#4C1D95', 'ink')} strokeWidth={0.8} />
            <line x1={12} y1={4} x2={12} y2={18.5} stroke={c('#475569', 'ink')} strokeWidth={1.3} />
            <path d="M12 18.5C12 20 10.2 20.2 9.8 19" fill="none" stroke={c('#475569', 'ink')} strokeWidth={1.3} />
            <circle cx={6.5} cy={5} r={0.9} fill={c('#38BDF8', 'mid')} />
            <circle cx={17.5} cy={5.2} r={0.9} fill={c('#38BDF8', 'mid')} />
          </g>
        );

      case 'point-up':
        return (
          <g>
            <rect x={10.4} y={3.8} width={3} height={9.5} rx={1.4} fill={c('#FCD34D', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.8} />
            <rect x={7.5} y={11.5} width={9.2} height={8.5} rx={3.4} fill={c('#FCD34D', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.8} />
            <line x1={13.5} y1={11.8} x2={13.5} y2={15} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
          </g>
        );

      case 'prohibited':
        return (
          <g>
            <circle cx={12} cy={12} r={8.2} fill="none" stroke={c('#DC2626', 'ink')} strokeWidth={2.4} />
            <line x1={6.4} y1={6.4} x2={17.6} y2={17.6} stroke={c('#DC2626', 'ink')} strokeWidth={2.4} />
          </g>
        );

      case 'sun':
        return (
          <g>
            <circle cx={12} cy={12} r={5} fill={c('#FACC15', 'mid')} stroke={c('#D97706', 'ink')} strokeWidth={0.9} />
            <line x1={12} y1={3} x2={12} y2={5.5} stroke={c('#F59E0B', 'ink')} strokeWidth={1.6} />
            <line x1={12} y1={18.5} x2={12} y2={21} stroke={c('#F59E0B', 'ink')} strokeWidth={1.6} />
            <line x1={3} y1={12} x2={5.5} y2={12} stroke={c('#F59E0B', 'ink')} strokeWidth={1.6} />
            <line x1={18.5} y1={12} x2={21} y2={12} stroke={c('#F59E0B', 'ink')} strokeWidth={1.6} />
            <line x1={5.6} y1={5.6} x2={7.4} y2={7.4} stroke={c('#F59E0B', 'ink')} strokeWidth={1.5} />
            <line x1={16.6} y1={16.6} x2={18.4} y2={18.4} stroke={c('#F59E0B', 'ink')} strokeWidth={1.5} />
            <line x1={18.4} y1={5.6} x2={16.6} y2={7.4} stroke={c('#F59E0B', 'ink')} strokeWidth={1.5} />
            <line x1={7.4} y1={16.6} x2={5.6} y2={18.4} stroke={c('#F59E0B', 'ink')} strokeWidth={1.5} />
          </g>
        );

      case 'kid':
        return (
          <g>
            <circle cx={12} cy={12.8} r={6.5} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <path d="M5.6 11.4C6 6.8 8.6 5.4 12 5.4C15.4 5.4 18 6.8 18.4 11.4C15.8 8.6 8.2 8.6 5.6 11.4Z" fill={c('#D97706', 'dark')} />
            <circle cx={9.8} cy={12.6} r={0.9} fill={c('#1F2937', 'ink')} />
            <circle cx={14.2} cy={12.6} r={0.9} fill={c('#1F2937', 'ink')} />
            <path d="M10 15.6Q12 17.2 14 15.6" fill="none" stroke={c('#92400E', 'ink')} strokeWidth={1.1} />
          </g>
        );

      case 'basketball':
        return (
          <g>
            <circle cx={12} cy={12} r={8.6} fill={c('#EA580C', 'mid')} stroke={c('#7C2D12', 'ink')} strokeWidth={1} />
            <line x1={3.4} y1={12} x2={20.6} y2={12} stroke={c('#431407', 'ink')} strokeWidth={1} />
            <line x1={12} y1={3.4} x2={12} y2={20.6} stroke={c('#431407', 'ink')} strokeWidth={1} />
            <path d="M6.4 5.8C9 9 9 15 6.4 18.2" fill="none" stroke={c('#431407', 'ink')} strokeWidth={1} />
            <path d="M17.6 5.8C15 9 15 15 17.6 18.2" fill="none" stroke={c('#431407', 'ink')} strokeWidth={1} />
          </g>
        );

      case 'ring':
        return (
          <g>
            <circle cx={12} cy={14.2} r={5.8} fill="none" stroke={c('#94A3B8', 'ink')} strokeWidth={2.2} />
            <polygon points="9.2,7.2 12,4.2 14.8,7.2 12,10.2" fill={c('#38BDF8', 'light')} stroke={c('#0284C7', 'ink')} strokeWidth={0.9} />
          </g>
        );

      case 'rose':
        return (
          <g>
            <line x1={12} y1={12} x2={12} y2={21} stroke={c('#15803D', 'ink')} strokeWidth={1.6} />
            <path d="M12 16.5C14.5 16.2 16 14.8 16.5 13.5C14.5 13.5 13 14.5 12 16.5Z" fill={c('#16A34A', 'mid')} />
            <circle cx={12} cy={8.8} r={4.6} fill={c('#DC2626', 'dark')} stroke={c('#991B1B', 'ink')} strokeWidth={0.8} />
            <path d="M9.8 8.2C10.5 6.4 13.5 6.4 14.2 8.2C14.5 9.8 12.8 11 11.2 10.4" fill="none" stroke={c('#FCA5A5', 'paper')} strokeWidth={1} />
          </g>
        );

      case 'monkey':
        return (
          <g>
            <circle cx={5.4} cy={11.2} r={2.2} fill={c('#92400E', 'dark')} />
            <circle cx={18.6} cy={11.2} r={2.2} fill={c('#92400E', 'dark')} />
            <circle cx={12} cy={11.8} r={6.4} fill={c('#92400E', 'dark')} />
            <ellipse cx={12} cy={13.8} rx={4.8} ry={3.8} fill={c('#FDE68A', 'paper')} />
            <circle cx={9.8} cy={11.2} r={1} fill={c('#1F2937', 'ink')} />
            <circle cx={14.2} cy={11.2} r={1} fill={c('#1F2937', 'ink')} />
            <path d="M10 15.2Q12 16.5 14 15.2" fill="none" stroke={c('#78350F', 'ink')} strokeWidth={1} />
          </g>
        );

      case 'see-no-evil':
        return (
          <g>
            <circle cx={5.4} cy={11.2} r={2.2} fill={c('#92400E', 'dark')} />
            <circle cx={18.6} cy={11.2} r={2.2} fill={c('#92400E', 'dark')} />
            <circle cx={12} cy={11.8} r={6.4} fill={c('#92400E', 'dark')} />
            <ellipse cx={12} cy={14.4} rx={4.6} ry={3.4} fill={c('#FDE68A', 'paper')} />
            <ellipse cx={8.8} cy={12} rx={2.5} ry={3.2} fill={c('#B45309', 'mid')} stroke={c('#78350F', 'ink')} strokeWidth={0.7} />
            <ellipse cx={15.2} cy={12} rx={2.5} ry={3.2} fill={c('#B45309', 'mid')} stroke={c('#78350F', 'ink')} strokeWidth={0.7} />
            <path d="M10.4 16Q12 17 13.6 16" fill="none" stroke={c('#78350F', 'ink')} strokeWidth={1} />
          </g>
        );

      case 'shush':
        return (
          <g>
            <circle cx={12} cy={12} r={8.2} fill={c('#FACC15', 'light')} stroke={c('#CA8A04', 'ink')} strokeWidth={0.9} />
            <circle cx={9.2} cy={10.4} r={1} fill={c('#1F2937', 'ink')} />
            <circle cx={14.8} cy={10.4} r={1} fill={c('#1F2937', 'ink')} />
            <circle cx={12} cy={15.2} r={1.2} fill={c('#78350F', 'ink')} />
            <rect x={10.8} y={13.5} width={2.4} height={7.2} rx={1.1} fill={c('#FDE68A', 'paper')} stroke={c('#B45309', 'ink')} strokeWidth={0.8} />
          </g>
        );

      case 'bird':
        return (
          <g>
            <ellipse cx={12.8} cy={13.5} rx={5.6} ry={4.5} fill={c('#38BDF8', 'mid')} stroke={c('#0369A1', 'ink')} strokeWidth={0.8} />
            <circle cx={8.8} cy={9.8} r={3.5} fill={c('#38BDF8', 'mid')} stroke={c('#0369A1', 'ink')} strokeWidth={0.8} />
            <polygon points="5.4,9.6 3,10.6 5.6,11.4" fill={c('#F59E0B', 'dark')} />
            <circle cx={8.2} cy={9.3} r={0.8} fill={c('#0F172A', 'ink')} />
            <path d="M11.5 13.5C14 12.2 16.5 13.2 17.5 15.2C15 15.8 13 15.5 11.5 13.5Z" fill={c('#0284C7', 'dark')} />
          </g>
        );

      case 'gift':
        return (
          <g>
            <rect x={4.5} y={9.2} width={15} height={11} rx={1.5} fill={c('#FACC15', 'light')} stroke={c('#CA8A04', 'ink')} strokeWidth={0.8} />
            <rect x={3.8} y={7.5} width={16.4} height={3.2} rx={0.9} fill={c('#FDE047', 'paper')} stroke={c('#CA8A04', 'ink')} strokeWidth={0.8} />
            <rect x={10.6} y={7.5} width={2.8} height={12.7} fill={c('#DC2626', 'dark')} />
            <rect x={4.5} y={13.4} width={15} height={2.4} fill={c('#DC2626', 'dark')} />
            <ellipse cx={9.4} cy={6} rx={2.4} ry={1.5} fill="none" stroke={c('#DC2626', 'ink')} strokeWidth={1.3} />
            <ellipse cx={14.6} cy={6} rx={2.4} ry={1.5} fill="none" stroke={c('#DC2626', 'ink')} strokeWidth={1.3} />
          </g>
        );

      case 'boy':
        return (
          <g>
            <circle cx={12} cy={13} r={6.3} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <path d="M5.7 11.5C6.2 6.8 8.8 5.2 12 5.2C15.2 5.2 17.8 6.8 18.3 11.5C15.8 8.8 8.2 8.8 5.7 11.5Z" fill={c('#92400E', 'ink')} />
            <circle cx={9.8} cy={12.8} r={0.9} fill={c('#1F2937', 'ink')} />
            <circle cx={14.2} cy={12.8} r={0.9} fill={c('#1F2937', 'ink')} />
            <path d="M10 15.8Q12 17.2 14 15.8" fill="none" stroke={c('#92400E', 'ink')} strokeWidth={1.1} />
          </g>
        );

      case 'girl':
        return (
          <g>
            <circle cx={5.4} cy={11.5} r={2.3} fill={c('#D97706', 'dark')} />
            <circle cx={18.6} cy={11.5} r={2.3} fill={c('#D97706', 'dark')} />
            <circle cx={12} cy={12.8} r={6.2} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <path d="M5.8 11.4C6.4 6.8 8.8 5.4 12 5.4C15.2 5.4 17.6 6.8 18.2 11.4C15.8 8.8 8.2 8.8 5.8 11.4Z" fill={c('#D97706', 'dark')} />
            <circle cx={9.8} cy={12.6} r={0.9} fill={c('#1F2937', 'ink')} />
            <circle cx={14.2} cy={12.6} r={0.9} fill={c('#1F2937', 'ink')} />
            <path d="M10 15.6Q12 17 14 15.6" fill="none" stroke={c('#DC2626', 'ink')} strokeWidth={1.1} />
          </g>
        );

      case 'hill':
        return (
          <g>
            <polygon points="2.5,20 10.5,6 18.5,20" fill={c('#64748B', 'dark')} />
            <polygon points="8.5,20 15,9 21.5,20" fill={c('#16A34A', 'mid')} />
            <polygon points="8.1,10.2 10.5,6 12.9,10.2 11.4,9.6 10.5,10.8 9.6,9.6" fill={c('#FFFFFF', 'paper')} />
          </g>
        );

      case 'droplet':
        return (
          <g>
            <path
              d="M12 3.2C12 3.2 5.8 10.5 5.8 14.8C5.8 18.3 8.6 20.8 12 20.8C15.4 20.8 18.2 18.3 18.2 14.8C18.2 10.5 12 3.2 12 3.2Z"
              fill={c('#38BDF8', 'mid')}
              stroke={c('#0284C7', 'ink')}
              strokeWidth={0.9}
            />
            <ellipse cx={9.8} cy={14.6} rx={1.1} ry={2.2} fill={c('#E0F2FE', 'paper')} />
          </g>
        );

      case 'spider':
        return (
          <g>
            <line x1={5} y1={7} x2={19} y2={17} stroke={c('#1F2937', 'ink')} strokeWidth={1.1} />
            <line x1={19} y1={7} x2={5} y2={17} stroke={c('#1F2937', 'ink')} strokeWidth={1.1} />
            <line x1={3.5} y1={12} x2={20.5} y2={12} stroke={c('#1F2937', 'ink')} strokeWidth={1.1} />
            <line x1={6} y1={19} x2={18} y2={5} stroke={c('#1F2937', 'ink')} strokeWidth={1.1} />
            <circle cx={12} cy={13.8} r={4.2} fill={c('#111827', 'ink')} />
            <circle cx={12} cy={8.5} r={2.5} fill={c('#1F2937', 'ink')} />
            <circle cx={11} cy={7.8} r={0.6} fill={c('#EF4444', 'paper')} />
            <circle cx={13} cy={7.8} r={0.6} fill={c('#EF4444', 'paper')} />
          </g>
        );

      case 'heart':
        return (
          <path
            d="M12 20.2C12 20.2 3.8 14.8 3.8 9.4C3.8 6.4 6.1 4.4 8.7 4.4C10.3 4.4 11.4 5.2 12 6.3C12.6 5.2 13.7 4.4 15.3 4.4C17.9 4.4 20.2 6.4 20.2 9.4C20.2 14.8 12 20.2 12 20.2Z"
            fill={c('#EF4444', 'dark')}
            stroke={c('#B91C1C', 'ink')}
            strokeWidth={0.8}
          />
        );

      case 'school':
        return (
          <g>
            <rect x={4} y={10} width={16} height={10} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.8} />
            <polygon points="3,10.5 12,4.5 21,10.5" fill={c('#DC2626', 'dark')} />
            <rect x={10} y={14.5} width={4} height={5.5} fill={c('#92400E', 'ink')} />
            <circle cx={12} cy={11.8} r={1.6} fill={c('#FFFFFF', 'paper')} stroke={c('#475569', 'ink')} strokeWidth={0.7} />
            <rect x={5.8} y={13} width={2.4} height={2.8} fill={c('#93C5FD', 'paper')} />
            <rect x={15.8} y={13} width={2.4} height={2.8} fill={c('#93C5FD', 'paper')} />
          </g>
        );

      case 'bell':
        return (
          <g>
            <path d="M12 4.5C8.5 4.5 6.8 7.5 6.8 11.2L5 16.5H19L17.2 11.2C17.2 7.5 15.5 4.5 12 4.5Z" fill={c('#FACC15', 'mid')} stroke={c('#B45309', 'ink')} strokeWidth={0.9} />
            <circle cx={12} cy={18} r={2} fill={c('#D97706', 'ink')} />
          </g>
        );

      case 'boat':
        return (
          <g>
            <line x1={12} y1={4.5} x2={12} y2={14.5} stroke={c('#78350F', 'ink')} strokeWidth={1.3} />
            <polygon points="12.5,5 18.8,13.5 12.5,13.5" fill={c('#FFFFFF', 'paper')} stroke={c('#94A3B8', 'ink')} strokeWidth={0.8} />
            <polygon points="11.5,6.8 6.5,13.5 11.5,13.5" fill={c('#FCA5A5', 'light')} stroke={c('#DC2626', 'ink')} strokeWidth={0.7} />
            <path d="M4 15H20L17.8 19.2H6.2Z" fill={c('#B45309', 'dark')} />
          </g>
        );

      case 'wave':
        return (
          <g>
            <path d="M3 16.5C5.5 10 9.5 6 14 6.5C17 6.8 18 9 16 10.5C14.5 11.5 13 10.2 13.5 8.8C11.2 9.5 10.8 13.5 14 14.8C16.5 15.8 19 14.8 21 13.5V19H3Z" fill={c('#0284C7', 'dark')} />
            <path d="M14 6.5C15.5 6.5 16.8 7.2 17 8.4" fill="none" stroke={c('#E0F2FE', 'paper')} strokeWidth={1.3} />
          </g>
        );

      case 'mouse':
        return (
          <g>
            <circle cx={6.5} cy={7.8} r={3.4} fill={c('#94A3B8', 'mid')} stroke={c('#475569', 'ink')} strokeWidth={0.8} />
            <circle cx={17.5} cy={7.8} r={3.4} fill={c('#94A3B8', 'mid')} stroke={c('#475569', 'ink')} strokeWidth={0.8} />
            <circle cx={6.5} cy={7.8} r={1.8} fill={c('#F9A8D4', 'paper')} />
            <circle cx={17.5} cy={7.8} r={1.8} fill={c('#F9A8D4', 'paper')} />
            <ellipse cx={12} cy={13.8} rx={6.4} ry={5.4} fill={c('#CBD5E1', 'light')} stroke={c('#475569', 'ink')} strokeWidth={0.9} />
            <circle cx={9.8} cy={12.8} r={0.9} fill={c('#1F2937', 'ink')} />
            <circle cx={14.2} cy={12.8} r={0.9} fill={c('#1F2937', 'ink')} />
            <circle cx={12} cy={15.6} r={1.2} fill={c('#EC4899', 'ink')} />
          </g>
        );

      case 'clock':
        return (
          <g>
            <circle cx={12} cy={12} r={8.6} fill={c('#FFFFFF', 'paper')} stroke={c('#334155', 'ink')} strokeWidth={1.8} />
            <line x1={12} y1={12} x2={12} y2={6.8} stroke={c('#0F172A', 'ink')} strokeWidth={1.5} />
            <line x1={12} y1={12} x2={16} y2={13.5} stroke={c('#DC2626', 'mid')} strokeWidth={1.4} />
            <circle cx={12} cy={12} r={1.1} fill={c('#0F172A', 'ink')} />
          </g>
        );

      case 'sunglasses':
        return (
          <g>
            <rect x={3.2} y={9} width={7.6} height={5.8} rx={2} fill={c('#111827', 'ink')} />
            <rect x={13.2} y={9} width={7.6} height={5.8} rx={2} fill={c('#111827', 'ink')} />
            <line x1={10.8} y1={11} x2={13.2} y2={11} stroke={c('#111827', 'ink')} strokeWidth={1.8} />
            <line x1={5} y1={10.5} x2={7} y2={13} stroke={c('#94A3B8', 'paper')} strokeWidth={0.9} />
            <line x1={15} y1={10.5} x2={17} y2={13} stroke={c('#94A3B8', 'paper')} strokeWidth={0.9} />
          </g>
        );

      case 'scissors':
        return (
          <g>
            <line x1={8.5} y1={14.5} x2={19.5} y2={5.5} stroke={c('#64748B', 'ink')} strokeWidth={1.8} />
            <line x1={8.5} y1={9.5} x2={19.5} y2={18.5} stroke={c('#64748B', 'ink')} strokeWidth={1.8} />
            <circle cx={6.8} cy={8.2} r={2.6} fill="none" stroke={c('#DC2626', 'dark')} strokeWidth={1.8} />
            <circle cx={6.8} cy={15.8} r={2.6} fill="none" stroke={c('#DC2626', 'dark')} strokeWidth={1.8} />
          </g>
        );

      case 'question':
        return (
          <text
            x={12}
            y={18.8}
            fill={c('#DC2626', 'ink')}
            fontFamily='"Helvetica", Arial, sans-serif'
            fontSize={19}
            fontWeight={700}
            textAnchor="middle"
          >
            ?
          </text>
        );

      case 'house':
        return (
          <g>
            <rect x={5.5} y={11} width={13} height={9} fill={c('#FEF3C7', 'paper')} stroke={c('#92400E', 'ink')} strokeWidth={0.9} />
            <polygon points="3.5,11.5 12,4.5 20.5,11.5" fill={c('#DC2626', 'dark')} />
            <rect x={10.2} y={14.5} width={3.6} height={5.5} fill={c('#92400E', 'ink')} />
            <rect x={7} y={13} width={2.4} height={2.4} fill={c('#7DD3FC', 'light')} />
          </g>
        );

      case 'clap':
        return (
          <g>
            <path d="M6.5 15.5L9.5 7.5L12.5 9.5L9.8 17.5Z" fill={c('#FCD34D', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.8} />
            <path d="M10.5 16.5L14 8L17.5 10.5L13.5 19Z" fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.8} />
            <line x1={7} y1={5} x2={8.5} y2={6.8} stroke={c('#F59E0B', 'ink')} strokeWidth={1.2} />
            <line x1={12} y1={3.8} x2={12} y2={6} stroke={c('#F59E0B', 'ink')} strokeWidth={1.2} />
            <line x1={17} y1={5.5} x2={15.5} y2={7.2} stroke={c('#F59E0B', 'ink')} strokeWidth={1.2} />
          </g>
        );

      case 'cake':
        return (
          <g>
            <rect x={4.5} y={11.5} width={15} height={8.5} rx={1.6} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.8} />
            <path d="M4.5 13C6.5 14.5 8.5 11.8 10.5 13.5C12.5 15 14.5 11.8 16.5 13.5C18 14.5 19 13.5 19.5 13V11.5H4.5Z" fill={c('#F472B6', 'mid')} />
            <rect x={11.2} y={7.2} width={1.6} height={4.3} fill={c('#38BDF8', 'dark')} />
            <path d="M12 4C11 5.4 11.1 6.8 12 7.2C12.9 6.8 13 5.4 12 4Z" fill={c('#F97316', 'ink')} />
          </g>
        );

      case 'fire':
        return (
          <g>
            <path d="M12 3.2C14.8 7 18.5 10 18.5 14.2C18.5 18 15.6 20.6 12 20.6C8.4 20.6 5.5 18 5.5 14.2C5.5 10.6 8.2 8.2 9.2 6.8C9.6 8.5 10.8 9 11 7.2C11.2 5.4 11.5 4.2 12 3.2Z" fill={c('#EA580C', 'dark')} />
            <path d="M12 10.5C13.6 12.6 15.2 14 15.2 16.2C15.2 18.2 13.8 19.6 12 19.6C10.2 19.6 8.8 18.2 8.8 16.2C8.8 14 10.4 12.6 12 10.5Z" fill={c('#FACC15', 'paper')} />
          </g>
        );

      case 'ear':
        return (
          <g>
            <path d="M8.2 9.5C8.2 6 10.6 4.2 13.4 4.2C16.2 4.2 18 6.4 18 9.2C18 12.2 15.4 13.6 14.6 16.2C14.1 18 12.8 19.6 11 19.6C9.4 19.6 8.5 18.2 8.5 16.8" fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={1.3} />
            <path d="M10.8 9.2C11.2 7.8 13.8 7.5 14.4 9.5C14.8 11 13.2 12.2 12.4 13.4" fill="none" stroke={c('#B45309', 'ink')} strokeWidth={1.1} />
          </g>
        );

      case 'nose':
        return (
          <path
            d="M11.8 4.8C11.8 8.5 15.8 12.8 15.8 15.5C15.8 17.8 14 19.2 11.8 19.2C9.6 19.2 8.2 18 8.2 16.5C8.2 15 9.6 14.2 10.4 14.2"
            fill={c('#FDE68A', 'light')}
            stroke={c('#B45309', 'ink')}
            strokeWidth={1.3}
          />
        );

      case 'foot':
        return (
          <g>
            <ellipse cx={12} cy={14.5} rx={3.6} ry={5.4} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.9} />
            <circle cx={9.4} cy={7.2} r={1.3} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <circle cx={11.8} cy={6.8} r={1.1} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <circle cx={13.8} cy={7.4} r={1} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
            <circle cx={15.5} cy={8.6} r={0.9} fill={c('#FDE68A', 'light')} stroke={c('#B45309', 'ink')} strokeWidth={0.7} />
          </g>
        );

      case 'muffin':
        return (
          <g>
            <path d="M5.5 12.5C5.5 8.5 8.2 6.2 12 6.2C15.8 6.2 18.5 8.5 18.5 12.5Z" fill={c('#F472B6', 'mid')} stroke={c('#BE185D', 'ink')} strokeWidth={0.8} />
            <polygon points="6.5,12.5 17.5,12.5 15.8,19.8 8.2,19.8" fill={c('#D97706', 'dark')} stroke={c('#92400E', 'ink')} strokeWidth={0.8} />
            <circle cx={12} cy={5.6} r={1.4} fill={c('#DC2626', 'ink')} />
          </g>
        );

      case 'mitten':
        return (
          <g>
            <path d="M8 10.5C8 6.8 10 4.5 12.8 4.5C15.8 4.5 17.6 6.8 17.6 10.5V16.8H8V14.2L5.5 12.2C4.6 11.4 5 9.8 6.4 9.8L8 10.5Z" fill={c('#EF4444', 'dark')} stroke={c('#991B1B', 'ink')} strokeWidth={0.8} />
            <rect x={7.5} y={16.5} width={10.6} height={3} rx={1} fill={c('#FFFFFF', 'paper')} stroke={c('#94A3B8', 'ink')} strokeWidth={0.8} />
          </g>
        );

      case 'cry-face':
        return (
          <g>
            <circle cx={12} cy={12} r={8.2} fill={c('#FACC15', 'light')} stroke={c('#CA8A04', 'ink')} strokeWidth={0.9} />
            <circle cx={9.2} cy={10.8} r={1} fill={c('#1F2937', 'ink')} />
            <circle cx={14.8} cy={10.8} r={1} fill={c('#1F2937', 'ink')} />
            <path d="M9.4 16.4Q12 14.6 14.6 16.4" fill="none" stroke={c('#78350F', 'ink')} strokeWidth={1.2} />
            <path d="M16.2 12.6C16.2 12.6 14.8 14.6 14.8 15.6C14.8 16.4 15.4 17 16.2 17C17 17 17.6 16.4 17.6 15.6C17.6 14.6 16.2 12.6 16.2 12.6Z" fill={c('#38BDF8', 'ink')} />
          </g>
        );

      case 'pie':
        return (
          <g>
            <ellipse cx={12} cy={13.5} rx={8.5} ry={4.6} fill={c('#F59E0B', 'mid')} stroke={c('#92400E', 'ink')} strokeWidth={0.9} />
            <path d="M4.5 14.2L6.4 18.8H17.6L19.5 14.2Z" fill={c('#B45309', 'dark')} />
            <line x1={7} y1={11.5} x2={17} y2={15.2} stroke={c('#92400E', 'ink')} strokeWidth={0.9} />
            <line x1={17} y1={11.5} x2={7} y2={15.2} stroke={c('#92400E', 'ink')} strokeWidth={0.9} />
          </g>
        );

      case 'crown':
        return (
          <g>
            <polygon points="4,17.5 3.5,8.5 8.5,12.2 12,6.2 15.5,12.2 20.5,8.5 20,17.5" fill={c('#FACC15', 'mid')} stroke={c('#B45309', 'ink')} strokeWidth={0.9} />
            <circle cx={12} cy={14.5} r={1.2} fill={c('#DC2626', 'ink')} />
            <circle cx={7.5} cy={14.8} r={0.9} fill={c('#2563EB', 'ink')} />
            <circle cx={16.5} cy={14.8} r={0.9} fill={c('#2563EB', 'ink')} />
          </g>
        );

      case 'bowl':
        return (
          <g>
            <path d="M4 11.5H20C19.8 16.5 16.4 19.5 12 19.5C7.6 19.5 4.2 16.5 4 11.5Z" fill={c('#38BDF8', 'mid')} stroke={c('#0369A1', 'ink')} strokeWidth={0.9} />
            <ellipse cx={12} cy={11.5} rx={8} ry={1.8} fill={c('#E0F2FE', 'paper')} stroke={c('#0369A1', 'ink')} strokeWidth={0.8} />
            <line x1={15.5} y1={10.8} x2={19.5} y2={6} stroke={c('#94A3B8', 'ink')} strokeWidth={1.6} />
          </g>
        );

      case 'music-note':
        return (
          <g>
            <path d="M10 16.5V6.5L18.5 4.8V14.8" fill="none" stroke={c('#2563EB', 'ink')} strokeWidth={1.8} />
            <line x1={10} y1={9.2} x2={18.5} y2={7.5} stroke={c('#2563EB', 'ink')} strokeWidth={1.4} />
            <ellipse cx={8.2} cy={17} rx={2.5} ry={1.9} fill={c('#2563EB', 'dark')} />
            <ellipse cx={16.7} cy={15.2} rx={2.5} ry={1.9} fill={c('#2563EB', 'dark')} />
          </g>
        );
    }
  };

  return (
    <g transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${(size / 24).toFixed(4)})`}>
      {renderGlyph()}
    </g>
  );
}
