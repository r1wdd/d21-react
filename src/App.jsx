import { useEffect, useRef } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Cerita from './components/Cerita.jsx';
import Marquee from './components/Marquee.jsx';
import PanelKategori from './components/PanelKategori.jsx';
import DapurKami from './components/DapurKami.jsx';
import Gallery from './components/Gallery.jsx';
import Kontak from './components/Kontak.jsx';
import ScrollTop from './components/ScrollTop.jsx';
import SvgDefs from './components/SvgDefs.jsx';
import { initDapur21 } from './legacy/init.js';

export default function App() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    initDapur21();
  }, []);

  return (
    <>
      <Header />
      <main id="atas">
        <Hero />
        <Cerita />
        <Marquee />
        <PanelKategori />
        <DapurKami />
        <Gallery />
        <Kontak />
      </main>
      <ScrollTop />
      <SvgDefs />
    </>
  );
}
