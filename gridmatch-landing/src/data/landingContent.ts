export type Language = 'id' | 'en';

export type TagCategory =
  | 'goal'
  | 'attack'
  | 'defense'
  | 'restart'
  | 'foul'
  | 'special';

export interface TagButtonItem {
  id: string;
  label: string;
  category: TagCategory;
  twoTap?: boolean;
}

export interface DummyEventLog {
  id: string;
  time: string;
  label: string;
  team: 'Home' | 'Opponent';
  category: TagCategory;
  starred?: boolean;
}

export interface CourtPin {
  id: string;
  xPercent: number;
  yPercent: number;
  code: string;
  category: TagCategory;
  label: string;
  time: string;
}

export interface ScreenCapture {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  badge: string;
}

/**
 * Konfigurasi terpusat untuk Landing Page GRIDMATCH.
 * Ubah copy, link CTA, data dummy, atau toggle section dari file ini.
 */
export const SITE_CONFIG = {
  brandName: 'GRIDMATCH',
  developerName: 'Northern Sky',
  tagline: 'Short break, sharp calls.',
  // [DUMMY] Ganti dengan link APK / Google Play / form asli saat rilis
  ctaLinks: {
    earlyAccessId: '#early-access',
    previewId: '#preview',
    contactEmail: 'hello@northernsky.id', // [DUMMY]
    websiteDomain: 'gridmatch.id', // [DUMMY]
  },
  sectionsEnabled: {
    trustStrip: true,
    caraKerja: true,
    bentoFeatures: true,
    interactivePreview: true,
    keunggulan: true,
    prototypeGallery: true,
    conversionBanner: true,
    faq: true,
  },
} as const;

export const CATEGORY_STYLES: Record<
  TagCategory,
  {
    name: string;
    hex: string;
    softHex: string;
  }
> = {
  goal: { name: 'Goal & Scoring', hex: '#C69A42', softHex: '#F5EBCF' },
  attack: { name: 'Attack & Chances', hex: '#789E42', softHex: '#DCE8C9' },
  defense: { name: 'Defense & Pressure', hex: '#596258', softHex: '#E2E1D6' },
  restart: { name: 'Restarts / Set Pieces', hex: '#718C4B', softHex: '#DFE8D0' },
  foul: { name: 'Fouls, Cards & Turnover', hex: '#B56A4D', softHex: '#F2DDD3' },
  special: { name: 'Special Situations / GK', hex: '#4E6A50', softHex: '#DDE7D8' },
};

export const DEFAULT_16_BUTTONS: TagButtonItem[] = [
  { id: 'attack', label: 'Attack', category: 'attack', twoTap: true },
  { id: 'defense', label: 'Defense', category: 'defense', twoTap: true },
  { id: 'att-to-def', label: 'Attack to Defense', category: 'defense' },
  { id: 'def-to-att', label: 'Defense to Attack', category: 'attack' },
  { id: 'goal', label: 'Goal', category: 'goal' },
  { id: 'shot-saved', label: 'Shot Saved', category: 'attack' },
  { id: 'shot-blocked', label: 'Shot Blocked', category: 'attack' },
  { id: 'shot-off', label: 'Shot Off Target', category: 'attack' },
  { id: 'turnover', label: 'Turnover', category: 'foul' },
  { id: 'foul', label: 'Foul', category: 'foul' },
  { id: 'kick-in', label: 'Kick-in', category: 'restart' },
  { id: 'corner', label: 'Corner Kick', category: 'restart' },
  { id: 'free-kick', label: 'Free Kick', category: 'restart' },
  { id: 'kick-off', label: 'Kick-off', category: 'restart' },
  { id: 'power-play', label: 'Power Play (5v4)', category: 'special', twoTap: true },
  { id: 'def-power-play', label: 'Def. Power Play (4v5)', category: 'special', twoTap: true },
];

/**
 * [DUMMY] Data pertandingan contoh untuk Hero Card & Interactive Tablet Preview.
 */
