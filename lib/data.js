/**
 * Data diambil dari sumber resmi Elanor Studio (per Des 2026):
 *  - Pricelist 2026 di Google Drive (folder "Studio Only" & "Print")
 *  - Google Maps: 5,0 dari 103 review
 *  - Instagram @elanorstudio, Linktree linktr.ee/elanorstudio
 * Semua angka harga adalah harga ASLI dari pricelist mereka, bukan estimasi.
 */

export const BUSINESS = {
  name: 'elanor studio',
  legal: 'Elanor Studio',
  tagline: 'Studio Foto Rental Bandung',
  claim: 'First Korean-Themed Studio in Bandung',
  pitch: '5 different studio crafted for your visual needs.',
  address: 'Jl. Cisaranten Kulon IX No. 28A, Cisaranten Kulon, Arcamanik, Bandung 40293',
  phone: '+62 859-5454-1110',
  phoneRaw: '6285954541110',
  email: 'elanorstudiospace@gmail.com',
  instagram: 'https://www.instagram.com/elanorstudio/',
  tiktok: 'https://www.tiktok.com/@elanorstudio',
  facebook: 'https://www.facebook.com/101545298542223',
  mapsShort: 'https://goo.gl/maps/axUuHoAK18LKvHg96',
  mapsEmbed:
    'https://www.google.com/maps?q=Elanor%20Studio%20Cisaranten%20Kulon%20Bandung&output=embed',
  linktree: 'https://linktr.ee/elanorstudio',
  subBrand: {
    name: 'ELANOR PORTRAIT',
    url: 'https://linktr.ee/elanorportrait',
    desc: 'Personalized Portrait and Merch',
  },
  hours: '07.00 – 21.00 · Setiap hari',
  rating: 5.0,
  reviewCount: 103,
  followers: '9.237',
};

/**
 * Harga studio — sumber: Pricelist 2026 (folder Google Drive "Studio Only")
 */
/**
 * Paket sewa.
 *
 * `rooms` = daftar ruangan yang BISA dipakai dalam satu sesi bila memilih paket ini.
 * `addOns` = biaya tambahan yang BELUM termasuk harga paket (bayar terpisah per jam).
 *
 * ⚠️ Perlu dikonfirmasi ke Elanor sebelum produksi:
 * Pricelist 2026 menulis "Available Rent for White Space — IDR 200 K / hour" di
 * Chapter I dan "Available Rent / Theme (Silver, Pastel, Vintage) — IDR 175 K / hour"
 * di Chapter II. Teks itu tidak menjelaskan apakah ruangan tersebut sudah termasuk
 * dalam harga paket atau harus disewa terpisah. Pemetaan di bawah mengikuti
 * penamaan paket ("Chapter I — Tropical & White Limbo"), jadi cukup ubah `rooms`
 * di sini bila ternyata berbeda.
 */
export const PACKAGES = [
  {
    id: 'chapter-1',
    chapter: 'Chapter I',
    name: 'Tropical & White Limbo',
    blurb:
      'Dua ruangan dengan cahaya alami: Tropical Space yang hangat dan Limbo White Space yang bersih. Paling sering dipakai untuk sesi personal, maternity, dan foto keluarga.',
    hourly: 275000,
    packs: [
      { hours: 2, price: 525000 },
      { hours: 4, price: 1000000 },
      { hours: 6, price: 1425000 },
      { hours: 8, price: 1800000 },
    ],
    rooms: ['tropical', 'limbo-white'],
    facilities: ['makeup-room'],
    addOns: [
      { label: 'White Space (area tambahan)', price: 200000, unit: '/ jam' },
    ],
    featured: true,
  },
  {
    id: 'chapter-2',
    chapter: 'Chapter II',
    name: 'Silver · Pastel · Vintage',
    blurb:
      'Tiga ruang bertema untuk konsep yang lebih spesifik — metalik monokrom, pastel lembut, sampai hangatnya nuansa vintage.',
    hourly: 225000,
    packs: [
      { hours: 2, price: 425000 },
      { hours: 4, price: 800000 },
      { hours: 6, price: 1125000 },
      { hours: 8, price: 1400000 },
    ],
    rooms: ['silver', 'pastel', 'vintage'],
    facilities: ['makeup-room'],
    addOns: [
      { label: 'Tema tambahan (Silver · Pastel · Vintage)', price: 175000, unit: '/ jam' },
    ],
    featured: false,
  },
  {
    id: 'all-access',
    chapter: 'Chapter I & II',
    name: 'Akses Penuh Semua Ruangan',
    blurb:
      'Lima ruangan sekaligus dalam satu sesi — bebas berpindah tanpa menyewa tambahan. Ideal untuk prewedding dengan banyak konsep atau produksi konten besar.',
    hourly: 400000,
    packs: [
      { hours: 2, price: 750000 },
      { hours: 4, price: 1400000 },
      { hours: 6, price: 1950000 },
      { hours: 8, price: 2400000 },
    ],
    rooms: ['tropical', 'limbo-white', 'silver', 'pastel', 'vintage'],
    facilities: ['makeup-room'],
    addOns: [],
    featured: false,
    highlight: 'Best value',
  },
];

