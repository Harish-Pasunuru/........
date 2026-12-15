import { useCallback, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

interface PhotoSlotProps {
  /** Path relative to the public/ folder, e.g. "photos/chutki-01.jpg". */
  src: string;
  /** Optional fallback chain: e.g. composite → original portrait → placeholder. */
  fallbackSrcs?: string[];
  alt: string;
  /** Show the image with object-fit: contain (enlarged/keepsake views). */
  contain?: boolean;
  className?: string;
  /** Small label under the placeholder when the photo is missing. */
  hint?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Photo with a graceful fallback chain (each missing source falls through to
 * the next, ending in a friendly placeholder). Never alters the photo
 * (no filters, no face edits).
 */
export function PhotoSlot({ src, fallbackSrcs = [], alt, contain = false, className = '', hint, loading = 'lazy' }: PhotoSlotProps) {
  const { t } = useLang();
  const chain = [src, ...fallbackSrcs];
  const [chainIndex, setChainIndex] = useState(0);
  const failed = chainIndex >= chain.length;
  const handleError = useCallback(() => setChainIndex((i) => i + 1), []);

  return (
    <div className={`photo-slot ${contain ? 'photo-slot--contain' : ''} ${className}`}>
      {failed ? (
        <div className="photo-placeholder">
          <svg viewBox="0 0 64 64" width="42" height="42" aria-hidden="true">
            <rect x="8" y="12" width="48" height="38" rx="6" fill="#fff" stroke="#AB8BE0" strokeWidth="2.5" />
            <circle cx="22" cy="26" r="5" fill="#F6D36B" />
            <path d="M12 44 L26 32 L36 40 L44 34 L52 44 Z" fill="#D8F5E6" stroke="#6FCF9C" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <span>{t('photoComingSoon')}</span>
          <small>{hint ?? t('replacePhotoHint')}</small>
        </div>
      ) : (
        <img
          key={chain[chainIndex]}
          src={chain[chainIndex]}
          alt={alt}
          loading={loading}
          decoding="async"
          draggable={false}
          onError={handleError}
        />
      )}
    </div>
  );
}
