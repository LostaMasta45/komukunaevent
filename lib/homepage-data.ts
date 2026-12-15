import { siteUrl } from '@/lib/event-site';
import { portfolioItems, videoItems } from '@/components/komukuna-event/portfolio-data';
import type { PhotoboothItemProps } from '@/components/komukuna-event/BentoGridSpotlight';

export const WHATSAPP_NUMBER = '6283122866975';
export const PHONE_DISPLAY = '0831-2286-6975';
export const CONTACT_EMAIL = 'komukuna@gmail.com';
export const INSTAGRAM_URL = 'https://instagram.com/komukunastudio';
export const TIKTOK_URL = 'https://www.tiktok.com/@komukunastudio';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_COPY = {
  eyebrow: '100% Unlimited Cetak Tanpa Kuota · Jombang & Mojokerto',
  badgeShort: 'Termurah se-Jombang & Mojokerto',
  headlinePrefix: 'Tamu Pulang Membawa',
  rotatingPhrases: ['Kenangan Manis.', 'Foto Kualitas Studio.', 'Video 360° Viral.'],
  subheadline:
    'Bikin Corporate Gathering, Wedding, atau Party Anda pecah! Hadirkan pengalaman Photobooth & Video 360° yang seru, personal, dan langsung tayang di Instagram Story.',
  primaryCta: 'Cek Jadwal & Booking',
  secondaryCta: 'Lihat Portofolio',
} as const;

export const TRUST_STATS = [
  { id: 'events', value: 50, suffix: '+', label: 'Event Sukses', detail: 'Wedding, Corporate & Wisuda' },
  { id: 'satisfaction', value: 98, suffix: '%', label: 'Klien Puas', detail: 'Rating & repeat booking tinggi' },
  { id: 'guests', value: 1000, suffix: '+', label: 'Tamu Happy', detail: 'Kenangan fisik & digital' },
] as const;

export const PHOTOBOOTH_FEATURES = [
  'Kamera DSLR & Lighting Studio Professional',
  'Cetak 4R High-Quality dalam 15 Detik',
  'Unlimited Session & Print Tanpa Kuota',
  'Soft File Full Via QR Code / Link',
] as const;

export const EXPERIENCE_STORIES = [
  {
    step: '01',
    title: 'Crowd Magnet',
    description: 'Bikin acara pecah & tamu antre panjang dengan setup booth yang mencuri perhatian.',
    src: '/komukuna-event/process/exp-crowd.JPG',
  },
  {
    step: '02',
    title: 'Template Eksklusif',
    description: 'Desain frame custom 100% sesuai undangan, warna tema, dan identitas acara Anda.',
    src: '/komukuna-event/process/exp-template.jpg',
  },
  {
    step: '03',
    title: 'Auto-Glowing',
    description: 'Lighting studio pro & kamera DSLR menghasilkan potret tajam, cerah, dan flawless.',
    src: '/komukuna-event/process/exp-quality.jpg',
  },
  {
    step: '04',
    title: 'Cetak 15 Detik',
    description: 'Foto langsung tercetak kering dan tajam di tangan tamu dalam hitungan detik.',
    src: '/komukuna-event/process/exp-print.jpg',
  },
  {
    step: '05',
    title: 'Antrean Panjang',
    description: 'Bukti acara sukses: tamu rela antre dan kembali lagi demi membawa pulang souvenir ini.',
    src: '/komukuna-event/process/exp-queue.jpg',
  },
] as const;

export const VIDEOBOOTH_FEATURES = [
  'Hasil Video High Resolution & Smooth Slow-Mo',
  'Overlay Musik & Efek Visual Custom',
  'Sharing Instan via QR Code & AirDrop',
  'Lighting 4 Spot + RGB Ring Light Besar',
] as const;

export const USP_ITEMS = [
  {
    id: 'unlimited',
    title: '100% True Unlimited Cetak',
    desc: 'Beda dari vendor lain yang membatasi 100 cetak, tamu Anda bebas berfoto & mencetak sepuasnya tanpa kuota buatan.',
  },
  {
    id: 'custom-frame',
    title: 'Frame Custom Sesuai Event',
    desc: 'Desain bingkai foto dan overlay video 100% dirancang mengikuti tema, undangan, dan palet acara Anda.',
  },
  {
    id: 'personal-text',
    title: 'Teks & Nama Personal',
    desc: 'Tambahkan nama pengantin, tanggal spesial, atau hashtag acara di setiap hasil cetak & video.',
  },
  {
    id: 'branding',
    title: 'Integrasi Logo & Branding',
    desc: 'Tampilkan logo perusahaan atau monogram wedding Anda secara elegan pada setiap souvenir tamu.',
  },
] as const;

