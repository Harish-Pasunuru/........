import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

type CharacterKind = 'teddy' | 'train' | 'butterfly' | 'balloon' | 'gift' | 'star' | 'cupcake' | 'heart';

const CHARACTER_BY_SCENE: CharacterKind[] = [
  'teddy',
  'train',
  'butterfly',
  'balloon',
  'teddy',
  'gift',
  'star',
  'cupcake',
  'heart',
  'train',
];

const CHARACTER_LABELS: Record<CharacterKind, string> = {
  teddy: 'Teddy bear',
  train: 'Birthday train',
  butterfly: 'Butterfly',
  balloon: 'Balloon character',
  gift: 'Magical gift box',
  star: 'Golden star',
  cupcake: 'Cupcake',
  heart: 'Heart',
};

function ToySvg({ kind }: { kind: CharacterKind }) {
  const commonEyes = (
    <>
      <ellipse className="toy-eye" cx="35" cy="39" rx="4.5" ry="6" fill="#49304b" />
      <ellipse className="toy-eye" cx="65" cy="39" rx="4.5" ry="6" fill="#49304b" />
      <circle cx="36.5" cy="37" r="1.4" fill="#fff" />
      <circle cx="66.5" cy="37" r="1.4" fill="#fff" />
    </>
  );

  if (kind === 'train') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="trainBody" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fff8da" />
            <stop offset=".48" stopColor="#f6d36b" />
            <stop offset="1" stopColor="#d8a62e" />
          </linearGradient>
        </defs>
        <path d="M19 70h62v12H19z" fill="#ab8be0" stroke="#7c5bbf" strokeWidth="3" />
        <rect x="25" y="42" width="48" height="31" rx="11" fill="url(#trainBody)" stroke="#a97c1c" strokeWidth="3" />
        <rect x="35" y="27" width="28" height="18" rx="7" fill="#d9edff" stroke="#7fb6e8" strokeWidth="3" />
        <circle cx="37" cy="82" r="9" fill="#4a2c4d" /><circle cx="64" cy="82" r="9" fill="#4a2c4d" />
        <circle cx="37" cy="82" r="3" fill="#f6d36b" /><circle cx="64" cy="82" r="3" fill="#f6d36b" />
        <path d="M67 42V29h9v13" fill="#f48fb1" stroke="#d96a8d" strokeWidth="3" />
        {commonEyes}
        <path d="M42 51q8 9 16 0" fill="none" stroke="#49304b" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'butterfly') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><linearGradient id="wing" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".5" stopColor="#f48fb1" /><stop offset="1" stopColor="#ab8be0" /></linearGradient></defs>
        <g className="toy-wing toy-wing--left"><path d="M49 48C25 11 5 22 15 49c6 16 19 16 34 12z" fill="url(#wing)" stroke="#d96a8d" strokeWidth="3" /></g>
        <g className="toy-wing toy-wing--right"><path d="M51 48c24-37 44-26 34 1-6 16-19 16-34 12z" fill="url(#wing)" stroke="#d96a8d" strokeWidth="3" /></g>
        <ellipse cx="50" cy="52" rx="10" ry="27" fill="#7c5bbf" stroke="#4a2c4d" strokeWidth="3" />
        <circle cx="46" cy="44" r="3" fill="#fff" /><circle cx="54" cy="44" r="3" fill="#fff" />
        <path d="M43 56q7 8 14 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <path d="M45 28q-7-12-13-8M55 28q7-12 13-8" fill="none" stroke="#4a2c4d" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'balloon') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><radialGradient id="balloon" cx=".28" cy=".2"><stop stopColor="#fff" /><stop offset=".25" stopColor="#ffdbe6" /><stop offset=".65" stopColor="#f48fb1" /><stop offset="1" stopColor="#d96a8d" /></radialGradient></defs>
        <path d="M50 67c-25 0-33-21-27-40C29 9 47 5 60 12c18 10 24 31 11 45-5 6-12 10-21 10z" fill="url(#balloon)" stroke="#d96a8d" strokeWidth="3" />
        <path d="M50 67l-6 9h12z" fill="#d96a8d" />
        <path d="M50 76c-8 9 10 10 1 20" fill="none" stroke="#7c5bbf" strokeWidth="3" strokeLinecap="round" />
        {commonEyes}
        <path d="M42 51q8 8 16 0" fill="none" stroke="#49304b" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'gift') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><linearGradient id="gift" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f8a9c3" /><stop offset=".55" stopColor="#f48fb1" /><stop offset="1" stopColor="#d96a8d" /></linearGradient></defs>
        <rect x="20" y="35" width="60" height="50" rx="10" fill="url(#gift)" stroke="#d96a8d" strokeWidth="3" />
        <path d="M20 48h60" stroke="#f6d36b" strokeWidth="10" />
        <path d="M50 35v50" stroke="#f6d36b" strokeWidth="11" />
        <path d="M50 35C35 16 17 24 27 37c8 9 23-2 23-2ZM50 35c15-19 33-11 23 2-8 9-23-2-23-2z" fill="#f6d36b" stroke="#d8a62e" strokeWidth="3" />
        {commonEyes}
        <path d="M41 53q9 10 18 0" fill="none" stroke="#49304b" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'star') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><radialGradient id="star" cx=".32" cy=".25"><stop stopColor="#fffbe2" /><stop offset=".45" stopColor="#f6d36b" /><stop offset="1" stopColor="#d8a62e" /></radialGradient></defs>
        <path d="M50 8l11 26 28 2-21 18 7 28-25-15-25 15 7-28-21-18 28-2z" fill="url(#star)" stroke="#a97c1c" strokeWidth="3" strokeLinejoin="round" />
        {commonEyes}
        <path d="M42 54q8 10 16 0" fill="none" stroke="#49304b" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'cupcake') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><linearGradient id="cake" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".5" stopColor="#ffdbe6" /><stop offset="1" stopColor="#f48fb1" /></linearGradient></defs>
        <path d="M24 48h52l-8 39H32z" fill="#f5a868" stroke="#d96a8d" strokeWidth="3" />
        <path d="M20 50c0-15 12-24 25-22 4-12 23-11 27 1 14 1 20 20 8 27-16 8-44 7-60-6z" fill="url(#cake)" stroke="#d96a8d" strokeWidth="3" />
        <circle cx="54" cy="20" r="7" fill="#f6d36b" stroke="#d8a62e" strokeWidth="2" />
        {commonEyes}
        <path d="M42 54q8 9 16 0" fill="none" stroke="#49304b" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'heart') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><radialGradient id="heart" cx=".28" cy=".22"><stop stopColor="#fff" /><stop offset=".35" stopColor="#ffdbe6" /><stop offset=".75" stopColor="#f48fb1" /><stop offset="1" stopColor="#d96a8d" /></radialGradient></defs>
        <path d="M50 88C21 68 8 50 16 31c7-17 28-20 34-5 7-15 28-12 34 5 8 19-5 37-34 57z" fill="url(#heart)" stroke="#d96a8d" strokeWidth="3" />
        {commonEyes}
        <path d="M42 57q8 9 16 0" fill="none" stroke="#49304b" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><radialGradient id="teddy" cx=".28" cy=".22"><stop stopColor="#fff1d5" /><stop offset=".6" stopColor="#d9a36c" /><stop offset="1" stopColor="#9c6846" /></radialGradient></defs>
      <circle cx="25" cy="24" r="16" fill="url(#teddy)" stroke="#9c6846" strokeWidth="3" />
      <circle cx="75" cy="24" r="16" fill="url(#teddy)" stroke="#9c6846" strokeWidth="3" />
      <circle cx="50" cy="50" r="38" fill="url(#teddy)" stroke="#9c6846" strokeWidth="3" />
      <ellipse cx="50" cy="63" rx="17" ry="14" fill="#fff1d5" />
      {commonEyes}
      <path d="M47 55h6l-3 5z" fill="#49304b" /><path d="M42 61q8 8 16 0" fill="none" stroke="#49304b" strokeWidth="3" strokeLinecap="round" />
      <path className="toy-wave-arm" d="M79 56q14-12 17-25" fill="none" stroke="#9c6846" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}

