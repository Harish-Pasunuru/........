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
  const { playSound } = useApp();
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
