import { useState } from 'react';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';
import { siteConfig } from '../config/site.config';
import { loadSession, saveSession, clearSession } from '../lib/session';
import { soundEngine } from '../lib/sound';
import { Modal } from './Modal';

interface ParentMenuProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Parent menu — adult controls. A convenience gate (hold the parent chip or
 * press Enter on it), NOT a security feature. Contains: jump-to-scene,
 * calm/pause, slideshow, language, volume, letter draft editing (session-only),
 * print keepsake and session reset. No data leaves the device.
 */
export function ParentMenu({ open, onClose }: ParentMenuProps) {
  const app = useApp();
  const { t } = useLang();
  const savedLetter = loadSession('letter', { en: '', te: '' });
  const [letterEn, setLetterEn] = useState(savedLetter.en || siteConfig.familyGreeting.en);
  const [volume, setVolume] = useState(siteConfig.limits.soundVolume);
  const [musicVolume, setMusicVolume] = useState(0.22);

  return (
    <Modal open={open} onClose={onClose} labelledBy="parent-menu-title">
      <h2 id="parent-menu-title" className="scene-heading" style={{ fontSize: '1.55rem' }}>
        {t('parents')}
      </h2>
      <p className="draft-label">
        Convenience controls for adults. This menu is a gentle gate, not a security lock. No data leaves this
        device.
      </p>

      <div className="parent-panel">
        <fieldset>
          <legend>Journey</legend>
          <div className="parent-row">
            <label htmlFor="jump-scene">Jump to scene:</label>
            <select
              id="jump-scene"
              className="parent-select"
              value={app.scene}
              onChange={(e) => {
                app.goToScene(Number(e.target.value));
                onClose();
              }}
            >
              {siteConfig.scenes.map((s, i) => (
                <option key={s.id} value={i}>
                  {i + 1}. {s.name.en}
                </option>
              ))}
            </select>
          </div>
          <div className="parent-row">
            <span>Skip the magic quickly:</span>
            <button
              type="button"
              className="btn3d btn3d--small"
              onClick={() => {
                app.goToScene(siteConfig.scenes.length - 1);
                onClose();
              }}
            >
              Go to Grand Finale
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend>Gentle settings</legend>
          <div className="parent-row">
            <span>{t('calmOn')} (reduce all motion)</span>
            <button
              type="button"
              className="btn3d btn3d--small"
              aria-pressed={app.calm}
              onClick={() => app.setCalm(!app.calm)}
            >
              {app.calm ? 'On' : 'Off'}
            </button>
          </div>
          <div className="parent-row">
            <span>{t('pause')}</span>
            <button
              type="button"
              className="btn3d btn3d--small"
              aria-pressed={app.paused}
              onClick={() => app.setPaused(!app.paused)}
            >
              {app.paused ? 'Paused' : 'Playing'}
            </button>
          </div>
          <div className="parent-row">
            <span>{t('slideshow')} (Memory Garden — off by default)</span>
            <button
              type="button"
              className="btn3d btn3d--small"
              aria-pressed={app.slideshow}
              onClick={() => app.setSlideshow(!app.slideshow)}
            >
              {app.slideshow ? t('slideshowOn') : t('slideshowOff')}
            </button>
          </div>
          <div className="parent-row">
            <label htmlFor="volume">Quiet chime volume: {Math.round(volume * 100)}%</label>
            <input
              id="volume"
              type="range"
              min={0}
              max={0.5}
              step={0.02}
              value={volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                soundEngine.setVolume(v);
              }}
            />
          </div>
          <div className="parent-row">
            <span>Interactive sounds:</span>
            <button type="button" className="btn3d btn3d--small" aria-pressed={app.soundOn} onClick={() => app.setSoundOn(!app.soundOn)}>
              {app.soundOn ? 'On' : 'Off'}
            </button>
          </div>
          <div className="parent-row">
            <span>Background music:</span>
            <button type="button" className="btn3d btn3d--small" aria-pressed={app.musicOn} onClick={() => app.setMusicOn(!app.musicOn)}>
              {app.musicOn ? 'On' : 'Off'}
            </button>
          </div>
          <div className="parent-row">
            <span>Pause background music:</span>
            <button
              type="button"
              className="btn3d btn3d--small"
              aria-pressed={app.musicPaused}
              onClick={() => app.setMusicPaused(!app.musicPaused)}
              disabled={!app.musicOn}
            >
              {app.musicPaused ? 'Resume' : 'Pause'}
            </button>
          </div>
          <div className="parent-row">
            <label htmlFor="music-volume">Music volume: {Math.round(musicVolume * 100)}%</label>
            <input
              id="music-volume"
              type="range"
              min={0}
              max={0.32}
              step={0.01}
              value={musicVolume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setMusicVolume(v);
                soundEngine.setMusicVolume(v);
              }}
            />
          </div>
          <div className="parent-row">
            <span>Mute / stop all audio:</span>
            <button type="button" className="btn3d btn3d--small" onClick={app.stopSounds}>
              Stop all
            </button>
          </div>
          <div className="parent-row">
            <span>Talking teddy (English):</span>
            <button type="button" className="btn3d btn3d--small" aria-pressed={app.voiceOn} onClick={() => app.setVoiceOn(!app.voiceOn)}>
              {app.voiceOn ? 'On' : 'Off'}
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend>Future letter (draft wording)</legend>
          <p className="draft-label">
            Suggested sample wording — clearly a draft for family approval. Permanent edits belong in
            src/config/site.config.ts. Edits here last only for this session.
          </p>
          <label htmlFor="letter-en">English:</label>
          <textarea
            id="letter-en"
            className="parent-textarea"
            value={letterEn}
            onChange={(e) => setLetterEn(e.target.value)}
          />
          <div className="parent-row">
            <button
              type="button"
              className="btn3d btn3d--small btn3d--mint"
              onClick={() => {
                saveSession('letter', { en: letterEn, te: '' });
                onClose();
              }}
            >
              Save for this session
            </button>
            <button
              type="button"
              className="btn3d btn3d--small"
              onClick={() => {
                setLetterEn(siteConfig.familyGreeting.en);
                saveSession('letter', { en: '', te: '' });
              }}
            >
              Restore suggested draft
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend>Keepsake & privacy</legend>
          <div className="parent-row">
            <span>{t('printKeepsake')}</span>
            <button
              type="button"
              className="btn3d btn3d--small btn3d--peach"
              onClick={() => {
                onClose();
                window.setTimeout(() => window.print(), 120);
              }}
            >
              {t('printKeepsake')}
            </button>
          </div>
          <div className="parent-row">
            <span>Start the session over (forget scene & settings)</span>
            <button
              type="button"
              className="btn3d btn3d--small"
              onClick={() => {
                clearSession();
                app.goToScene(0);
                onClose();
              }}
            >
              Reset session
            </button>
          </div>
          <p className="draft-label">
            Privacy reminder: publish only on parent-approved, access-controlled hosting. An unlisted URL or
            client-side PIN is not real privacy. Keep personal photos out of public repositories.
          </p>
        </fieldset>
      </div>
    </Modal>
  );
}