export const UNLIMITED_CONTRAST = {
  headline: '100% True Unlimited Sesi & Cetak',
  badge: 'Termurah se-Jombang & Mojokerto',
  otherVendor: 'Dibatasi max 100 cetak — bayar ekstra jika tamu lebih ramai.',
  komukuna: 'Bebas foto & cetak sepuasnya tanpa kuota selama durasi sewa.',
} as const;

export interface PricingTierData {
  id: string;
  service: 'photobooth' | 'videobooth';
  name: string;
  priceNum: number;
  price: string;
  originalPrice?: string;
  savings?: string;
  duration: string;
  description: string;
  unlimitedHeader?: string;
  features: string[];
  suitableFor: string[];
  cta: string;
  isPopular: boolean;
}

export const PHOTOBOOTH_TIERS: PricingTierData[] = [
  {
    id: 'pb-silver',
    service: 'photobooth',
    name: 'SILVER',
    priceNum: 1250000,
    price: 'Rp 1.250.000',
    originalPrice: 'Rp 1.750.000',
    savings: 'Hemat Rp 500.000',
    duration: '2 Jam',
    description: 'Paket hemat untuk dokumentasi event yang seru dan berkesan.',
    unlimitedHeader: 'UNLIMITED SESI FOTO',
    features: [
      'Durasi Sewa Selama 2 Jam',
      'Unlimited Sesi Foto',
      'Free 1x Cetak 4R atau Photostrip per Sesi',
      'Request Desain Frame Sesuai Event',
      'Premium Backdrop Glitter Gold atau Silver',
      'Fun Property',
      'Free All Soft File Foto',
    ],
    suitableFor: ['Ulang Tahun', 'Gathering', 'Syukuran', 'Acara Keluarga'],
    cta: 'Booking Silver Photobooth',
    isPopular: false,
  },
  {
    id: 'pb-gold',
    service: 'photobooth',
    name: 'GOLD',
    priceNum: 1750000,
    price: 'Rp 1.750.000',
    originalPrice: 'Rp 2.250.000',
    savings: 'Hemat Rp 500.000',
    duration: '3 Jam',
    description: 'Paket favorit dengan durasi lebih lama dan pengalaman yang lebih lengkap.',
    unlimitedHeader: 'UNLIMITED SESI FOTO',
    features: [
      'Durasi Sewa Selama 3 Jam',
      'Unlimited Sesi Foto',
      'Free 1x Cetak 4R atau Photostrip per Sesi',
      'Request Desain Frame Sesuai Event',
      'Premium Backdrop Glitter Gold atau Silver',
      'Special Property',
      '3 Kostum Karakter',
      'Free All Soft File Foto',
      'Request Background Full Custom',
    ],
    suitableFor: ['Wedding', 'Engagement', 'Corporate Gathering', 'Wisuda', 'Reuni'],
    cta: 'Booking Gold Photobooth',
    isPopular: true,
  },
];

export const VIDEOBOOTH_TIERS: PricingTierData[] = [
  {
    id: 'vb-silver',
    service: 'videobooth',
    name: 'SILVER 360',
    priceNum: 1250000,
    price: 'Rp 1.250.000',
    duration: '2 Jam',
    description: 'Paket videobooth praktis untuk membuat event lebih seru dan interaktif.',
    features: [
      'Durasi 2 Jam',
      'Lighting 4 Spot',
      'RGB Lighting 2 Spot',
      'QR Sharing System',
      'Template Ready',
      'Music Ready',
      'Fun Property',
      'Semua Video Dikirim Digital',
    ],
    suitableFor: ['Birthday', 'School Event', 'Community Party'],
    cta: 'Booking Silver 360',
    isPopular: false,
  },
  {
    id: 'vb-gold',
    service: 'videobooth',
    name: 'GOLD 360',
    priceNum: 1500000,
    price: 'Rp 1.500.000',
    duration: '3 Jam',
    description: 'Paket videobooth premium dengan hasil lebih personal dan profesional.',
    features: [
      'Durasi 3 Jam',
      'Lighting 4 Spot',
      'RGB Lighting 2 Spot',
      'QR Sharing System',
      'Template Custom',
      'Music Custom',
      'Fun Property',
      'Semua Video Dikirim Digital',
    ],
    suitableFor: ['Wedding', 'Corporate Gala', 'Wisuda', 'Grand Opening'],
    cta: 'Booking Gold 360',
    isPopular: true,
  },
];

