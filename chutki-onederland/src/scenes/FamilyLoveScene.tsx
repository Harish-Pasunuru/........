import { SceneShell } from '../components/SceneShell';
import { RoyalMemoryFrame } from '../components/RoyalMemoryFrame';
import { HeartIcon } from '../art/Icons';
import { siteConfig } from '../config/site.config';
import { loadSession } from '../lib/session';
import { openParentsMenu } from '../lib/events';
import { useLang } from '../i18n/LanguageContext';

/**
 * Scene 9 — Family Love & Future Letter.
 * Parents' names (subject to parental approval before publishing), a centered
 * royal Thathayya portrait, and the elegant keepsake letter. The letter wording is a DRAFT
 * for family approval — never presented as an attributed quotation. Parents
 * can edit it from the parent menu (session) or site.config.ts (permanent).
 */
export default function FamilyLoveScene() {
  const { t } = useLang();
  const { parents, child, dates, familyGreeting, familyGreetingNote, familyAssets, thathayya, keepsake } =
    siteConfig;

  const savedLetter = loadSession('letter', { en: '', te: '' });
  const letter = {
    en: savedLetter.en || familyGreeting.en,
    te: savedLetter.te || familyGreeting.te,
  };

  return (
    <SceneShell
      index={8}
      title={{ en: 'Family Love & Future Letter', te: 'కుటుంబ ప్రేమ & భవిష్యత్ లేఖ' }}
      subtitle={{
        en: `With love from ${parents.mother} & ${parents.father}`,
        te: `${parents.mother} & ${parents.father} ప్రేమతో`,
      }}
    >
      <p className="draft-label" style={{ textAlign: 'center' }}>
        Parents&apos; names are shown subject to parental approval before publishing. No message here is
        attributed to anyone without approval.
      </p>

      <div className="family-portrait-single">
        <RoyalMemoryFrame
          src={familyAssets.thathayyaComposite}
          alt={`AI-created remembrance portrait of Thathayya holding baby ${child.nickname}.`}
          caption={thathayya.artworkCaption}
        />
        <div className="remembrance-message">
          <span className="remembrance-message__heart" aria-hidden="true">♥</span>
          <h2>{thathayya.heading}</h2>
          <p>{thathayya.tributeEn}</p>
        </div>
      </div>

      <div className="letter-card" style={{ marginTop: 24 }}>
        <p className="letter-salutation">Dear {child.nickname},</p>
        <p>{letter.en}</p>
        <p style={{ marginTop: 12 }}>
          Happy first birthday, {child.fullName}! <HeartIcon size={26} style={{ verticalAlign: 'middle' }} />
        </p>
        <p style={{ marginTop: 10 }}>{parents.displayLine}</p>
        <span className="draft-label">
          {familyGreetingNote} (Birthday: {dates.firstBirthdayDisplay}.) Edit permanently in
          src/config/site.config.ts, or for this session via the {t('parents')} menu.
        </span>
      </div>

      <div className="scene-row" style={{ marginTop: 18 }}>
        <button type="button" className="btn3d btn3d--small btn3d--lavender" onClick={openParentsMenu}>
          {t('parents')}: edit this letter
        </button>
        <span className="badge-note">Keepsake date: {keepsake.photoIndex ? dates.firstBirthdayDisplay : ''}</span>
      </div>
    </SceneShell>
  );
}
