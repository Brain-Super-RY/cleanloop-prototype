export const APP_NAME = 'CleanLoop'

export const APP_IMAGES = {
  heroOnboarding: {
    src: '/images/hero-onboarding.jpg',
    alt: 'Ilustrasi kurir CleanLoop mengantar keranjang cucian mahasiswa ke area kos',
  },
  campusMap: {
    src: '/images/campus-map.jpg',
    alt: 'Peta area kampus UNSIKA Timur, Telukjambe, dan titik kos mahasiswa',
  },
  laundryKilat: {
    src: '/images/laundry-kilat.jpg',
    alt: 'Gerai WashPoint Telukjambe dan Kilat Kos Laundry dengan rak pakaian rapi',
  },
  laundryExpress: {
    src: '/images/laundry-express.jpg',
    alt: 'Mesin pengering modern Kinclong Express Kos untuk layanan kilat mahasiswa',
  },
  laundryRapi: {
    src: '/images/laundry-rapi.jpg',
    alt: 'Tumpukan baju terlipat rapi dan wangi di BeresBersih Corner',
  },
}

export const CAMPUS_AREAS = [
  { id: 'unsika', label: 'UNSIKA Timur', etaNote: 'Rata-rata jemput 15 menit' },
  { id: 'telukjambe', label: 'Telukjambe', etaNote: 'Rata-rata jemput 20 menit' },
  { id: 'perumnas', label: 'Perumnas', etaNote: 'Rata-rata jemput 25 menit' },
]

export const PICKUP_SLOTS = [
  'Hari ini, 17.00 - 19.00',
  'Hari ini, 19.00 - 21.00',
  'Besok, 08.00 - 10.00',
  'Besok, 13.00 - 15.00',
]

export const QUICK_NOTE_CHIPS = [
  'Pisah baju putih',
  'Ada noda membandel',
  'Pewangi lembut saja',
  'Lipat rapi siap lemari',
]

export const REVIEW_TAG_CHIPS = [
  'Wangi tahan lama',
  'Tepat waktu',
  'Setrika rapi',
  'Baju putih aman',
  'Kurir ramah',
]

export const COURIER_QUICK_REPLIES = [
  'Titip di pagar kos',
  'Saya di kamar Lt. 2',
  'Tolong telepon saat sampai',
]

export const ORDER_STAGES = [
  {
    key: 'waiting_courier',
    label: 'Menunggu Kurir',
    shortLabel: 'Menunggu',
    description: 'Pesanan diterima mitra laundry. Kurir dijadwalkan menjemput sesuai slot.',
  },
  {
    key: 'picked_up',
    label: 'Dijemput Kurir',
    shortLabel: 'Dijemput',
    description: 'Cucian telah ditimbang di kos dan dibawa menuju gerai mitra.',
  },
  {
    key: 'washing',
    label: 'Sedang Dicuci',
    shortLabel: 'Dicuci',
    description: 'Pakaian diproses sesuai catatan khusus dan dipisahkan per warna.',
  },
  {
    key: 'ironing',
    label: 'Setrika & Packing',
    shortLabel: 'Setrika',
    description: 'Proses setrika uap, pewangi lembut, dan pengemasan siap lemari.',
  },
  {
    key: 'delivered',
    label: 'Siap Antar / Selesai',
    shortLabel: 'Selesai',
    description: 'Cucian bersih sudah diantar kembali ke kos dan nota selesai.',
  },
]

