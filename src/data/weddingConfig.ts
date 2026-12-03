export interface WishItem {
  id: string;
  name: string;
  attendance: 'Hadir' | 'Tidak Hadir';
  message: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface BankAccount {
  bank: string;
  accountNumber: string;
  accountHolder: string;
  accentColor: string;
}

export const WEDDING_CONFIG = {
  themeName: 'Java Dynasty 3D',
  brandCredit: 'Undangan Digital 3D — Java Dynasty Edition',
  musicCredit: 'Gending Asmara — Javanese Pentatonic Synth',
  audioUrl: '', // Opsional: isi dengan path MP3 lokal (mis. "/audio/bg-music.mp3") jika ingin memakai rekaman audio kustom

  couple: {
    brideNick: 'Kirana',
    brideFull: 'Kirana Larasati, S.Ars.',
    brideParents: 'Putri dari Bapak Ir. Hendra Wijaya & Ibu Ratna Kusuma',
    brideInstagram: '@kiranalarasati',
    bridePhoto: '/images/couple-bride.jpg',

    groomNick: 'Raditya',
    groomFull: 'Raditya Mahendra, S.T.',
    groomParents: 'Putra dari Bapak H. Bambang Sutrisno & Ibu Hj. Sri Wulandari',
    groomInstagram: '@radityamahendra',
    groomPhoto: '/images/couple-groom.jpg',

    heroPhoto: '/images/couple-hero.jpg',
    quotePhoto: '/images/gallery-1.jpg',
    loveStoryPhoto: '/images/gallery-3.jpg',
    closingPhoto: '/images/gallery-4.jpg',
    backdropArtwork: '/images/assets/sky-batik-kawung.jpg',
  },

  assets: {
    skyBatik: '/images/assets/sky-batik-kawung.jpg',
    mistyTrees: '/images/assets/mid-misty-trees.png',
    jogloPavilion: '/images/assets/prop-joglo-pavilion.png',
    bridgePond: '/images/assets/prop-bridge-pond.png',
    wayangKulit: '/images/assets/prop-wayang-kulit.png',
    canopyBurgundy: '/images/assets/prop-canopy-burgundy.png',
    goldLeaves: '/images/assets/prop-gold-leaves.png',
    bananaPalm: '/images/assets/prop-banana-palm.png',
    floralBouquet: '/images/assets/prop-floral-bouquet.png',
    flowerAccent: '/images/assets/prop-flower-accent.png',
    gununganWayang: '/images/assets/prop-gunungan-wayang.png',
    butterflyPink: '/images/assets/prop-butterfly-pink.png',
  },

  event: {
    dateISO: '2026-12-20T08:00:00+07:00',
    displayDate: 'Minggu, 20 Desember 2026',
    dotDate: '20 . 12 . 2026',
    calendarStartUTC: '20261220T010000Z',
    calendarEndUTC: '20261220T070000Z',
    venueName: 'Pendopo Agung Royal Heritage',
    venueAddress:
      'Jl. Prawirotaman No. 88, Brontokusuman, Kec. Mergangsan, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55153',
    mapsUrl: 'https://maps.google.com/?q=Pendopo+Agung+Yogyakarta',
    akad: {
      title: 'Akad Nikah',
      date: 'Minggu, 20 Desember 2026',
      time: '08.00 – 10.00 WIB',
    },
    resepsi: {
      title: 'Resepsi',
      date: 'Minggu, 20 Desember 2026',
      time: '11.00 – 14.00 WIB',
    },
  },

  quotes: {
    quranArabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    quranText:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.”',
    quranSource: 'QS. Ar-Rum : 21',

    doaArabic: 'بَارَكَ اللهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِيْ خَيْرٍ',
    doaText:
      '“Semoga Allah memberkahi engkau di waktu bahagia dan memberkahimu di waktu susah, serta semoga Allah mempersatukan kalian berdua dalam kebaikan.”',
    doaSource: 'HR. Abu Dawud No. 2130',
  },

  loveStory: [
    'Berawal dari pertemuan sederhana di sebuah pameran arsitektur warisan budaya di Yogyakarta pada tahun 2023, percakapan hangat tentang ukiran kayu jati dan pelestarian pendopo tua perlahan menumbuhkan rasa saling mengagumi.',
    'Dengan izin Allah SWT serta restu kedua orang tua dan keluarga tercinta, kami melangkah mantap mengikat janji suci pernikahan. Kami berharap keberkahan senantiasa menyertai setiap langkah perjalanan hidup kami hingga akhir hayat nanti.',
  ],

  slideshowImages: [
    '/images/gallery-1.jpg',
    '/images/couple-hero.jpg',
    '/images/gallery-3.jpg',
    '/images/gallery-4.jpg',
  ],

  gallery: [
    {
      id: 'g1',
      src: '/images/couple-hero.jpg',
      alt: 'Kirana & Raditya di tangga kayu klasik',
      caption: 'Elegansi Busana Maroon & Batik Kencana',
    },
    {
      id: 'g2',
      src: '/images/gallery-1.jpg',
      alt: 'Kirana & Raditya di beranda Pendopo Joglo',
      caption: 'Senja Keemasan di Pendopo Joglo',
    },
    {
      id: 'g3',
      src: '/images/couple-bride.jpg',
      alt: 'Potret Mempelai Wanita Kirana Larasati',
      caption: 'Kirana dalam Balutan Kebaya Maroon',
    },
    {
      id: 'g4',
      src: '/images/couple-groom.jpg',
      alt: 'Potret Mempelai Pria Raditya Mahendra',
      caption: 'Raditya dalam Batik Sogan Kencana',
    },
    {
      id: 'g5',
      src: '/images/gallery-2.jpg',
      alt: 'Cincin Pernikahan & Buket Bunga',
      caption: 'Ikatan Janji Suci & Buket Anggrek',
    },
    {
      id: 'g6',
      src: '/images/gallery-3.jpg',
      alt: 'Melangkah Bersama Menuju Pelaminan',
      caption: 'Melangkah Menuju Hari Bahagia',
    },
    {
      id: 'g7',
      src: '/images/gallery-4.jpg',
      alt: 'Potret Senja di Bawah Lentera Kuningan',
      caption: 'Kehangatan Cahaya Lentera Jawa',
    },
  ] as GalleryItem[],

  gift: {
    accounts: [
      {
        bank: 'Bank BCA',
        accountNumber: '6520248542',
        accountHolder: 'Kirana Larasati',
        accentColor: '#00569c',
      },
      {
        bank: 'Bank Mandiri',
        accountNumber: '1800015276936',
        accountHolder: 'Raditya Mahendra',
        accentColor: '#003d79',
      },
    ] as BankAccount[],
    physicalAddress:
      'Perumahan Villa Permata Hijau Cluster Topaz, Blok H2 No. 15, Sleman, Yogyakarta 55281 (a.n. Kirana Larasati)',
  },
};

export const INITIAL_WISHES: WishItem[] = [
  {
    id: 'w1',
    name: 'Seli Saputri',
    attendance: 'Hadir',
    message:
      'MasyaAllah undangan 3D-nya mewah banget! Selamat menempuh hidup baru Kirana & Raditya, semoga menjadi keluarga sakinah, mawaddah, warahmah.',
    createdAt: '2 jam yang lalu',
  },
  {
    id: 'w2',
    name: 'Raka Pratama & Istri',
    attendance: 'Hadir',
    message:
      'Barakallahu lakuma wa baraka alaikuma! Sampai jumpa di Pendopo Agung Yogyakarta nanti, insyaAllah kami hadir tepat waktu.',
    createdAt: '5 jam yang lalu',
  },
  {
    id: 'w3',
    name: 'Nadia Kusumawardhani',
    attendance: 'Hadir',
    message:
      'Terharu melihat perjalanan kalian dari pameran arsitektur sampai ke pelaminan. Langgeng selalu sampai kakek nenek!',
    createdAt: '1 hari yang lalu',
  },
  {
    id: 'w4',
    name: 'Dr. Bagus Santoso',
    attendance: 'Hadir',
    message:
      'Selamat berbahagia untuk ananda Kirana dan Raditya. Semoga Allah SWT senantiasa melimpahkan keberkahan dan keharmonisan dalam rumah tangga.',
    createdAt: '1 hari yang lalu',
  },
  {
    id: 'w5',
    name: 'Tania & Dimas',
    attendance: 'Tidak Hadir',
    message:
      'Mohon maaf berhalangan hadir karena tugas di luar kota, namun doa terbaik kami selalu menyertai kebahagiaan kalian berdua.',
    createdAt: '2 hari yang lalu',
  },
  {
    id: 'w6',
    name: 'Dewi Anggraini',
    attendance: 'Hadir',
    message:
      'Cantik sekali konsep Java Dynasty 3D-nya! Lancar terus persiapannya menuju hari H, Kirana & Radit.',
    createdAt: '3 hari yang lalu',
  },
];

export function buildGoogleCalendarUrl(): string {
  const { brideNick, groomNick } = WEDDING_CONFIG.couple;
  const { calendarStartUTC, calendarEndUTC, venueName, venueAddress } = WEDDING_CONFIG.event;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `The Wedding of ${brideNick} & ${groomNick}`,
    dates: `${calendarStartUTC}/${calendarEndUTC}`,
    details: `Akad Nikah & Resepsi Pernikahan ${brideNick} & ${groomNick}. Mohon doa restu.`,
    location: `${venueName}, ${venueAddress}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
