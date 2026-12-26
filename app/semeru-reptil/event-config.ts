export type ReptileMascot = {
  id: string;
  name: string;
  species: string;
  tag: string;
  blurb: string;
  image: string;
  accent: string;
};

export const SEMERU_REPTIL_EVENT = {
  title: 'Semeru Reptil Land',
  tagline: 'Liburan Ke Pasar Semeru Saja!',
  organizer: 'Pasar Semeru × JOKER Mojokerto Reptil',
  venue: 'Pasar Semeru (Konsep Modern)',
  location: 'Mojokerto',
  dateStart: '2026-12-25',
  dateEnd: '2027-01-03',
  dateLabel: '25 Des 2026 – 3 Jan 2027',
  dateShort: '25 DES 2026 – 3 JAN 2027',
  timeLabel: 'Pkl. 15.00 – 22.00 WIB',
  socials: {
    instagram: 'pasarsemerumojokerto',
    tiktok: 'pasarsemerumojokerto',
    whatsappDisplay: '0822 6000 3938',
    whatsappNumber: '6282260003938',
  },
  tenants: [
    {
      name: 'Alvin',
      phoneDisplay: '0856 9555 5730',
      whatsappNumber: '6285695555730',
    },
    {
      name: 'Bayu',
      phoneDisplay: '0853 5371 8431',
      whatsappNumber: '6285353718431',
    },
  ],
  activities: [
    {
      title: 'Feeding Hewan',
      desc: 'Keseruan memberi makan reptil & satwa jinak secara langsung dan aman.',
    },
    {
      title: 'Pameran Hewan Kontes',
      desc: 'Deretan reptil eksotis pilihan dengan corak langka dan terawat.',
    },
    {
      title: 'Edukasi Hewan',
      desc: 'Kenali habitat, karakter, dan cara merawat reptil bersama komunitas JOKER.',
    },
    {
      title: 'Monyet & Om Rama',
      desc: 'Atraksi interaktif favorit anak-anak dan keluarga di panggung utama.',
    },
    {
      title: 'Badut Sulap',
      desc: 'Pertunjukan sulap ceria penuh tawa untuk meriahkan suasana liburan.',
    },
    {
      title: 'Costum Carnival',
      desc: 'Parade kostum meriah dan spot foto seru bersama seluruh pengunjung.',
    },
  ],
  mascots: [
    {
      id: 'chameleon',
      name: 'Bunglon Tropis',
      species: 'Veiled Chameleon',
      tag: 'SI AHLI KAMUFLASE',
      blurb: 'Bisa mengubah nuansa warna kulit sesuai mood & cahaya, dengan ekor melingkar ikonik.',
      image: '/semeru-reptil/chameleon.webp',
      accent: '#16A34A',
    },
    {
      id: 'gecko',
      name: 'Leopard Gecko',
      species: 'Eublepharis macularius',
      tag: 'RAMAH & BERSAHABAT',
      blurb: 'Corak tutul kuning cerah yang menggemaskan, tenang di tangan, dan favorit untuk berfoto.',
      image: '/semeru-reptil/gecko.webp',
      accent: '#EAB308',
    },
    {
      id: 'snake',
      name: 'Milk Snake',
      species: 'Lampropeltis triangulum',
      tag: 'CORAK EKSOTIS',
      blurb: 'Pola cincin merah-hitam-putih mengilap yang memukau—jinak, tidak berbisa, dan fotogenik.',
      image: '/semeru-reptil/snake.webp',
      accent: '#DC2626',
    },
    {
      id: 'dragon',
      name: 'Bearded Dragon',
      species: 'Pogona vitticeps',
      tag: 'NAGA MINI JINAK',
      blurb: 'Kadal berjanggut keemasan dari Australia yang suka berjemur dan sangat bersahabat dengan anak.',
      image: '/semeru-reptil/dragon.webp',
      accent: '#EA580C',
    },
    {
      id: 'python',
      name: 'Ball Python',
      species: 'Python regius',
      tag: 'BINTANG SPOT FOTO',
      blurb: 'Ular sanca bola berpola karamel hangat yang tenang dan menjadi ikon foto bareng di acara.',
      image: '/semeru-reptil/python.webp',
      accent: '#B45309',
    },
  ] satisfies ReptileMascot[],
  postDownloadPrompt: {
    enabled: false,
    whatsappNumber: '6283122866975',
  },
} as const;
