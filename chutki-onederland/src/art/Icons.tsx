/* =============================================================================
 * art/Icons.tsx — original procedural SVG icons (no external assets).
 * ========================================================================== */

import type { CSSProperties } from 'react';

interface IconProps {
  size?: number | string;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

export function StarIcon({ size = 40, className, style, title }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      style={style}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id="starG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF3B8" />
          <stop offset="55%" stopColor="#F6D36B" />
          <stop offset="100%" stopColor="#D8A62E" />
        </linearGradient>
      </defs>
      <path
        d="M32 4 L39.5 23.5 L60 25.5 L44.5 39 L49 59 L32 48.5 L15 59 L19.5 39 L4 25.5 L24.5 23.5 Z"
        fill="url(#starG)"
        stroke="#A97C1C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <ellipse cx="25" cy="22" rx="5" ry="7" fill="rgba(255,255,255,0.55)" transform="rotate(-18 25 22)" />
    </svg>
  );
}

export function HeartIcon({ size = 40, className, style, title }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      style={style}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id="heartG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB6C9" />
          <stop offset="100%" stopColor="#D96A8D" />
        </linearGradient>
      </defs>
      <path
        d="M32 56 C 12 40, 4 30, 8 18 C 11 8, 23 6, 32 16 C 41 6, 53 8, 56 18 C 60 30, 52 40, 32 56 Z"
        fill="url(#heartG)"
        stroke="#B44B70"
        strokeWidth="2"
      />
      <ellipse cx="21" cy="20" rx="6" ry="8" fill="rgba(255,255,255,0.5)" transform="rotate(-24 21 20)" />
    </svg>
  );
}