export interface PricingAddOn {
  id: string;
  title: string;
  priceLabel: string;
  priceNum: number | null;
  description: string;
  bullets: string[];
  recommended?: boolean;
}

export const PRICING_ADDONS: PricingAddOn[] = [
  {
    id: 'premium-frame',
    title: 'Premium Photo Frame',
    priceLabel: '+ Rp 200.000',
    priceNum: 200000,
    description: 'Jadikan hasil foto lebih eksklusif dan siap menjadi pajangan kenang-kenangan spesial.',
    bullets: [
      'Tampilan lebih premium & eksklusif',
      'Siap dijadikan pajangan / souvenir tamu',
      'Ideal untuk Wedding, Anniversary & Corporate',
    ],
    recommended: true,
  },
  {
    id: 'extra-duration',
    title: 'Tambah Durasi',
    priceLabel: 'By Request',
    priceNum: null,
    description: 'Tambahan jam operasional untuk event dengan jumlah tamu lebih banyak.',
    bullets: ['Fleksibel per jam', 'Cocok untuk acara >300 tamu'],
  },
  {
    id: 'custom-request',
    title: 'Custom Request',
    priceLabel: 'By Request',
    priceNum: null,
    description: 'Untuk kebutuhan branding perusahaan, backdrop khusus, atau konsep acara tertentu.',
    bullets: ['Full brand activation', 'Konsultasi langsung tim kreatif'],
  },
];

export const UNLIMITED_TERMS = {
  sessionRules: [
    {
      title: 'Tanpa Batasan Sesi',
      detail: 'Tamu bebas kembali berfoto berkali-kali selama durasi sewa masih berlangsung.',
    },
    {
      title: 'Sistem Antrean Adil',
      detail: 'Jika kosong bisa langsung foto lagi; saat ramai bergantian agar semua tamu kebagian.',
    },
  ],
  outputRules: [
    {
      title: '1 Sesi = 1x Cetak 4R atau Photostrip',
      detail: 'Jumlah jepretan mengikuti layout frame pada desain custom yang dipilih.',
    },
    {
      title: 'Free All Soft File Digital',
      detail: 'Seluruh foto & video dapat diunduh langsung via QR code / galeri online acara.',
    },
  ],
} as const;

export const BOOKING_STEPS = [
  {
    num: '01',
    title: 'Chat & Cek Tanggal',
    desc: 'Hubungi admin via WhatsApp untuk memastikan tanggal acara Anda masih tersedia.',
  },
  {
    num: '02',
    title: 'Booking & DP Ringan',
    desc: 'Amankan jadwal dengan DP ringan. Sisa pembayaran bisa dilunasi saat Hari H.',
  },
  {
    num: '03',
    title: 'Diskusi Desain',
    desc: 'Tim desain kami membuatkan template frame & overlay sesuai tema atau undangan Anda.',
  },
  {
    num: '04',
    title: 'Hari H Acara',
    desc: 'Crew standby 60 menit sebelum acara. Pemasangan alat rapi dan langsung siap beraksi.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: 'Apakah butuh space/ruangan yang luas?',
    a: 'Idealnya kami membutuhkan area kosong ukuran 3x3 meter agar tamu leluasa bergaya dan antrean tetap rapi.',
  },
  {
    q: 'Apakah bisa request desain frame/overlay?',
    a: 'Tentu! Harga paket sudah termasuk jasa desain custom. Anda bisa kirimkan file undangan atau tema acara sebagai referensi.',
  },
  {
    q: 'Bagaimana jika durasi acara lebih dari paket?',
    a: 'Bisa extend (tambah jam) dengan biaya tambahan per jam. Sebaiknya info di awal atau minimal 1 jam sebelum durasi habis.',
  },
  {
    q: 'Apakah melayani acara di luar kota?',
    a: 'Kami melayani Jombang dan Mojokerto. Untuk acara di luar wilayah tersebut, hubungi admin untuk konfirmasi ketersediaan dan biaya transportasi.',
  },
] as const;

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

