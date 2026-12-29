export default function Header() {
  return (
    <>
<header id="header">
  <div className="wrap bar">
    <a className="logo" href="#atas" aria-label="Warung DAPUR21 — kembali ke atas">
      <span className="chip"><img src="assets/logo.png" alt="" /></span>
      <span className="nama"><span className="script">Warung</span>{" "}<span className="cond">DAPUR21</span></span>
    </a>
    <nav aria-label="Navigasi utama">
      <button id="menuBtn" aria-haspopup="true" aria-expanded="false">MENU <span aria-hidden="true">▾</span></button>
      <a href="#galeri">GALERI</a>
      <a href="#kontak">KONTAK</a>
    </nav>
  </div>
  <div className="mega" id="mega">
    <div className="wrap mega-grid" id="megaGrid"></div>
  </div>
</header>
    </>
  );
}
