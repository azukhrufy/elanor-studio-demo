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
export const PACKAGES = [
  {
    id: 'chapter-1',
    chapter: 'Chapter I',
    name: 'Tropical & White Limbo',
    blurb:
      'Ruang utama dengan cahaya alami, dinding krem bertekstur, dan langit-langit tinggi. Paling sering dipakai untuk sesi personal, maternity, dan foto keluarga.',
    hourly: 275000,
    packs: [
      { hours: 2, price: 525000 },
      { hours: 4, price: 1000000 },
      { hours: 6, price: 1425000 },
      { hours: 8, price: 1800000 },
    ],
    addOn: { label: 'White Space', price: 200000, unit: '/ jam' },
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
    addOn: { label: 'Tema Silver · Pastel · Vintage', price: 175000, unit: '/ jam' },
    featured: false,
  },
  {
    id: 'both',
    chapter: 'Chapter I & II',
    name: 'Akses Penuh Semua Ruangan',
    blurb:
      'Semua spot di Chapter I dan Chapter II bebas dipakai dalam satu sesi. Ideal untuk prewedding dengan banyak konsep atau produksi konten besar.',
    hourly: 400000,
    packs: [
      { hours: 2, price: 750000 },
      { hours: 4, price: 1400000 },
      { hours: 6, price: 1950000 },
      { hours: 8, price: 2400000 },
    ],
    addOn: null,
    featured: false,
    highlight: 'Best value',
  },
];

/** Ruangan / spot — dari pricelist Chapter I (studio mapping) & Chapter II */
export const SPACES = [
  {
    id: 'tropical',
    name: 'Tropical Space',
    chapter: 'Chapter I',
    size: '7 m × 4 m',
    ceiling: 'Tinggi langit-langit 4,25 m',
    desc: 'Ruang terbesar dengan dinding krem bertekstur hangat, sofa melengkung, dan cahaya alami dari skylight berpanel kain.',
    image: '/images/space-tropical.jpg',
  },
  {
    id: 'limbo-white',
    name: 'Limbo White Space',
    chapter: 'Chapter I',
    size: '4,5 m × 3,5 m',
    ceiling: 'Tinggi langit-langit 3,5 m',
    desc: 'Latar putih polos untuk hasil bersih dan fokus pada subjek. Cocok untuk portrait, pas foto, dan foto produk.',
    image: '/images/space-limbo-white.jpg',
  },
  {
    id: 'silver',
    name: 'Silver Room',
    chapter: 'Chapter II',
    size: 'Tema',
    ceiling: 'Metalik monokrom',
    desc: 'Dinding logam berlekuk dengan lantai diamond plate dan kursi acrylic transparan — kesan industrial yang tegas.',
    image: '/images/space-silver.jpg',
  },
  {
    id: 'pastel',
    name: 'Pastel Room',
    chapter: 'Chapter II',
    size: 'Tema',
    ceiling: 'Pastel lembut',
    desc: 'Meja keramik pink, wallpaper bunga, dan cermin bulat besar. Ceria tapi tetap lembut untuk konsep lifestyle.',
    image: '/images/space-pastel.jpg',
  },
  {
    id: 'vintage',
    name: 'Vintage',
    chapter: 'Chapter II',
    size: 'Tema',
    ceiling: 'Hangat klasik',
    desc: 'Nuansa krem hangat dengan furnitur klasik. Paling banyak dipakai untuk wisuda, keluarga, dan sesi intimate.',
    image: '/images/space-vintage.jpg',
  },
  {
    id: 'makeup-room',
    name: 'Makeup Room',
    chapter: 'Fasilitas',
    size: '2,8 m × 2,8 m',
    ceiling: 'Termasuk dalam sewa',
    desc: 'Ruang persiapan khusus dengan cermin lampu, plus wash basin dan toilet yang tersedia di area studio.',
    image: '/images/entrance.jpg',
  },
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

/** Review asli dari Google Maps (5,0 / 103 review) */
export const TESTIMONIALS = [
  {
    name: 'Jassem Hussein',
    role: 'Google Local Guide',
    text: 'Really solid photo studio with excellent service and a very welcoming team. Their gear is almost fully complete too.',
  },
  {
    name: 'Shofa Salsabila',
    role: 'Google Review',
    text: 'The place is clean, there are 2 air conditioners, the brothers are kind, friendly, polite. Recommended for those looking for a place for a photoshoot.',
  },
  {
    name: 'Adit Anugrah M Zikri',
    role: 'Google Local Guide',
    text: 'Service was amazing, have a proper equipment. All you gotta do is bring your camera and shoot!',
  },
  {
    name: 'Ista Maheswari',
    role: 'Google Review',
    text: 'Super cute background and lots of studio options. Thank you!',
  },
  {
    name: 'Roman Bintang',
    role: 'Google Local Guide',
    text: 'Good vibes.',
  },
  {
    name: 'Riswanda Waldani',
    role: 'Google Local Guide',
    text: 'Good.',
  },
];

/** Topik yang paling sering disebut di review Google */
export const REVIEW_TAGS = [
  'photo spot',
  'aesthetics',
  'latest concept',
  'theme options',
  'spacious',
  'studio cleanliness',
  'friendly photographer',
  'makeup room',
  'friendly owner & staff',
];

/** Jam operasional studio (dari pricelist) */
export const OPEN_HOUR = 7;
export const CLOSE_HOUR = 21;

/** Format Rupiah tanpa desimal */
export const rupiah = (n) =>
  'Rp ' + new Intl.NumberFormat('id-ID').format(n);
