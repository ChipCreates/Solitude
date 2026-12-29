import React from 'react';
import { assetUrl } from "../utils/assetUrl";

export interface CardWidgetProps {
  id: number;
  rank: number;
  suit: number;
  faceUp: boolean;
  width: number;
  height: number;
  theme: any;
  overlayIntensity: number;
  cardBackPattern: string;
  cardBackColor: string;
  isSelected: boolean;
  isHint: boolean;
  hideShadow?: boolean;
}

export const getBackPatternCss = (pattern: string) => {
  switch (pattern) {
    case 'bicycle': return `url(${assetUrl("assets/cards/back_bicycle.png")})`;
    case 'filigree': return `url(${assetUrl("assets/cards/back_filigree.png")})`;
    case 'botanical': return `url(${assetUrl("assets/cards/back_botanical.png")})`;
    case 'mystic': return `url(${assetUrl("assets/cards/back_mystic.png")})`;
    case 'dragon': return `url(${assetUrl("assets/cards/card_back_dragon_1787130558476.png")})`;
    case 'celestial': return `url(${assetUrl("assets/cards/card_back_celestial_1787130567064.png")})`;
    case 'grey_harbor': return `url(${assetUrl("assets/cards/back_grey_harbor.png")})`;
    case 'crosshatch':
      return `linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%, rgba(255,255,255,0.1)), linear-gradient(-45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%, rgba(255,255,255,0.1))`;
    case 'dots':
      return `radial-gradient(circle, rgba(255,255,255,0.15) 15%, transparent 16%), radial-gradient(circle, rgba(255,255,255,0.15) 15%, transparent 16%)`;
    case 'waves':
      return `repeating-radial-gradient(circle at 0 0, transparent 0, rgba(255,255,255,0.05) 10px, transparent 11px, rgba(255,255,255,0.05) 12px, transparent 20px)`;
    case 'diamond':
    default:
      return `repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 10px, transparent 10px, transparent 20px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 10px, transparent 10px, transparent 20px)`;
  }
};

export const getBackPatternSize = (pattern: string) => {
  switch (pattern) {
    case 'bicycle':
    case 'filigree':
    case 'botanical':
    case 'mystic':
    case 'dragon':
    case 'celestial':
    case 'grey_harbor': return '100% 100%';
    case 'crosshatch': return '20px 20px';
    case 'dots': return '20px 20px';
    case 'waves': return '40px 40px';
    case 'diamond':
    default: return 'auto';
  }
};

export const getBackPatternPosition = (pattern: string) => {
  switch (pattern) {
    case 'bicycle':
    case 'filigree':
    case 'botanical':
    case 'mystic':
    case 'dragon':
    case 'celestial':
    case 'grey_harbor': return 'center';
    case 'dots': return '0 0, 10px 10px';
    case 'crosshatch': return '0 0, 10px 10px';
    default: return '0 0';
  }
};

export interface CompactCardMetrics {
  rankFontSize: number;
  cornerPipSize: number;
  centerPipSize: number;
  insetTop: number;
  insetSide: number;
}

export const getCompactCardMetrics = (
  width: number,
  height: number,
  rank: number
): CompactCardMetrics => {
  const rankFontSize = Math.round(Math.max(11, Math.min(20, width * 0.34)));
  const cornerPipSize = Math.round(Math.max(9, Math.min(16, width * 0.27)));
  const centerPipSize =
    rank === 1
      ? Math.round(Math.min(width * 0.56, height * 0.42))
      : Math.round(Math.min(width * 0.48, height * 0.36));
  const insetTop = Math.max(2, Math.round(height * 0.04));
  const insetSide = Math.max(3, Math.round(width * 0.07));
  return { rankFontSize, cornerPipSize, centerPipSize, insetTop, insetSide };
};