// Visually curated portfolio ordering & accurate titles matching real printed frames
const CURATED_ORDER: { id: number; titleOverride?: string; subtitleOverride?: string; badgeOverride?: string }[] = [
  { id: 12, titleOverride: 'Pambudi & Atikah Wedding', subtitleOverride: 'Wedding Photobooth 4R · Custom Maroon Frame', badgeOverride: 'Featured' },
  { id: 11, titleOverride: 'SMPIT Permata Mojokerto', subtitleOverride: 'Haflatul Ikhtitam · Grand Ballroom Photobooth', badgeOverride: 'Graduation' },
  { id: 5, titleOverride: 'Rafi & Zulfa Wedding', subtitleOverride: 'Floral Wedding · Custom Botanical Frame', badgeOverride: 'Popular' },
  { id: 6, titleOverride: 'Ilham & Arivia Wedding', subtitleOverride: 'Wedding Reception · 4R Unlimited Print', badgeOverride: 'Wedding' },
  { id: 10, titleOverride: 'Salman & Nisa Wedding', subtitleOverride: 'Emerald & Gold Frame · Wedding Hall', badgeOverride: 'Wedding' },
  { id: 8, titleOverride: "Michelle's 12th Birthday", subtitleOverride: 'Birthday Party · Custom Photostrip Cut', badgeOverride: 'Photostrip' },
  { id: 7, titleOverride: 'Royhan & Tasya Wedding', subtitleOverride: 'Grand Chandelier Ballroom · Wedding Booth', badgeOverride: 'Wedding' },
  { id: 9, titleOverride: 'SDIT Permata Angkatan XIX', subtitleOverride: 'Haflah Ikhtitam · Custom Frame & QR Soft File', badgeOverride: 'School Event' },
];

export const CURATED_PORTFOLIO_ITEMS: PhotoboothItemProps[] = CURATED_ORDER.map((spec) => {
  const base = portfolioItems.find((p) => p.id === spec.id) ?? portfolioItems[0];
  return {
    ...base,
    title: spec.titleOverride ?? base.title,
    subtitle: spec.subtitleOverride ?? base.subtitle,
    badge: spec.badgeOverride ?? base.badge,
  };
});

export const CURATED_HERO_POLAROIDS = [
  {
    id: 'p-pambudi',
    src: '/komukuna-event/process/hasil-cetak12.jpeg',
    caption: 'Pambudi & Atikah Wedding',
    meta: 'Custom Maroon Frame · 4R Print',
    rotate: -2.5,
  },
  {
    id: 'p-smpit',
    src: '/komukuna-event/process/hasil-cetak11.jpeg',
    caption: 'SMPIT Permata Mojokerto',
    meta: 'Grand Ballroom · Haflatul Ikhtitam',
    rotate: 2.5,
  },
  {
    id: 'p-rafi',
    src: '/komukuna-event/process/hasil-cetak5.jpg',
    caption: 'Rafi & Zulfa Wedding',
    meta: 'Floral Backdrop · Unlimited 4R',
    rotate: -2,
  },
  {
    id: 'p-michelle',
    src: '/komukuna-event/process/hasil-cetak8.jpg',
    caption: "Michelle's 12th Birthday",
    meta: 'Custom Photostrip · Cetak 15 Detik',
    rotate: 2,
  },
] as const;

const CURATED_VIDEO_IDS = [10, 15, 34, 30];
export const CURATED_VIDEOS_360 = CURATED_VIDEO_IDS.map(
  (id) => videoItems.find((v) => v.id === id) ?? videoItems[0],
);

