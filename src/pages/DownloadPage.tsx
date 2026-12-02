import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { siteConfig } from '../config';
import { useI18n } from '../i18n';

type GuidePlatform = 'ios' | 'android';
type StagePhone = 'splash' | 'home';

function detectDefaultPlatform(): GuidePlatform {
  if (typeof navigator === 'undefined') return 'ios';
  return /android/i.test(navigator.userAgent) ? 'android' : 'ios';
}

export function DownloadPage() {
  const { t, locale } = useI18n();
  const [platform, setPlatform] = useState<GuidePlatform>(detectDefaultPlatform);
  const [activePhone, setActivePhone] = useState<StagePhone>('home');
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.downloads.webAppUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  const steps =
    platform === 'ios'
      ? [
          { num: '01', title: t('download.step1Title'), desc: t('download.step1Desc') },
          { num: '02', title: t('download.step2Title'), desc: t('download.step2Desc') },
          { num: '03', title: t('download.step3Title'), desc: t('download.step3Desc') },
        ]
      : [
          { num: '01', title: t('download.androidStep1Title'), desc: t('download.androidStep1Desc') },
          { num: '02', title: t('download.androidStep2Title'), desc: t('download.androidStep2Desc') },
          { num: '03', title: t('download.androidStep3Title'), desc: t('download.androidStep3Desc') },
        ];

  const splashAlt =
    locale === 'id'
      ? 'Layar pembuka aplikasi Apexia di iPhone'
      : 'Apexia launch screen on iPhone';

  const homeAlt =
    locale === 'id'
      ? 'Tampilan Beranda aplikasi Apexia di iPhone dengan kartu Play with friends'
      : 'Apexia Home screen on iPhone showing Play with friends card';

  return (
    <section className="page-container dl-page">
      {/* Asymmetric Split Install Hero */}
      <div className="dl-hero">
        <div className="dl-hero-copy">
          <h1 className="dl-title">{t('download.title')}</h1>
          <p className="dl-subtitle">{t('download.subtitle')}</p>

          <div className="dl-actions">
            <a
              href={siteConfig.downloads.webAppUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary dl-btn-primary"
            >
              <span>{t('download.pwaCta')}</span>
              <ArrowUpRight size={15} strokeWidth={2} className="btn-arrow" aria-hidden="true" />
            </a>

            <button
              type="button"
              className="btn btn-secondary dl-btn-copy"
              onClick={handleCopyUrl}
              aria-live="polite"
            >
              {copied ? (
                <Check size={14} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Copy size={14} strokeWidth={2} aria-hidden="true" />
              )}
              <span>{copied ? t('download.copied') : t('download.copyLink')}</span>
            </button>
          </div>

          <dl className="dl-platforms">
            <div className="dl-platform-item">
              <dt>{t('download.platIosLabel')}</dt>
              <dd>{t('download.platIosValue')}</dd>
            </div>
            <div className="dl-platform-item">
              <dt>{t('download.platAndroidLabel')}</dt>
              <dd>{t('download.platAndroidValue')}</dd>
            </div>
            <div className="dl-platform-item dl-platform-item--muted">
              <dt>{t('download.platApkLabel')}</dt>
              <dd>{t('download.platApkValue')}</dd>
            </div>
          </dl>
        </div>

        {/* Frameless Dual-iPhone Studio Stage */}
        <div className="dl-stage">
          <button
            type="button"
            className={`dl-stage-phone dl-stage-phone--splash ${activePhone === 'splash' ? 'is-front' : 'is-back'}`}
            onClick={() => setActivePhone('splash')}
            aria-pressed={activePhone === 'splash'}
            aria-label={splashAlt}
          >
            <picture>
              <source srcSet="/assets/hero-phone-splash.webp" type="image/webp" />
              <img
                src="/assets/hero-phone-splash.png"
                alt={splashAlt}
                width={580}
                height={1181}
                fetchPriority="high"
                decoding="async"
                draggable={false}
              />
            </picture>
          </button>

          <button
            type="button"
            className={`dl-stage-phone dl-stage-phone--home ${activePhone === 'home' ? 'is-front' : 'is-back'}`}
            onClick={() => setActivePhone('home')}
            aria-pressed={activePhone === 'home'}
            aria-label={homeAlt}
          >
            <picture>
              <source srcSet="/assets/hero-phone-home.webp" type="image/webp" />
              <img
                src="/assets/hero-phone-home.png"
                alt={homeAlt}
                width={580}
                height={1181}
                fetchPriority="high"
                decoding="async"
                draggable={false}
              />
            </picture>
          </button>
        </div>
      </div>

      {/* Editorial 3-Step Install Guide (no box-in-box cards) */}
      <section className="dl-guide" aria-labelledby="dl-guide-title">
        <div className="dl-guide-head">
          <h2 id="dl-guide-title">{t('download.guideTitle')}</h2>

          <div className="dl-tabs" role="tablist" aria-label={t('download.guideTitle')}>
            <button
              type="button"
              role="tab"
              aria-selected={platform === 'ios'}
              className={`dl-tab ${platform === 'ios' ? 'active' : ''}`}
              onClick={() => setPlatform('ios')}
            >
              {t('download.tabIos')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={platform === 'android'}
              className={`dl-tab ${platform === 'android' ? 'active' : ''}`}
              onClick={() => setPlatform('android')}
            >
              {t('download.tabAndroid')}
            </button>
          </div>
        </div>

        <ol className="dl-steps">
          {steps.map((step, idx) => (
            <li
              key={`${platform}-${step.num}`}
              className={`dl-step ${idx === 0 ? 'dl-step--lead' : ''}`}
            >
              <span className="dl-step-num" aria-hidden="true">
                {step.num}
              </span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
