import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SceneShell } from '../components/SceneShell';
import { PhotoSlot } from '../components/PhotoSlot';
import { Modal } from '../components/Modal';
import { ButterflyIcon, FlowerIcon, SparkleIcon } from '../art/Icons';
import { siteConfig } from '../config/site.config';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

/**
 * Scene 3 — Memory Garden.
 * Twelve dimensional photo frames, tap or swipe navigation, a full-size
 * accessible modal (object-fit: contain), captions, and a family-controlled
 * slideshow that is OFF by default. Photos lazy-load; missing photos show a
 * graceful placeholder. No face alterations, ever.
 */
export default function MemoryGardenScene() {
  const { slideshow, setSlideshow, playSound, motionSoft } = useApp();
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const photos = siteConfig.photos;

  const openPhoto = useCallback(
    (i: number) => {
      setOpenIndex(i);
      playSound('pluck');
    },
    [playSound],
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const showPrev = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i + photos.length - 1) % photos.length));
    playSound('pluck');
  }, [photos.length, playSound]);
  const showNext = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i + 1) % photos.length));
    playSound('pluck');
  }, [photos.length, playSound]);

  // Family slideshow — OFF by default, pauses when tab hidden or calm/paused.
  useEffect(() => {
    if (!slideshow || openIndex !== null || motionSoft) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setOpenIndex((i) => (i === null ? 0 : (i + 1) % photos.length));
    }, siteConfig.limits.slideshowMs);
    return () => window.clearInterval(id);
  }, [slideshow, openIndex, photos.length, motionSoft]);

  return (
    <SceneShell
      index={2}
      title={{ en: 'Memory Garden', te: 'జ్ఞాపకాల తోట' }}
      subtitle={{
        en: `Twelve precious memories of ${siteConfig.child.nickname}. Tap a frame to see it big.`,
        te: 'చుట్కీ పన్నెండు అమూల్యమైన జ్ఞాపకాలు. పెద్దగా చూడటానికి ఫ్రేమ్‌ను తాకండి.',
      }}
    >
      <div className="scene-row" style={{ marginBottom: 14 }}>
        <button
          type="button"
          className="btn3d btn3d--small btn3d--lavender"
          aria-pressed={slideshow}
          onClick={() => {
            setSlideshow(!slideshow);
            if (!slideshow) setOpenIndex(0);
            else setOpenIndex(null);
          }}
        >
          {slideshow ? t('slideshowOn') : t('slideshowOff')}
        </button>
        <span className="badge-note">{t('slideshow')}: family controlled</span>
      </div>

      <div className="photo-grid">
        {photos.map((p, i) => (
          <motion.div
            key={p.path}
            className={`photo-frame-motion photo-frame-motion--tilt-${i % 3}`}
            initial={motionSoft ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotateY: -10, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: motionSoft ? 0.18 : 0.65, delay: motionSoft ? 0 : (i % 4) * 0.06, ease: 'easeOut' }}
          >
            <button
              type="button"
              className="photo-frame-btn"
              onClick={() => openPhoto(i)}
              aria-label={`${p.caption} — open large view`}
            >
              <span className="photo-frame-gloss" aria-hidden="true" />
              <PhotoSlot src={p.path} alt={p.alt} />
              <span className="photo-frame-caption">{p.caption}</span>
              {!motionSoft && (
                <span className="photo-frame-decor" aria-hidden="true">
                  <ButterflyIcon size={28} />
                  <SparkleIcon size={18} />
                </span>
              )}
            </button>
          </motion.div>
        ))}
      </div>

      <div className="scene-row" style={{ marginTop: 16 }}>
        <FlowerIcon size={40} bloomed />
        <span className="badge-note">Every photo is shown exactly as the family keeps it.</span>
      </div>

      <Modal open={openIndex !== null} onClose={close} labelledBy="memory-modal-title" className="memory-viewer">
        {openIndex !== null && (
          <div
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 42) {
                if (dx < 0) showNext();
                else showPrev();
              }
              touchStartX.current = null;
            }}
          >
            <h2 id="memory-modal-title" className="scene-heading" style={{ fontSize: '1.45rem' }}>
              {photos[openIndex].caption}
            </h2>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={photos[openIndex].path}
                className="modal-photo-wrap memory-viewer-photo"
                initial={motionSoft ? { opacity: 0 } : { opacity: 0, scale: 0.94, rotateY: 8 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={motionSoft ? { opacity: 0 } : { opacity: 0, scale: 0.96, rotateY: -8 }}
                transition={{ duration: motionSoft ? 0.14 : 0.38 }}
              >
                <PhotoSlot
                  key={photos[openIndex].path}
                  src={photos[openIndex].path}
                  alt={photos[openIndex].alt}
                  contain
                  loading="eager"
                />
              </motion.div>
            </AnimatePresence>
            <div className="scene-row" style={{ marginTop: 12 }}>
              <button type="button" className="btn3d btn3d--small btn3d--lavender" onClick={showPrev} aria-label={t('previous')}>
                ← {t('previous')}
              </button>
              <span className="badge-note">
                {openIndex + 1} / {photos.length}
              </span>
              <button type="button" className="btn3d btn3d--small btn3d--lavender" onClick={showNext} aria-label={t('next')}>
                {t('next')} →
              </button>
            </div>
            <p className="draft-label" style={{ textAlign: 'center' }}>
              Swipe left or right, use the buttons, or pinch to zoom. Original proportions are preserved.
            </p>
          </div>
        )}
      </Modal>
    </SceneShell>
  );
}