export const MOCK_VOUCHERS = [
  {
    code: 'GRATISJEMPUT',
    title: 'Gratis Ongkos Jemput Kos',
    description: 'Potongan biaya antar-jemput s.d. Rp 5.000 untuk semua area kos UNSIKA.',
    discountType: 'pickup_or_flat',
    amount: 5000,
    minTotal: 12000,
    tag: 'Favorit Kos',
  },
  {
    code: 'MAHASISWA15',
    title: 'Diskon Mahasiswa 15% (Maks Rp 6.000)',
    description: 'Berlaku untuk layanan Kiloan Ekspres maupun Reguler minimal 2 kg.',
    discountType: 'percent',
    percent: 15,
    maxDiscount: 6000,
    minTotal: 15000,
    tag: 'Anak Kos UNSIKA',
  },
  {
    code: 'HEMATKOS10',
    title: 'Potongan Langsung Rp 4.000',
    description: 'Hemat cuci tengah bulan tanpa minimum jumlah pesanan kiloan.',
    discountType: 'flat',
    amount: 4000,
    minTotal: 10000,
    tag: 'Promo Mingguan',
  },
]

export const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Kos Putra Melati (Utama)',
    area: 'UNSIKA Timur',
    street: 'Jl. HS. Ronggowaluyo No. 14',
    room: 'Lantai 2, Kamar 08',
    landmark: 'Pagar hitam samping warung mie',
  },
  {
    id: 'addr-2',
    label: 'Kontrakan Anak Teknik',
    area: 'Telukjambe',
    street: 'Gang Sukaharja Blok B No. 5',
    room: 'Kamar Depan',
    landmark: 'Dekat portal perumahan sebelah masjid',
  },
]

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    category: 'order',
    title: 'Cucian CL-2041 sedang dalam tahap Dicuci',
    body: 'WashPoint Telukjambe memisahkan kemeja putih sesuai catatan Anda.',
    timeLabel: '10 menit lalu',
    unread: true,
    targetScreen: 'S09',
    orderId: 'CL-2041',
  },
  {
    id: 'notif-2',
    category: 'reminder',
    title: 'Pengingat Cuci Mingguan: Kamis 19.00 WIB',
    body: 'Jadwal rutin malam ini hampir tiba. Ketuk untuk pesan cepat 1-klik.',
    timeLabel: '2 jam lalu',
    unread: true,
    targetScreen: 'S14',
  },
  {
    id: 'notif-3',
    category: 'promo',
    title: 'Kupon GRATISJEMPUT tersedia minggu ini',
    body: 'Hemat biaya jemput hingga Rp 5.000 untuk area UNSIKA Timur dan Telukjambe.',
    timeLabel: 'Kemarin',
    unread: false,
    targetScreen: 'S07',
  },
]

export const INITIAL_CHAT_MESSAGES = {
  'CL-2041': [
    {
      id: 'msg-1',
      sender: 'courier',
      text: 'Halo Kak Rizky, saya Mas Riko dari WashPoint. Cucian CL-2041 sudah tiba di gerai dan sedang dicuci ya.',
      time: '14.22',
    },
    {
      id: 'msg-2',
      sender: 'user',
      text: 'Siap Mas, tolong kemeja putihnya dipisah agar tidak kelunturan.',
      time: '14.24',
    },
    {
      id: 'msg-3',
      sender: 'courier',
      text: 'Sudah kami tandai di nota digital. Estimasi besok jam 08.00 WIB sudah rapi di kos.',
      time: '14.25',
    },
  ],
}

