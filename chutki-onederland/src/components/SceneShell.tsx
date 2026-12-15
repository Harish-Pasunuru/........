import { useEffect, useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';
import type { Bilingual } from '../config/site.config';
import { BiText } from './BiText';

interface SceneShellProps {
  index: number;
  title: Bilingual;
  subtitle?: Bilingual;
  children: ReactNode;
}

/**
 * Common scene chrome: accessible heading (focused after navigation for
 * screen readers), paper-like transition wrapper, bilingual titles.
 */
export function SceneShell({ index, title, subtitle, children }: SceneShellProps) {
  const { motionSoft, speak } = useApp();
  const { t } = useLang();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Move focus to the scene heading so keyboard/screen-reader users land here.
    headingRef.current?.focus();
    speak(title.en, title.te);
  }, [index]);

  return (
    <motion.section
      className="scene"
      initial={motionSoft ? { opacity: 0 } : { opacity: 0, x: 56, rotateY: -7 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      exit={motionSoft ? { opacity: 0 } : { opacity: 0, x: -56, rotateY: 7 }}
      transition={{ duration: motionSoft ? 0.18 : 0.5, ease: 'easeOut' }}
      aria-label={t('sceneOf', { n: index + 1, total: 11 })}
    >
      <h1 className="scene-heading" ref={headingRef} tabIndex={-1}>
        <BiText value={title} />
      </h1>
      {subtitle && (
        <p className="scene-subheading">
          <BiText value={subtitle} />
        </p>
      )}
      {children}
    </motion.section>
  );
}
