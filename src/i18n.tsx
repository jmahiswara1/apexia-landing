import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Locale = 'id' | 'en';

const STORAGE_KEY = 'apexia-landing:lang';

function detectLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  const tag = (navigator.languages?.[0] ?? navigator.language ?? 'id').toLowerCase();
  return tag.startsWith('id') || tag.startsWith('in') ? 'id' : 'en';
}

const dict = {
  id: {
    // Navbar
    'nav.home': 'Beranda',
    'nav.features': 'Fitur',
    'nav.download': 'Unduh',
    'nav.getApp': 'Unduh App',

    // Hero (HomePage)
    'hero.titleBefore': 'Atur',
    'hero.titleAfter': 'turnamen,',
    'hero.titleLine2': 'main lebih seru bersama teman',
    'hero.subtitle':
      'Susun bagan, catat skor langsung per rack, dan undi giliran break dalam satu aplikasi ringan — langsung dari perangkat Anda tanpa ribet.',
    'hero.ctaPrimary': 'Unduh Apexia',
    'hero.ctaSecondary': 'Lihat Fitur',
    'hero.pill1': 'Mode Pemain & Panitia',
    'hero.pill2': 'Skor Langsung per Rack',
    'hero.pill3': '100% Offline & Privat',
    'hero.pill4': 'Roda Undian Break',
    'hero.pill5': 'Cadangan Data JSON',
    'hero.stat1Tag': 'Format',
    'hero.stat1Value': '6 Format',
    'hero.stat2Tag': 'Kapasitas',
    'hero.stat2Value': '64 Pemain',

    // Features Page
    'features.title': 'Semua yang Anda butuhkan dari meja ke juara',
    'features.subtitle':
      'Baik main santai bareng teman maupun mengelola turnamen klub, Apexia menjaga jadwal, skor, dan klasemen tetap rapi bahkan tanpa koneksi internet.',
    'features.cta': 'Unduh sekarang',
    'features.item1Title': 'Mode Pemain & Mode Panitia',
    'features.item1Desc':
      'Ganti mode kapan saja. Mode Pemain ringkas untuk main bareng teman; Mode Panitia lengkap dengan antrean 4 meja dan kontrol jadwal.',
    'features.item2Title': '6 Format Turnamen Lengkap',
    'features.item2Desc':
      'Single Match, Knockout, Double Elimination dengan bracket reset, Liga hingga 10 putaran, Grup + Knockout, hingga Swiss System.',
    'features.item3Title': 'Skor Langsung per Rack',
    'features.item3Desc':
      'Papan skor besar yang nyaman ditekan dengan tombol + / −, otomatis tersimpan tiap rack, dan validasi target Race to secara instan.',
    'features.item4Title': 'Roda Undian & Undi Break',
    'features.item4Desc':
      'Tentukan siapa break pertama secara adil dengan roda undian berfisika jarum realistis, atau pakai bebas hingga 16 pilihan acak.',
    'features.item5Title': 'Perayaan Juara & Klasemen Otomatis',
    'features.item5Desc':
      'Klasemen, selisih rack, head-to-head, dan tiebreak dihitung otomatis — ditutup dengan animasi perayaan saat juara dinobatkan.',
    'features.item6Title': '100% Offline, Backup JSON & Dwi Bahasa',
    'features.item6Desc':
      'Seluruh data tersimpan lokal di perangkat. Ekspor atau pulihkan semua turnamen dalam satu file JSON, tersedia dalam Bahasa Indonesia & English.',

    // Download Page
    'download.title': 'Pasang Apexia di perangkat Anda',
    'download.subtitle':
      'Gratis, ringan, dan berjalan sepenuhnya offline. Buka sekali di Safari atau Chrome lalu simpan ke Layar Utama.',
    'download.pwaCta': 'Buka Web App',
    'download.copyLink': 'Salin tautan',
    'download.copied': 'Tautan tersalin',
    'download.platIosLabel': 'iPhone & iPad',
    'download.platIosValue': 'Safari Web App',
    'download.platAndroidLabel': 'Android',
    'download.platAndroidValue': 'Chrome Web App',
    'download.platApkLabel': 'Android APK',
    'download.platApkValue': 'Segera hadir',
    'download.guideTitle': 'Pasang ke Layar Utama',
    'download.tabIos': 'iPhone (Safari)',
    'download.tabAndroid': 'Android (Chrome)',
    'download.step1Title': 'Buka Web App',
    'download.step1Desc': 'Buka apexia.gdg.my.id di Safari pada iPhone atau iPad Anda.',
    'download.step2Title': 'Tambahkan ke Layar Utama',
    'download.step2Desc': 'Ketuk ikon Bagikan di bilah bawah Safari, lalu pilih "Add to Home Screen".',
    'download.step3Title': 'Siap dipakai offline',
    'download.step3Desc': 'Ikon Apexia muncul di Home Screen dan langsung berjalan layar penuh tanpa internet.',
    'download.androidStep1Title': 'Buka di Chrome',
    'download.androidStep1Desc': 'Buka apexia.gdg.my.id melalui Google Chrome di perangkat Android Anda.',
    'download.androidStep2Title': 'Pilih Install App',
    'download.androidStep2Desc': 'Ketuk menu di pojok kanan atas, lalu pilih "Install app" atau "Add to Home screen".',
    'download.androidStep3Title': 'Siap dipakai offline',
    'download.androidStep3Desc': 'Apexia langsung terpasang di laci aplikasi Android dan tetap berjalan tanpa koneksi.',

    // Footer
    'footer.tagline': 'Turnamen biliar dalam genggaman.',
    'footer.rights': '© {year} apexia. Semua hak dilindungi.',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.download': 'Download',
    'nav.getApp': 'Get App',

    // Hero (HomePage)
    'hero.titleBefore': 'Run',
    'hero.titleAfter': 'tournaments,',
    'hero.titleLine2': 'play sharper with every rack',
    'hero.subtitle':
      'Build brackets, track live rack-by-rack scores, and spin for first break in one sleek offline app — right from your pocket.',
    'hero.ctaPrimary': 'Download Apexia',
    'hero.ctaSecondary': 'Explore Features',
    'hero.pill1': 'Player & Organizer Modes',
    'hero.pill2': 'Live Rack Scoreboard',
    'hero.pill3': '100% Offline & Private',
    'hero.pill4': 'Spin Wheel Break Draw',
    'hero.pill5': 'Local JSON Backup',
    'hero.stat1Tag': 'Formats',
    'hero.stat1Value': '6 Formats',
    'hero.stat2Tag': 'Capacity',
    'hero.stat2Value': '64 Players',

    // Features Page
    'features.title': 'Everything you need from rack one to champion',
    'features.subtitle':
      'Whether playing casually with friends or running a club cup, Apexia keeps fixtures, scores, and standings effortless — even offline.',
    'features.cta': 'Download now',
    'features.item1Title': 'Player & Organizer Modes',
    'features.item1Desc':
      'Switch modes anytime. Player Mode keeps friendly sessions effortless; Organizer Mode adds a 4-table queue and full schedule control.',
    'features.item2Title': '6 Complete Tournament Formats',
    'features.item2Desc':
      'Single Match, Single Elimination, Double Elimination with reset final, League up to 10 cycles, Groups + Knockout, and Swiss System.',
    'features.item3Title': 'Live Rack-by-Rack Scoring',
    'features.item3Desc':
      'Large thumb-friendly scoreboard with + / − controls, auto-saved on every rack with instant Race-to target validation.',
    'features.item4Title': 'Spin Wheel & First Break Draw',
    'features.item4Desc':
      'Decide first break fairly with a realistic flapper-physics wheel, or spin custom lists with up to 16 random choices.',
    'features.item5Title': 'Champion Celebration & Standings',
    'features.item5Desc':
      'Standings, rack difference, head-to-head, and tiebreakers update automatically — crowned with a celebratory trophy motion.',
    'features.item6Title': '100% Offline, JSON Backup & Bilingual',
    'features.item6Desc':
      'All data stays privately on your device. Export or restore every tournament in one JSON file, available in English & Bahasa Indonesia.',

    // Download Page
    'download.title': 'Install Apexia on your device',
    'download.subtitle':
      'Free, lightweight, and built to run completely offline. Open once in Safari or Chrome and keep it on your Home Screen.',
    'download.pwaCta': 'Launch Web App',
    'download.copyLink': 'Copy link',
    'download.copied': 'Link copied',
    'download.platIosLabel': 'iPhone & iPad',
    'download.platIosValue': 'Safari Web App',
    'download.platAndroidLabel': 'Android',
    'download.platAndroidValue': 'Chrome Web App',
    'download.platApkLabel': 'Android APK',
    'download.platApkValue': 'In progress',
    'download.guideTitle': 'Add to your Home Screen',
    'download.tabIos': 'iPhone (Safari)',
    'download.tabAndroid': 'Android (Chrome)',
    'download.step1Title': 'Open the Web App',
    'download.step1Desc': 'Visit apexia.gdg.my.id in Safari on your iPhone or iPad.',
    'download.step2Title': 'Add to Home Screen',
    'download.step2Desc': 'Tap the Share icon in the Safari toolbar, then select "Add to Home Screen".',
    'download.step3Title': 'Play offline anytime',
    'download.step3Desc': 'Apexia appears on your Home Screen and launches full screen without internet.',
    'download.androidStep1Title': 'Open in Chrome',
    'download.androidStep1Desc': 'Visit apexia.gdg.my.id in Google Chrome on your Android phone.',
    'download.androidStep2Title': 'Select Install App',
    'download.androidStep2Desc': 'Open the top-right browser menu and choose "Install app" or "Add to Home screen".',
    'download.androidStep3Title': 'Play offline anytime',
    'download.androidStep3Desc': 'Apexia installs straight to your app drawer and runs cleanly without signal.',

    // Footer
    'footer.tagline': 'Billiard tournaments in your pocket.',
    'footer.rights': '© {year} apexia. All rights reserved.',
  },
} as const;

export type TranslationKey = keyof typeof dict.id;

type I18nValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const t = (key: TranslationKey, params?: Record<string, string | number>) => {
    let text: string = dict[locale][key] ?? dict.id[key];
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replaceAll(`{${k}}`, String(v));
      }
    }
    return text;
  };

  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
