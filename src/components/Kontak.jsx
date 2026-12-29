import Footer from './Footer.jsx';

const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.29 6.735 3.015a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
);

export default function Kontak() {
  return (
<section className="kontak" id="kontak">
    <div className="wrap">
      <h2 className="cond">Kunjungi &amp;<br /><span className="script">hubungi kami</span></h2>
      <p className="kdesc">Datang langsung ke warung kami di Bandung atau hubungi tim kami melalui WhatsApp untuk pemesanan cepat.</p>
      <div className="k-grid">
        <article className="k-card">
          <h3 className="cond">Lokasi Warung</h3>
          <p>Jl. Sukaati Permai 2 No. 2, Pasirluyu, Kota Bandung 40254</p>
          <p>Sukaati, Bandung</p>
        </article>
        <article className="k-card">
          <div className="jam-head">
            <h3 className="cond">Jam Buka</h3>
            <span className="open-status" id="contactStatus"><span className="dot" aria-hidden="true"></span><span id="contactStatusText">Buka</span></span>
          </div>
          <p>Ahad – Sabtu</p>
          <p className="jam">07:00 – 17:00 WIB</p>
        </article>
        <article className="k-card">
          <h3 className="cond">WhatsApp Pemesanan</h3>
          <p>Siap melayani pesan antar langsung, nasi box, catering maupun tumpeng.</p>
          <div className="wa-row">
            <a className="wa-btn wobbly" href="https://wa.me/6282118634634?text=Halo%20Dapur21%2C%20saya%20ingin%20pesan" target="_blank" rel="noopener"><WaIcon />WhatsApp 1</a>
            <a className="wa-btn wobbly" href="https://wa.me/628172379296?text=Halo%20Dapur21%2C%20saya%20ingin%20pesan" target="_blank" rel="noopener"><WaIcon />WhatsApp 2</a>
          </div>
        </article>
      </div>

      <div className="sosmed">
        <h3 className="cond">Social Media</h3>
        <a href="https://www.instagram.com/warung.d21" target="_blank" rel="noopener" aria-label="Instagram @warung.d21">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>
        </a>
        <a href="https://www.facebook.com/warung.d21" target="_blank" rel="noopener" aria-label="Facebook @warung.d21">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z"/></svg>
        </a>
      </div>
      <Footer />
    </div>
  </section>
  );
}
