import { defineConfig } from 'astro/config';

export default defineConfig({
  // Ganti dengan domain final kamu
  site: 'https://bayunurdiansyah.vercel.app',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