export const HOME1_HERO_WALL = [
  {
    id: 'w1',
    src: '/komukuna-event/process/fotobts12.png',
    alt: 'Pengantin berpose santai di booth Komukuna',
    tag: 'Wedding · Jombang',
  },
  {
    id: 'w2',
    src: '/komukuna-event/process/hasil-cetak12.jpeg',
    alt: 'Hasil cetak 4R frame maroon Pambudi dan Atikah',
    tag: 'Cetak 4R · 15 Detik',
  },
  {
    id: 'w3',
    src: '/komukuna-event/process/fotobts5.png',
    alt: 'Bridesmaids membawa properti lucu di photobooth',
    tag: 'Fun Props · Floral',
  },
  {
    id: 'w4',
    src: '/komukuna-event/process/hasil-cetak11.jpeg',
    alt: 'Hasil cetak ballroom SMPIT Permata Mojokerto',
    tag: 'Wisuda · Mojokerto',
  },
  {
    id: 'w5',
    src: '/komukuna-event/process/fotobts10.png',
    alt: 'Potret tajam DSLR dengan lighting studio Komukuna',
    tag: 'DSLR Studio Light',
  },
  {
    id: 'w6',
    src: '/komukuna-event/process/hasil-cetak8.jpg',
    alt: 'Hasil cetak photostrip ulang tahun Michelle',
    tag: 'Photostrip Custom',
  },
] as const;

export const HOME2_LOOKBOOK_CARDS = [
  {
    id: 'lb-1',
    src: '/komukuna-event/process/fotobts12.png',
    title: 'Pambudi & Atikah',
    category: 'Resepsi Pernikahan',
    detail: 'Unlimited 4R & Frame Maroon Custom',
  },
  {
    id: 'lb-2',
    src: '/komukuna-event/process/fotobts5.png',
    title: 'Rafi & Zulfa',
    category: 'Floral Wedding',
    detail: 'Fun Property & Cetak Kering 15 Detik',
  },
  {
    id: 'lb-3',
    src: '/komukuna-event/process/hasil-cetak11.jpeg',
    title: 'SMPIT Permata',
    category: 'Haflatul Ikhtitam',
    detail: 'Grand Ballroom & Soft File QR Code',
  },
  {
    id: 'lb-4',
    src: '/komukuna-event/process/fotobts10.png',
    title: 'Salman & Nisa',
    category: 'Akad & Resepsi',
    detail: 'Kamera DSLR & Studio Lighting Natural',
  },
] as const;

