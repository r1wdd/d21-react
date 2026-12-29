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

// Markup halaman murni (tanpa efek), dipakai App di browser dan
// entry-server untuk prerender HTML statis saat build. Hero ikut
// ter-render di HTML awal supaya foto plate (elemen LCP) tampil
// tanpa menunggu bundle JS + React; sesudah hydrate, animasi
// legacy berjalan seperti biasa di atas DOM yang sama.
export default function Page() {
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
