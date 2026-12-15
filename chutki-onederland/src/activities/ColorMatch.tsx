import { useState } from 'react';
import { SparkleBurst } from '../components/Particles';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

const COLORS = [
  { name: 'Pink', hex: '#F48FB1' },
  { name: 'Mint', hex: '#6FCF9C' },
  { name: 'Lavender', hex: '#AB8BE0' },
  { name: 'Peach', hex: '#F5A868' },
];

/**
 * Simple, kind color matching. Every tap gets positive feedback; matches get
 * a little extra sparkle. No competition, no wrong answers, no countdown.
 */
export function ColorMatch() {
  const { playSound } = useApp();
  const { t } = useLang();
  const [target] = useState(() => COLORS[Math.floor(Math.random() * COLORS.length)]);
  const [matched, setMatched] = useState(false);
  const [message, setMessage] = useState('Tap any colour — every tap is celebrated!');

  return (
    <div className="activity-card">
      <h3 className="activity-title">Colour Match</h3>
      <div className="color-match-row" style={{ margin: '10px 0' }}>
        <div className="color-target">
          <span
            style={{ width: 34, height: 34, borderRadius: 12, background: target.hex, display: 'inline-block' }}
            aria-hidden="true"
          />
          <span>Find: {target.name}</span>
        </div>
      </div>
      <div className="color-match-row">
        {COLORS.map((c) => (
          <button
            key={c.name}
            type="button"
            className={`color-swatch ${matched && c.name === target.name ? 'matched' : ''}`}
            style={{ background: c.hex }}
            aria-label={`Colour ${c.name}`}
            onClick={() => {
              if (c.name === target.name) {
                setMatched(true);
                setMessage(`Yay! ${c.name} matches! You found it!`);
                playSound('celebrate');
              } else {
                setMessage(`Beautiful ${c.name}! Tap another — you are doing wonderfully.`);
                playSound('pluck');
              }
            }}
          />
        ))}
      </div>
      <p className="scene-subheading" style={{ marginTop: 10 }} aria-live="polite">
        {message}
      </p>
      {matched && <SparkleBurst x={50} y={55} count={10} />}
      <div className="scene-row">
        <button
          type="button"
          className="btn3d btn3d--small btn3d--mint"
          onClick={() => {
            setMatched(false);
            setMessage(t('replayHint'));
          }}
        >
          {t('replay')}
        </button>
      </div>
    </div>
  );
}
