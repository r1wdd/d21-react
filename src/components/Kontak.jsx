import Footer from './Footer.jsx';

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
            <a className="wa-btn wobbly" href="https://wa.me/6282118634634?text=Halo%20Dapur21%2C%20saya%20ingin%20pesan" target="_blank" rel="noopener">WhatsApp 1</a>
            <a className="wa-btn wobbly" href="https://wa.me/628172379296?text=Halo%20Dapur21%2C%20saya%20ingin%20pesan" target="_blank" rel="noopener">WhatsApp 2</a>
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
