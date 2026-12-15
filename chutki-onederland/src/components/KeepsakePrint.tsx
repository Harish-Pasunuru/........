import { siteConfig } from '../config/site.config';
import { loadSession } from '../lib/session';
import { PhotoSlot } from './PhotoSlot';

/**
 * Print-friendly birthday keepsake (browser print only — photos never leave
 * the device). Hidden on screen; the @media print rules reveal it.
 * Triggered from the parent menu or the Grand Finale (parent confirm).
 */
export function KeepsakePrint() {
  const { keepsake, child, dates, parents, thathayya, familyGreeting } = siteConfig;
  const photo = siteConfig.photos[Math.min(Math.max(keepsake.photoIndex - 1, 0), siteConfig.photos.length - 1)];
  const savedLetter = loadSession('letter', { en: '', te: '' });
  const greeting = {
    en: savedLetter.en || familyGreeting.en,
    te: savedLetter.te || familyGreeting.te,
  };

  return (
    <div className="print-root" aria-hidden="true">
      <div className="print-keepsake">
        <h1>{keepsake.heading}</h1>
        <p className="print-date">
          {keepsake.subheading} · {dates.firstBirthdayDisplay}
        </p>
        <div>
          <PhotoSlot src={photo.path} alt={photo.alt} contain className="print-photo" loading="eager" />
        </div>
        {keepsake.showFamilyGreeting && (
          <p className="print-message">
            {greeting.en}
            <br />
            <em style={{ fontSize: '9pt' }}>(Suggested family greeting — draft for family approval)</em>
          </p>
        )}
        {keepsake.showThathayyaTribute && (
          <p className="print-tribute">
            {thathayya.heading} — {thathayya.tributeEn}
          </p>
        )}
        <p className="print-names">{parents.displayLine}</p>
        <p className="print-tribute">
          {child.fullName} ({child.nickname}) · Born {dates.birthDateDisplay}
        </p>
      </div>
    </div>
  );
}