export const MOCK_LAUNDRIES = [
  {
    id: 'washpoint',
    name: 'WashPoint Telukjambe',
    distanceKm: 0.3,
    isOpen: true,
    openHours: '07.00 - 22.00',
    freePickup: true,
    pickupFee: 0,
    rating: 4.9,
    reviewCount: 142,
    badge: 'Favorit Anak Kos',
    image: APP_IMAGES.laundryKilat.src,
    imageAlt: APP_IMAGES.laundryKilat.alt,
    address: 'Jl. HS. Ronggowaluyo No. 18, Telukjambe Timur',
    minOrderKg: 2,
    services: [
      {
        key: 'reguler',
        name: 'Kiloan Reguler (48 Jam)',
        price: 6000,
        unit: 'kg',
        etaLabel: 'Selesai 2 hari',
        etaHours: 48,
        express: false,
      },
      {
        key: 'ekspres',
        name: 'Kiloan Ekspres (12 Jam)',
        price: 10000,
        unit: 'kg',
        etaLabel: 'Selesai 12 jam',
        etaHours: 12,
        express: true,
      },
      {
        key: 'satuan',
        name: 'Cuci Satuan (Jaket / Sepatu)',
        price: 15000,
        unit: 'item',
        etaLabel: 'Selesai 24 jam',
        etaHours: 24,
        express: false,
      },
    ],
    reviews: [
      { author: 'Mhs Informatika - Kos Melati', text: 'Jemputnya tepat waktu dan baju putih dipisah rapi.' },
      { author: 'Penghuni Kos Anggrek', text: 'Wangi tahan lama, nota digitalnya jelas dan tidak pernah selisih.' },
    ],
  },
  {
    id: 'kinclong',
    name: 'Kinclong Express Kos',
    distanceKm: 0.5,
    isOpen: true,
    openHours: '08.00 - 21.30',
    freePickup: true,
    pickupFee: 0,
    rating: 4.8,
    reviewCount: 98,
    badge: 'Tercepat 6 Jam',
    image: APP_IMAGES.laundryExpress.src,
    imageAlt: APP_IMAGES.laundryExpress.alt,
    address: 'Gang Sukaharja No. 7, Dekat Gerbang UNSIKA',
    minOrderKg: 2,
    services: [
      {
        key: 'reguler',
        name: 'Kiloan Reguler (36 Jam)',
        price: 6500,
        unit: 'kg',
        etaLabel: 'Selesai 36 jam',
        etaHours: 36,
        express: false,
      },
      {
        key: 'ekspres',
        name: 'Kiloan Super Kilat (6 Jam)',
        price: 12000,
        unit: 'kg',
        etaLabel: 'Selesai 6 jam',
        etaHours: 6,
        express: true,
      },
      {
        key: 'satuan',
        name: 'Cuci Bedcover / Selimut',
        price: 22000,
        unit: 'item',
        etaLabel: 'Selesai 24 jam',
        etaHours: 24,
        express: false,
      },
    ],
    reviews: [
      { author: 'Mhs Teknik - Kos Jaya', text: 'Penyelamat saat lupa nyuci padahal besok ada presentasi kelas.' },
    ],
  },
  {
    id: 'beresbersih',
    name: 'BeresBersih Corner',
    distanceKm: 0.4,
    isOpen: true,
    openHours: '07.30 - 21.00',
    freePickup: false,
    pickupFee: 3000,
    rating: 4.7,
    reviewCount: 76,
    badge: 'Paling Hemat',
    image: APP_IMAGES.laundryRapi.src,
    imageAlt: APP_IMAGES.laundryRapi.alt,
    address: 'Jl. Perjuangan Blok C2, Telukjambe',
    minOrderKg: 2,
    services: [
      {
        key: 'reguler',
        name: 'Kiloan Hemat (48 Jam)',
        price: 5000,
        unit: 'kg',
        etaLabel: 'Selesai 2 hari',
        etaHours: 48,
        express: false,
      },
      {
        key: 'ekspres',
        name: 'Kiloan Ekspres (24 Jam)',
        price: 8500,
        unit: 'kg',
        etaLabel: 'Selesai 24 jam',
        etaHours: 24,
        express: true,
      },
      {
        key: 'satuan',
        name: 'Cuci Jas / Almamater',
        price: 18000,
        unit: 'item',
        etaLabel: 'Selesai 24 jam',
        etaHours: 24,
        express: false,
      },
    ],
    reviews: [
      { author: 'Anak Kos Blok C', text: 'Harga paling ramah kantong mahasiswa di awal maupun akhir bulan.' },
    ],
  },
  {
    id: 'freshspin',
    name: 'FreshSpin Laundry 24J',
    distanceKm: 0.8,
    isOpen: true,
    openHours: 'Buka 24 Jam',
    freePickup: true,
    pickupFee: 0,
    rating: 4.8,
    reviewCount: 114,
    badge: 'Buka 24 Jam',
    image: APP_IMAGES.laundryExpress.src,
    imageAlt: APP_IMAGES.laundryExpress.alt,
    address: 'Jl. Interchange Karawang Barat No. 4',
    minOrderKg: 3,
    services: [
      {
        key: 'reguler',
        name: 'Kiloan Reguler (48 Jam)',
        price: 6500,
        unit: 'kg',
        etaLabel: 'Selesai 2 hari',
        etaHours: 48,
        express: false,
      },
      {
        key: 'ekspres',
        name: 'Kiloan Ekspres Malam (12 Jam)',
        price: 11000,
        unit: 'kg',
        etaLabel: 'Selesai 12 jam',
        etaHours: 12,
        express: true,
      },
      {
        key: 'satuan',
        name: 'Cuci Sneakers Kanvas',
        price: 25000,
        unit: 'item',
        etaLabel: 'Selesai 24 jam',
        etaHours: 24,
        express: false,
      },
    ],
    reviews: [
      { author: 'Mhs Fasilkom', text: 'Cocok untuk mahasiswa yang baru selesai ngoding malam tapi tetap ingin pesan.' },
    ],
  },
  {
    id: 'bubblelab',
    name: 'BubbleLab Mahasiswa',
    distanceKm: 0.6,
    isOpen: false,
    openHours: '08.00 - 17.00',
    freePickup: true,
    pickupFee: 0,
    rating: 4.6,
    reviewCount: 54,
    badge: 'Hipoalergenik',
    image: APP_IMAGES.laundryRapi.src,
    imageAlt: APP_IMAGES.laundryRapi.alt,
    address: 'Jl. Bharata No. 11, Telukjambe Timur',
    minOrderKg: 2,
    services: [
      {
        key: 'reguler',
        name: 'Kiloan Deterjen Lembut (48 Jam)',
        price: 7000,
        unit: 'kg',
        etaLabel: 'Selesai 2 hari',
        etaHours: 48,
        express: false,
      },
      {
        key: 'ekspres',
        name: 'Kiloan Ekspres (18 Jam)',
        price: 11000,
        unit: 'kg',
        etaLabel: 'Selesai 18 jam',
        etaHours: 18,
        express: true,
      },
    ],
    reviews: [
      { author: 'Penghuni Kos Putri', text: 'Deterjennya tidak bikin iritasi dan hasil setrikanya sangat halus.' },
    ],
  },
  {
    id: 'kilatwash',
    name: 'KilatWash Campus Hub',
    distanceKm: 1.1,
    isOpen: true,
    openHours: '07.00 - 22.00',
    freePickup: true,
    pickupFee: 0,
    rating: 4.7,
    reviewCount: 83,
    badge: 'Antar-Jemput Cepat',
    image: APP_IMAGES.laundryKilat.src,
    imageAlt: APP_IMAGES.laundryKilat.alt,
    address: 'Ruko Galuh Mas Blok A3',
    minOrderKg: 2,
    services: [
      {
        key: 'reguler',
        name: 'Kiloan Reguler (48 Jam)',
        price: 6000,
        unit: 'kg',
        etaLabel: 'Selesai 2 hari',
        etaHours: 48,
        express: false,
      },
      {
        key: 'ekspres',
        name: 'Kiloan Ekspres (10 Jam)',
        price: 10500,
        unit: 'kg',
        etaLabel: 'Selesai 10 jam',
        etaHours: 10,
        express: true,
      },
    ],
    reviews: [
      { author: 'Mhs Informatika', text: 'Kurirnya komunikatif dan update statusnya akurat.' },
    ],
  },
]

export function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function getLowestPrice(laundry) {
  return Math.min(...laundry.services.map((s) => s.price))
}

export function hasExpressService(laundry) {
  return laundry.services.some((s) => s.express)
}
