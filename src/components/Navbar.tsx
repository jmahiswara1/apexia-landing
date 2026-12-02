import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n, type TranslationKey } from '../i18n';

const NAV_ITEMS: readonly { to: string; end?: boolean; labelKey: TranslationKey }[] = [
  { to: '/', end: true, labelKey: 'nav.home' },
  { to: '/fitur', labelKey: 'nav.features' },
  { to: '/download', labelKey: 'nav.download' },
];

export function Navbar() {
  const { locale, setLocale, t } = useI18n();
  const { pathname } = useLocation();

  const pillRef = useRef<HTMLDivElement>(null);
  const activeBarRef = useRef<HTMLSpanElement>(null);
  const hoverBarRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hasMeasuredActive = useRef(false);
  const isHoverVisible = useRef(false);

  const syncActiveBar = useCallback(
    (instant: boolean) => {
      const bar = activeBarRef.current;
      if (!bar) return;

      const activeIdx = NAV_ITEMS.findIndex((item) =>
        item.end ? pathname === item.to : pathname.startsWith(item.to)
      );
      const el = linkRefs.current[activeIdx];
      if (!el) {
        bar.style.opacity = '0';
        return;
      }

      if (instant) {
        bar.style.transition = 'none';
      }
      bar.style.transform = `translate3d(${el.offsetLeft}px, 0, 0)`;
      bar.style.width = `${el.offsetWidth}px`;
      bar.style.opacity = '1';

      if (instant) {
        void bar.offsetWidth;
        bar.style.transition = '';
      }
    },
    [pathname]
  );

  const syncActiveBarRef = useRef(syncActiveBar);
  syncActiveBarRef.current = syncActiveBar;

  // Smooth spring glide on route or locale change; snap only on very first mount
  useLayoutEffect(() => {
    syncActiveBar(!hasMeasuredActive.current);
    hasMeasuredActive.current = true;
  }, [syncActiveBar, locale]);

  // Snap only on window resize or initial webfont load (never on route click)
  useEffect(() => {
    const onResize = () => syncActiveBarRef.current(true);
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(() => syncActiveBarRef.current(true));
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const moveHoverBar = (el: HTMLAnchorElement) => {
    const bar = hoverBarRef.current;
    if (!bar) return;

    if (!isHoverVisible.current) {
      bar.style.transition = 'none';
      bar.style.transform = `translate3d(${el.offsetLeft}px, 0, 0)`;
      bar.style.width = `${el.offsetWidth}px`;
      void bar.offsetWidth;
      bar.style.transition = '';
      isHoverVisible.current = true;
    } else {
      bar.style.transform = `translate3d(${el.offsetLeft}px, 0, 0)`;
      bar.style.width = `${el.offsetWidth}px`;
    }
    bar.style.opacity = '1';
  };

  const hideHoverBar = () => {
    const bar = hoverBarRef.current;
    if (!bar) return;
    isHoverVisible.current = false;
    bar.style.opacity = '0';
  };

  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Primary">
        <Link to="/" className="brand-mark">
          <span className="brand-icon" aria-hidden="true">
            <img src="/assets/rack-blue.png" alt="" width={22} height={22} style={{ objectFit: 'contain' }} />
          </span>
          <span className="brand-wordmark">apexia</span>
        </Link>

        <div
          ref={pillRef}
          className="nav-pill"
          onMouseLeave={hideHoverBar}
          onBlur={(e) => {
            if (!pillRef.current?.contains(e.relatedTarget as Node | null)) {
              hideHoverBar();
            }
          }}
        >
          <span ref={hoverBarRef} className="nav-pill-hover" aria-hidden="true" />
          <span ref={activeBarRef} className="nav-pill-active" aria-hidden="true" />

          {NAV_ITEMS.map((item, idx) => (
            <NavLink
              key={item.to}
              ref={(node) => {
                linkRefs.current[idx] = node;
              }}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onMouseEnter={(e) => moveHoverBar(e.currentTarget)}
              onFocus={(e) => moveHoverBar(e.currentTarget)}
              onClick={hideHoverBar}
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={`lang-btn${locale === 'id' ? ' active' : ''}`}
              onClick={() => setLocale('id')}
            >
              ID
            </button>
            <button
              type="button"
              className={`lang-btn${locale === 'en' ? ' active' : ''}`}
              onClick={() => setLocale('en')}
            >
              EN
            </button>
          </div>
          <Link to="/download" className="btn btn-primary">
            {t('nav.getApp')}
          </Link>
        </div>
      </nav>
    </header>
  );
}