export function CharacterNavigator() {
  const { scene, totalScenes, goNext, goHome, playSound, motionSoft } = useApp();
  const { t } = useLang();
  const [reacting, setReacting] = useState(false);
  const [locked, setLocked] = useState(false);
  const lockTimer = useRef<number | null>(null);
  const kind = CHARACTER_BY_SCENE[Math.min(scene, CHARACTER_BY_SCENE.length - 1)];
  const finalScene = scene === totalScenes - 1;

  useEffect(() => () => {
    if (lockTimer.current !== null) window.clearTimeout(lockTimer.current);
  }, []);

  const activate = () => {
    if (locked) return;
    setLocked(true);
    setReacting(true);
    playSound('boing');
    lockTimer.current = window.setTimeout(() => {
      setReacting(false);
      playSound('swoosh');
      if (finalScene) goHome();
      else goNext();
      lockTimer.current = window.setTimeout(() => setLocked(false), motionSoft ? 220 : 520);
    }, motionSoft ? 180 : 420);
  };

  return (
    <div className="character-nav">
      <button
        type="button"
        className={`character-nav-btn ${reacting ? 'is-reacting' : ''}`}
        onClick={activate}
        disabled={locked}
        aria-label={`${CHARACTER_LABELS[kind]} — ${finalScene ? 'replay the journey' : `go to ${t('next')} scene`}`}
      >
        <span className="character-toy"><ToySvg kind={kind} /></span>
        <span className="character-nav-label">{finalScene ? 'Replay' : 'Tap to go!'}</span>
        {reacting && (
          <span className="character-sparkles" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => <i key={i} style={{ '--spark': i } as CSSProperties} />)}
          </span>
        )}
      </button>
    </div>
  );
}