export const DUMMY_MATCH_PREVIEW = {
  homeTeam: 'Garuda Futsal',
  opponentTeam: 'Nusantara FC',
  homeScore: 3,
  opponentScore: 2,
  halfLabel: '1st Half',
  clock: '18:42',
  autoInsight: '3 of 5 opponent shots occurred after a turnover in the middle third.',
  stats: [
    { label: 'Goals', home: 3, opponent: 2, category: 'goal' as TagCategory },
    { label: 'Shots', home: 9, opponent: 5, category: 'attack' as TagCategory },
    { label: 'Turnovers', home: 4, opponent: 6, category: 'foul' as TagCategory },
    { label: 'Fouls', home: 3, opponent: 4, category: 'foul' as TagCategory },
    { label: 'Set Pieces', home: 5, opponent: 3, category: 'restart' as TagCategory },
  ],
  events: [
    { id: 'e1', time: '17:50', label: 'Goal', team: 'Home', category: 'goal', starred: true },
    { id: 'e2', time: '15:18', label: 'Turnover', team: 'Home', category: 'foul', starred: true },
    { id: 'e3', time: '12:14', label: 'Shot Saved', team: 'Opponent', category: 'attack', starred: true },
    { id: 'e4', time: '09:05', label: 'Power Play (5v4)', team: 'Home', category: 'special' },
    { id: 'e5', time: '06:32', label: 'Corner Kick', team: 'Home', category: 'restart' },
  ] as DummyEventLog[],
  courtPins: [
    { id: 'p1', xPercent: 78, yPercent: 42, code: 'G', category: 'goal', label: 'Goal, Garuda', time: '17:50' },
    { id: 'p2', xPercent: 48, yPercent: 64, code: 'T', category: 'foul', label: 'Turnover', time: '15:18' },
    { id: 'p3', xPercent: 22, yPercent: 35, code: 'S', category: 'attack', label: 'Shot Saved', time: '12:14' },
    { id: 'p4', xPercent: 68, yPercent: 18, code: 'C', category: 'restart', label: 'Corner Kick', time: '06:32' },
  ] as CourtPin[],
};

