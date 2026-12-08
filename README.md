# Portfolio Bayu Nurdiansyah

Astro, output 100% statis. Ikon brand (devicon, simple-icons, lobehub) di-inline saat build.

## Jalankan lokal
    npm install
    npm run dev        # http://localhost:4321

## Edit konten
Semua konten ada di `src/data/`:
- profile.ts    : nama, headline, bio, kontak, foto
- services.ts   : layanan + alur kerja freelance
- experience.ts : timeline, tab jabatan, milestone
- clientWork.ts : proyek client (ganti link demo dummy `example.com` setelah hosting)
- projects.ts   : proyek pribadi
- stack.ts      : grid ikon tech stack

## Deploy ke Vercel
1. Push ke GitHub.
2. Vercel > Add New > Project > import repo (Astro terdeteksi otomatis) > Deploy.
3. Sesuaikan `site` di astro.config.mjs dengan domain final.
