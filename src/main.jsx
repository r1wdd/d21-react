import { createRoot } from 'react-dom/client';
import { initBotId } from 'botid/client/core';
import App from './App.jsx';
import './index.css';

// Vercel BotID: situs ini statis, belum ada API/form server yang dilindungi.
// Tambahkan rute ke protect (mis. { path: '/api/pesan', method: 'POST' })
// dan panggil checkBotId() dari 'botid/server' di endpoint tersebut.
initBotId({ protect: [] });

createRoot(document.getElementById('root')).render(<App />);
