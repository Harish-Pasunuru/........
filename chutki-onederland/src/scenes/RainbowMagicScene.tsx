import { SceneShell } from '../components/SceneShell';
import { PaintRainbow } from '../activities/PaintRainbow';
import { CloudSvg, StarIcon } from '../art/Icons';
import { RainbowSvg } from '../art/Scenery';
import { useApp } from '../state/AppContext';
import { useLang } from '../i18n/LanguageContext';

/**
 * Scene 8 — Rainbow Magic.
 * A giant pastel rainbow over drifting clouds (parallax), with the
 * touch-to-paint rainbow activity. Gentle only — no flashing, no strobing.
 */
export default function RainbowMagicScene() {
  const { motionSoft } = useApp();
  const { t } = useLang();

  return (
    <SceneShell
      index={6}
      title={{ en: 'Rainbow Magic', te: 'ఇంద్రధనస్సు మాయ' }}
      subtitle={{
        en: 'Paint your own rainbow across the sky!',
        te: 'మీ సొంత ఇంద్రధనస్సును ఆకాశంలో గీయండి!',
      }}
    >
      <div className="paint-stage" style={{ padding: 18 }}>
        {!motionSoft && (
          <>
            <span className="cloud" style={{ top: '8%', left: 0, ['--dur' as string]: '32s' }}>
              <CloudSvg size={130} />
            </span>
            <span className="cloud" style={{ top: '22%', left: 0, ['--dur' as string]: '44s', ['--delay' as string]: '6s' }}>
              <CloudSvg size={96} />
            </span>
            <span className="cloud" style={{ top: '4%', left: 0, ['--dur' as string]: '38s', ['--delay' as string]: '12s' }}>
              <CloudSvg size={110} />
            </span>
          </>
        )}

        <div style={{ position: 'relative', textAlign: 'center', zIndex: 2 }}>
          <RainbowSvg size={430} animated={!motionSoft} />
          <div className="scene-row" aria-hidden="true">
            <StarIcon size={30} />
            <StarIcon size={22} />
            <StarIcon size={30} />
          </div>
          <p className="badge-note">{t('paintRainbow')}</p>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <PaintRainbow />
      </div>
    </SceneShell>
  );
}
