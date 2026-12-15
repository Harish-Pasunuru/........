/* =============================================================================
 * art/Scenery.tsx — castle, train and rainbow scenery (original SVG).
 * ========================================================================== */

export function CastleSvg({ size = 220 }: { size?: number | string }) {
  return (
    <svg viewBox="0 0 260 200" width={size} aria-hidden="true">
      <defs>
        <linearGradient id="castleWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE9F0" />
          <stop offset="100%" stopColor="#F4B8CC" />
        </linearGradient>
        <linearGradient id="castleTower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8DDFF" />
          <stop offset="100%" stopColor="#AB8BE0" />
        </linearGradient>
      </defs>
      {/* towers */}
      <rect x="26" y="70" width="52" height="110" rx="10" fill="url(#castleTower)" stroke="#7C5BBF" strokeWidth="3" />
      <rect x="182" y="70" width="52" height="110" rx="10" fill="url(#castleTower)" stroke="#7C5BBF" strokeWidth="3" />
      <rect x="88" y="46" width="84" height="134" rx="12" fill="url(#castleWall)" stroke="#D96A8D" strokeWidth="3" />
      {/* tower roofs */}
      <path d="M20 72 L52 34 L84 72 Z" fill="#F6D36B" stroke="#C9962A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M176 72 L208 34 L240 72 Z" fill="#F6D36B" stroke="#C9962A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M82 48 L130 8 L178 48 Z" fill="#F5A868" stroke="#C97C34" strokeWidth="3" strokeLinejoin="round" />
      {/* flags */}
      <path d="M52 34 L52 14 L72 20 L52 26" fill="#E8574F" stroke="#B23A33" strokeWidth="2" strokeLinejoin="round" />
      <path d="M130 8 L130 -12 L152 -5 L130 2" fill="#6FCF9C" stroke="#3F9E73" strokeWidth="2" strokeLinejoin="round" />
      <path d="M208 34 L208 14 L228 20 L208 26" fill="#7FB6E8" stroke="#4C87BF" strokeWidth="2" strokeLinejoin="round" />
      {/* door & windows */}
      <path d="M112 180 L112 132 Q 130 112 148 132 L148 180 Z" fill="#C98A4B" stroke="#A9713F" strokeWidth="3" />
      <circle cx="52" cy="106" r="10" fill="#FFF3B8" stroke="#C9962A" strokeWidth="2.5" />
      <circle cx="208" cy="106" r="10" fill="#FFF3B8" stroke="#C9962A" strokeWidth="2.5" />
      <path d="M116 74 L130 62 L144 74 L144 88 L116 88 Z" fill="#FFF3B8" stroke="#C9962A" strokeWidth="2.5" />
      {/* bunting */}
      <path d="M26 76 Q 130 108 234 76" fill="none" stroke="#D96A8D" strokeWidth="2.5" />
      <path d="M52 84 L60 98 L44 98 Z" fill="#F6D36B" />
      <path d="M86 92 L94 106 L78 106 Z" fill="#FFD9E3" />
      <path d="M122 96 L130 110 L114 110 Z" fill="#D8F5E6" />
      <path d="M158 92 L166 106 L150 106 Z" fill="#E8DDFF" />
      <path d="M194 84 L202 98 L186 98 Z" fill="#FFE1C9" />
    </svg>
  );
}