const SuitPip: React.FC<{ suit: number; size: number; color: string; style?: React.CSSProperties }> = ({
  suit,
  size,
  color,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    aria-hidden="true"
    style={{ display: 'block', flexShrink: 0, userSelect: 'none', ...style }}
  >
    {suit === 0 && (
      <path d="M12 21.5 C12 21.5 3 15.2 3 8.8 C3 5.5 5.5 3 8.5 3 C10.3 3 11.4 4.1 12 5.3 C12.6 4.1 13.7 3 15.5 3 C18.5 3 21 5.5 21 8.8 C21 15.2 12 21.5 12 21.5 Z" />
    )}
    {suit === 1 && <path d="M12 2 L20 12 L12 22 L4 12 Z" />}
    {suit === 2 && (
      <>
        <circle cx="12" cy="7.2" r="4.1" />
        <circle cx="7.4" cy="13.2" r="4.1" />
        <circle cx="16.6" cy="13.2" r="4.1" />
        <path d="M11 13 C11 16.5 10.2 19.5 8.5 21.5 L15.5 21.5 C13.8 19.5 13 16.5 13 13 Z" />
      </>
    )}
    {suit === 3 && (
      <path d="M12 2 C12 2 3.5 9.2 3.5 14.2 C3.5 17 5.7 18.8 8.2 18.8 C9.8 18.8 11 17.9 11.5 16.8 C11.4 18.6 10.5 20.3 8.8 21.8 L15.2 21.8 C13.5 20.3 12.6 18.6 12.5 16.8 C13 17.9 14.2 18.8 15.8 18.8 C18.3 18.8 20.5 17 20.5 14.2 C20.5 9.2 12 2 12 2 Z" />
    )}
  </svg>
);

const getDesktopPipSize = (rank: number, height: number): number => {
  if (rank === 1) return Math.max(30, height * 0.42);
  if (rank <= 3) return Math.max(16, Math.min(32, height * 0.24));
  if (rank <= 6) return Math.max(14, Math.min(24, height * 0.19));
  return Math.max(11, Math.min(19, height * 0.15));
};

const getDesktopPipPositions = (rank: number): { x: number; y: number; invert?: boolean }[] => {
  switch (rank) {
    case 1:
      return [{ x: 50, y: 50 }];
    case 2:
      return [
        { x: 50, y: 18 },
        { x: 50, y: 82, invert: true },
      ];
    case 3:
      return [
        { x: 50, y: 18 },
        { x: 50, y: 50 },
        { x: 50, y: 82, invert: true },
      ];
    case 4:
      return [
        { x: 25, y: 18 },
        { x: 75, y: 18 },
        { x: 25, y: 82, invert: true },
        { x: 75, y: 82, invert: true },
      ];
    case 5:
      return [
        { x: 25, y: 18 },
        { x: 75, y: 18 },
        { x: 50, y: 50 },
        { x: 25, y: 82, invert: true },
        { x: 75, y: 82, invert: true },
      ];
    case 6:
      return [
        { x: 25, y: 18 },
        { x: 75, y: 18 },
        { x: 25, y: 50 },
        { x: 75, y: 50 },
        { x: 25, y: 82, invert: true },
        { x: 75, y: 82, invert: true },
      ];
    case 7:
      return [
        { x: 25, y: 18 },
        { x: 75, y: 18 },
        { x: 50, y: 34 },
        { x: 25, y: 50 },
        { x: 75, y: 50 },
        { x: 25, y: 82, invert: true },
        { x: 75, y: 82, invert: true },
      ];
    case 8:
      return [
        { x: 25, y: 18 },
        { x: 75, y: 18 },
        { x: 50, y: 34 },
        { x: 25, y: 50 },
        { x: 75, y: 50 },
        { x: 50, y: 66, invert: true },
        { x: 25, y: 82, invert: true },
        { x: 75, y: 82, invert: true },
      ];
    case 9:
      return [
        { x: 22, y: 18 },
        { x: 50, y: 18 },
        { x: 78, y: 18 },
        { x: 22, y: 50 },
        { x: 50, y: 50 },
        { x: 78, y: 50 },
        { x: 22, y: 82, invert: true },
        { x: 50, y: 82, invert: true },
        { x: 78, y: 82, invert: true },
      ];
    case 10:
      return [
        { x: 22, y: 16 },
        { x: 78, y: 16 },
        { x: 50, y: 28 },
        { x: 22, y: 40 },
        { x: 78, y: 40 },
        { x: 22, y: 64, invert: true },
        { x: 78, y: 64, invert: true },
        { x: 50, y: 76, invert: true },
        { x: 22, y: 88, invert: true },
        { x: 78, y: 88, invert: true },
      ];
    default:
      return [];
  }
};

const CardWidgetComponent: React.FC<CardWidgetProps> = ({
  id, rank, suit, faceUp, width, height, theme, overlayIntensity, cardBackPattern, cardBackColor, isSelected, isHint, hideShadow
}) => {
  const isRed = suit === 0 || suit === 1;
  const suitColor = isRed ? "#e00000" : "#000000";
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const rankStr = ranks[rank - 1];
  const compact = width < 80;
  const compactMetrics = compact ? getCompactCardMetrics(width, height, rank) : null;

  const isFaceCard = rank >= 11;
  let faceAsset = '';
  if (rank === 11) faceAsset = 'jack.svg';
  if (rank === 12) faceAsset = 'queen.svg';
  if (rank === 13) faceAsset = 'king.svg';
  if (rank === 1 && suit === 3) faceAsset = 'spade.svg';

  // Gloss gradient
  const glossGradient = "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.05) 50%, rgba(0,0,0,0.05) 51%, rgba(0,0,0,0.15) 100%)";

  const desktopCornerRankSize = Math.max(11, Math.min(16, height * 0.14));
  const desktopCornerPipSize = Math.round(Math.max(10, Math.min(14, height * 0.12)));

  return (
    <div 
      id={`card-wrapper-${id}`}
      style={{
        position: 'absolute',
        width,
        height,
        left: 0,
        top: 0,
        pointerEvents: 'none',
        willChange: 'transform',
        // Cards are sized in px relative to the card itself; stop iOS
        // large-font (Dynamic Type) inflation from blowing up rank/pips.
        // UI text outside cards still honors the system font size.
        WebkitTextSizeAdjust: '100%',
        textSizeAdjust: '100%'
      }}
    >
      <div 
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
          transform: faceUp ? 'rotateY(0deg)' : 'rotateY(180deg)'
        }}
      >
        {/* FRONT */}
        <div 
          style={{
            position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
            backgroundColor: isSelected ? '#fffde7' : '#ffffff',
            borderRadius: '8px',
            border: (isSelected || isHint) ? `3px solid #ffd700` : `1px solid rgba(0,0,0,0.15)`,
            boxShadow: (isSelected || isHint) ? `0 0 12px ${theme.accentColor || '#ffd700'}` : (hideShadow ? 'none' : '0 2px 8px rgba(0,0,0,0.3)'),
            overflow: 'hidden'
          }}
        >
          {/* Card Content */}
          <div style={{ position: 'absolute', width: '100%', height: '100%', padding: compact ? 0 : '2px' }}>
            {compact && compactMetrics ? (
              // Mobile / compact layout:
              // Rank on top-left, crisp SVG suit pip on top-right, and a cleanly proportioned
              // centered pip or court illustration in the lower body so nothing overlaps the index.
              <div style={{ position: 'relative', width: '100%', height: '100%', color: suitColor }}>
                <div style={{
                  position: 'absolute',
                  top: compactMetrics.insetTop,
                  left: compactMetrics.insetSide,
                  fontWeight: 900,
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: compactMetrics.rankFontSize,
                  letterSpacing: rank === 10 ? '-0.07em' : undefined,
                  lineHeight: 1,
                  userSelect: 'none',
                }}>
                  {rankStr}
                </div>
                <div style={{
                  position: 'absolute',
                  top: compactMetrics.insetTop + Math.max(0, Math.round((compactMetrics.rankFontSize - compactMetrics.cornerPipSize) / 2)),
                  right: compactMetrics.insetSide,
                }}>
                  <SuitPip suit={suit} size={compactMetrics.cornerPipSize} color={suitColor} />
                </div>

                {isFaceCard ? (
                  <div style={{ position: 'absolute', left: '4%', right: '4%', top: '28%', bottom: '2%' }}>
                    {/* Source art faces left; mirrored so it faces into the card. */}
                    <img src={assetUrl(`assets/cards/${faceAsset}`)} alt={rankStr} style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom', transform: 'scaleX(-1)' }} />
                  </div>
                ) : (
                  <div style={{ position: 'absolute', left: '10%', right: '10%', top: '32%', bottom: '8%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <SuitPip suit={suit} size={compactMetrics.centerPipSize} color={suitColor} />
                  </div>
                )}
              </div>
            ) : (
              // Full Desktop Cards Suite:
              // Smaller corner ranks + authentic multi-pip grid layouts (e.g. 3x3 for 9, 1 column of 2 for 2, etc.)
              <div style={{ position: 'relative', width: '100%', height: '100%', color: suitColor }}>
                {/* Top-left corner index */}
                <div style={{ position: 'absolute', top: 4, left: 5, color: suitColor, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, lineHeight: 1 }}>
                  <div style={{ fontSize: `${desktopCornerRankSize}px`, fontWeight: 800, fontFamily: 'Manrope, sans-serif' }}>{rankStr}</div>
                  <SuitPip suit={suit} size={desktopCornerPipSize} color={suitColor} />
                </div>

                {/* Bottom-right corner index (inverted) */}
                <div style={{ position: 'absolute', bottom: 4, right: 5, color: suitColor, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, lineHeight: 1, transform: 'rotate(180deg)' }}>
                  <div style={{ fontSize: `${desktopCornerRankSize}px`, fontWeight: 800, fontFamily: 'Manrope, sans-serif' }}>{rankStr}</div>
                  <SuitPip suit={suit} size={desktopCornerPipSize} color={suitColor} />
                </div>

                {/* Center area for pips or court illustration */}
                <div style={{ position: 'absolute', top: '12%', bottom: '12%', left: '20%', right: '20%' }}>
                  {(isFaceCard || (rank === 1 && suit === 3)) ? (
                    <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <img src={assetUrl(`assets/cards/${faceAsset}`)} alt={rankStr} style={{ width: '100%', height: '100%', objectFit: 'contain', transform: 'scaleX(-1)' }} />
                    </div>
                  ) : rank === 1 ? (
                    <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <SuitPip suit={suit} size={Math.round(getDesktopPipSize(1, height))} color={suitColor} />
                    </div>
                  ) : (
                    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                      {getDesktopPipPositions(rank).map((pos, idx) => (
                        <SuitPip
                          key={idx}
                          suit={suit}
                          size={Math.round(getDesktopPipSize(rank, height))}
                          color={suitColor}
                          style={{
                            position: 'absolute',
                            left: `${pos.x}%`,
                            top: `${pos.y}%`,
                            transform: `translate(-50%, -50%) ${pos.invert ? 'rotate(180deg)' : ''}`,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Gloss Overlay */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: glossGradient, pointerEvents: 'none' }} />

          {/* Theme Tint Overlay */}
          {overlayIntensity > 0 && theme.cardFaceOverlay && (
            <div style={{ 
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
              backgroundColor: theme.cardFaceOverlay, 
              opacity: overlayIntensity, 
              mixBlendMode: 'multiply',
              pointerEvents: 'none' 
            }} />
          )}
        </div>

        {/* BACK */}
        <div 
          style={{
            position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            backgroundColor: cardBackColor,
            backgroundImage: getBackPatternCss(cardBackPattern),
            backgroundSize: getBackPatternSize(cardBackPattern),
            backgroundPosition: getBackPatternPosition(cardBackPattern),
            borderRadius: '8px',
            border: (isSelected || isHint) ? `2.5px solid #ffd700` : `1px solid ${theme.accentColor || 'rgba(255,255,255,0.2)'}`,
            boxShadow: (isSelected || isHint) ? `0 0 12px ${theme.accentColor || '#ffd700'}` : (hideShadow ? 'none' : '0 2px 8px rgba(0,0,0,0.3)'),
            overflow: 'hidden'
          }}
        >
        </div>
      </div>
    </div>
  );
};

// All props are primitives except `theme`, which is always one of the
// module-level THEME_PRESETS entries (a stable reference per themeId, not a
// fresh object per render) — so React.memo's default shallow comparison is
// exactly the right check, correctly skipping re-render for the ~50 cards
// that didn't change on any given move instead of re-running each card's
// full front/back JSX tree.
export const CardWidget = React.memo(CardWidgetComponent);
