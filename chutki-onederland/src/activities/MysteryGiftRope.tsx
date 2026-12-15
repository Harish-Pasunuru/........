import { useState } from 'react';
import { RopePull } from './RopePull';
import { PhotoSlot } from '../components/PhotoSlot';
import { SparkleBurst, FloatingHearts } from '../components/Particles';
import { ButterflyIcon, HeartIcon, StarIcon, FlowerIcon } from '../art/Icons';
import { siteConfig } from '../config/site.config';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

type Phase = 'idle' | 'opened';

/**
 * Mystery Gift Rope — the PLAYFUL surprise (Teddy Playground activity).
 * This is a SEPARATE experience from the Secret Golden Rope remembrance
 * station; the two are never merged. The gift box wobbles gently, the ribbon
 * unties, the lid opens and a configured Chutki photo rises in a dimensional
 * frame surrounded by butterflies, flowers, hearts and sparkles.
 * Keyboard and tap alternatives included; calm mode supported.
 */
export function MysteryGiftRope() {
  const { playSound, motionSoft } = useApp();
  const { t } = useLang();
  const [phase, setPhase] = useState<Phase>('idle');

  const photoIdx = Math.min(Math.max(siteConfig.mysteryGift.photoIndex - 1, 0), siteConfig.photos.length - 1);
  const photo = siteConfig.photos[photoIdx];

  return (
    <div className="gift-stage">
      <h3 className="activity-title">Mystery Gift Rope</h3>
      <p className="scene-subheading" style={{ marginBottom: 0 }}>
        A playful surprise — pull the golden rope (or tap the big button).
      </p>

      <div className={`gift-box ${phase === 'idle' && !motionSoft ? 'wobble' : ''} ${phase === 'opened' ? 'open' : ''}`}>
        <div className="gift-bow" aria-hidden="true">
          <svg viewBox="0 0 120 70" width="110" aria-hidden="true">
            <path d="M60 40 C 30 4, 4 16, 22 38 C 32 50, 50 46, 60 40 Z" fill="#F6D36B" stroke="#A97C1C" strokeWidth="3" />
            <path d="M60 40 C 90 4, 116 16, 98 38 C 88 50, 70 46, 60 40 Z" fill="#F6D36B" stroke="#A97C1C" strokeWidth="3" />
            <circle cx="60" cy="42" r="10" fill="#FCE9A8" stroke="#A97C1C" strokeWidth="3" />
          </svg>
        </div>
        <div className="gift-box-lid" />
        <div className="gift-ribbon-v" />
        <div className="gift-box-body" />
      </div>

      {phase === 'idle' ? (
        <RopePull
          threshold={siteConfig.limits.ropeThreshold}
          label="Mystery gift rope"
          onComplete={() => {
            setPhase('opened');
            playSound('giftOpen');
          }}
        />
      ) : (
        <div style={{ textAlign: 'center', width: '100%', position: 'relative' }}>
          <div className="reveal-photo" style={{ margin: '0 auto' }}>
            <PhotoSlot src={photo.path} alt={photo.alt} />
            <strong style={{ display: 'block', textAlign: 'center', marginTop: 8 }}>{photo.caption}</strong>
            {!motionSoft && <SparkleBurst x={20} y={12} count={8} />}
          </div>

          <div className="scene-row" style={{ marginTop: 12 }} aria-hidden="true">
            <ButterflyIcon size={44} />
            <FlowerIcon size={40} />
            <HeartIcon size={40} />
            <StarIcon size={38} />
            <ButterflyIcon size={44} />
          </div>

          <h4 className="scene-heading" style={{ fontSize: 'clamp(1.3rem,4.4vw,1.9rem)', marginTop: 10 }}>
            {siteConfig.mysteryGift.greetingEn}
          </h4>

          {!motionSoft && <FloatingHearts count={6} />}

          <div className="scene-row" style={{ marginTop: 12 }}>
            <button
              type="button"
              className="btn3d btn3d--peach"
              onClick={() => {
                setPhase('idle');
                playSound('pluck');
              }}
            >
              {t('replay')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