/** The miniature Birthday Express train (CSS 3D-ish look with layered SVG). */
export function TrainSvg({ size = 120 }: { size?: number | string }) {
  return (
    <svg viewBox="0 0 220 110" width={size} aria-hidden="true">
      <defs>
        <linearGradient id="locoBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB6C9" />
          <stop offset="100%" stopColor="#D96A8D" />
        </linearGradient>
        <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8DDFF" />
          <stop offset="100%" stopColor="#AB8BE0" />
        </linearGradient>
      </defs>
      {/* chimney + smoke */}
      <rect x="26" y="18" width="18" height="26" rx="5" fill="#7C5BBF" stroke="#5B3F94" strokeWidth="2" />
      <circle cx="35" cy="10" r="6" fill="rgba(255,255,255,0.85)" />
      <circle cx="24" cy="4" r="4.5" fill="rgba(255,255,255,0.7)" />
      {/* locomotive */}
      <rect x="12" y="42" width="72" height="36" rx="10" fill="url(#locoBody)" stroke="#B44B70" strokeWidth="2.5" />
      <rect x="4" y="34" width="22" height="12" rx="4" fill="#F6D36B" stroke="#C9962A" strokeWidth="2" />
      <circle cx="34" cy="58" r="9" fill="#FFF3B8" stroke="#C9962A" strokeWidth="2" />
      {/* carriage 1 */}
      <rect x="92" y="46" width="56" height="32" rx="9" fill="url(#carBody)" stroke="#7C5BBF" strokeWidth="2.5" />
      <rect x="102" y="53" width="14" height="12" rx="3" fill="#FFF3B8" stroke="#C9962A" strokeWidth="1.6" />
      <rect x="124" y="53" width="14" height="12" rx="3" fill="#FFF3B8" stroke="#C9962A" strokeWidth="1.6" />
      {/* carriage 2 */}
      <rect x="156" y="46" width="56" height="32" rx="9" fill="#FFE1C9" stroke="#C97C34" strokeWidth="2.5" />
      <rect x="166" y="53" width="14" height="12" rx="3" fill="#FFF3B8" stroke="#C9962A" strokeWidth="1.6" />
      <rect x="188" y="53" width="14" height="12" rx="3" fill="#FFF3B8" stroke="#C9962A" strokeWidth="1.6" />
      {/* couplings */}
      <rect x="84" y="58" width="10" height="6" rx="3" fill="#A97C1C" />
      <rect x="148" y="58" width="10" height="6" rx="3" fill="#A97C1C" />
      {/* wheels */}
      <g className="train-wheel">
        <circle cx="28" cy="86" r="11" fill="#5B3F94" stroke="#3E2B66" strokeWidth="2.5" />
        <path d="M28 78 L28 94 M20 86 L36 86" stroke="#E8DDFF" strokeWidth="2.5" />
      </g>
      <g className="train-wheel">
        <circle cx="62" cy="86" r="11" fill="#5B3F94" stroke="#3E2B66" strokeWidth="2.5" />
        <path d="M62 78 L62 94 M54 86 L70 86" stroke="#E8DDFF" strokeWidth="2.5" />
      </g>
      <g className="train-wheel">
        <circle cx="112" cy="86" r="10" fill="#5B3F94" stroke="#3E2B66" strokeWidth="2.5" />
        <path d="M112 79 L112 93 M105 86 L119 86" stroke="#E8DDFF" strokeWidth="2.5" />
      </g>
      <g className="train-wheel">
        <circle cx="140" cy="86" r="10" fill="#5B3F94" stroke="#3E2B66" strokeWidth="2.5" />
        <path d="M140 79 L140 93 M133 86 L147 86" stroke="#E8DDFF" strokeWidth="2.5" />
      </g>
      <g className="train-wheel">
        <circle cx="176" cy="86" r="10" fill="#5B3F94" stroke="#3E2B66" strokeWidth="2.5" />
        <path d="M176 79 L176 93 M169 86 L183 86" stroke="#E8DDFF" strokeWidth="2.5" />
      </g>
      <g className="train-wheel">
        <circle cx="204" cy="86" r="10" fill="#5B3F94" stroke="#3E2B66" strokeWidth="2.5" />
        <path d="M204 79 L204 93 M197 86 L211 86" stroke="#E8DDFF" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/** Big pastel rainbow arch. `animated` draws the arcs in when visible. */
export function RainbowSvg({
  size = 460,
  animated = false,
  className = '',
}: {
  size?: number | string;
  animated?: boolean;
  className?: string;
}) {
  const bands = [
    { color: '#F48FB1', r: 190 },
    { color: '#F5A868', r: 168 },
    { color: '#F6D36B', r: 146 },
    { color: '#6FCF9C', r: 124 },
    { color: '#7FB6E8', r: 102 },
    { color: '#AB8BE0', r: 80 },
    { color: '#D96A8D', r: 58 },
  ];
  return (
    <svg viewBox="0 0 460 260" width={size} className={`rainbow-hero ${className}`} aria-hidden="true">
      {bands.map((b, i) => (
        <path
          key={b.r}
          d={`M ${230 - b.r} 240 A ${b.r} ${b.r} 0 0 1 ${230 + b.r} 240`}
          fill="none"
          stroke={b.color}
          strokeWidth="18"
          strokeLinecap="round"
          className={`rainbow-arc ${animated ? 'drawn' : ''}`}
          style={animated ? { animationDelay: `${i * 0.12}s` } : { strokeDashoffset: 0 }}
        />
      ))}
    </svg>
  );
}
