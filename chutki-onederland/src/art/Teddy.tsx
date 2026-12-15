/* =============================================================================
 * art/Teddy.tsx — the friendly (non-speaking) teddy bear mascot. Original SVG.
 * ========================================================================== */

interface TeddyProps {
  size?: number | string;
  className?: string;
  /** Adds the waving arm class so CSS can animate it. */
  waving?: boolean;
  title?: string;
}

export function Teddy({ size = 160, className = '', waving = false, title }: TeddyProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <radialGradient id="teddyFur" cx="0.35" cy="0.3" r="1">
          <stop offset="0%" stopColor="#E8B98A" />
          <stop offset="100%" stopColor="#C98A57" />
        </radialGradient>
        <radialGradient id="teddyMuzzle" cx="0.4" cy="0.3" r="1">
          <stop offset="0%" stopColor="#F7E2C8" />
          <stop offset="100%" stopColor="#E9C49B" />
        </radialGradient>
      </defs>

      {/* ears */}
      <circle cx="58" cy="52" r="22" fill="url(#teddyFur)" stroke="#A9713F" strokeWidth="3" />
      <circle cx="142" cy="52" r="22" fill="url(#teddyFur)" stroke="#A9713F" strokeWidth="3" />
      <circle cx="58" cy="52" r="11" fill="#F2C9A2" />
      <circle cx="142" cy="52" r="11" fill="#F2C9A2" />

      {/* body */}
      <ellipse cx="100" cy="142" rx="52" ry="46" fill="url(#teddyFur)" stroke="#A9713F" strokeWidth="3" />
      <ellipse cx="100" cy="150" rx="30" ry="26" fill="url(#teddyMuzzle)" />

      {/* legs */}
      <ellipse cx="66" cy="182" rx="22" ry="14" fill="url(#teddyFur)" stroke="#A9713F" strokeWidth="3" />
      <ellipse cx="134" cy="182" rx="22" ry="14" fill="url(#teddyFur)" stroke="#A9713F" strokeWidth="3" />
      <ellipse cx="66" cy="184" rx="11" ry="7" fill="#F2C9A2" />
      <ellipse cx="134" cy="184" rx="11" ry="7" fill="#F2C9A2" />

      {/* left arm (still) */}
      <ellipse cx="50" cy="132" rx="15" ry="26" fill="url(#teddyFur)" stroke="#A9713F" strokeWidth="3" transform="rotate(18 50 132)" />

      {/* right arm — waves on interaction */}
      <g className="teddy-arm">
        <ellipse cx="152" cy="128" rx="15" ry="27" fill="url(#teddyFur)" stroke="#A9713F" strokeWidth="3" transform="rotate(-24 152 128)" />
      </g>

      {/* head */}
      <circle cx="100" cy="82" r="44" fill="url(#teddyFur)" stroke="#A9713F" strokeWidth="3" />

      {/* muzzle */}
      <ellipse cx="100" cy="96" rx="22" ry="16" fill="url(#teddyMuzzle)" />
      <ellipse cx="100" cy="89" rx="7.5" ry="5.5" fill="#6B4226" />
      <path d="M100 94 Q 100 101 93 103" stroke="#6B4226" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M100 94 Q 100 101 107 103" stroke="#6B4226" strokeWidth="2.6" fill="none" strokeLinecap="round" />

      {/* eyes with gentle highlight */}
      <circle cx="84" cy="76" r="6" fill="#4A2C22" />
      <circle cx="116" cy="76" r="6" fill="#4A2C22" />
      <circle cx="86" cy="74" r="2" fill="#fff" />
      <circle cx="118" cy="74" r="2" fill="#fff" />

      {/* rosy cheeks */}
      <circle cx="70" cy="92" r="7" fill="rgba(244,143,177,0.55)" />
      <circle cx="130" cy="92" r="7" fill="rgba(244,143,177,0.55)" />

      {/* party hat */}
      <path d="M78 46 L100 12 L122 46 Z" fill="#AB8BE0" stroke="#7C5BBF" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="100" cy="10" r="6" fill="#F6D36B" stroke="#C9962A" strokeWidth="2" />
      <path d="M84 38 L116 38" stroke="#F6D36B" strokeWidth="4" strokeLinecap="round" />
      <path d="M88 28 L112 28" stroke="#FFD9E3" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
