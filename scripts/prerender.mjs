// Prerender halaman jadi HTML statis sesudah `vite build`:
// markup Page disisipkan ke <div id="root"> di dist/index.html,
// lalu browser meng-hydrate DOM itu (lihat src/main.jsx) — tidak
// ada penggantian DOM, jadi tidak ada kedip/ganda dan animasi
// CSS tidak restart. Tujuannya LCP mobile: hero + foto plate
// tampil dari HTML awal tanpa menunggu bundle JS dieksekusi.
import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});
try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const html = render();
  const indexPath = new URL('../dist/index.html', import.meta.url);
  const index = await readFile(indexPath, 'utf8');
  const marker = '<div id="root"></div>';
  if (!index.includes(marker)) {
    throw new Error('prerender: <div id="root"></div> tidak ditemukan di dist/index.html');
  }
  await writeFile(indexPath, index.replace(marker, `<div id="root">${html}</div>`));
  console.log(`prerender: ${html.length} byte markup disisipkan ke dist/index.html`);
} finally {
  await vite.close();
}