export const HOME1_COPY = {
  navCta: 'Kunci Tanggal',
  eyebrow: 'Photobooth & 360° Studio · Jombang & Mojokerto',
  headlineTop: 'Tamu datang, antre foto,',
  headlineAccent: 'pulang bawa cetak 15 detik.',
  subheadline:
    'Pasang sudut foto berstandar DSLR di resepsi, wisuda, atau gathering kantor Anda. Tamu foto berkali-kali tanpa kuota 100 lembar, lalu pindai QR untuk simpan versi digitalnya.',
  primaryCta: 'Tanya Slot Tanggal',
  secondaryCta: 'Lihat Harga Paket',
  stats: [
    { id: 'events', value: 50, suffix: '+', label: 'Event Dikerjakan', detail: 'Resepsi, wisuda & instansi' },
    { id: 'satisfaction', value: 98, suffix: '%', label: 'Klien Puas', detail: 'Direkomendasikan antar-panitia' },
    { id: 'guests', value: 1000, suffix: '+', label: 'Tamu Terfoto', detail: 'Cetak fisik + file QR instan' },
  ],
  partnersEyebrow: 'Rekam Jejak di Lapangan',
  partnersHeading: 'Dipercaya panitia kampus, sekolah, dan vendor acara lokal',
  bentoEyebrow: 'Kenapa Booth Kami Selalu Ramai',
  bentoHeading: 'Semua alat studio kami bawa ke lokasi acara Anda.',
  bentoSub: 'Dari lampu studio sampai printer thermal berkecepatan tinggi, tamu cukup datang dan bergaya.',
  bentoCards: {
    unlimitedLabel: 'Keunggulan Utama',
    unlimitedTitle: 'Cetak sepuasnya selama jam sewa berjalan.',
    unlimitedBody:
      'Banyak paket di luar sana berhenti di 100 lembar lalu meminta biaya tambahan saat tamu membludak. Di Komukuna, tamu bebas mengulang sesi selama durasi kontrak masih aktif.',
    otherVendorTitle: 'Vendor Kuota Terbatas',
    otherVendorDesc: 'Berhenti di 100 lembar cetak atau kena biaya ekstra per lembar.',
    komukunaTitle: 'Komukuna Unlimited',
    komukunaDesc: 'Foto dan cetak terus berjalan sepanjang 2 hingga 3 jam sewa.',
    dslrTitle: 'Kamera DSLR & Lampu Studio',
    dslrDesc: 'Kulit tetap cerah dan tajam meski gedung resepsi minim cahaya.',
    printTitle: 'Kering dalam 15 Detik',
    printDesc: 'Pilih ukuran 4R atau Photostrip. Langsung kering, aman masuk tas.',
    frameTitle: 'Desain Frame Mengikuti Undangan',
    frameDesc: 'Kirim file undangan atau logo acara. Tim kami buatkan bingkai khusus.',
    qrTitle: 'Soft File Masuk HP Lewat QR',
    qrDesc: 'Tamu memindai kode di layar monitor dan langsung mengunduh file resolusi penuh.',
  },
  videoEyebrow: 'Videobooth 360°',
  videoHeading: 'Berdiri di platform, berputar, lalu unggah ke Story.',
  videoSub:
    'Empat lampu utama ditambah dua lampu RGB menerangi setiap sudut gerakan slow-motion. Video langsung diberi musik serta frame acara dan siap dikirim lewat QR atau AirDrop.',
  videoBullets: [
    'Video resolusi tajam dengan transisi slow-motion mulus',
    '4 lampu utama + 2 lampu RGB agar hasil tetap terang di malam hari',
    'Overlay nama acara dan lagu pilihan sesuai paket',
    'Kirim instan ke HP tamu melalui QR dan AirDrop',
  ],
  portfolioEyebrow: 'Dokumentasi Nyata',
  portfolioHeading: 'Lihat sendiri hasil cetak dan suasana di balik booth.',
  portfolioSub: 'Klik salah satu acara untuk membandingkan foto cetak, desain template, file mentah kamera, dan suasana antrean.',
  pricingEyebrow: 'Daftar Harga Jelas',
  pricingHeading: 'Pilih durasi acara, langsung tahu total biayanya.',
  pricingSub: 'Semua paket Photobooth sudah termasuk cetak 4R atau Photostrip tanpa kuota lembar dan seluruh soft file.',
  processEyebrow: 'Alur Pemesanan',
  processHeading: 'Empat langkah sebelum hari acara.',
  steps: [
    {
      num: '01',
      title: 'Pastikan Tanggal Kosong',
      desc: 'Kirim tanggal, lokasi gedung, dan jenis acara lewat WhatsApp. Admin langsung mengecek ketersediaan kru.',
    },
    {
      num: '02',
      title: 'Kunci Jadwal dengan DP',
      desc: 'Tanggal resmi terkunci setelah DP ringan masuk. Sisa pelunasan dibayarkan saat acara berlangsung.',
    },
    {
      num: '03',
      title: 'Kirim Referensi Tema',
      desc: 'Bagikan foto undangan, palet warna, atau logo perusahaan agar tim desain menyiapkan pratinjau frame.',
    },
    {
      num: '04',
      title: 'Kru Siap 60 Menit Lebih Awal',
      desc: 'Tim merakit backdrop, kamera, lampu, dan printer sebelum tamu pertama tiba di lokasi.',
    },
  ],
  faqEyebrow: 'Pertanyaan Panitia & Pengantin',
  faqHeading: 'Hal teknis yang paling sering ditanyakan.',
  faqs: [
    {
      q: 'Berapa luas area yang perlu disiapkan di gedung?',
      a: 'Sediakan ruang kosong sekitar 3 x 3 meter dengan satu colokan listrik terdekat. Ukuran ini cukup untuk backdrop, lampu studio, meja printer, dan ruang antre tamu.',
    },
    {
      q: 'Apakah desain bingkai foto bisa menyesuaikan tema undangan?',
      a: 'Bisa dan sudah termasuk harga paket. Anda cukup mengirim gambar undangan, nama mempelai, tanggal, atau logo instansi beberapa hari sebelum acara.',
    },
    {
      q: 'Bagaimana kalau antrean masih panjang saat waktu sewa habis?',
      a: 'Anda bisa menambah durasi per jam di lokasi. Beri tahu operator minimal 1 jam sebelum sesi selesai agar penyesuaian waktu berjalan lancar.',
    },
    {
      q: 'Apakah melayani di luar Jombang dan Mojokerto?',
      a: 'Basis operasional kami di Jombang dan Mojokerto. Untuk acara di kota sekitar Jawa Timur, hubungi admin untuk hitungan biaya transportasi tim.',
    },
  ],
  closingTitle: 'Tanggal akhir pekan cepat penuh. Amankan booth Anda hari ini.',
  closingSub: 'Konsultasi gratis bersama admin untuk memilih Photobooth DSLR, Videobooth 360°, atau paket gabungan keduanya.',
  closingCta: 'Hubungi Admin via WhatsApp',
} as const;

