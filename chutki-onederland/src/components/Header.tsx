import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';
import { LogoBadge } from '../art/Icons';

interface HeaderProps {
  onOpenParents: () => void;
}

/**
 * Compact sticky header. Detailed settings stay in the accessible parent menu.
 */
export function Header({ onOpenParents }: HeaderProps) {
  const { soundOn, setSoundOn, stopSounds, musicOn, setMusicOn, playSound } = useApp();
  const { t } = useLang();

  return (
    <header className="app-header">
      <div className="app-logo">
        <span className="logo-badge">
          <LogoBadge size={42} />
        </span>
        <span className="logo-text">Chutki&apos;s Magical ONEderland</span>
      </div>
      <div className="header-actions">
        <button
          type="button"
          className="chip-btn"
          aria-pressed={soundOn}
          onClick={() => setSoundOn(!soundOn)}
          title={soundOn ? t('soundOff') : t('soundOn')}
        >
          <span aria-hidden="true">{soundOn ? '🔔' : '🔕'}</span>
          <span className="sr-only">{soundOn ? t('soundOff') : t('soundOn')}</span>
        </button>
        {soundOn && (
          <button type="button" className="chip-btn" onClick={stopSounds} title={t('stopSound')}>
            <span aria-hidden="true">⏹</span>
            <span className="sr-only">{t('stopSound')}</span>
          </button>
        )}
        <button
          type="button"
          className="chip-btn"
          aria-pressed={musicOn}
          onClick={() => setMusicOn(!musicOn)}
          title={musicOn ? t('musicOff') : t('musicOn')}
        >
          <span aria-hidden="true">{musicOn ? '🎵' : '🎶'}</span>
          <span className="sr-only">{musicOn ? t('musicOff') : t('musicOn')}</span>
        </button>
        <button
          type="button"
          className="chip-btn chip-btn--menu"
          onClick={() => {
            playSound('ding');
            onOpenParents();
          }}
          title={t('parents')}
          aria-label={`${t('parents')} — settings`}
        >
          <span aria-hidden="true">☰</span>
          <span className="settings-label">{t('parents')}</span>
        </button>
      </div>
    </header>
  );
}
