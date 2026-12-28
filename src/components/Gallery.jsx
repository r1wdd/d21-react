export default function Gallery() {
  return (
    <>
<section className="gallery" id="galeri">
    <div className="robek abs" aria-hidden="true"><svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path className="robek-shadow"/><path className="robek-path" fill="#101510"/></svg></div>
    <div className="g-sticky" id="gSticky">
      <div className="g-trail" id="gTrail" aria-hidden="true"></div>
      <div className="g-cursor-label" id="gCursorLabel" aria-hidden="true">GERAKKAN CURSOR</div>
      <div className="g-inner">
        <div className="g-head" id="gHead">
          <h2 className="cond sec-h2">Gallery <span className="script">Dapur21</span></h2>
          <p className="gdesc">Dokumentasi sajian tumpeng, paket nasi box dan pesanan special yang telah kami antarkan untuk pelanggan.</p>
        </div>
        <div className="g-viewport">
          <div className="g-track" id="gTrack" tabIndex="0"
               aria-label="Foto gallery. Di desktop gerakkan kursor di area gallery untuk memunculkan foto, klik untuk foto berikutnya; di mobile geser atau ketuk kartu; atau gunakan tombol panah kiri dan kanan."></div>
        </div>
        <div className="g-caption" id="gCaptionWrap" aria-live="polite">
          <span className="script" id="gCaption"></span>
          <small id="gCounter"></small>
        </div>
        <div className="g-progress" aria-hidden="true"><i id="gProgressFill"></i></div>
      </div>
    </div>
  </section>
    </>
  );
}