export const HOME2_COPY = {
  navCta: 'Cek Ketersediaan',
  eyebrow: 'Studio Photobooth & 360° · Jombang & Mojokerto',
  headlineStart: 'Souvenir acara yang benar-benar',
  headlineAccent: 'dibawa pulang dan dipajang.',
  subheadline:
    'Bantu tamu menyimpan kenangan resepsi, wisuda, atau gathering lewat foto cetak DSLR yang kering dalam 15 detik, lengkap dengan bingkai yang menyatu dengan undangan Anda.',
  primaryCta: 'Cek Tanggal via WhatsApp',
  secondaryCta: 'Lihat Daftar Harga',
  inlineProof: '50+ Acara Terlaksana · 98% Klien Merekomendasikan · 1.000+ Tamu Terdokumentasi',
  partnersLabel: 'Dipercaya di pernikahan, wisuda sekolah, dan kegiatan instansi Jombang–Mojokerto',
  portfolioEyebrow: 'Galeri Terpilih',
  portfolioHeading: 'Hasil nyata dari berbagai acara yang telah kami tangani.',
  portfolioSub: 'Pilih acara di bawah untuk melihat hasil cetak fisik, desain template custom, foto mentah kamera, hingga suasana booth.',
  labEyebrow: 'Uji Kualitas Studio',
  labHeading: 'Dari jepretan kamera DSLR hingga bingkai custom siap pajang.',
  labSub:
    'Geser garis pemisah di samping untuk melihat perbandingan langsung file mentah kamera dan hasil akhir yang dicetak untuk tamu Pambudi & Atikah.',
  benefits: [
    {
      num: '01',
      title: 'Tanpa Batas 100 Lembar',
      desc: 'Tamu dan keluarga besar bebas berfoto ulang sepanjang durasi sewa tanpa rasa khawatir kuota kertas habis di tengah acara.',
    },
    {
      num: '02',
      title: 'Selaras dengan Undangan',
      desc: 'Warna, tipografi, nama mempelai, hingga logo acara dirancang ulang agar bingkai foto terasa seperti bagian dari dekorasi Anda.',
    },
    {
      num: '03',
      title: 'Cetak 4R atau Photostrip 15 Detik',
      desc: 'Kertas foto berkualitas lab langsung keluar kering dan tajam sehingga nyaman langsung disimpan di tas tamu.',
    },
    {
      num: '04',
      title: 'Semua File Tersedia via QR',
      desc: 'Selain cetakan fisik, tamu bisa mengunduh seluruh salinan digital resolusi tinggi lewat tautan galeri dan kode QR.',
    },
  ],
  servicesEyebrow: 'Dua Pilihan Pengalaman',
  servicesHeading: 'Pilih cetak fisik klasik atau video 360° untuk tamu Anda.',
  servicesSub: 'Keduanya membawa pencahayaan studio penuh, properti seru, dan tim operator yang memandu tamu di lokasi.',
  photoboothCard: {
    badge: 'Paling Diminati untuk Wedding & Wisuda',
    title: 'Photobooth DSLR Unlimited',
    desc: 'Cocok bila Anda ingin setiap tamu pulang membawa kenang-kenangan fisik 4R atau Photostrip dengan pencahayaan setara foto studio.',
    points: [
      'Kamera DSLR + lampu studio untuk hasil tajam di segala kondisi ruangan',
      'Unlimited sesi & cetak 4R / Photostrip selama durasi sewa',
      'Desain frame custom mengikuti warna dan tema acara',
      'Semua file digital gratis dikirim lewat QR / galeri online',
    ],
  },
  videoboothCard: {
    badge: 'Favorit Party, Gala & Corporate',
    title: 'Videobooth 360° Slow-Mo',
    desc: 'Tamu berdiri di atas platform sementara lengan kamera berputar 360 derajat merekam video berirama musik yang langsung siap diunggah ke Instagram Story.',
    points: [
      'Rekaman jernih dengan efek slow-motion halus dan lagu pilihan',
      '4 lampu utama + 2 lampu RGB warna untuk suasana meriah',
      'Overlay nama acara, tanggal, atau logo brand perusahaan',
      'Pengiriman cepat ke ponsel tamu lewat QR Code & AirDrop',
    ],
  },
  pricingEyebrow: 'Investasi Acara',
  pricingHeading: 'Paket transparan sesuai durasi dan skala tamu.',
  pricingSub: 'Pilih Photobooth atau Videobooth 360°, lalu tambahkan frame pajangan atau jam ekstra bila diperlukan.',
  processEyebrow: 'Persiapan Mudah',
  processHeading: 'Dari tanya jadwal sampai booth berdiri rapi di venue.',
  steps: [
    {
      num: '01',
      title: 'Diskusi Tanggal & Lokasi',
      desc: 'Sampaikan jadwal dan venue acara Anda lewat WhatsApp agar kami mengunci ketersediaan tim.',
    },
    {
      num: '02',
      title: 'Booking dengan DP Ringan',
      desc: 'Lakukan uang muka ringan untuk mengamankan tanggal. Pelunasan dilakukan pada hari acara.',
    },
    {
      num: '03',
      title: 'Persetujuan Desain Frame',
      desc: 'Kirim undangan atau logo Anda. Kami kirimkan draf bingkai foto dan overlay video untuk disetujui.',
    },
    {
      num: '04',
      title: 'Instalasi 60 Menit Sebelum Mulai',
      desc: 'Operator datang lebih awal, menata alat secara rapi, dan siap menyambut tamu sejak menit pertama.',
    },
  ],
  faqEyebrow: 'Informasi Penting',
  faqHeading: 'Jawaban singkat sebelum Anda memesan.',
  faqs: [
    {
      q: 'Ruang ukuran berapa yang dibutuhkan di lokasi?',
      a: 'Cukup siapkan area datar sekitar 3 x 3 meter beserta akses listrik standar agar posisi backdrop, lampu, dan antrean tamu tetap leluasa.',
    },
    {
      q: 'Apakah ada biaya tambahan untuk desain frame custom?',
      a: 'Tidak ada. Pembuatan desain bingkai foto sesuai tema atau undangan Anda sudah termasuk di dalam paket Photobooth.',
    },
    {
      q: 'Bisakah memperpanjang jam sewa saat acara berlangsung?',
      a: 'Bisa. Anda dapat menambah jam operasional dengan biaya per jam, cukup informasikan ke tim kami paling lambat 1 jam sebelum sesi berakhir.',
    },
    {
      q: 'Wilayah mana saja yang dilayani Komukuna Booth?',
      a: 'Area utama kami mencakup Jombang dan Mojokerto. Untuk kota lain di Jawa Timur, silakan konfirmasi lokasi ke admin untuk penyesuaian transport.',
    },
  ],
  closingEyebrow: 'Siap Merencanakan Acara Anda?',
  closingTitle: 'Sudah punya tanggal? Pastikan tim kami kosong di hari itu.',
  closingSub: 'Tanyakan jadwal, minta contoh frame sesuai tema undangan, atau diskusikan paket kombinasi Photobooth dan 360°.',
  closingCta: 'Chat Admin Sekarang',
} as const;

export function createStructuredData(path: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Komukuna Booth',
        alternateName: 'Komukuna Studio',
        url: `${siteUrl}${path}`,
        logo: `${siteUrl}/brand/komukuna-dark.png`,
        telephone: `+${WHATSAPP_NUMBER}`,
        email: CONTACT_EMAIL,
        areaServed: ['Jombang', 'Mojokerto'],
        sameAs: [INSTAGRAM_URL, TIKTOK_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}${path}`,
        name: 'Komukuna Booth',
        inLanguage: 'id-ID',
        publisher: { '@id': `${siteUrl}/#organization` },
      },
    ],
  };
}
