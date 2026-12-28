export default function Hero() {
  return (
    <>
<section className="hero" aria-label="Pembuka Warung Dapur21">
    <div className="wrap hero-grid">
      <div>
        <h1><span className="cond">Warung<br />Dapur21</span><span className="script">hidangan rumah</span></h1>
        <p className="tag">Hidangan Rumah dengan Kebahagiaan — masakan rumahan segar dari Sukaati, Bandung, dimasak hangat setiap pagi.</p>
        <div className="hero-cta">
          <a className="btn btn-putih wobbly" href="#menu-ayam">Lihat Menu <span aria-hidden="true">›</span></a>
          <span className="status wobbly" id="statusPill"><span className="dot" aria-hidden="true"></span><span id="statusText">Buka · Ahad – Sabtu</span></span>
        </div>
        <div className="hero-dots" id="heroDots" role="group" aria-label="Pilih menu unggulan"></div>
      </div>
      <div className="hero-stage" id="heroStage">
        <div className="plate-ring" aria-hidden="true"></div>
        <div className="hero-plate-wrap menu-frame"><img className="hero-plate" id="heroPlate" src="assets/menu/ayamgp.jpg" alt="Nasi Ayam Geprek Dapur21" /><svg className="menu-frame-svg" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21.5" /></svg></div>
        <div className="hero-label wobbly"><small id="heroLabelSmall">Favorit No. 1</small><span className="script" id="heroLabel">Nasi Ayam Geprek</span></div>
        <div className="badge-putar" aria-hidden="true">
          <svg viewBox="0 0 132 132"><defs><path id="lingkar1" d="M66,66 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"/></defs>
          <text><textPath href="#lingkar1" textLength="310" lengthAdjust="spacingAndGlyphs">HIDANGAN RUMAH • DAPUR21 • SUKAATI • </textPath></text></svg>
          <span className="tengah"><img src="assets/logo.png" alt="" /></span>
        </div>
      </div>
    </div>
    <svg className="wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#ffffff" d="M0,64 C240,110 420,18 720,44 C1020,70 1200,108 1440,36 L1440,110 L0,110 Z"/></svg>
  </section>
    </>
  );
}