export function ButterflyIcon({ size = 48, className, style, title }: IconProps) {
  return (
    <svg
      viewBox="0 0 80 64"
      width={size}
      height={typeof size === 'number' ? (size * 64) / 80 : size}
      className={className}
      style={style}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id="bfL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8DDFF" />
          <stop offset="100%" stopColor="#AB8BE0" />
        </linearGradient>
        <linearGradient id="bfR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD9E3" />
          <stop offset="100%" stopColor="#F48FB1" />
        </linearGradient>
      </defs>
      <g className="bf-wing">
        <path d="M40 32 C 22 8, 4 10, 8 26 C 10 36, 24 38, 40 32 Z" fill="url(#bfL)" stroke="#7C5BBF" strokeWidth="1.6" />
        <path d="M40 32 C 22 52, 6 54, 8 42 C 10 34, 24 34, 40 32 Z" fill="url(#bfL)" stroke="#7C5BBF" strokeWidth="1.6" />
      </g>
      <g className="bf-wing">
        <path d="M40 32 C 58 8, 76 10, 72 26 C 70 36, 56 38, 40 32 Z" fill="url(#bfR)" stroke="#B44B70" strokeWidth="1.6" />
        <path d="M40 32 C 58 52, 74 54, 72 42 C 70 34, 56 34, 40 32 Z" fill="url(#bfR)" stroke="#B44B70" strokeWidth="1.6" />
      </g>
      <ellipse cx="40" cy="33" rx="3.4" ry="11" fill="#6B4A70" />
      <path d="M38 23 Q 34 15 30 13" stroke="#6B4A70" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M42 23 Q 46 15 50 13" stroke="#6B4A70" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function FlowerIcon({ size = 52, className, style, bloomed = true, title }: IconProps & { bloomed?: boolean }) {
  const petals = [0, 60, 120, 180, 240, 300];
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      style={style}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g className="petal">
        {petals.map((deg) => (
          <ellipse
            key={deg}
            cx="32"
            cy="16"
            rx="10"
            ry="14"
            fill={bloomed ? '#FFD9E3' : '#F8C6D6'}
            stroke="#E68BA8"
            strokeWidth="1.5"
            transform={`rotate(${deg} 32 32)`}
          />
        ))}
        <circle cx="32" cy="32" r="9" fill="#F6D36B" stroke="#D8A62E" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

export function BalloonSvg({ size = 90, color = '#F48FB1', className, style }: IconProps & { color?: string }) {
  return (
    <svg
      viewBox="0 0 80 120"
      width={size}
      height={typeof size === 'number' ? size * 1.5 : size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`bg-${color.replace('#', '')}`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="35%" stopColor={color} />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
      </defs>
      <path
        d="M40 6 C 16 6, 6 26, 6 46 C 6 68, 22 84, 40 92 C 58 84, 74 68, 74 46 C 74 26, 64 6, 40 6 Z"
        fill={`url(#bg-${color.replace('#', '')})`}
        stroke="rgba(74,44,77,0.28)"
        strokeWidth="2"
      />
      <path d="M34 92 L40 100 L46 92 Z" fill={color} stroke="rgba(74,44,77,0.28)" strokeWidth="1.4" />
      <path d="M40 100 Q 34 108 40 116 Q 46 108 40 100" stroke="rgba(74,44,77,0.4)" strokeWidth="1.6" fill="none" />
      <ellipse cx="26" cy="28" rx="8" ry="12" fill="rgba(255,255,255,0.5)" transform="rotate(-24 26 28)" />
    </svg>
  );
}

export function BubbleSvg({ size = 56, className, style }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id="bubG" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
          <stop offset="60%" stopColor="rgba(217,237,255,0.55)" />
          <stop offset="100%" stopColor="rgba(175,214,255,0.35)" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="27" fill="url(#bubG)" stroke="rgba(127,182,232,0.9)" strokeWidth="2" />
      <ellipse cx="22" cy="21" rx="7" ry="10" fill="rgba(255,255,255,0.75)" transform="rotate(-28 22 21)" />
    </svg>
  );
}

export function BellIcon({ size = 64, className, style, title }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      style={style}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id="bellG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE9A8" />
          <stop offset="55%" stopColor="#F6D36B" />
          <stop offset="100%" stopColor="#C9962A" />
        </linearGradient>
      </defs>
      <path
        d="M32 8 C 20 8, 16 18, 16 30 C 16 40, 12 44, 10 48 L 54 48 C 52 44, 48 40, 48 30 C 48 18, 44 8, 32 8 Z"
        fill="url(#bellG)"
        stroke="#A97C1C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="28" y="4" width="8" height="7" rx="3" fill="#C9962A" stroke="#A97C1C" strokeWidth="1.6" />
      <circle cx="32" cy="54" r="5.5" fill="#C9962A" stroke="#A97C1C" strokeWidth="1.8" />
      <path d="M22 22 Q 24 14 32 13" stroke="rgba(255,255,255,0.65)" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SparkleIcon({ size = 30, className, style }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path
        d="M20 2 L23 15 L36 20 L23 25 L20 38 L17 25 L4 20 L17 15 Z"
        fill="#F6D36B"
        stroke="#D8A62E"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function CloudSvg({ size = 120, className, style }: IconProps) {
  return (
    <svg
      viewBox="0 0 160 80"
      width={size}
      height={typeof size === 'number' ? size / 2 : size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g fill="#ffffff" stroke="rgba(122,90,120,0.14)" strokeWidth="2">
        <ellipse cx="52" cy="48" rx="36" ry="22" />
        <ellipse cx="92" cy="42" rx="32" ry="24" />
        <ellipse cx="122" cy="52" rx="26" ry="18" />
        <ellipse cx="72" cy="30" rx="24" ry="18" />
      </g>
    </svg>
  );
}

/** Small procedural cake-slice emoji-free icon for station buttons. */
export function CakeIcon({ size = 42, className, style }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} style={style} aria-hidden="true">
      <rect x="10" y="30" width="44" height="24" rx="7" fill="#FFD9E3" stroke="#D96A8D" strokeWidth="2" />
      <path d="M10 38 Q 17 44 24 38 Q 31 44 38 38 Q 45 44 54 38" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <rect x="29" y="14" width="6" height="14" rx="3" fill="#F6D36B" stroke="#C9962A" strokeWidth="1.6" />
      <path d="M32 6 Q 37 10 32 14 Q 27 10 32 6" fill="#F5A868" stroke="#D87E2B" strokeWidth="1.2" />
    </svg>
  );
}

export function GiftIcon({ size = 42, className, style }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} style={style} aria-hidden="true">
      <rect x="10" y="26" width="44" height="28" rx="6" fill="#F48FB1" stroke="#B44B70" strokeWidth="2" />
      <rect x="6" y="18" width="52" height="12" rx="5" fill="#F6D36B" stroke="#C9962A" strokeWidth="2" />
      <rect x="28" y="18" width="8" height="36" fill="#F6D36B" stroke="#C9962A" strokeWidth="1.4" />
      <path d="M32 18 C 24 8, 16 12, 20 18" fill="none" stroke="#C9962A" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 18 C 40 8, 48 12, 44 18" fill="none" stroke="#C9962A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function HouseIcon({ size = 42, className, style }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path d="M32 8 L58 30 L52 30 L52 54 L12 54 L12 30 L6 30 Z" fill="#FFE1C9" stroke="#C98A4B" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="26" y="38" width="12" height="16" rx="3" fill="#AB8BE0" stroke="#7C5BBF" strokeWidth="1.6" />
      <circle cx="32" cy="24" r="5" fill="#F6D36B" stroke="#C9962A" strokeWidth="1.6" />
    </svg>
  );
}

export function ChevronIcon({ size = 30, dir = 'right', className, style }: IconProps & { dir?: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      style={{ ...style, transform: dir === 'left' ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <path
        d="M14 8 L28 20 L14 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Strawberry decoration for the cake. */
export function StrawberryIcon({ size = 40, className, style }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path d="M24 42 C 12 34, 8 24, 12 18 C 17 11, 31 11, 36 18 C 40 24, 36 34, 24 42 Z" fill="#E8574F" stroke="#B23A33" strokeWidth="1.8" />
      <path d="M18 12 L24 18 L30 12 L27 8 L24 11 L21 8 Z" fill="#6FCF9C" stroke="#3F9E73" strokeWidth="1.4" />
      <g fill="#FFE9A8">
        <circle cx="19" cy="24" r="1.5" /><circle cx="27" cy="22" r="1.5" />
        <circle cx="23" cy="30" r="1.5" /><circle cx="30" cy="28" r="1.5" />
        <circle cx="17" cy="31" r="1.5" />
      </g>
    </svg>
  );
}

export function CherryIcon({ size = 40, className, style }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path d="M18 26 C 20 14, 28 10, 32 8" stroke="#3F9E73" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M30 26 C 30 16, 30 12, 32 8" stroke="#3F9E73" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="16" cy="33" r="9" fill="#E8574F" stroke="#B23A33" strokeWidth="1.8" />
      <circle cx="32" cy="33" r="9" fill="#D94A44" stroke="#B23A33" strokeWidth="1.8" />
      <ellipse cx="13" cy="30" rx="3" ry="2" fill="rgba(255,255,255,0.6)" />
    </svg>
  );
}

export function LogoBadge({ size = 42 }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#F6D36B" stroke="#C9962A" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="23" fill="#FFE1C9" />
      <text x="32" y="43" textAnchor="middle" fontSize="30" fontWeight="900" fill="#B44B70" fontFamily="Georgia, serif">
        1
      </text>
    </svg>
  );
}
