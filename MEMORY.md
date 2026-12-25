# MEMORY — KOMUKUNA

## Status Terakhir
- **Tanggal:** 2026-12-25
- **Migrasi VPS (`pojokaqiqah` VPS · `ubuntu@43.163.104.133`):**
  - Container **`komukuna-app`** (`ghcr.io/lostamasta45/komukunaevent:production`) sudah **LIVE & HEALTHY** di `/opt/komukuna` (`mem_limit: 512m`, terpakai hanya **~81 MiB RAM**, 0% dampak ke `pojokaqiqah-app`).
  - Reverse proxy **`/opt/proxy/sites/komukuna.caddy`** sudah terpasang & di-reload tanpa downtime via `proxy-caddy`.
  - **15/15 route & API terverifikasi `200 OK`** di VPS (`/`, `/portofolio`, `/semeru-reptil`, `/raudhatul-quran`, `/moza-krisna`, `/nava-akhsan`, `/wahyu-novita`, `/api/health`, `/api/semeru-reptil/album` photobooth & videobooth, `/_next/image` sharp).
  - **Siap cutover DNS Cloudflare** (`komukunabooth.web.id` → `A 43.163.104.133`, Proxy ON); Netlify tetap aktif sampai cutover selesai.
  - Deploy update ke VPS selanjutnya cukup: `git push origin main` (GHCR auto-build via `.github/workflows/build-vps-image.yml`), lalu jalankan `/opt/komukuna/deploy.sh` di VPS.
- **Progres fitur `/semeru-reptil`** (*Semeru Reptil Land — Pasar Semeru Mojokerto × Komukuna Studio*, `25 Des 2026 – 3 Jan 2027`, `Pkl. 15.00 – 22.00 WIB`):
  - **9 ilustrasi reptil 3D transparan ultra-ringan WebP 2× Retina (`275 KB total`, turun 15,5× dari 4,27 MB PNG)** di `public/semeru-reptil/`:
    - Welcome Motion (4 hewan, preloaded `fetchPriority="high"`, total `122 KB`): `chameleon.webp`, `snake.webp`, `gecko.webp`, `dragon.webp`.
    - Hero Halaman Utama (4 hewan berbeda, di-mount setelah Welcome mulai terbuka + warm-preload saat 2s loading): `iguana.webp`, `albino-python.webp`, `tortoise.webp`, `treefrog.webp`.
    - Closing & Empty state: `python.webp` (lazy-loaded).
    - Font tombol CTA: **Bricolage Grotesque (700)** dengan 3D tactile bevel pill.
    - Pola daun rimba: `public/semeru-reptil/patterns/jungle-botanical.svg`.
  - **Welcome Motion Hewan-Hewan** (`app/semeru-reptil/reptil-welcome.tsx` & `reptil-welcome.module.css`): gerbang rimba berpintu daun ganda dalam bingkai emas (`gateWindow` `overflow: hidden` agar pintu meluncur bersih tanpa sayap melayang), **loading 1–100% tepat 2,0 detik** dengan gerak aktif 4 reptil (ayun, goyang, lompat kecil, angguk), celah emas menyala & kompas berputar, lalu langsung buka pintu botani tanpa jeda ke Expedition Pass, tombol Lewati & toggle Light/Dark, pure GPU `translate3d` untuk kelancaran 60/120fps di HP.
  - **Dual-Booth Live Gallery seperti Event Wisuda** (`app/semeru-reptil/native-album.tsx`, `album-config.ts`, `album-source.ts`, `album-client-store.ts`, `app/api/semeru-reptil/{album,download}/route.ts`): tab **Photobooth** (`https://fotoshare.co/e/enTfE71XFLgu9Rjxj83XC`) & **Videobooth 360°** (`https://fotoshare.co/e/deW49nDKCOCDRXYJFjSXj`), switcher Framer Motion `layoutId`, URL `?tab=photobooth|videobooth`, preset QR 3 opsi di dialog Bagikan, dock HP 5 tombol (*Beranda · Foto · Video · Komukuna · Bagikan*), ETag/304 live sync 15 detik.
  - **Halaman Utama Fokus Galeri & Komukuna Booth** (`app/semeru-reptil/reptil-gallery.tsx`): hero tropis 4 reptil (adaptif desktop/mobile, CTA Photobooth & Videobooth 360°, kredit Komukuna Booth bersih vertikal), Galeri Dual-Booth, showcase Komukuna Booth, panduan simpan foto, closing maskot Ball Python, Studio Card WhatsApp/VCF, mobile dock 5 tombol, dan post-download `StudioPrompt`. (Section info reptil & rangkaian acara/sewa tenant sengaja dihapus atas permintaan user agar fokus ke galeri & Komukuna.)

## Keputusan & Aturan Terkunci
- **Motion discipline:** Ikuti `.agents/skills/motion/SKILL.md` & `.codex/motion-resources/emil/animate/SKILL.md` — animasi hanya `transform`, `opacity`, `clip-path`, custom easing `cubic-bezier(0.23, 1, 0.32, 1)` / `cubic-bezier(0.22, 1, 0.36, 1)`, gating hover dengan `@media (hover: hover) and (pointer: fine)`, selalu sediakan `prefers-reduced-motion` dan tombol **Lewati** instan.
- **Arsitektur galeri event:** Setiap route event memakai API proxy sendiri (`/api/<slug>/album` & `/api/<slug>/download`) + client ETag store agar tidak bentrok cache antar-event.
- **Preferensi tes:** Tidak menjalankan build/lint/test rutin kecuali ada error atau diminta eksplisit.

## Yang Pernah Dicoba / Gagal / Dilarang
- **Dilarang memakai `rembg` jika modelnya belum ada di cache lokal** karena mencoba mengunduh model `1.02 GB` ke `C:`; untuk gambar karakter berlatar `#FFFFFF` solid dari `image-generator`, gunakan flood-fill + anti-alias edge matting Pillow/NumPy (~1 detik, 0 download).

## Next Steps
- Jika ada revisi copy/jadwal/link booth tambahan (misal tambahan link Videobooth 360° terpisah), cukup perbarui `app/semeru-reptil/event-config.ts` dan `app/semeru-reptil/album-config.ts`.
