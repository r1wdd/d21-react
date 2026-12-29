import { createRoot, hydrateRoot } from 'react-dom/client';
import { initBotId } from 'botid/client/core';
import App from './App.jsx';
import './index.css';

// Vercel BotID: situs ini statis, belum ada API/form server yang dilindungi.
// Tambahkan rute ke protect (mis. { path: '/api/pesan', method: 'POST' })
// dan panggil checkBotId() dari 'botid/server' di endpoint tersebut.
initBotId({ protect: [] });

// HTML hasil prerender (build) di-hydrate apa adanya supaya hero
// yang sudah tampil tidak diganti/kedip; di dev root masih kosong.
const rootEl = document.getElementById('root');
if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}
