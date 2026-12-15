import type { Bilingual } from '../config/site.config';
import { useLang } from '../i18n/LanguageContext';

/** English-only rendering for the permanently English experience. */
export function BiText({ value, className }: { value: Bilingual; className?: string }) {
  useLang();
  return <span className={className}>{value.en}</span>;
}

/** Two separate paragraphs (for captions that need spacing). */
export function BiParagraphs({ value, note }: { value: Bilingual; note?: string }) {
  useLang();
  return (
    <>
      <p lang="en">{value.en}</p>
      {note && <span className="draft-label">{note}</span>}
    </>
  );
}
