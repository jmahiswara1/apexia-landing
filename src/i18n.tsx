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
      'Susun bagan biliar, badminton, hingga olahraga lainnya, catat skor langsung, dan undi giliran main dalam satu aplikasi ringan langsung dari perangkat Anda.',
    'hero.ctaPrimary': 'Unduh Apexia',
    'hero.ctaSecondary': 'Lihat Fitur',
    'hero.pill1': 'Mode Pemain & Panitia',
    'hero.pill2': 'Skor Langsung per Laga',
    'hero.pill3': '100% Offline & Privat',
    'hero.pill4': 'Roda Undian & Giliran',
    'hero.pill5': 'Cadangan Data JSON',
    'hero.stat1Tag': 'Format',
    'hero.stat1Value': '6 Format',
    'hero.stat2Tag': 'Kapasitas',
    'hero.stat2Value': '64 Pemain',

    // Features Page
    'features.title': 'Semua yang Anda butuhkan dari laga pertama ke juara',
    'features.subtitle':
      'Coba langsung cara kerja tiap fitur di bawah. Cocok untuk biliar, badminton, hingga turnamen komunitas lainnya, cepat bahkan tanpa internet.',
    'features.cta': 'Unduh Apexia',
    'features.ctaLine': 'Siap dipakai untuk turnamen biliar, badminton, atau laga bareng teman malam ini.',
    'features.prev': 'Fitur sebelumnya',
    'features.next': 'Fitur berikutnya',
    'features.replayGen': 'Ulangi build UI',
    'features.item1Title': 'Mode Pemain & Mode Panitia',
    'features.item1Desc':
      'Ganti mode kapan saja. Mode Pemain ringkas untuk main bareng teman; Mode Panitia lengkap dengan antrean 4 arena/meja dan kontrol jadwal.',
    'features.item2Title': '6 Format Turnamen Lengkap',
    'features.item2Desc':
      'Single Match, Knockout, Double Elimination dengan bracket reset, Liga hingga 10 putaran, Grup + Knockout, hingga Swiss System.',
    'features.item3Title': 'Skor Langsung per Laga',
    'features.item3Desc':
      'Papan skor besar yang nyaman ditekan dengan tombol + dan −, tersimpan tiap poin atau rack, dengan validasi target skor secara instan.',
    'features.item4Title': 'Roda Undian & Acak Giliran',
    'features.item4Desc':
      'Tentukan giliran main pertama atau acak pasangan secara adil dengan roda undian berfisika jarum realistis hingga 16 pilihan.',
    'features.item5Title': 'Perayaan Juara & Klasemen Otomatis',
    'features.item5Desc':
      'Klasemen, selisih skor, head-to-head, dan tiebreak dihitung otomatis, ditutup perayaan trofi saat juara dinobatkan.',
    'features.item6Title': '100% Offline, Backup JSON & Dwi Bahasa',
    'features.item6Desc':
      'Seluruh data tersimpan lokal di perangkat. Ekspor atau pulihkan semua turnamen dalam satu file JSON dalam Bahasa Indonesia & English.',

    // Interactive Demo Labels (ID)
    'demo.modePlayer': 'Mode Pemain',
    'demo.modeOrganizer': 'Mode Panitia',
    'demo.playerHint': 'Langsung mulai pertandingan santai tanpa antrean lapangan atau meja.',
    'demo.organizerHint': 'Ketuk lapangan atau meja untuk mengubah status antrean secara langsung.',
    'demo.table': 'Arena',
    'demo.playing': 'Sedang main',
    'demo.ready': 'Siap pakai',
    'demo.quickMatch': 'Laga cepat · Multi-olahraga',
    'demo.playersReady': '4 pemain siap tanding',
    'demo.formatPlayers': 'Kapasitas',
    'demo.formatRounds': 'Struktur',
    'demo.raceTo': 'Target skor',
    'demo.winner': 'Pemenang',
    'demo.resetScore': 'Ulang skor',
    'demo.tapPlusHint': 'Tekan + atau − untuk uji papan skor langsung (5 biliar, 11 pingpong, 21 badminton).',
    'demo.spinWheel': 'Putar roda',
    'demo.spinning': 'Memutar...',
    'demo.firstBreak': 'Giliran main pertama',
    'demo.spinHint': 'Putar untuk mengundi giliran main atau acak pasangan.',
    'demo.wheelPlayers': 'Peserta undian',
    'demo.wheelToggleHint': 'Ketuk nama untuk mengatur peserta (min. 2).',
    'demo.crownChampion': 'Nobatkan juara',
    'demo.resetFinal': 'Ulang simulasi',
    'demo.championLabel': 'Juara Turnamen',
    'demo.standingsColPlayer': 'Pemain',
    'demo.standingsColWl': 'M-K',
    'demo.standingsColDiff': 'Selisih',
    'demo.offlineToggle': 'Mode Pesawat',
    'demo.offlineActive': 'Offline aktif · tersimpan lokal',
    'demo.onlineActive': 'Tersimpan lokal di perangkat',
    'demo.exportJson': 'Ekspor JSON',
    'demo.exportedJson': 'Snapshot siap',
    'demo.storageLocal': 'Penyimpanan lokal',
    'demo.tournamentsSaved': '4 turnamen · 18 pertandingan',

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
    'footer.tagline': 'Turnamen olahraga & main bareng dalam genggaman.',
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
    'hero.titleLine2': 'play sharper every match',
    'hero.subtitle':
      'Build brackets for billiard, badminton, and more, track live match scores, and spin for first turn in one sleek offline app right from your pocket.',
    'hero.ctaPrimary': 'Download Apexia',
    'hero.ctaSecondary': 'Explore Features',
    'hero.pill1': 'Player & Organizer Modes',
    'hero.pill2': 'Live Match Scoreboard',
    'hero.pill3': '100% Offline & Private',
    'hero.pill4': 'Spin Wheel & Turn Draw',
    'hero.pill5': 'Local JSON Backup',
    'hero.stat1Tag': 'Formats',
    'hero.stat1Value': '6 Formats',
    'hero.stat2Tag': 'Capacity',
    'hero.stat2Value': '64 Players',

    // Features Page
    'features.title': 'Everything you need from opening match to champion',
    'features.subtitle':
      'Try each feature live below. Built for billiard, badminton, and multi-sport club nights, fast even offline.',
    'features.cta': 'Download Apexia',
    'features.ctaLine': 'Ready for billiard, badminton, or friendly club nights straight from the browser.',
    'features.prev': 'Previous feature',
    'features.next': 'Next feature',
    'features.replayGen': 'Replay UI build',
    'features.item1Title': 'Player & Organizer Modes',
    'features.item1Desc':
      'Switch modes anytime. Player Mode keeps friendly sessions effortless; Organizer Mode adds a 4-court/table queue and full schedule control.',
    'features.item2Title': '6 Complete Tournament Formats',
    'features.item2Desc':
      'Single Match, Single Elimination, Double Elimination with reset final, League up to 10 cycles, Groups + Knockout, and Swiss System.',
    'features.item3Title': 'Live Match Scoreboard',
    'features.item3Desc':
      'Large thumb-friendly scoreboard with + and − controls, auto-saved every point or rack with instant target validation.',
    'features.item4Title': 'Spin Wheel & Random Draw',
    'features.item4Desc':
      'Decide first turn or shuffle pairings fairly with a realistic flapper-physics wheel, supporting up to 16 random choices.',
    'features.item5Title': 'Champion Celebration & Standings',
    'features.item5Desc':
      'Standings, score difference, head-to-head, and tiebreakers update automatically, finished with a trophy celebration.',
    'features.item6Title': '100% Offline, JSON Backup & Bilingual',
    'features.item6Desc':
      'All data stays privately on your device. Export or restore every tournament in one JSON file, available in English & Bahasa Indonesia.',

    // Interactive Demo Labels (EN)
    'demo.modePlayer': 'Player Mode',
    'demo.modeOrganizer': 'Organizer Mode',
    'demo.playerHint': 'Start casual sessions right away without court or table queues.',
    'demo.organizerHint': 'Tap any court or table to toggle its live queue status.',
    'demo.table': 'Court',
    'demo.playing': 'In play',
    'demo.ready': 'Open',
    'demo.quickMatch': 'Quick session · Multi-sport',
    'demo.playersReady': '4 players checked in',
    'demo.formatPlayers': 'Capacity',
    'demo.formatRounds': 'Structure',
    'demo.raceTo': 'Target score',
    'demo.winner': 'Winner',
    'demo.resetScore': 'Reset score',
    'demo.tapPlusHint': 'Tap + or − to test live scoring (5 billiard, 11 ping-pong, 21 badminton).',
    'demo.spinWheel': 'Spin wheel',
    'demo.spinning': 'Spinning...',
    'demo.firstBreak': 'First turn goes to',
    'demo.spinHint': 'Spin to draw first turn or shuffle pairings.',
    'demo.wheelPlayers': 'Players in draw',
    'demo.wheelToggleHint': 'Tap any player to toggle them in or out (min. 2).',
    'demo.crownChampion': 'Crown champion',
    'demo.resetFinal': 'Reset match',
    'demo.championLabel': 'Tournament Champion',
    'demo.standingsColPlayer': 'Player',
    'demo.standingsColWl': 'W-L',
    'demo.standingsColDiff': 'Diff',
    'demo.offlineToggle': 'Airplane Mode',
    'demo.offlineActive': 'Offline active · saved locally',
    'demo.onlineActive': 'Stored locally on device',
    'demo.exportJson': 'Export JSON',
    'demo.exportedJson': 'Snapshot ready',
    'demo.storageLocal': 'Local storage',
    'demo.tournamentsSaved': '4 tournaments · 18 matches',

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
    'footer.tagline': 'Tournaments with friends, right in your pocket.',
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
