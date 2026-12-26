import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import {
  ChampionDemo,
  FormatsDemo,
  ModesDemo,
  OfflineDemo,
  ScoreboardDemo,
  WheelDemo,
} from '../components/FeatureDemos';
import { useI18n, type TranslationKey } from '../i18n';
import { generate, type GenerationRun } from '../lib/ui-generation';

const SPRING_RAIL = { type: 'spring', duration: 0.4, bounce: 0 } as const;
const EASE_OUT = [0.2, 0, 0, 1] as const;
const PRESS_TAP = { scale: 0.96 } as const;

type FeatureSpec = {
  id: string;
  num: string;
  art: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  Demo: ComponentType;
};

const FEATURES: readonly FeatureSpec[] = [
  {
    id: 'modes',
    num: '01',
    art: '/assets/profile-blue.png',
    titleKey: 'features.item1Title',
    descKey: 'features.item1Desc',
    Demo: ModesDemo,
  },
  {
    id: 'formats',
    num: '02',
    art: '/assets/bracket-blue.png',
    titleKey: 'features.item2Title',
    descKey: 'features.item2Desc',
    Demo: FormatsDemo,
  },
  {
    id: 'scoring',
    num: '03',
    art: '/assets/rack-blue.png',
    titleKey: 'features.item3Title',
    descKey: 'features.item3Desc',
    Demo: ScoreboardDemo,
  },
  {
    id: 'wheel',
    num: '04',
    art: '/assets/wheel-blue.png',
    titleKey: 'features.item4Title',
    descKey: 'features.item4Desc',
    Demo: WheelDemo,
  },
  {
    id: 'champion',
    num: '05',
    art: '/assets/trophy-blue.png',
    titleKey: 'features.item5Title',
    descKey: 'features.item5Desc',
    Demo: ChampionDemo,
  },
  {
    id: 'offline',
    num: '06',
    art: '/assets/table-blue.png',
    titleKey: 'features.item6Title',
    descKey: 'features.item6Desc',
    Demo: OfflineDemo,
  },
];

export function FeaturesPage() {
  const { t } = useI18n();
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const stageRef = useRef<HTMLDivElement>(null);
  const genRunRef = useRef<GenerationRun | null>(null);

  const activeFeature = FEATURES[activeIdx];
  const ActiveDemo = activeFeature.Demo;

  const triggerStageGeneration = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    genRunRef.current?.cancel();
    genRunRef.current = generate(el, {
      variant: 'generation',
      mode: 'skeleton',
      duration: 1800,
      fadeAt: 1050,
      fadeIn: 480,
      maxParts: 32,
      keys: 4,
    });
  }, []);

  // Run transitions-ui-generation once on initial mount after fonts & layout settle
  useLayoutEffect(() => {
    let cancelled = false;
    let rafId = 0;

    const start = async () => {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      if (cancelled) return;
      rafId = window.requestAnimationFrame(() => {
        if (!cancelled) triggerStageGeneration();
      });
    };

    void start();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      genRunRef.current?.cancel();
      genRunRef.current = null;
    };
  }, [triggerStageGeneration]);

  const selectIndex = useCallback((nextIdx: number) => {
    setActiveIdx((curr) => {
      const wrapped = (nextIdx + FEATURES.length) % FEATURES.length;
      if (wrapped === curr) return curr;
      setDirection(wrapped > curr ? 1 : -1);
      return wrapped;
    });
  }, []);

  // Keyboard navigation when focused on page
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        selectIndex(activeIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        selectIndex(activeIdx - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, selectIndex]);

  return (
    <MotionConfig reducedMotion="user">
    <section className="page-container ft-page">
      {/* Left-aligned Editorial Header with Stepper */}
      <header className="ft-header">
        <div className="ft-header-copy">
          <h1 className="ft-title">{t('features.title')}</h1>
          <p className="ft-subtitle">{t('features.subtitle')}</p>
        </div>

        <div className="ft-stepper">
          <span className="ft-counter" aria-live="polite">
            {activeFeature.num} / 0{FEATURES.length}
          </span>
          <div className="ft-stepper-btns">
            <motion.button
              type="button"
              whileTap={PRESS_TAP}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="ft-circle-btn"
              onClick={() => selectIndex(activeIdx - 1)}
              aria-label={t('features.prev')}
            >
              <ArrowLeft size={16} strokeWidth={2} />
            </motion.button>
            <motion.button
              type="button"
              whileTap={PRESS_TAP}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="ft-circle-btn"
              onClick={() => selectIndex(activeIdx + 1)}
              aria-label={t('features.next')}
            >
              <ArrowRight size={16} strokeWidth={2} />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Asymmetric Split Interactive Workbench */}
      <div className="ft-workbench">
        {/* Left: Hairline Chapter Rail (zero card grid) */}
        <nav className="ft-rail" aria-label="Apexia features">
          {FEATURES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                className={`ft-rail-item ${isActive ? 'is-active' : ''}`}
                onClick={() => selectIndex(idx)}
                aria-current={isActive ? 'step' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="ft-rail-bar"
                    className="ft-rail-bar"
                    transition={SPRING_RAIL}
                    aria-hidden="true"
                  />
                )}
                <span className="ft-rail-num">{item.num}</span>
                <span className="ft-rail-text">
                  <span className="ft-rail-title">{t(item.titleKey)}</span>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.span
                        className="ft-rail-desc"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {t(item.descKey)}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right: Live Playable Interactive Stage (generated via transitions-ui-generation on mount) */}
        <div className="ft-stage-wrap">
          <div ref={stageRef} className="ft-stage">
            <div className="ft-stage-head">
              <div className="ft-stage-identity">
                <span className="ft-stage-art">
                  <img src={activeFeature.art} alt="" width={40} height={40} />
                </span>
                <div>
                  <span className="ft-stage-index">{activeFeature.num}</span>
                  <h2 className="ft-stage-title">{t(activeFeature.titleKey)}</h2>
                </div>
              </div>

              <button
                type="button"
                className="ft-replay-btn"
                onClick={triggerStageGeneration}
                title={t('features.replayGen')}
                aria-label={t('features.replayGen')}
              >
                <RotateCcw size={14} aria-hidden="true" />
              </button>
            </div>

            <div className="ft-stage-canvas">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeFeature.id}
                  initial={{ opacity: 0, x: direction * 14 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.25, ease: EASE_OUT },
                  }}
                  exit={{
                    opacity: 0,
                    x: direction * -12,
                    transition: { duration: 0.15, ease: EASE_OUT },
                  }}
                >
                  <ActiveDemo />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Closing CTA Band */}
      <div className="ft-footer-band">
        <p>{t('features.ctaLine')}</p>
        <Link to="/download" className="btn btn-primary ft-cta-btn">
          <span>{t('features.cta')}</span>
          <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
        </Link>
      </div>
    </section>
    </MotionConfig>
  );
}
