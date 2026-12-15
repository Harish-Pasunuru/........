import { useCallback, useEffect, useState } from 'react';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';
import { siteConfig } from '../config/site.config';
import { BiText } from './BiText';
import { Teddy } from '../art/Teddy';

/**
 * Friendly optional talking companion. Speech is opt-in and uses the browser
 * speech engine; no recorded or family-member voice is used.
 */
export function TeddyMascot() {
  const { playSound, speak, motionSoft } = useApp();
  const { t } = useLang();
  const [captionIndex, setCaptionIndex] = useState(0);
  const [waving, setWaving] = useState(false);
  const [captionVisible, setCaptionVisible] = useState(true);
  const captions = siteConfig.teddyCaptions;

  useEffect(() => {
    if (motionSoft) return;
    const id = window.setInterval(() => {
      setCaptionIndex((i) => (i + 1) % captions.length);
    }, 9000);
    return () => window.clearInterval(id);
  }, [captions.length, motionSoft]);

  // The caption politely fades away so it never lingers over scene content.
  useEffect(() => {
    if (!captionVisible) return;
    const id = window.setTimeout(() => setCaptionVisible(false), 6000);
    return () => window.clearTimeout(id);
  }, [captionVisible, captionIndex]);

  const onTeddy = useCallback(() => {
    setWaving(true);
    setCaptionVisible(true);
    playSound('teddy');
    setCaptionIndex((i) => {
      const next = (i + 1) % captions.length;
      const caption = captions[next];
      speak(caption.en, caption.te);
      return next;
    });
    window.setTimeout(() => setWaving(false), 2800);
  }, [captions.length, playSound, speak]);

  return (
    <aside className="teddy-mascot" aria-label="Teddy mascot">
      <button
        type="button"
        className="teddy-mascot-btn"
        onClick={onTeddy}
        aria-label="Teddy bear companion — tap for a wave"
      >
        <Teddy size={76} waving={waving} className={waving ? 'teddy-wrap waving' : 'teddy-wrap'} title="Chutki's teddy bear" />
      </button>
      <p className={`teddy-caption ${captionVisible ? '' : 'hidden'}`} aria-live="polite">
        <BiText value={captions[captionIndex]} />
      </p>
    </aside>
  );
}