/**
 * Tabel perbandingan harga untuk durasi yang umum dipakai.
 * `saving` = penghematan bila ambil durasi tersebut dibanding menyewa berulang
 * pakai tarif 2 jam. Diambil dari harga asli pricelist 2026.
 */
export const PRICE_TABLE = {
  durations: [2, 4, 6, 8],
  rows: [
    { id: 'chapter-1', label: 'Chapter I', sub: 'Tropical & White Limbo', prices: [525000, 1000000, 1425000, 1800000] },
    { id: 'chapter-2', label: 'Chapter II', sub: 'Silver · Pastel · Vintage', prices: [425000, 800000, 1125000, 1400000] },
    { id: 'all-access', label: 'All Access', sub: 'Semua 5 ruangan', prices: [750000, 1400000, 1950000, 2400000] },
  ],
};

/**
 * Ruangan studio.
 * `kind` menandai jenis foto:
 *   'interior' -> tampil di Studio Gallery (kondisi ruangan sebenarnya)
 *   'result'   -> tampil di Portfolio / Inspiration (hasil sesi di ruangan itu)
 */
export const SPACES = [
  {
    id: 'tropical',
    name: 'Tropical Space',
    chapter: 'Chapter I',
    size: '7 m × 4 m',
    ceiling: 'Tinggi langit-langit 4,25 m',
    desc: 'Ruang terbesar dengan dinding krem bertekstur hangat, sofa melengkung, dan cahaya alami dari skylight berpanel kain.',
    image: '/images/studio-tropical.jpg',
    kind: 'interior',
  },
  {
    id: 'limbo-white',
    name: 'Limbo White Space',
    chapter: 'Chapter I',
    size: '4,5 m × 3,5 m',
    ceiling: 'Tinggi langit-langit 3,5 m',
    desc: 'Latar putih polos untuk hasil bersih dan fokus pada subjek. Cocok untuk portrait, pas foto, dan foto produk.',
    image: '/images/studio-limbo-white.jpg',
    kind: 'interior',
  },
  {
    id: 'silver',
    name: 'Silver Room',
    chapter: 'Chapter II',
    size: 'Tema',
    ceiling: 'Metalik monokrom',
    desc: 'Dinding logam berlekuk dengan lantai diamond plate dan kursi acrylic transparan — kesan industrial yang tegas.',
    image: '/images/studio-silver.jpg',
    kind: 'interior',
  },
  {
    id: 'pastel',
    name: 'Pastel Room',
    chapter: 'Chapter II',
    size: 'Tema',
    ceiling: 'Pastel lembut',
    desc: 'Meja keramik pink, wallpaper bunga, dan cermin bulat besar. Ceria tapi tetap lembut untuk konsep lifestyle.',
    image: '/images/studio-pastel.jpg',
    kind: 'interior',
  },
  {
    id: 'vintage',
    name: 'Vintage',
    chapter: 'Chapter II',
    size: 'Tema',
    ceiling: 'Hangat klasik',
    desc: 'Nuansa krem hangat dengan furnitur klasik. Paling banyak dipakai untuk wisuda, keluarga, dan sesi intimate.',
    image: '/images/studio-vintage.jpg',
    kind: 'interior',
  },
  {
    id: 'makeup-room',
    name: 'Makeup Room',
    chapter: 'Fasilitas',
    size: '2,8 m × 2,8 m',
    ceiling: 'Termasuk dalam sewa',
    desc: 'Ruang persiapan khusus dengan cermin lampu, plus wash basin dan toilet yang tersedia di area studio.',
    image: '/images/studio-entrance.jpg',
    kind: 'interior',
  },
];

/**
 * Hasil sesi foto yang diambil di masing-masing ruangan.
 * Sengaja dipisah dari SPACES: calon penyewa perlu melihat KONDISI ruangan
 * (Studio Gallery), bukan hanya hasil akhirnya.
 */
export const PORTFOLIO = [
  { image: '/images/portfolio-1.jpg', space: 'Limbo White Space', tag: 'Portrait' },
  { image: '/images/portfolio-2.jpg', space: 'Vintage', tag: 'Seasonal' },
  { image: '/images/portfolio-3.jpg', space: 'Vintage', tag: 'Brand campaign' },
  { image: '/images/portfolio-4.jpg', space: 'Limbo White Space', tag: 'Behind the scene' },
  { image: '/images/portfolio-5.jpg', space: 'Limbo White Space', tag: 'Family & Birthday' },
  { image: '/images/portfolio-6.jpg', space: 'Tropical Space', tag: 'Maternity' },
  { image: '/images/portfolio-7.jpg', space: 'Tropical Space', tag: 'Graduation' },
  { image: '/images/portfolio-8.jpg', space: 'Limbo White Space', tag: 'Fashion' },
];

