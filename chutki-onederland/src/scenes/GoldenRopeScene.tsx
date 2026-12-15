import { useState } from 'react';
import { motion } from 'framer-motion';
import { SceneShell } from '../components/SceneShell';
import { FallingPetals, SparkleBurst } from '../components/Particles';
import { RopePull } from '../activities/RopePull';
import { RoyalMemoryFrame } from '../components/RoyalMemoryFrame';
import { siteConfig } from '../config/site.config';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

/**
 * Scene 6 — Secret Golden Rope (Thathayya remembrance).
 * A respectful, calm, dignified and skippable tribute. Pulling the virtual
 * rope (or the large tap button / keyboard) parts a velvet golden curtain and
 * opens a royal frame with the commemorative artwork, warm light, softly
 * falling petals and gentle stars. Only the SURROUNDING environment animates —
 * the portrait itself never animates, and no voice is ever synthesized.
 * The artwork is clearly labelled as an imagined portrait and only the
 * surrounding environment performs the staged 3D reveal.
 */
export default function GoldenRopeScene() {
  const { playSound, motionSoft } = useApp();
  const { t } = useLang();
  const [revealed, setRevealed] = useState(false);

  const { thathayya, familyAssets } = siteConfig;

  return (
    <SceneShell
      index={5}
      title={{ en: 'Secret Golden Rope', te: 'రహస్య బంగారు తాడు' }}
      subtitle={{
        en: 'A gentle remembrance, made with love. This scene can be skipped at any time.',
        te: 'ప్రేమతో తయారు చేసిన మెత్తని స్మరణ. ఈ దృశ్యాన్ని ఎప్పుడైనా దాటవచ్చు.',
      }}
    >
      <div className="remembrance-stage">
        {/* Velvet golden curtain */}
        <div className={`curtain curtain--left ${revealed ? 'open' : ''}`} aria-hidden="true" />
        <div className={`curtain curtain--right ${revealed ? 'open' : ''}`} aria-hidden="true" />

        <div className="lotus-frame">
          {revealed ? (
            <motion.div
              className="remembrance-reveal"
              initial={motionSoft ? { opacity: 0 } : { opacity: 0, scale: 0.78, rotateY: -12, y: 24 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
              transition={{ duration: motionSoft ? 0.18 : 0.9, delay: motionSoft ? 0 : 0.55, ease: 'easeOut' }}
            >
              <div className="royal-remembrance-wrap">
                <RoyalMemoryFrame
                  src={familyAssets.thathayyaComposite}
                  alt={`AI-created remembrance portrait of Thathayya holding baby ${siteConfig.child.nickname}.`}
                  caption={thathayya.artworkCaption}
                />
                {!motionSoft && <SparkleBurst x={50} y={30} count={8} />}
              </div>

              <div className="remembrance-message">
                <span className="remembrance-message__heart" aria-hidden="true">♥</span>
                <h2>{thathayya.heading}</h2>
                <p>{thathayya.tributeEn}</p>
              </div>

              {!motionSoft && <FallingPetals count={12} />}

              <div className="scene-row" style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className="btn3d btn3d--peach"
                  onClick={() => {
                    setRevealed(false);
                    playSound('pluck');
                  }}
                >
                  {t('reset')}
                </button>
                <span className="badge-note">🕊 {t('skipScene')} — use the {t('next')} button below.</span>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="scene-card" style={{ textAlign: 'center', maxWidth: 460 }}>
                <p>
                  Behind this golden rope is a quiet moment of love and remembrance for Thathayya. Whenever your
                  family is ready, pull the rope gently — or tap the big button.
                </p>
                <p className="draft-label">
                  Screen-only play. Please do not copy this with real ropes. The scene is calm and dignified, with
                  no sudden motion or sound.
                </p>
              </div>

              <RopePull
                threshold={siteConfig.limits.ropeThreshold}
                label="Secret golden rope for the remembrance reveal"
                length={150}
                onComplete={() => {
                  setRevealed(true);
                  playSound('chime');
                }}
              >
                <span />
              </RopePull>

              <p id="skip-note" className="badge-note">
                This scene is optional and skippable — {t('skipScene')} with the {t('next')} button below.
              </p>
            </>
          )}
        </div>
      </div>
    </SceneShell>
  );
}
