# Backup DNS Vercel — `komukunabooth.web.id`

Backup dibuat sebelum migrasi ke Netlify (2026-12-14) agar sewaktu-waktu bisa rollback ke Vercel lewat Cloudflare dengan cepat.

## Cloudflare Zone Info
- **Account:** `Reza.nur.h45@gmail.com's Account` (`59285d4d16d3595739e6a40ee23c28d4`)
- **Domain:** `komukunabooth.web.id`
- **Zone ID:** `c6821fb8bb2c6509b18e49fa15d61cfa`
- **Cloudflare Nameservers:** `ophelia.ns.cloudflare.com`, `vicente.ns.cloudflare.com`
- **SSL/TLS Mode (sebelum migrasi):** `full` (`always_use_https`: `off`)

## Vercel Project Info
- **Team:** `Tapas Jombang` (`team_oacothaRBSdfApO1EAJ4kxdz`)
- **Project Name:** `komukunabooth`
- **Project ID:** `prj_lwzX8XfxKEcAPFyVlavXtA0MlaU4`
- **Git Repo:** `https://github.com/LostaMasta45/komukunaevent.git`
- **Environment Variable:** `SITE_URL=https://komukunabooth.web.id` (production, preview, development)
- **Vercel Domains:** `komukunabooth.web.id`, `komukunabooth.vercel.app`

## Original DNS Records (Vercel)

| Type | Name | Content / Target | Proxied | TTL | Original Record ID |
|------|------|------------------|---------|-----|--------------------|
| `A` | `komukunabooth.web.id` | `216.198.79.1` | `false` (DNS only) | Auto (`1`) | `94a996ef0e6339c8b9eec3d8689274a0` |
| `TXT` | `_vercel.komukunabooth.web.id` | `vc-domain-verify=komukunabooth.web.id,e29169fd033a4a077b6e` | `false` | Auto (`1`) | `ef2104d115b9a26dbe759f5af1a9d041` |

> **Catatan:** Record `TXT` `_vercel.komukunabooth.web.id` tetap dipertahankan di Cloudflare selama di Netlify supaya tidak perlu verifikasi ulang saat rollback ke Vercel.

## Cara Rollback ke Vercel Lewat Cloudflare
1. Buka Cloudflare DNS untuk zone `komukunabooth.web.id`.
2. Ubah record apex `komukunabooth.web.id` dari Netlify (`75.2.60.5` / CNAME Netlify) kembali ke:
   - **Type:** `A`
   - **Name:** `@` (`komukunabooth.web.id`)
   - **Content:** `216.198.79.1`
   - **Proxy status:** DNS only (`proxied: false`)
   - **TTL:** Auto
3. Jika ada record `www` yang diarahkan ke Netlify (`*.netlify.app`), hapus atau arahkan ke `cname.vercel-dns.com` (DNS only) jika ingin pakai `www` di Vercel.
4. Pastikan record `TXT` `_vercel.komukunabooth.web.id` masih ada (`vc-domain-verify=komukunabooth.web.id,e29169fd033a4a077b6e`).
5. Tunggu propagasi DNS (umumnya 1–5 menit dengan TTL Auto) dan cek `https://komukunabooth.web.id`.