/** Harga print & frame — sumber: Pricelist Print Elanor Studio 2026 */
export const PRINT_FRAMES = [
  {
    type: 'Minimalist Frame',
    note: 'Tersedia Putih & Hitam',
    items: [
      { size: '8RP (20 × 30 cm)', price: 95000 },
      { size: '10RP (25 × 40 cm)', price: 105000 },
      { size: '12RP (30 × 45 cm)', price: 120000 },
      { size: '16RP (40 × 60 cm)', price: 175000 },
      { size: '20RP (50 × 70 cm)', price: 270000 },
      { size: '24RP (60 × 90 cm)', price: 380000 },
    ],
  },
  {
    type: 'Block Frame',
    note: 'Tersedia Putih & Hitam',
    items: [
      { size: '8RP (20 × 30 cm)', price: 100000 },
      { size: '10RP (25 × 40 cm)', price: 110000 },
      { size: '12RP (30 × 45 cm)', price: 125000 },
      { size: '16RP (40 × 60 cm)', price: 170000 },
      { size: '20RP (50 × 70 cm)', price: 290000 },
      { size: '24RP (60 × 90 cm)', price: 390000 },
    ],
  },
  {
    type: 'Decorative Frame',
    note: 'Tersedia Gold, Brown Gold & White',
    items: [
      { size: '12RP (30 × 45 cm)', price: 315000 },
      { size: '16RP (40 × 60 cm)', price: 365000 },
      { size: '20RP (50 × 70 cm)', price: 415000 },
      { size: '24RP (60 × 90 cm)', price: 500000 },
    ],
  },
];

/**
 * Ulasan Google Maps — ditulis apa adanya dalam bahasa aslinya, TIDAK diterjemahkan.
 * Rating: 5,0 dari 103 ulasan.
 *
 * Catatan: sebagian reviewer menulis langsung dalam bahasa Inggris (Jassem, Adit),
 * sebagian dalam bahasa Indonesia. Keduanya ditampilkan apa adanya supaya tetap
 * autentik — menerjemahkan ulasan akan mengubah nada dan membuatnya terasa palsu.
 */
export const TESTIMONIALS = [
  {
    name: 'Fiina Fathilinati',
    role: 'Google Maps \u00b7 4 bulan lalu',
    text: 'Suka banget sama pelayanan nya! Staffnya ramah dan sangat membantu dari awal booking sampai sesi selesai. Tempatnya juga nyaman, bersih, dan estetik banget. Cahaya naturalnya dapet banget \u{1F49B} Highly recommend buat yang cari studio di Bandung! \u{1F92D}',
  },
  {
    name: 'Rita Carolina',
    role: 'Google Maps \u00b7 sebulan lalu',
    text: 'Studio fotonya aesthetic dan banyak pilihannya. Studio vintagenya unik dan cantik. Harga fotonya juga affordable. Worth it banget, staffnya baik, ramah, dan helpful banget dari mulai bantuin parkir, bawain properti & decor properti.',
  },
  {
    name: 'Dian Kris',
    role: 'Google Local Guide \u00b7 sebulan lalu',
    text: 'Coba nyari studio foto di Bandung untuk ulang tahun anak, akhirnya nemu disini, tema studionya bagus bgt vintage pas bgt sama konsep foto anak saya. Fg dan kakak-kakak timnya jg baik, ramah , satset, adminnya juga fast respon. Hasil fotonya juga memuaskan mantap\u{1F60D}',
  },
  {
    name: 'Dhiya Khalilah',
    role: 'Google Maps · sebulan lalu',
    text: 'Hidden gem photo studio! Set nya bagus bagus, bersih, wangi, ramah karyawan dalam penyambutan customernya, best!!!',
  },
  {
    name: 'leci madu',
    role: 'Google Maps \u00b7 sebulan lalu',
    text: 'Elanor Studio Bandung bisa jadi salah satu pilihan buat kalian yang ingin mengabadikan momen spesial! \u{1F4F8}\u2728',
  },
  {
    name: 'Jassem Hussein',
    role: 'Google Local Guide · 7 bulan lalu',
    text: 'Really solid photo studio with excellent service and a very welcoming team. Their gear is almost fully complete too.',
  },
  {
    name: 'Adit Anugrah M Zikri',
    role: 'Google Local Guide',
    text: 'Service was amazing, have a proper equipment. all you gotta do is bring your camera and shoot!',
  },
  {
    name: 'Ista Maheswari',
    role: 'Google Maps · 2 bulan lalu',
    text: 'Super cute bg and lots of studio\u2019s option \u{1F929} thankyouu!',
  },
];

/** Topik yang paling sering disebut di review Google */
export const REVIEW_TAGS = [
  'spot foto',
  'estetik',
  'konsep terbaru',
  'pilihan tema',
  'luas',
  'kebersihan studio',
  'fotografer ramah',
  'ruang makeup',
  'pemilik & staf ramah',
  'harga terjangkau',
  'banyak properti',
];

/** Jam operasional studio (dari pricelist) */
export const OPEN_HOUR = 7;
export const CLOSE_HOUR = 21;

/** Format Rupiah tanpa desimal */
export const rupiah = (n) =>
  'Rp ' + new Intl.NumberFormat('id-ID').format(n);