export const PROTOTYPE_CAPTURES: ScreenCapture[] = [
  {
    id: 'live-tagger',
    title: 'Live / Post-Match Tagger',
    subtitle: 'Scoreboard strip, 1-tap tactical grid, and instant Event Log.',
    image: '/screenshots/live-tagger.jpg',
    badge: 'Screen 4',
  },
  {
    id: 'halftime-review',
    title: 'Halftime Review (1 Screen)',
    subtitle: 'Auto insight, Manual Court Map pins, and Top 3 Highlight Clips.',
    image: '/screenshots/halftime-review.jpg',
    badge: 'Screen 6',
  },
  {
    id: 'board-editor',
    title: 'Custom Board Editor',
    subtitle: 'Drag & drop from Button Bank (4 to 16+ buttons).',
    image: '/screenshots/board-editor.jpg',
    badge: 'Screen 3',
  },
  {
    id: 'match-setup',
    title: '30-Second Match Setup',
    subtitle: 'Live/Fake Live mode or link local .mp4 without file copying.',
    image: '/screenshots/match-setup.jpg',
    badge: 'Screen 2',
  },
  {
    id: 'match-list',
    title: 'Offline Match Library',
    subtitle: 'All matches stored locally on tablet (SQLite / Drift).',
    image: '/screenshots/match-list.jpg',
    badge: 'Screen 1',
  },
];

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      links: { label: string; href: string }[];
      cta: string;
    };
    hero: {
      headlineLead: string;
      headlineHighlight: string;
      headlineEnd: string;
      subheadline: string;
      reviewInsight: string;
      primaryCta: string;
      kpis: { value: string; label: string }[];
      trustLabel: string;
      trustItems: string[];
    };
    caraKerja: {
      eyebrow: string;
      titleLead: string;
      titleHighlight: string;
      steps: { title: string; desc: string }[];
    };
    bento: {
      eyebrow: string;
      titleLead: string;
      titleHighlight: string;
      subtitle: string;
      smallCards: { title: string; desc: string }[];
      tallCard: { title: string; desc: string };
    };
    preview: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tabs: { id: 'tagger' | 'halftime' | 'editor'; label: string }[];
    };
    keunggulan: {
      eyebrow: string;
      cards: { title: string; desc: string }[];
    };
    gallery: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    banner: {
      cardTitle: string;
      cardDesc: string;
      cardKpis: { value: string; label: string }[];
      title: string;
      subtitle: string;
      cta: string;
      formTitle: string;
      namePlaceholder: string;
      teamPlaceholder: string;
      contactPlaceholder: string;
      submitLabel: string;
      successMessage: string;
      dummyNote: string;
    };
    faq: {
      title: string;
      subtitle: string;
      items: { q: string; a: string }[];
    };
    footer: {
      tagline: string;
      productTitle: string;
      productLinks: { label: string; href: string }[];
      helpTitle: string;
      helpLinks: { label: string; action: 'trial' | 'docs' | 'bugs' }[];
      contactTitle: string;
      copyright: string;
      docs: {
        eyebrow: string;
        title: string;
        summary: string;
        dummyLabel: string;
        facts: { label: string; value: string }[];
        includedTitle: string;
        included: string[];
        deferredTitle: string;
        deferred: string[];
      };
      bugs: {
        eyebrow: string;
        title: string;
        summary: string;
        dummyLabel: string;
        formTitle: string;
        formNote: string;
        nameLabel: string;
        namePlaceholder: string;
        issueTitleLabel: string;
        issueTitlePlaceholder: string;
        categoryLabel: string;
        categories: string[];
        priorityLabel: string;
        priorities: string[];
        descriptionLabel: string;
        descriptionPlaceholder: string;
        stepsLabel: string;
        stepsPlaceholder: string;
        contactLabel: string;
        contactPlaceholder: string;
        submitLabel: string;
        successTitle: string;
        successMessage: string;
        localStatus: string;
        examplesTitle: string;
        items: {
          id: string;
          title: string;
          priority: string;
          status: string;
          description: string;
        }[];
      };
    };
  }
