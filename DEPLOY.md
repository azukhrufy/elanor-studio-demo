# Panduan Deploy

Demo ini **statik murni** (tidak ada API route, tidak ada database) — bisa di-host di mana saja.

## Opsi A — Vercel (paling cepat)

1. Buka <https://vercel.com/new>
2. **Import Git Repository** → pilih `azukhrufy/elanor-studio-demo`
3. Biarkan deteksi otomatis (Framework Preset: **Next.js**)
4. **Deploy**

Selesai. Setiap `git push` ke `main` otomatis deploy ulang.

**Catatan plan:**
- **Hobby** ($0) — ToS-nya membatasi untuk *personal / non-commercial use*.
  Kalau hanya untuk demo internal/presentasi, risikonya kecil. Untuk situs produksi
  milik klien, naikkan ke **Pro** ($20/bulan).
- **Pro** ($20/bulan) — tidak ada batasan komersial, dapat $20 usage credit.

Deploy cepat tanpa akun (URL sementara, akan kedaluwarsa):

```bash
npx vercel deploy out --temporary
```

## Opsi B — Render Static Site (gratis, boleh komersial)

Penting: pilih **Static Site**, bukan **Web Service**. Yang Web Service punya cold start
di tier gratis (first load bisa puluhan detik); Static Site tidak.

1. Buka <https://dashboard.render.com/new> → **Static Site**
2. Hubungkan repo GitHub `azukhrufy/elanor-studio-demo`
3. Isi:
   - **Build Command:** `yarn install --registry https://registry.npmjs.org && NEXT_EXPORT=1 yarn build`
   - **Publish Directory:** `out`
   - **Node version:** `22` (Settings → Environment)
4. **Create Static Site**

Otomatis deploy ulang tiap push ke `main`.

## Opsi C — Cloudflare Pages (gratis, boleh komersial, tercepat untuk RI)

1. <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Build command: `NEXT_EXPORT=1 yarn build`
3. Output directory: `out`

## Custom domain (disarankan untuk presentasi)

Anda sudah punya `scheldtech.my.id`. Tambahkan subdomain seperti
`elanor-demo.scheldtech.my.id` di panel host, lalu set CNAME ke domain yang diberikan
host. Ini gratis dan jauh lebih profesional saat dikirim ke calon klien.

## Build statis manual

```bash
yarn install --registry https://registry.npmjs.org
NEXT_EXPORT=1 yarn build   # hasilnya di folder out/
```

Tanpa `NEXT_EXPORT=1`, `yarn build` menghasilkan aplikasi Next.js biasa untuk
`yarn dev` / `yarn start`.
