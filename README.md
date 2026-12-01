# Elanor Studio — Demo Website & Booking Slot

Demo website untuk **Elanor Studio** (studio foto rental di Bandung) sebagai bahan presentasi.
Dibangun dengan **Next.js + Chakra UI v2**, full JavaScript.

## Yang ditampilkan

1. **Hero** — foto ruangan + tagline + tombol Booking Studio
2. **Galeri ruangan** — Tropical Space, Limbo White Space, Silver Room, Pastel Room, Vintage, Makeup Room (foto asli studio)
3. **Paket & harga** — Chapter I / Chapter II / Both Chapters + pricelist print & frame
4. **Form booking slot** — pilih tanggal & jam dengan **anti double-booking**
5. **Testimoni** — review asli Google Maps (5,0 dari 103 review) + kontak & Google Maps

## Data yang dipakai

Semua harga, nama ruangan, dan data kontak diambil dari **sumber resmi Elanor Studio**:

- **Pricelist 2026** di Google Drive (folder *Studio Only*, *Print*, *With Photographer*)
- **Google Maps** — rating 5,0 dari 103 review
- **Instagram** [@elanorstudio](https://www.instagram.com/elanorstudio/)
- **Linktree** [linktr.ee/elanorstudio](https://linktr.ee/elanorstudio)

Harga studio adalah harga asli, bukan estimasi.

## Cara menjalankan

```bash
yarn install --registry https://registry.npmjs.org
yarn dev
```

Buka <http://localhost:3000>.

## Cara build

```bash
yarn build
yarn start
```

## Catatan teknis

### Anti double-booking

Pada demo ini, penguncian slot dilakukan di browser (`lib/useBookings.js`) supaya langsung
terlihat saat presentasi: slot yang sudah dipesan langsung tidak bisa dipilih.

Di produksi, kunci sebenarnya harus berada di database, bukan di tampilan:

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE "booking"
  ADD CONSTRAINT no_double_booking
  EXCLUDE USING gist (
    space_id WITH =,
    tstzrange(start_at, end_at) WITH &&
  );
```

Dengan constraint itu, dua request booking untuk slot yang sama akan **satu berhasil, satu
ditolak oleh database** — tidak peduli apa pun yang terjadi di browser.

### Kenapa Next.js 14 + React 18

**Chakra UI v2** dipasangkan dengan React 18 karena kombinasi ini yang paling stabil.
React 19 memicu masalah peer dependency pada Chakra v2.

### Struktur

```
components/   Navbar, Hero, Spaces, Pricing, BookingForm, Testimonials, Contact
lib/          data.js (data asli), useBookings.js (logika anti double-booking)
pages/        _app.js, _document.js, index.js
public/       images/ (foto asli studio + pricelist)
styles/       theme.js (palet warna dari identitas visual Elanor)
```

## Palet warna

Diambil dari identitas visual Elanor Studio (pricelist 2026 & foto studio):
krem hangat sebagai latar, sage/hijau-abu-abu lembut sebagai warna aksen,
serif elegan untuk judul.

- Cream `#F7F2EB` · Cream Dark `#EFE6DA` · Sand `#E2D3BF`
- Sage `#7F8F7D` (aksen) · Sage 800 `#475345` (gelap)
- Ink `#38352F` (teks) · Gold `#B08D57`