> = {
  id: {
    nav: {
      links: [
        { label: 'Cara Kerja', href: '#cara-kerja' },
        { label: 'Fitur', href: '#fitur' },
        { label: 'Preview UI', href: '#preview' },
        { label: 'Prototipe', href: '#prototipe' },
        { label: 'FAQ', href: '#faq' },
      ],
      cta: 'Ikut Uji Coba',
    },
    hero: {
      headlineLead: 'Jeda Babak Cuma ',
      headlineHighlight: '3 Menit',
      headlineEnd: '.',
      subheadline:
        'Lihat momen penting, klip, dan pola permainan di satu layar. Gunakan waktu jeda untuk menentukan taktik, bukan merapikan data.',
      reviewInsight:
        'Lawan membuat 3 dari 5 tembakan setelah kita kehilangan bola di area tengah.',
      primaryCta: 'Ikut Uji Coba',
      kpis: [
        { value: '≤ 3 mnt', label: 'Laporan siap ditinjau saat jeda' },
        { value: '100%', label: 'Tetap berjalan tanpa internet' },
      ],
      trustLabel: 'FITUR YANG MEMBANTU DI SISI LAPANGAN',
      trustItems: [
        'Catat sekali tekan',
        'Video tanpa potong file',
        'Coretan langsung di video',
        'Ringkasan jeda satu layar',
        'Bisa dipakai tanpa internet',
      ],
    },
    caraKerja: {
      eyebrow: 'Cara Kerja',
      titleLead: 'Tiga Langkah Mudah Saat ',
      titleHighlight: 'Laga Berjalan',
      steps: [
        {
          title: 'Setup Laga 30 Detik',
          desc: 'Isi Home vs Opponent, pilih mode Live atau Post-Match MP4 lokal, lalu atur tombol drag & drop (4 hingga 16+ tombol).',
        },
        {
          title: 'Tagging 1 Ketuk Utuh',
          desc: 'Tekan 1 tombol untuk mencatat kejadian beserta klip otomatis, atau 2-tap untuk fase Attack, Defense, dan Power Play.',
        },
        {
          title: 'Review & Coret Saat Jeda',
          desc: 'Buka Halftime Review dalam 1 layar: statistik inti, Auto Insight lokal, Court Map, dan Top 3 Highlight Clips.',
        },
      ],
    },
    bento: {
      eyebrow: 'Fitur Utama',
      titleLead: 'Memudahkan Evaluasi dengan ',
      titleHighlight: 'Desain Taktil',
      subtitle:
        'Dibangun dari survei 9 pelatih futsal kampus & semi-pro agar cepat dipakai di bench dan jelas di ruang ganti.',
      smallCards: [
        {
          title: 'Custom Tagging Board',
          desc: 'Seret dan susun hanya tombol yang dibutuhkan tim Anda dari Button Bank, lalu simpan sebagai preset laga.',
        },
        {
          title: 'Pemutar Klip Virtual Instan',
          desc: 'File MP4 asli tetap utuh. Klik angka statistik, log, atau pin lapangan untuk langsung melompat ke detiknya.',
        },
      ],
      tallCard: {
        title: 'Halftime Review & Telestration',
        desc: 'Coret langsung di atas video dengan jari atau stylus (Freehand, Box, Circle, Arrow), lengkap dengan Manual Court Map 2D dan Auto Insight lokal.',
      },
    },
    preview: {
      eyebrow: 'Preview Interaktif',
      title: 'Intip Tampilan Tablet GRIDMATCH',
      subtitle:
        'Dirancang khusus layar lanskap tablet Android agar kontras terbaca di bawah lampu GOR terang.',
      tabs: [
        { id: 'tagger', label: 'Live Tagger' },
        { id: 'halftime', label: 'Halftime Review' },
        { id: 'editor', label: 'Board Editor' },
      ],
    },
    keunggulan: {
      eyebrow: 'Kenapa Bisa Diandalkan',
      cards: [
        {
          title: '100% Offline di Dalam GOR',
          desc: 'Survei kami menunjukkan 9/9 pelatih terkendala sinyal di GOR. Semua data laga, pin, dan coretan tersimpan lokal di tablet.',
        },
        {
          title: 'Tanpa Potong File MP4 Baru',
          desc: 'Tidak perlu render ulang atau ekspor klip yang memenuhi memori tablet dan memakan waktu jeda.',
        },
        {
          title: 'Siap Dalam ≤ 3 Menit',
          desc: 'Mode Live/Fake Live memungkinkan sinkronisasi 1 titik Kick-off (00:00) saat jeda babak berakhir.',
        },
      ],
    },
    gallery: {
      eyebrow: 'The Earlier Design',
      title: 'Tangkapan Layar Prototipe Tablet',
      subtitle:
        'Dokumentasi langsung dari build awal aplikasi Android Tablet GRIDMATCH.',
    },
    banner: {
      cardTitle: 'Validasi Lapangan MVP v0.1',
      cardDesc:
        'Khusus pelatih futsal kampus & semi-pro yang ingin menguji alur tagging dan halftime review langsung di sesi latih tanding.',
      cardKpis: [
        { value: '≤ 3 mnt', label: 'laporan jeda siap dibuka' },
        { value: '0 KB', label: 'kuota internet terpakai' },
      ],
      title: 'Siap Bikin Jeda Babak Jauh Lebih Tajam?',
      subtitle:
        'Daftarkan tim Anda untuk mendapatkan akses awal APK Android Tablet MVP v0.1 bersama Northern Sky.',
      cta: 'Daftar uji coba gratis',
      formTitle: 'Minta Akses APK / Jadwalkan Uji Coba',
      namePlaceholder: 'Nama Pelatih / Asisten',
      teamPlaceholder: 'Nama Tim / Kampus / Klub',
      contactPlaceholder: 'Email atau No. WhatsApp',
      submitLabel: 'Kirim Permintaan',
      successMessage:
        'Terima kasih! Permintaan uji coba (simulasi dummy) berhasil dicatat.',
      dummyNote: 'Catatan: Form ini masih bersifat dummy dan belum terhubung ke backend.',
    },
    faq: {
      title: 'Pertanyaan yang Sering Diajukan',
      subtitle: 'Informasi singkat seputar GRIDMATCH MVP v0.1.',
      items: [
        {
          q: 'Apakah GRIDMATCH berjalan di browser atau HP biasa?',
          a: 'Untuk MVP v0.1, GRIDMATCH dibangun khusus sebagai aplikasi native Tablet Android (lanskap) agar tombol nyaman ditekan cepat dan pemutaran file MP4 lokal stabil.',
        },
        {
          q: 'Apakah perlu koneksi internet di dalam GOR?',
          a: 'Tidak sama sekali. Seluruh data laga, preset tombol, pin lapangan, dan vektor coretan tersimpan 100% offline di tablet.',
        },
        {
          q: 'Bagaimana jika video baru didapat saat jeda babak?',
          a: 'Gunakan mode Live / Fake Live. Tag kejadian langsung saat babak pertama, lalu hubungkan file MP4 lokal dan sinkronkan 1 titik peluit Kick-off saat jeda.',
        },
        {
          q: 'Apakah video rekaman akan dipotong-potong memenuhi memori?',
          a: 'Tidak. Pemutar Klip Virtual Instan langsung melompat ke timestamp kejadian tanpa membuat file MP4 baru.',
        },
      ],
    },
    footer: {
      tagline:
        'Aplikasi analisis futsal offline-first untuk tablet Android. Short break, sharp calls.',
      productTitle: 'PRODUK',
      productLinks: [
        { label: 'Cara Kerja', href: '#cara-kerja' },
        { label: 'Fitur Utama', href: '#fitur' },
        { label: 'Preview UI', href: '#preview' },
        { label: 'Prototipe Tablet', href: '#prototipe' },
        { label: 'FAQ', href: '#faq' },
      ],
      helpTitle: 'DUKUNGAN',
      helpLinks: [
        { label: 'Uji Coba Lapangan', action: 'trial' },
        { label: 'Dokumentasi MVP', action: 'docs' },
        { label: 'Laporan Bug', action: 'bugs' },
      ],
      contactTitle: 'KONTAK',
      copyright: '© 2026 GRIDMATCH by Northern Sky. Dibuat untuk pelatih futsal.',
      docs: {
        eyebrow: 'RINGKASAN PRODUK',
        title: 'Dokumentasi MVP v0.1',
        summary:
          'Ringkasan dummy berdasarkan ruang lingkup GRIDMATCH untuk membantu uji coba awal.',
        dummyLabel: 'Data contoh · bukan dokumen rilis resmi',
        facts: [
          { label: 'Platform', value: 'Tablet Android · lanskap' },
          { label: 'Koneksi', value: 'Offline-first · data lokal' },
          { label: 'Versi', value: 'MVP v0.1' },
        ],
        includedTitle: 'Ruang lingkup MVP',
        included: [
          'Setup laga dan tagging yang dapat dikustomisasi.',
          'Pemutaran klip virtual dari video MP4 lokal.',
          'Telestration dan peta titik lapangan manual.',
          'Laporan jeda babak dengan statistik dan sorotan.',
        ],
        deferredTitle: 'Belum termasuk',
        deferred: [
          'Akun, sinkronisasi cloud, dan live streaming.',
          'Ekspor potongan video MP4 dan multi-kamera.',
          'Deteksi kejadian otomatis berbasis AI.',
        ],
      },
      bugs: {
        eyebrow: 'TRACKER CONTOH',
        title: 'Laporan Bug',
        summary:
          'Isi formulir untuk membuat contoh laporan. Untuk saat ini laporan hanya tampil di sesi browser ini dan belum terkirim ke tim.',
        dummyLabel: 'Semua tiket adalah contoh',
        formTitle: 'Kirim Laporan Bug',
        formNote: 'Simulasi lokal · belum tersimpan atau terkirim',
        nameLabel: 'Nama pelapor (opsional)',
        namePlaceholder: 'Nama Anda',
        issueTitleLabel: 'Ringkasan masalah',
        issueTitlePlaceholder: 'Contoh: video berhenti saat membuka klip',
        categoryLabel: 'Area yang terdampak',
        categories: ['Tagging', 'Pemutar video', 'Laporan jeda', 'Tampilan', 'Lainnya'],
        priorityLabel: 'Dampak masalah',
        priorities: ['Rendah', 'Sedang', 'Tinggi', 'Kritis'],
        descriptionLabel: 'Ceritakan masalahnya',
        descriptionPlaceholder: 'Apa yang terjadi dan hasil apa yang Anda harapkan?',
        stepsLabel: 'Langkah untuk mengulang (opsional)',
        stepsPlaceholder: '1. Buka ...  2. Tekan ...  3. Masalah muncul ...',
        contactLabel: 'Email/WhatsApp untuk dihubungi (opsional)',
        contactPlaceholder: 'nama@email.com atau nomor WhatsApp',
        submitLabel: 'Buat laporan contoh',
        successTitle: 'Laporan dibuat di pratinjau',
        successMessage:
          'Belum ada data yang dikirim. Laporan ini hanya tersimpan sementara di halaman selama sesi ini.',
        localStatus: 'Simulasi lokal',
        examplesTitle: 'Contoh tiket dummy',
        items: [
          {
            id: 'DEMO-001',
            title: 'Koreksi titik sinkron Kick-off',
            priority: 'Sedang',
            status: 'Belum diverifikasi',
            description:
              'Contoh laporan: posisi awal video mungkin perlu dikoreksi setelah proses sinkronisasi.',
          },
          {
            id: 'DEMO-002',
            title: 'Urutan tombol preset',
            priority: 'Rendah',
            status: 'Menunggu pengecekan',
            description:
              'Contoh laporan: urutan tombol pada papan kustom perlu dicek setelah preset dimuat ulang.',
          },
          {
            id: 'DEMO-003',
            title: 'Keterbacaan laporan di tablet',
            priority: 'Rendah',
            status: 'Belum diverifikasi',
            description:
              'Contoh laporan: pastikan kartu statistik tetap terbaca pada ukuran tablet yang berbeda.',
          },
        ],
      },
    },
  },
  en: {
    nav: {
      links: [
        { label: 'How It Works', href: '#cara-kerja' },
        { label: 'Features', href: '#fitur' },
        { label: 'UI Preview', href: '#preview' },
        { label: 'Prototype', href: '#prototipe' },
        { label: 'FAQ', href: '#faq' },
      ],
      cta: 'Join Trial',
    },
    hero: {
      headlineLead: 'Halftime Is Only ',
      headlineHighlight: '3 Minutes',
      headlineEnd: '.',
      subheadline:
        'See key moments, clips, and match patterns on one screen. Use halftime to choose your next move, not sort through data.',
      reviewInsight:
        'Three of the opponent’s five shots came after a turnover in the middle third.',
      primaryCta: 'Join Free Trial',
      kpis: [
        { value: '≤ 3 min', label: 'Review is ready for halftime' },
        { value: '100%', label: 'Works without an internet connection' },
      ],
      trustLabel: 'MADE TO HELP ON THE TOUCHLINE',
      trustItems: [
        'Tag in one tap',
        'Play clips without splitting files',
        'Draw on video',
        'One-screen halftime review',
        'Works offline',
      ],
    },
    caraKerja: {
      eyebrow: 'How It Works',
      titleLead: 'Three Simple Steps on ',
      titleHighlight: 'Matchday',
      steps: [
        {
          title: '30-Second Match Setup',
          desc: 'Enter Home vs Opponent, pick Live or local MP4 mode, and drag & drop your custom button layout (4 to 16+ buttons).',
        },
        {
          title: 'Tagging With One Tap',
          desc: 'Tap once to log events with automatic Lead/Lag clips, or 2-tap for Attack, Defense, and Power Play phases.',
        },
        {
          title: 'Review & Draw at Break',
          desc: 'Open the 1-screen Halftime Review: core stats, local Auto Insight, Court Map, and Top 3 Highlight Clips.',
        },
      ],
    },
    bento: {
      eyebrow: 'Core Features',
      titleLead: 'Tactical Clarity With ',
      titleHighlight: 'Zero Bloat',
      subtitle:
        'Shaped by interviews with 9 campus & semi-pro futsal coaches for bench speed and locker-room clarity.',
      smallCards: [
        {
          title: 'Custom Tagging Board',
          desc: 'Drag and arrange only the buttons your team needs from the Button Bank, and save layouts as presets.',
        },
        {
          title: 'Instant Virtual Clip Player',
          desc: 'Your raw MP4 stays untouched. Tap any stat, log item, or court pin to jump straight to that timestamp.',
        },
      ],
      tallCard: {
        title: 'Halftime Review & Telestration',
        desc: 'Draw right over footage with finger or stylus (Freehand, Box, Circle, Arrow), complete with 2D Manual Court Map and local Auto Insight.',
      },
    },
    preview: {
      eyebrow: 'Interactive Preview',
      title: 'Explore GRIDMATCH Tablet UI',
      subtitle:
        'Engineered in landscape mode for high-contrast readability under bright arena lights.',
      tabs: [
        { id: 'tagger', label: 'Live Tagger' },
        { id: 'halftime', label: 'Halftime Review' },
        { id: 'editor', label: 'Board Editor' },
      ],
    },
    keunggulan: {
      eyebrow: 'Why Coaches Trust It',
      cards: [
        {
          title: '100% Offline Inside Arenas',
          desc: '9/9 surveyed coaches face poor arena signal. All match records, pins, and drawings stay local on the tablet.',
        },
        {
          title: 'No MP4 File Splitting',
          desc: 'No re-encoding or exporting clips that eat up tablet storage and waste precious halftime minutes.',
        },
        {
          title: 'Ready in ≤ 3 Minutes',
          desc: 'Live/Fake Live mode lets you sync a single Kick-off point (00:00) as soon as the whistle blows.',
        },
      ],
    },
    gallery: {
      eyebrow: 'The Earlier Design',
      title: 'Tablet Prototype Captures',
      subtitle:
        'Direct screenshots from the early GRIDMATCH Android tablet build.',
    },
    banner: {
      cardTitle: 'MVP v0.1 Field Validation',
      cardDesc:
        'For campus & semi-pro futsal coaches ready to test live tagging and halftime review in real scrimmages.',
      cardKpis: [
        { value: '≤ 3 min', label: 'halftime report ready' },
        { value: '0 KB', label: 'mobile data required' },
      ],
      title: 'Ready to Make Halftime Calls Sharper?',
      subtitle:
        'Request early access to the Android Tablet MVP v0.1 APK with Northern Sky.',
      cta: 'Join free trial',
      formTitle: 'Request APK Access / Scrimmage Trial',
      namePlaceholder: 'Coach / Assistant Name',
      teamPlaceholder: 'Team / University / Club',
      contactPlaceholder: 'Email or WhatsApp Number',
      submitLabel: 'Submit Request',
      successMessage:
        'Thank you! Your trial request (dummy simulation) has been recorded.',
      dummyNote: 'Note: This form is a dummy placeholder not connected to a backend.',
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Quick answers about GRIDMATCH MVP v0.1.',
      items: [
        {
          q: 'Does GRIDMATCH run on browsers or phones?',
          a: 'For MVP v0.1, GRIDMATCH is built natively for landscape Android Tablets for fast touch ergonomics and reliable local MP4 playback.',
        },
        {
          q: 'Does it require internet inside the sports hall?',
          a: 'Not at all. All match data, button presets, court pins, and drawing vectors stay 100% offline on your tablet.',
        },
        {
          q: 'What if I only get the video file at halftime?',
          a: 'Use Live / Fake Live mode. Tag live during the 1st half, then link your local MP4 and sync one Kick-off whistle timestamp at halftime.',
        },
        {
          q: 'Will it cut or duplicate my original MP4 file?',
          a: 'No. The Instant Virtual Clip Player jumps directly to each event timestamp without creating extra MP4 files.',
        },
      ],
    },
    footer: {
      tagline:
        'Offline-first futsal match analysis app for Android tablets. Short break, sharp calls.',
      productTitle: 'PRODUCT',
      productLinks: [
        { label: 'How It Works', href: '#cara-kerja' },
        { label: 'Features', href: '#fitur' },
        { label: 'UI Preview', href: '#preview' },
        { label: 'Tablet Prototype', href: '#prototipe' },
        { label: 'FAQ', href: '#faq' },
      ],
      helpTitle: 'SUPPORT',
      helpLinks: [
        { label: 'Field Trial', action: 'trial' },
        { label: 'MVP Docs', action: 'docs' },
        { label: 'Bug Report', action: 'bugs' },
      ],
      contactTitle: 'CONTACT',
      copyright: '© 2026 GRIDMATCH by Northern Sky. Built for futsal coaches.',
      docs: {
        eyebrow: 'PRODUCT OVERVIEW',
        title: 'MVP v0.1 Documentation',
        summary:
          'A dummy overview of GRIDMATCH scope to support early field testing.',
        dummyLabel: 'Sample data · not an official release document',
        facts: [
          { label: 'Platform', value: 'Android tablet · landscape' },
          { label: 'Connectivity', value: 'Offline-first · local data' },
          { label: 'Version', value: 'MVP v0.1' },
        ],
        includedTitle: 'MVP scope',
        included: [
          'Match setup and customizable event tagging.',
          'Virtual clip playback from local MP4 video.',
          'Telestration and a manual court map.',
          'Halftime review with stats and highlights.',
        ],
        deferredTitle: 'Not included yet',
        deferred: [
          'Accounts, cloud sync, and live streaming.',
          'MP4 clip export and multi-camera support.',
          'Automated event detection with AI.',
        ],
      },
      bugs: {
        eyebrow: 'SAMPLE TRACKER',
        title: 'Bug Reports',
        summary:
          'Use the form to create a sample report. For now, reports only appear in this browser session and are not sent to the team.',
        dummyLabel: 'All tickets are examples',
        formTitle: 'Submit a Bug Report',
        formNote: 'Local simulation · not saved or sent',
        nameLabel: 'Reporter name (optional)',
        namePlaceholder: 'Your name',
        issueTitleLabel: 'Issue summary',
        issueTitlePlaceholder: 'Example: video stops when opening a clip',
        categoryLabel: 'Area affected',
        categories: ['Tagging', 'Video player', 'Halftime review', 'UI', 'Other'],
        priorityLabel: 'Impact',
        priorities: ['Low', 'Medium', 'High', 'Critical'],
        descriptionLabel: 'Describe the issue',
        descriptionPlaceholder: 'What happened, and what did you expect to happen?',
        stepsLabel: 'Steps to reproduce (optional)',
        stepsPlaceholder: '1. Open ...  2. Select ...  3. The issue appears ...',
        contactLabel: 'Email/WhatsApp for follow-up (optional)',
        contactPlaceholder: 'name@email.com or WhatsApp number',
        submitLabel: 'Create sample report',
        successTitle: 'Report added to preview',
        successMessage:
          'No data was sent. This report is temporarily shown on this page for this session only.',
        localStatus: 'Local simulation',
        examplesTitle: 'Dummy ticket examples',
        items: [
          {
            id: 'DEMO-001',
            title: 'Kick-off sync adjustment',
            priority: 'Medium',
            status: 'Unverified',
            description:
              'Sample report: the video start position may need adjustment after synchronization.',
          },
          {
            id: 'DEMO-002',
            title: 'Preset button ordering',
            priority: 'Low',
            status: 'Needs review',
            description:
              'Sample report: verify custom board button order after reloading a preset.',
          },
          {
            id: 'DEMO-003',
            title: 'Tablet report readability',
            priority: 'Low',
            status: 'Unverified',
            description:
              'Sample report: check that stat cards remain readable on different tablet sizes.',
          },
        ],
      },
    },
  },
};
