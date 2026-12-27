/**
 * Konfigurasi terpusat Undangan Pernikahan Shofia & Wildan.
 * Ubah nama, jadwal, alamat, atau tautan Google Maps di satu file ini.
 */
export const WEDDING_CONFIG = {
  groomName: 'WILDAN',
  brideName: 'SHOFIA',
  coupleShort: 'Shofia & Wildan',
  coupleSpaced: 'SHOFIA & WILDAN',
  monogram: 'SW',
  dateDots: '05 · 01 · 2027',
  dateLong: '5 Januari 2027',
  eventIsoDate: '2027-01-05T06:00:00+07:00',
  calendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan+Shofia+%26+Wildan&dates=20270105T060000/20270105T150000&ctz=Asia/Jakarta&details=Akad+Nikah+(06.00+WIB)+%26+Resepsi+(11.00+WIB)+Pernikahan+Shofia+%26+Wildan&location=Kediaman+Mempelai+Wanita',
  dayNameAr: 'الثلاثاء',
  dayName: 'Selasa',
  announcementEyebrowAr: 'وليمة العرس',
  announcementEyebrow: 'UNDANGAN PERNIKAHAN',
  defaultGuestName: 'Tamu Undangan',

  opening: {
    titleAr: 'دعوة زفاف',
    title: 'Undangan Pernikahan',
    salutation: 'Kepada Yth. Bapak/Ibu/Saudara/i',
    lines: [
      'Dengan penuh syukur, kami',
      'mengundang Anda untuk hadir',
      'di hari pernikahan kami.',
    ],
    ctaLabel: 'Buka undangan',
  },

  prayer: {
    basmalah: 'بسم الله الرحمن الرحيم',
    labelAr: 'دعاء العروسين',
    title: 'Doa Pengantin',
    arabic: 'بَارَكَ اللهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    translation:
      '"Semoga Allah memberkahimu dan memberkahi apa yang menjadi tanggung jawabmu, serta menyatukan kalian berdua dalam kebaikan."',
    source: '(HR. Abu Dawud no. 2130)',
  },

  verse: {
    labelAr: 'آية كريمة',
    text: '"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir."',
    source: '— QS. Ar-Rum : 21 —',
  },

  greeting: {
    basmalah: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    text: "Dengan memohon rahmat dan ridho Allah ta'ala, kami mengundang Bapak/Ibu/Saudara/i, untuk menghadiri acara pernikahan kami:",
  },

  closing: {
    message:
      'Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i, berkenan hadir dan memberikan doa restu kepada kami.',
    signatureLabel: 'Kami Yang Berbahagia,',
    coupleName: 'Shofia & Wildan',
  },

  events: {
    scheduleAr: {
      saveDateTitle: 'احفظ التاريخ',
      saveDateSubId: 'SIMPAN TANGGAL',
      ceremonySubtitle: 'حفل الزفاف',
      month: 'يناير',
      day: '٠٥',
      year: '٢٠٢٧',
      dateSubId: 'Selasa, 5 Januari 2027',
      akadTitle: 'عقد الزواج',
      akadTime: 'الساعة ٠٦:٠٠ صباحاً',
      akadSubId: 'Akad Nikah · 06:00 WIB',
      receptionTitle: 'استقبال',
      receptionTime: 'الساعة ١١:٠٠ صباحاً',
      receptionSubId: 'Resepsi · 11:00 WIB',
      addressLabel: 'العنوان',
      venueName: 'منزل العروس',
      venueSubId: 'Kediaman Mempelai Wanita',
      locationCta: 'عرض الموقع',
      locationCtaId: 'Lihat Lokasi',
      modalHeading: 'موقع حفل الزفاف',
      mapAddress: 'Kediaman Mempelai Wanita',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kediaman+Mempelai+Wanita',
    },
    ceremony: {
      title: 'CEREMONY',
      time: '06:00 AM',
      venue: 'Di rumah mempelai istri',
      address: 'Kediaman Mempelai Wanita',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kediaman+Mempelai+Wanita',
    },
    reception: {
      title: 'RECEPTION',
      time: '11:00 AM',
      venue: 'Di rumah mempelai istri',
      address: 'Kediaman Mempelai Wanita',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kediaman+Mempelai+Wanita',
    },
    timeline: [
      { id: 'ceremony', time: '06:00 AM', title: 'CEREMONY', icon: 'masjid' },
      { id: 'reception', time: '11:00 AM', title: 'Reception', icon: 'jamuan' },
      { id: 'bride-family', time: '11:00-15:00', title: 'Keluarga mempelai wanita', icon: 'keluarga' },
      { id: 'groom-family', time: '15:00-19:00', title: 'Keluarga mempelai pria', icon: 'rumahKeluarga' },
    ],
  },

  music: {
    enabled: true,
    url: 'https://music.youtube.com/watch?v=wsVhBcydKP8',
    title: 'ياسكن النفس (نسخة الإيقاع)',
    artist: 'Dr. Mohamed Maghawry',
    targetVolume: 65, // 0-100 untuk YouTube (dibagi 100 untuk audio langsung MP3/M4A)
    loop: true,
  },

  admin: {
    pin: '050127',
    showPinHint: true, // tampilkan petunjuk PIN di mode preview lokal; ubah ke false saat produksi
  },
};
