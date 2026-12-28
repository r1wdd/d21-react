# Warung Dapur21 — versi React

## Menjalankan lokal

```bash
cd ~/workspace/dapur21-react
npm install
npm run dev      # pengembangan, http://localhost:5173
npm run build    # build production ke dist/
npm run preview  # pratinjau hasil build, http://localhost:4173
```

## Struktur

- `src/components/` — komponen per section: Header, Hero, Cerita,
  Marquee, PanelKategori (panel sticky-stack + dot-nav), DapurKami,
  Gallery, Kontak, Footer, ScrollTop, SvgDefs.
- `src/index.css` — CSS asli situs, dipindah apa adanya.
- `src/legacy/init.js` — logika animasi/interaksi asli (GSAP, sticky-stack,
  robek, image trail desktop, Card Deck Toss + auto slide 2 detik mobile,
  pill Buka, mega-menu, scroll-to-top melayang) dipindah apa adanya;
  GSAP kini dari npm, bukan CDN.
- `public/assets/` — 51 file gambar/ikon asli.

Catatan: markup section di komponen adalah JSX hasil konversi langsung
dari HTML asli, dan panel kategori/gallery tetap diisi oleh logika
asli saat runtime, persis seperti situs sekarang.