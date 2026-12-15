import { useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { Modal } from './Modal';
import { useApp } from '../state/AppContext';

interface RoyalMemoryFrameProps {
  src: string;
  alt: string;
  caption?: string;
}

export function RoyalMemoryFrame({ src, alt, caption = 'AI-created remembrance portrait' }: RoyalMemoryFrameProps) {
  const { motionSoft } = useApp();
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  const portrait = (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );

  return (
    <>
      <div className="royal-memory">
        <div className="royal-memory__light" aria-hidden="true" />
        <div className="royal-memory__lamp royal-memory__lamp--left" aria-hidden="true">
          <span />
        </div>
        <div className="royal-memory__lamp royal-memory__lamp--right" aria-hidden="true">
          <span />
        </div>
        <div className="royal-memory__flora royal-memory__flora--left" aria-hidden="true">
          <i className="royal-memory__lily" />
          <i className="royal-memory__leaf" />
          <i className="royal-memory__leaf" />
        </div>
        <div className="royal-memory__flora royal-memory__flora--right" aria-hidden="true">
          <i className="royal-memory__lily" />
          <i className="royal-memory__leaf" />
          <i className="royal-memory__leaf" />
        </div>
        <motion.button
          type="button"
          className="royal-memory__frame"
          onClick={() => setOpen(true)}
          aria-label="Enlarge Thathayya's remembrance portrait"
          initial={motionSoft ? { opacity: 0 } : { opacity: 0, scale: 0.91, rotateY: -7, y: 16 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
          transition={{ duration: motionSoft ? 0.18 : 0.85, ease: 'easeOut' }}
          whileTap={motionSoft ? undefined : { scale: 0.985 }}
        >
          <span className="royal-memory__corner royal-memory__corner--tl" aria-hidden="true" />
          <span className="royal-memory__corner royal-memory__corner--tr" aria-hidden="true" />
          <span className="royal-memory__corner royal-memory__corner--bl" aria-hidden="true" />
          <span className="royal-memory__corner royal-memory__corner--br" aria-hidden="true" />
          <span className="royal-memory__portrait">
            {failed ? <span className="royal-memory__error">The remembrance portrait could not be loaded.</span> : portrait}
          </span>
        </motion.button>
        {!motionSoft && (
          <div className="royal-memory__petals" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => <i key={i} style={{ '--petal': i } as CSSProperties} />)}
          </div>
        )}
        <p className="royal-memory__caption">{caption}</p>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="royal-memory-title" className="royal-memory-modal">
        <h2 id="royal-memory-title" className="sr-only">Thathayya's remembrance portrait</h2>
        <div className="royal-memory-modal__image">
          {failed ? <p>The remembrance portrait could not be loaded.</p> : portrait}
        </div>
        <p className="royal-memory__caption">{caption}</p>
      </Modal>
    </>
  );
}
