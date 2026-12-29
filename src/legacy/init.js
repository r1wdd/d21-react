import gsap from 'gsap';
import { Observer } from 'gsap/Observer';

// Logika animasi/interaksi asli dapur21.my.id, dipindah apa adanya
// dari index.html repo r1wdd/dapur21 (commit 6c6368c) agar desain
// dan perilaku tidak berubah. GSAP kini dari npm, bukan CDN.
export function initDapur21() {
  window.gsap = gsap;
  window.Observer = Observer;
  gsap.registerPlugin(Observer);

var WA = "6282118634634";
/* Jam buka Asia/Jakarta 07:00–17:00. Saat tutup tombol order
   tetap aktif, teks prefill WhatsApp ditambah "untuk besok". */
function sedangBuka(){
  var jam = parseInt(new Intl.DateTimeFormat("en-GB",{hour:"numeric",hour12:false,timeZone:"Asia/Jakarta"}).format(new Date()),10);
  return jam >= 7 && jam < 17;
}
function teksWa(nama){return "Halo Dapur21, saya ingin pesan "+nama+(sedangBuka()?"":" untuk besok");}
function waLink(nama){return "https://wa.me/"+WA+"?text="+encodeURIComponent(teksWa(nama));}
function waLinkUmum(){return "https://wa.me/"+WA+"?text="+encodeURIComponent("Halo Dapur21, saya ingin pesan"+(sedangBuka()?"":" untuk besok"));}
/* Link toko per kanal, persis dari situs live dapur21 (terverifikasi
   2026-12-27): ShopeeFood shop 20482352, GoFood "Warung Bakci
   Dapur.21" Jl. Sukaati Permai II No. 2, GrabFood r.grab.com.
   Bukan link per menu — data per menu tidak ada di situs live. */
var ORDER_KANAL=[
 {nama:"ShopeeFood",href:"https://shopee.co.id/universal-link/now-food/shop/20482352?deep_and_deferred=1&share",
  ikon:"assets/icons/sf.png"},
 {nama:"GrabFood",href:"https://r.grab.com/g/6-20241227_132553_8fbe2dcb18b640d1942888ec1081834f_MEXMPS-6-C24WJTUANJUGNE",
  ikon:"assets/icons/grab.png"},
 {nama:"GoFood",href:"https://gofood.link/a/AehR55u",
  ikon:"assets/icons/gofood.png"}
];
var IKON_WA="assets/icons/wa.png";
/* Foto menu dari Cloudinary (cloud hnpdnxrz, folder dapur21/menu),
   transformasi c_scale + f_auto/q_auto sesuai ukuran tampil
   mobile/desktop; file lokal di assets/menu tetap jadi fallback
   bila Cloudinary gagal dimuat. */
var CLD_MENU="https://res.cloudinary.com/hnpdnxrz/image/upload/";
function cldMenu(img,w){return CLD_MENU+"c_scale,w_"+w+"/f_auto/q_auto/dapur21/menu/"+img+".jpg";}
function cldSrcset(img,widths){return widths.map(function(w){return cldMenu(img,w)+" "+w+"w";}).join(", ");}
function lokalMenu(img){return "assets/menu/"+img+".jpg";}
document.addEventListener("error",function(e){
  var t=e.target;
  if(t&&t.tagName==="IMG"&&t.dataset&&t.dataset.fallback&&t.getAttribute("src")!==t.dataset.fallback){
    t.removeAttribute("srcset"); t.src=t.dataset.fallback;
  }
},true);

var KATEGORI = [
 {id:"menu-ayam", nama:"Ayam Favorit", wm:"Ayam", warna:"#c5441a", sub:"Best seller dapur kami", menu:[
   {img:"ayamgp", nama:"Nasi Ayam Geprek", tag:"Favorit No. 1", desc:"Ayam goreng tepung renyah yang digeprek bersama sambal bajak pedas segar dan nasi hangat."},
   {img:"ayambkr", nama:"Nasi Ayam Bakar", tag:"Best Seller", desc:"Ayam ungkep berbumbu rempah yang dibakar dengan olesan kecap manis karamel beraroma bakaran."},
   {img:"ayampyt", nama:"Ayam Penyet", tag:"Sambal Terasi", desc:"Ayam goreng gurih yang dipenyet di atas cobek bersama sambal terasi nikmat dan lalapan segar."},
   {img:"ayamkatsu", nama:"Ayam Katsu", tag:"Renyah & Gurih", desc:"Fillet ayam berbalut tepung roti renyah keemasan, gurih di setiap gigitan."}
 ]},
 {id:"menu-tumis", nama:"Tumis & Sayur", wm:"Tumis", warna:"#4a8236", sub:"Segar dari wajan panas", menu:[
   {img:"tumiscm", nama:"Tumis Cumi Cabe Ijo", headline:"Tumis / Cumi", tag:"Best Seller", desc:"Cumi asin empuk ditumis dengan bumbu cabe ijo yang melimpah, pedas gurihnya bikin nambah nasi."},
   {img:"tumiskg", nama:"Tumis Kangkung", tag:"Best Seller", desc:"Cah kangkung segar ditumis api besar bersama bawang putih, cabai, dan saus gurih favorit pelanggan."},
   {img:"tumisbcs", nama:"Tumis Buncis", tag:"Renyah Segar", desc:"Buncis muda renyah ditumis dengan bawang putih harum dan bumbu gurih sederhana khas rumah."},
   {img:"tumiskp", nama:"Tumis Kacang Panjang", tag:"Bumbu Rumahan", desc:"Kacang panjang segar ditumis cepat dengan bawang putih, cabai iris, dan bumbu gurih rumahan."}
 ]},
 {id:"menu-kuah", nama:"Kuah & Pepes", wm:"Kuah", warna:"#7c4dbd", sub:"Hangat dan berempah", menu:[
   {img:"sotoayam", nama:"Nasi Soto Ayam", tag:"Hangat", desc:"Soto ayam kuah kuning berempah dengan suwiran ayam, soun, dan taburan bawang goreng."},
   {img:"sop", nama:"Sop Ayam", tag:"Kuah Bening", desc:"Kuah kaldu bening hangat penuh wortel, kentang, buncis, dan taburan seledri serta bawang goreng."},
   {img:"bakci", nama:"Bakci", tag:"Bakso Aci", desc:"Bakso aci kenyal dalam kuah pedas gurih khas Dapur21, hangat dan nagih."},
   {img:"pps", nama:"Pepes Ikan", tag:"Daun Pisang", desc:"Ikan berbumbu rempah dibungkus daun pisang lalu dikukus hingga empuk dan harum."}
 ]},
 {id:"menu-spesial", nama:"Spesial Dapur21", wm:"Spesial", warna:"#a96300", sub:"Khas warung kami", menu:[
   {img:"ayamkp", nama:"Ayam Kampung", tag:"Bumbu Meresap", desc:"Ayam kampung gurih berbumbu meresap, disajikan komplit dengan lalapan segar."},
   {img:"lele", nama:"Pecel Lele Komplit", tag:"Tahu & Tempe", desc:"Lele goreng gurih dengan sambal, tahu, tempe, dan lalapan — komplit dalam satu piring."},
   {img:"tumispd", nama:"Tumis Peda", tag:"Gurih Pedas", desc:"Ikan peda gurih ditumis bersama irisan cabai, bawang merah, dan tomat yang menggugah selera makan."},
   {img:"tumissn", nama:"Tumis Soun Kecap", headline:"Tumis / Soun Kecap", tag:"Pendamping Nasi", desc:"Soun lembut dimasak dengan kecap manis, irisan cabai, dan bumbu tumis pendamping nasi hangat."}
 ]}
];

var BAHAN = ["cabai","tomat","jeruk","daun","bawang","lawang"];
function bahanSVG(nama,size,style,blur){
  return '<svg class="float'+(blur?" blur":"")+'" viewBox="0 0 100 100" width="'+size+'" height="'+size+'" style="'+style+'" aria-hidden="true"><use href="#svg-'+nama+'"/></svg>';
}
/* Floating tambahan panel kategori: ukuran desktop lewat --fs,
   CSS .kat-float mengecilkannya di mobile (×0,58) supaya tidak
   menutupi piring/teks di layar sempit. */
function katFloatSVG(nama,size,style,blur,kelas){
  return '<svg class="float kat-float '+(kelas||"")+(blur?" blur":"")+'" viewBox="0 0 100 100" width="'+size+'" height="'+size+'" style="--fs:'+size+'px;'+style+'" aria-hidden="true"><use href="#svg-'+nama+'"/></svg>';
}
/* Bingkai lingkaran krem dari SVG rahmat untuk tiap foto menu;
   ukuran/tebal stroke diatur CSS .menu-frame per ukuran foto. */
function menuFrameSVG(){
  return '<svg class="menu-frame-svg" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21.5"/></svg>';
}

/* ----- Mega menu ----- */
document.getElementById("megaGrid").innerHTML = KATEGORI.map(function(k){
  return '<a class="mega-card" href="#'+k.id+'" style="background:'+k.warna+'">'+
    '<span class="mega-thumb menu-frame"><img src="'+cldMenu(k.menu[0].img,192)+'" srcset="'+cldSrcset(k.menu[0].img,[128,192,240])+'" sizes="(max-width: 820px) 84px, 118px" data-fallback="'+lokalMenu(k.menu[0].img)+'" alt="" loading="lazy">'+menuFrameSVG()+'</span>'+
    '<span class="cond">'+k.nama+'</span><small>'+k.menu.length+' menu pilihan</small></a>';
}).join("");

var header = document.getElementById("header"), menuBtn = document.getElementById("menuBtn");
function setMega(open){header.classList.toggle("mega-open",open);menuBtn.setAttribute("aria-expanded",open?"true":"false");}
menuBtn.addEventListener("click",function(){setMega(!header.classList.contains("mega-open"));});
menuBtn.addEventListener("mouseenter",function(){if(matchMedia("(hover:hover)").matches)setMega(true);});
header.addEventListener("mouseleave",function(){setMega(false);});
document.getElementById("mega").addEventListener("click",function(e){if(e.target.closest("a"))setMega(false);});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMega(false);});

/* header sembunyi saat scroll turun */
var lastY = 0;
addEventListener("scroll",function(){
  var y = scrollY;
  header.classList.toggle("scrolled", y > 40);
  if(!header.classList.contains("mega-open"))
    header.classList.toggle("hide", y > 320 && y > lastY + 4);
  if(y < lastY - 4 || y <= 320) header.classList.remove("hide");
  lastY = y;
},{passive:true});

/* ----- Status buka/tutup (Asia/Jakarta) ----- */
(function(){
  function perbaruiStatus(){
    var buka = sedangBuka();
    document.getElementById("statusText").textContent = (buka?"Buka":"Tutup") + " · Ahad – Sabtu";
    document.getElementById("statusPill").classList.toggle("tutup",!buka);
    var contactStatus = document.getElementById("contactStatus");
    var contactStatusText = document.getElementById("contactStatusText");
    if(contactStatus && contactStatusText){
      contactStatusText.textContent = buka ? "Buka" : "Tutup";
      contactStatus.classList.toggle("tutup",!buka);
    }
    /* Prefill WA ikut jam: tombol hero + Wa Order tiap panel
       kategori. Panel dibuat setelah status pertama jalan, jadi
       link panel awalnya benar dari waLink() saat pilih(); update
       per menit ini menjaga link tetap benar saat jam berganti
       buka↔tutup selagi halaman terbuka. */
    var heroWa = document.getElementById("heroWaOrder");
    if(heroWa && heroWa.dataset.nama){
      heroWa.href = waLink(heroWa.dataset.nama);
    } else if(heroWa) heroWa.href = waLinkUmum();
    document.querySelectorAll(".order-btn.pesan").forEach(function(el){
      if(el.dataset.nama){
        el.href = waLink(el.dataset.nama);
      }
    });
  }
  perbaruiStatus();
  setInterval(perbaruiStatus,60000);
})();

/* ----- Hero autoplay ----- */
var HERO = [
 {img:"ayamgp", nama:"Nasi Ayam Geprek", tag:"Favorit No. 1"},
 {img:"ayambkr", nama:"Nasi Ayam Bakar", tag:"Best Seller"},
 {img:"tumiscm", nama:"Tumis Cumi Cabe Ijo", tag:"Best Seller"},
 {img:"sotoayam", nama:"Nasi Soto Ayam", tag:"Hangat"},
 {img:"ayamkatsu", nama:"Ayam Katsu", tag:"Renyah & Gurih"}
];
var heroPlate=document.getElementById("heroPlate"), heroFrame=heroPlate.parentElement.querySelector(".menu-frame-svg"), heroLabel=document.getElementById("heroLabel"),
    heroSmall=document.getElementById("heroLabelSmall"), heroDots=document.getElementById("heroDots"),
    heroIdx=0, heroTimer=null, heroPause=false,
    heroWa=document.getElementById("heroWaOrder");
/* Bila foto hero Cloudinary sudah gagal sebelum init jalan,
   langsung pakai fallback lokalnya. */
if(heroPlate.complete&&heroPlate.naturalWidth===0&&heroPlate.dataset.fallback){
  heroPlate.removeAttribute("srcset"); heroPlate.src=heroPlate.dataset.fallback;
}
/* Teks Wa Order hero mengikuti menu piring hero yang sedang
   tampil (autoplay/dot), sama seperti tab varian panel menu. */
function heroWaUpdate(){
  if(!heroWa) return;
  heroWa.dataset.nama=HERO[heroIdx].nama;
  heroWa.href=waLink(HERO[heroIdx].nama);
  heroWa.setAttribute("aria-label","Pesan "+HERO[heroIdx].nama+" via WhatsApp");
  var sm=heroWa.querySelector(".pesan-menu");
  if(sm) sm.textContent=HERO[heroIdx].nama;
}
heroWaUpdate();
HERO.forEach(function(h,i){
  var b=document.createElement("button");
  b.setAttribute("aria-label","Tampilkan "+h.nama);
  b.setAttribute("aria-current", i===0?"true":"false");
  b.innerHTML="<i></i>";
  b.addEventListener("click",function(){heroGo(i);heroRestart();});
  heroDots.appendChild(b);
});
var heroSwapTimer=null;
function heroGo(i){
  heroIdx=(i+HERO.length)%HERO.length;
  /* Foto lama fade/scale-out 260ms, lalu foto baru zoom-in
     .94→1 selama 700ms (CSS .hero-plate). Timer dibersihkan
     supaya klik dot cepat tidak meninggalkan keadaan setengah. */
  heroPlate.classList.add("swap"); heroFrame.classList.add("swap");
  clearTimeout(heroSwapTimer);
  heroSwapTimer=setTimeout(function(){
    heroPlate.dataset.fallback=lokalMenu(HERO[heroIdx].img);
    heroPlate.srcset=cldSrcset(HERO[heroIdx].img,[480,640,800]);
    heroPlate.src=cldMenu(HERO[heroIdx].img,640);
    heroPlate.alt=HERO[heroIdx].nama+" Dapur21";
    heroLabel.textContent=HERO[heroIdx].nama;
    heroWaUpdate();
    heroSmall.textContent=HERO[heroIdx].tag;
    heroPlate.classList.remove("swap"); heroFrame.classList.remove("swap");
  },260);
  Array.prototype.forEach.call(heroDots.children,function(d,j){
    d.setAttribute("aria-current", j===heroIdx?"true":"false");});
}
function heroRestart(){clearInterval(heroTimer);
  heroTimer=setInterval(function(){if(!heroPause && !document.hidden)heroGo(heroIdx+1);},3000);}
heroRestart();
var stage=document.getElementById("heroStage");
["mouseenter","touchstart","focusin"].forEach(function(ev){stage.addEventListener(ev,function(){heroPause=true;},{passive:true});});
["mouseleave","touchend","focusout"].forEach(function(ev){stage.addEventListener(ev,function(){heroPause=false;},{passive:true});});
/* bahan melayang di hero */
stage.insertAdjacentHTML("beforeend",
  bahanSVG("cabai",92,"left:-2%;top:6%;animation-duration:4.2s")+
  bahanSVG("tomat",76,"right:4%;bottom:16%;animation-duration:5s;animation-delay:.6s")+
  bahanSVG("jeruk",64,"left:6%;bottom:2%;animation-duration:4.6s;animation-delay:1s")+
  bahanSVG("daun",70,"right:-1%;top:26%;animation-duration:5.4s;animation-delay:.3s")+
  bahanSVG("bawang",58,"left:14%;top:-3%;animation-duration:4.8s",true)+
  bahanSVG("lawang",54,"right:16%;top:2%;animation-duration:5.8s;animation-delay:.8s",true));

/* ----- Marquee ----- */
var kata1=["Ayam Geprek","Tumis Cumi","Ayam Bakar","Soto Ayam","Pepes Ikan","Ayam Katsu"];
var kata2=["Nasi Box","Tumpeng","Pesan Antar","Sambal Segar","Masakan Rumahan","Dapur21"];
function mqHTML(kata,kelas){
  var seq=kata.map(function(k,i){
    return '<span class="cond '+(i%2?kelas[1]:kelas[0])+'">'+k+'</span>'+
      '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#svg-'+BAHAN[i%BAHAN.length]+'"/></svg>';
  }).join("");
  return seq+seq;
}
document.getElementById("mq1").innerHTML=mqHTML(kata1,["solid","outline"]);
document.getElementById("mq2").innerHTML=mqHTML(kata2,["outline","solid"]);

/* ----- Blok kategori ----- */
/* Strip .robek in-flow di paling atas panel yang masuk (panel
   .kat-robek lebih tinggi sebesar strip, sticky top negatif
   sebesar strip): background strip TRANSPARAN penuh, fill path
   warna panel ini (k.warna). Warna panel diisi lewat --kat-warna;
   CSS .kat-robek mengecatnya hanya di area konten di bawah strip
   (gradient transparan setinggi strip), jadi saat transisi warna
   panel sebelumnya tembus alami hanya di celah-celah sobekan,
   tanpa pita warna solid apa pun. Saat panel terdepan penuh strip
   sudah keluar di atas viewport, jadi tepi atas bersih murni
   warna panel aktif. Panel pertama tanpa sobekan: tepi lurus
   tegas dari band marquee (hard edge). */
var katWrap=document.getElementById("kategori");
KATEGORI.forEach(function(k,ki){
  var sec=document.createElement("section");
  sec.className="kat"+(ki?" kat-robek":""); sec.id=k.id;
  sec.style.setProperty("--kat-warna",k.warna);
  sec.style.zIndex=ki+1; /* panel berikutnya menutupi panel sebelumnya */
  sec.setAttribute("aria-label","Kategori "+k.nama);
  var tabs=k.menu.map(function(m,mi){
    return '<button class="tab wobbly" role="tab" id="tab-'+k.id+'-'+mi+'" aria-selected="'+(mi===0)+'" '+
      'aria-controls="panel-'+k.id+'" tabindex="'+(mi===0?0:-1)+'" data-i="'+mi+'" '+
      'aria-label="Lihat menu '+m.nama+'">'+
      '<span class="tab-thumb menu-frame"><img src="'+cldMenu(m.img,96)+'" srcset="'+cldSrcset(m.img,[64,96,112])+'" sizes="(max-width: 899px) 48px, 56px" data-fallback="'+lokalMenu(m.img)+'" alt="" loading="lazy">'+menuFrameSVG()+'</span><span><b>'+m.nama+'</b><small>'+m.tag+'</small></span></button>';
  }).join("");
  sec.innerHTML=
    (ki===0?"":'<div class="robek" aria-hidden="true"><svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path class="robek-shadow"/><path class="robek-path" fill="'+k.warna+'"/></svg></div>')+
    '<div class="wm script" aria-hidden="true">'+k.wm+'</div>'+
    '<div class="wrap inner">'+
      '<h2 class="cond">'+k.nama+'</h2><p class="sub">'+k.sub+'</p>'+
      '<div class="tabs" role="tablist" aria-label="Pilihan menu '+k.nama+'">'+tabs+'</div>'+
      '<div class="stage" role="tabpanel" id="panel-'+k.id+'" aria-labelledby="tab-'+k.id+'-0">'+
        bahanSVG(BAHAN[ki%6],84,"left:4%;top:8%;animation-duration:4.4s")+
        bahanSVG(BAHAN[(ki+2)%6],66,"right:5%;top:20%;animation-duration:5.2s;animation-delay:.5s",true)+
        bahanSVG(BAHAN[(ki+4)%6],74,"right:10%;bottom:4%;animation-duration:4.8s;animation-delay:.9s")+
        bahanSVG(BAHAN[(ki+1)%6],56,"left:11%;bottom:10%;animation-duration:5.6s",true)+
        /* 5 floating tambahan mengelilingi piring, di belakang
           piring (z-index .stage .float) dan tetap di dalam kotak
           stage supaya tidak menutupi tab/nama/deskripsi/tombol */
        /* Duration 4,3–6,1 detik dan delay negatif berbeda tiap
           elemen (digeser lagi per panel lewat ki) supaya gerakan
           tidak serempak dan langsung terasa melayang sejak panel
           terlihat; ritmenya selaras floating hero (4,2–5,8 detik) */
        katFloatSVG(BAHAN[(ki+3)%6],69,"left:17%;top:3%;animation-duration:5.1s;animation-delay:-"+(1.3+ki*0.6).toFixed(1)+"s",true,"kf1")+
        katFloatSVG(BAHAN[(ki+5)%6],79,"right:17%;top:2%;animation-duration:4.3s;animation-delay:-"+(0.4+ki*0.9).toFixed(1)+"s",false,"kf2")+
        katFloatSVG(BAHAN[(ki+1)%6],85,"left:1.5%;bottom:36%;animation-duration:5.7s;animation-delay:-"+(2.6+ki*0.4).toFixed(1)+"s",false,"kf3")+
        katFloatSVG(BAHAN[(ki+4)%6],74,"right:1.5%;bottom:42%;animation-duration:4.7s;animation-delay:-"+(1.9+ki*1.1).toFixed(1)+"s",true,"kf4")+
        katFloatSVG(BAHAN[ki%6],61,"left:27%;bottom:1%;animation-duration:6.1s;animation-delay:-"+(3.4+ki*0.7).toFixed(1)+"s",false,"kf5")+
        '<div class="plate-wrap menu-frame"><img class="plate" src="'+cldMenu(k.menu[0].img,480)+'" srcset="'+cldSrcset(k.menu[0].img,[400,480,800])+'" sizes="(max-width: 899px) 211px, 352px" data-fallback="'+lokalMenu(k.menu[0].img)+'" alt="'+k.menu[0].nama+' Dapur21" loading="lazy">'+menuFrameSVG()+'</div>'+
      '</div>'+
      '<p class="nama-script script"></p><p class="desc"></p>'+
      '<div class="order-row" role="group" aria-label="Pesan '+k.nama+' lewat kanal order">'+
        '<a class="order-btn wobbly pesan" target="_blank" rel="noopener">'+
          '<img src="'+IKON_WA+'" alt="" aria-hidden="true" width="24" height="24">'+
          '<span class="pesan-label"><b>Pesan</b><small class="pesan-menu"></small></span></a>'+
        ORDER_KANAL.map(function(o){
          return '<a class="order-btn wobbly kanal" href="'+o.href+'" target="_blank" rel="noopener" '+
            'aria-label="Pesan di '+o.nama+' — toko Warung Dapur21">'+
            '<img src="'+o.ikon+'" alt="" aria-hidden="true" width="24" height="24"><span>'+o.nama+'</span></a>';
        }).join("")+
      '</div>'+
    '</div>';
  katWrap.appendChild(sec);

  var plate=sec.querySelector(".plate"), frameEl=sec.querySelector(".plate-wrap>.menu-frame-svg"), namaEl=sec.querySelector(".nama-script"),
      descEl=sec.querySelector(".desc"), pesanEl=sec.querySelector(".pesan"),
      tabEls=Array.prototype.slice.call(sec.querySelectorAll(".tab"));
  var swapTimer=null;
  function pilih(mi,fokus,awal){
    var m=k.menu[mi];
    tabEls.forEach(function(t,j){
      t.setAttribute("aria-selected", j===mi?"true":"false");
      t.tabIndex = j===mi?0:-1;
    });
    sec.querySelector(".stage").setAttribute("aria-labelledby","tab-"+k.id+"-"+mi);
    function tampil(){
      plate.dataset.fallback=lokalMenu(m.img);
      plate.srcset=cldSrcset(m.img,[400,480,800]);
      plate.src=cldMenu(m.img,480);
      plate.alt=m.nama+" Dapur21";
      namaEl.textContent=m.headline||m.nama;
      descEl.textContent=m.desc;
      pesanEl.dataset.nama=m.nama;
      pesanEl.href=waLink(m.nama);
      pesanEl.setAttribute("aria-label","Pesan "+m.nama+" via WhatsApp");
      pesanEl.querySelector(".pesan-menu").textContent=m.nama;
      plate.classList.remove("swap"); frameEl.classList.remove("swap");
    }
    clearTimeout(swapTimer);
    if(awal){tampil();}
    else{
      /* Foto lama fade/scale-out 240ms, foto baru zoom-in
         .90→1 + fade 750ms (CSS .plate); nama/deskripsi/link
         Wa Order berganti bersama fotonya. Ganti tab cepat:
         timer lama dibatalkan, pilihan terakhir yang tampil. */
      plate.classList.add("swap"); frameEl.classList.add("swap");
      swapTimer=setTimeout(tampil,240);
    }
    if(fokus)tabEls[mi].focus();
  }
  tabEls.forEach(function(t,mi){
    t.addEventListener("click",function(){pilih(mi,false);});
    t.addEventListener("keydown",function(e){
      if(e.key==="ArrowRight")pilih((mi+1)%tabEls.length,true);
      if(e.key==="ArrowLeft")pilih((mi-1+tabEls.length)%tabEls.length,true);
    });
  });
  pilih(0,false,true);
});

/* ----- Torn paper .robek: generate path sobekan acak -----
   Pola dari rahmat, diterapkan ke semua instance .robek (class,
   bukan id duplikat): langkah x 9, y acak 38+random*16, ditutup
   ke bawah. Digenerate sekali saat load — tidak berubah saat
   scroll/resize. Path bayangan memakai d yang sama. */
document.querySelectorAll(".robek").forEach(function(robek){
  var d="M0 90 L0 45";
  for(var x=0;x<=1440;x+=9){
    var y=38+Math.random()*16;
    d+=" L"+x+" "+y.toFixed(1);
  }
  d+=" L1440 90 Z";
  robek.querySelector(".robek-path").setAttribute("d",d);
  robek.querySelector(".robek-shadow").setAttribute("d",d);
});

/* ----- Dot nav + navigasi panel sticky-stack -----
   Geometri panel (h = 100svh, s = tinggi strip .robek):
   panel 1 setinggi h; panel 2-4 setinggi h+s (strip di atas area
   konten h) dengan sticky top -s. Posisi alami panel i di dalam
   parent = 0 untuk i=0, i*h+(i-1)*s untuk i>=1. Panel i terdepan
   penuh (strip sudah keluar di atas viewport) pada scrollY =
   atas parent + i*(h+s) — itu target klik dot dan anchor.
   Dot aktif = panel yang tepi atasnya sudah melewati tengah
   viewport; tint mengikuti warna panel terdepan. Panel yang sudah
   tertutup penuh atau belum masuk viewport dibuat inert supaya
   tidak menangkap klik/fokus. */
var dotnav=document.getElementById("dotnav"),
    katWrapEl=document.getElementById("kategori"),
    katPanels=KATEGORI.map(function(k){return document.getElementById(k.id);});
function katTop(){return katWrapEl.getBoundingClientRect().top+scrollY;}
function katH(){return katPanels[0].offsetHeight||innerHeight;}
function katStripH(){return Math.max(0,katPanels[1].offsetHeight-katH());}
function katOff(i,h,s){return i===0?0:i*h+(i-1)*s;}
function katStickY(i){return katTop()+i*(katH()+katStripH());}
function katGo(i){
  scrollTo({top:katStickY(i),behavior:"smooth"});
}
KATEGORI.forEach(function(k,i){
  var b=document.createElement("button");
  b.setAttribute("aria-label","Ke kategori "+k.nama);
  b.innerHTML="<i></i>";
  b.addEventListener("click",function(){katGo(i);});
  dotnav.appendChild(b);
});
/* Tautan anchor ke panel (mega-menu, CTA hero): lompat ke posisi
   alami panel, bukan posisi sticky-nya yang sedang terpaku. */
document.querySelectorAll('a[href^="#menu-"]').forEach(function(a){
  a.addEventListener("click",function(e){
    var i=KATEGORI.findIndex(function(k){return "#"+k.id===a.getAttribute("href");});
    if(i<0)return;
    e.preventDefault();
    try{history.replaceState(null,"","#"+KATEGORI[i].id);}catch(err){}
    katGo(i);
  });
});
var katTicking=false;
function katUpdate(){
  katTicking=false;
  var top=katTop(), h=katH(), s=katStripH(), vh=innerHeight;
  /* Panel aktif: tepi atasnya (strip dulu) sudah melewati tengah
     viewport, jadi panel itu menutupi mayoritas layar. */
  var aktif=0;
  for(var i=1;i<KATEGORI.length;i++)
    if(scrollY>=top+katOff(i,h,s)-vh*0.5)aktif=i;
  /* Dot nav tampil selama zona kategori: dari panel 1 hampir
     menutupi layar sampai section "dari dapur kami" mengambil
     alih mayoritas layar di atas panel terakhir. */
  dotnav.classList.toggle("show",
    scrollY>=top+0.35*h-vh*0.5 && scrollY<top+3*(h+s)+0.9*h-vh*0.5);
  dotnav.style.setProperty("--kat-aktif",KATEGORI[aktif].warna);
  Array.prototype.forEach.call(dotnav.children,function(d,j){
    d.setAttribute("aria-current", j===aktif?"true":"false");});
  katPanels.forEach(function(sec,i){
    /* Tertutup penuh saat tepi atas panel berikutnya (atau section
       dapur untuk panel terakhir, tepi alaminya top+4h+2s karena
       dapur ditarik naik setinggi strip) mencapai tepi atas
       viewport. */
    var tertutupPenuh=i<KATEGORI.length-1
      ? scrollY>=top+katOff(i+1,h,s)-2
      : scrollY>=top+4*h+2*s-2;
    var belumMasuk=scrollY+vh<=top+katOff(i,h,s)+2;
    var inert=tertutupPenuh||belumMasuk;
    if(sec.inert!==inert)sec.inert=inert;
  });
}
function katQueue(){
  if(!katTicking){katTicking=true;requestAnimationFrame(katUpdate);}
}
addEventListener("scroll",katQueue,{passive:true});
addEventListener("resize",katQueue,{passive:true});
katUpdate();
/* Anchor kategori saat halaman dimuat: koreksi ke posisi panel
   terdepan penuh (strip sudah keluar viewport), bukan posisi
   alami panel yang meninggalkan strip di tepi atas. Browser bisa
   melompat ke fragment SETELAH koreksi pertama (panel dibuat JS),
   jadi koreksi diulang saat load bila posisi masih di sekitar
   panel tujuan; behavior instant supaya tidak dianimasikan CSS
   scroll-behavior:smooth. */
(function(){
  var i=KATEGORI.findIndex(function(k){return "#"+k.id===location.hash;});
  if(i<0)return;
  function koreksi(paksa){
    if(paksa||Math.abs(scrollY-katStickY(i))<katH()){
      scrollTo({top:katStickY(i),behavior:"instant"});katUpdate();
    }
  }
  requestAnimationFrame(function(){koreksi(true);});
  addEventListener("load",function(){koreksi(false);});
})();

/* ----- Badge klaim ----- */
var klaim=[
 {t:"Masakan Rumahan",c:"#e8501e"},
 {t:"Sambal Segar",c:"#5da244"},
 {t:"Paket Nasi Box",c:"#7c4dbd"},
 {t:"Tumpeng Spesial",c:"#c77400"},
 {t:"Pesan Antar",c:"#1b998b"}
];
document.getElementById("badges").innerHTML=klaim.map(function(b,i){
  return '<div class="claim reveal" style="background:'+b.c+';transition-delay:'+(i*0.12)+'s;transform:rotate('+(i%2?2.5:-2.5)+'deg)">'+
    '<span>'+b.t+'</span></div>';
}).join("");

/* ----- Gallery tumpukan kartu: 25 foto sage, urut nomor gallery.
   Caption pendek persis src/data/gallery.json repo r1wdd/d21-node,
   diurutkan ulang mengikuti foto sage (sama seperti situs live). ----- */
var FOTO=[
 "Ayam Bakar Utuh Bumbu Kecap & Jeruk Limau Dapur21",
 "Paket Nasi Box Nasi Daun Pisang, Ayam Serundeng & Bihun",
 "Pesanan Ayam Goreng Utuh Renyah Kemasan Box Dapur21",
 "Tumpeng Nasi Kuning Spesial Acara Ulang Tahun Dapur21",
 "Pesanan Nasi Box Ayam Katsu & Ayam Serundeng Dapur21",
 "Tampah Nasi Liwet Bungkus Daun Pisang & Ayam Serundeng",
 "Pesanan Nasi Box Ayam Geprek Crispy & Sambal Segar",
 "Paket Thinwall Nasi Ayam Geprek Crispy & Sambal",
 "Tampah Nasi Liwet Daun Pisang, Ayam Bakar & Lalapan",
 "Pesanan Nasi Box Ayam Goreng & Bakci",
 "Aneka Lauk & Paket Acara",
 "Kemasan Eksklusif Nasi Box Warung Dapur21",
 "Paket Nasi Box Ayam Serundeng Komplit",
 "Pesanan Puluhan Nasi Box Kemasan Stiker Dapur21",
 "Pesanan Puluhan Nasi Box Warung Dapur21",
 "Racikan Masakan Hangat Dapur21",
 "Sajian Spesial Dapur21",
 "Paket Nasi Box Ayam Bakar, Tumis Sayur & Tahu Tempe",
 "Kemasan Bakci Warung Dapur21",
 "Pesanan Paket Thinwall Nasi Ayam Crispy & Sambal Dapur21",
 "Tumpeng Spesial Warung Dapur21",
 "Persiapan Pesanan Catering Dapur21",
 "Paket Nasi Box Ayam Bakar & Nasi Daun Pisang",
 "Pesanan Nasi Box Dapur21",
 "Tampah Nasi Daun Pisang, Ayam Serundeng & Soun Dapur21"
].map(function(cap,i){return {img:"gallery-"+(i+1),cap:cap};});
/* ----- Gallery: desktop image trail, mobile deck toss -----
   Desktop: IntersectionObserver memicu staggered reveal (kartu
   tengah dulu, tetangga menyusul); posisi cursor horizontal di
   area section memilih foto aktif (proximity), klik tetangga dan
   panah keyboard berpindah; cursor keluar = foto terakhir tetap.
   Mobile (<=820px): Card Deck Toss — kartu aktif di atas, 3 kartu
   berikutnya mengintip miring di belakang; swipe kiri/kanan atau
   tap melempar kartu atas keluar (rotasi+translasi), wrap 25->1
   dan 1->25. touch-action:pan-y menjaga scroll vertikal halaman.
   Caption/indikator/progress sinkron di kedua mode. Reduced-
   motion: gerakan diperkecil, tidak dimatikan. */
var gallerySec=document.getElementById("galeri"),
    gTrack=document.getElementById("gTrack"),
    gCaptionWrap=document.getElementById("gCaptionWrap"),
    gCaptionEl=document.getElementById("gCaption"),
    gCounterEl=document.getElementById("gCounter"),
    gProgressFill=document.getElementById("gProgressFill"),
    gMQ=matchMedia("(prefers-reduced-motion: reduce)"),
    gMobileMQ=matchMedia("(max-width: 820px)"),
    G_LAST=FOTO.length-1,
    gP=0, gTargetP=0,               /* posisi kontinu desktop */
    gActive=0,                      /* indeks aktif mobile */
    gCaptionIdx=-1, gCards={}, gPreloaded={},
    gReveal=0, gRevealed=false,     /* progress staggered reveal */
    gRunning=false, gLastT=0, gStep=560,
    gTossing=null, gDrag=null, gAutoTimer=null, gAutoVisible=false,
    gTrail=document.getElementById("gTrail"),
    gCursorLabel=document.getElementById("gCursorLabel"),
    gTrailNext=0, gTrailLast=null, gTrailCount=0;
function gClamp(v,a,b){return v<a?a:(v>b?b:v);}
function gWrap(i){return ((i%FOTO.length)+FOTO.length)%FOTO.length;}
function gPreload(k){
  k=gWrap(k);
  var f=FOTO[k];
  if(!gPreloaded[f.img]){gPreloaded[f.img]=true;
    var im=new Image(); im.decoding="async";
    im.src="assets/gallery/"+f.img+".jpg";}
}
function gCardEl(i){
  var el=gCards[i];
  if(!el){
    el=document.createElement("div");
    el.className="card";
    el.dataset.i=i;
    el.setAttribute("role","button");
    el.setAttribute("tabindex","-1");
    el.setAttribute("aria-label","Lihat foto "+(i+1)+" dari "+FOTO.length+": "+FOTO[i].cap);
    var img=document.createElement("img");
    img.src="assets/gallery/"+FOTO[i].img+".jpg";
    img.alt=FOTO[i].cap;
    img.loading="lazy";
    img.decoding="async";
    img.draggable=false;
    el.appendChild(img);
    el.addEventListener("click",function(){
      if(gMobileMQ.matches)return; /* mobile: pointer toss yang menangani */
      if(i!==Math.round(gTargetP)){gTargetP=i;gStart();gTrack.focus({preventScroll:true});}
    });
    gCards[i]=el;
    gTrack.appendChild(el);
  }
  return el;
}
function gMeasure(){
  if(!gMobileMQ.matches)return; /* desktop trail tidak memakai kartu */
  var probe=gCardEl(gActive);
  var w=probe.offsetWidth||520;
  gStep=w+64;
}
function gSyncCaption(aktif,prog){
  if(aktif!==gCaptionIdx){
    gCaptionIdx=aktif;
    gCaptionEl.textContent=FOTO[aktif].cap;
    gCounterEl.textContent="Foto "+(aktif+1)+" dari "+FOTO.length;
    gPreload(aktif-2);gPreload(aktif+2);gPreload(aktif+3);
  }
  gProgressFill.style.transform="scaleX("+prog+")";
}
function gPrune(keep){
  for(var i in gCards){
    if(!keep[+i]&&gCards[i]!==gTossing){gCards[i].remove();delete gCards[i];}
  }
}
/* Desktop image trail: diam = hanya judul/deskripsi/caption.
   Cursor bergerak -> foto berikutnya (berurutan dari 25 foto)
   muncul di posisi cursor tiap jarak tertentu, copy lama
   memudar+mengecil lalu hilang; klik = foto berikutnya di
   tengah belakang judul. Animasi GSAP bila tersedia, WAAPI
   sebagai fallback. Reduced-motion: spawn lebih jarang,
   rotasi lebih kecil, fade lebih pelan — tetap terlihat. */
function gTrailSpawn(x,y,idx){
  var reduced=gMQ.matches;
  if(gTrailCount>=(reduced?12:22))return;
  var i=(typeof idx==="number")?gWrap(idx):gTrailNext;
  gTrailNext=gWrap(i+1);
  gPreload(i+1);gPreload(i+2);
  var img=document.createElement("img");
  img.src="assets/gallery/"+FOTO[i].img+".jpg";
  img.alt="";img.decoding="async";img.draggable=false;
  var rot=(Math.random()*2-1)*(reduced?2.5:6);
  img.style.zIndex=10+gTrailCount;
  gTrail.appendChild(img);
  gTrailCount++;
  var life=reduced?2600:(1700+Math.random()*900);
  var base="translate(-50%,-50%) translate("+x+"px,"+y+"px) rotate("+rot+"deg)";
  var done=function(){img.remove();gTrailCount=Math.max(0,gTrailCount-1);};
  if(window.gsap){
    gsap.fromTo(img,
      {x:x,y:y,xPercent:-50,yPercent:-50,rotation:rot,scale:0.82,opacity:0},
      {scale:1,opacity:1,duration:reduced?0.35:0.22,ease:"power2.out",
       onComplete:function(){
         gsap.to(img,{scale:0.88,opacity:0,y:y-(reduced?8:18),
           duration:life/1000,ease:"power1.in",onComplete:done});
       }});
    setTimeout(done,life+900);
  }else if(img.animate){
    var anim=img.animate([
      {transform:base+" scale(0.82)",opacity:0},
      {transform:base+" scale(1)",opacity:1,offset:0.12},
      {transform:base+" translateY(-"+(reduced?8:18)+"px) scale(0.88)",opacity:0}
    ],{duration:life,easing:"ease-out",fill:"forwards"});
    if(anim&&anim.finished&&anim.finished.then)anim.finished.then(done,done);
    else setTimeout(done,life);
  }else{setTimeout(done,life);}
  gSyncCaption(i,(i+1)/FOTO.length);
}
function gTrailCenter(idx){
  var r=gTrail.getBoundingClientRect();
  gTrailSpawn(r.width/2,r.height/2,idx);
}
function gRenderDesktop(){
  /* Trail bersifat sesaat; tidak ada kartu permanen di desktop. */
  if(gCaptionIdx<0)gSyncCaption(0,1/FOTO.length);
}
/* Mobile: deck — rel 0 aktif tegak di atas, rel 1-3 mengintip
   miring di belakang. Reveal sama: deck muncul berurutan. */
var G_DECK=[
  {x:0,y:0,r:0,s:1,o:1},
  {x:16,y:12,r:4.5,s:0.96,o:0.96},
  {x:-16,y:22,r:-5.5,s:0.92,o:0.92},
  {x:8,y:32,r:7.5,s:0.88,o:0.85}
];
function gDeckTransform(rel,extraX,extraR){
  var k=G_DECK[rel],amp=gMQ.matches?0.4:1;
  return "translate(-50%,-50%) translateX("+(k.x*amp+(extraX||0))+"px)"+
    " translateY("+(k.y*amp)+"px) rotate("+(k.r*amp+(extraR||0))+"deg) scale("+k.s+")";
}
function gRenderDeck(){
  var keep={},rel,i,el,t,e;
  for(rel=0;rel<G_DECK.length;rel++){
    i=gWrap(gActive+rel);
    if(gCards[i]===gTossing)continue;
    keep[i]=true;
    el=gCardEl(i);
    t=gClamp((gReveal-rel*0.16)/0.55,0,1);
    e=1-Math.pow(1-t,3);
    if(!(gDrag&&rel===0)){
      el.style.transform=gDeckTransform(rel)+
        " translateY("+((1-e)*(gMQ.matches?16:44))+"px)";
    }
    el.style.opacity=e*G_DECK[rel].o;
    el.style.zIndex=30-rel;
    el.style.pointerEvents=rel===0?"auto":"none";
  }
  gPrune(keep);
  gSyncCaption(gActive,G_LAST?gActive/G_LAST:0);
}
function gRender(){if(gMobileMQ.matches)gRenderDeck();else gRenderDesktop();}
/* Loop rAF hanya saat reveal berjalan atau posisi desktop
   sedang mengejar target cursor/klik/keyboard. */
function gFrame(t){
  if(!gRunning)return;
  var dt=gLastT?Math.min(64,t-gLastT):16.7;gLastT=t;
  var busy=false;
  if(gRevealed&&gReveal<1.4){
    gReveal=Math.min(1.4,gReveal+dt/(gMQ.matches?1400:950));
    busy=gReveal<1.4;
  }
  if(!gMobileMQ.matches&&Math.abs(gTargetP-gP)>0.0006){
    var tau=gMQ.matches?200:110;
    gP+=(gTargetP-gP)*(1-Math.exp(-dt/tau));
    if(Math.abs(gTargetP-gP)<0.0006)gP=gTargetP;
    busy=true;
  }
  gRender();
  if(busy){requestAnimationFrame(gFrame);}
  else{gRunning=false;gLastT=0;}
}
function gStart(){
  if(!gRunning){gRunning=true;gLastT=0;requestAnimationFrame(gFrame);}
}
/* Observer: reveal saat section mendekati/masuk viewport
   (rootMargin besar supaya sudah muncul saat terlihat). */
new IntersectionObserver(function(es){
  es.forEach(function(e){
    if(e.isIntersecting&&!gRevealed){gRevealed=true;gStart();}
  });
},{rootMargin:"45% 0px 45% 0px"}).observe(gallerySec);
/* Desktop image trail: spawn mengikuti jalur cursor tiap
   jarak gerak tertentu; label petunjuk mengikuti cursor. */
gallerySec.addEventListener("pointermove",function(e){
  if(gMobileMQ.matches||e.pointerType==="touch")return;
  var r=gTrail.getBoundingClientRect();
  var x=e.clientX-r.left,y=e.clientY-r.top;
  if(x<0||y<0||x>r.width||y>r.height)return;
  gCursorLabel.style.transform="translate("+(x+16)+"px,"+(y+18)+"px)";
  gCursorLabel.style.opacity="1";
  var need=gMQ.matches?150:72;
  if(!gTrailLast||Math.hypot(x-gTrailLast.x,y-gTrailLast.y)>=need){
    gTrailLast={x:x,y:y};
    gTrailSpawn(x,y);
  }
});
gallerySec.addEventListener("pointerleave",function(){
  gCursorLabel.style.opacity="0";gTrailLast=null;
});
/* Klik desktop: foto berikutnya muncul di tengah belakang judul. */
gallerySec.addEventListener("click",function(e){
  if(gMobileMQ.matches||e.pointerType==="touch")return;
  if(e.target.closest("a,button"))return;
  gTrailCenter();
});
/* Mobile deck toss: swipe/tap pada kartu atas. */
function gToss(dir,fromX){
  if(gTossing)return;
  var out=gCardEl(gActive);
  var reduced=gMQ.matches;
  gActive=gWrap(gActive+dir);
  gTossing=out;
  out.style.zIndex=40;
  out.style.pointerEvents="none";
  var start=out.style.transform||gDeckTransform(0);
  var end="translate(-50%,-50%) translateX("+(dir<0?1:-1)*(reduced?78:112)+"vw)"+
    " translateY("+(reduced?-14:-34)+"px) rotate("+(dir<0?1:-1)*(reduced?10:24)+"deg) scale(0.96)";
  /* Kartu di bawah naik jadi aktif selagi kartu atas terlempar. */
  gRenderDeck();
  var doneOnce=false;
  var done=function(){
    if(doneOnce)return;doneOnce=true;
    if(gTossing===out)gTossing=null;
    out.remove();
    if(gCards[+out.dataset.i]===out)delete gCards[+out.dataset.i];
    gRenderDeck();
  };
  if(window.gsap){
    /* Card Deck Toss via GSAP: kartu atas terlempar keluar
       searah navigasi, kartu bawah sudah naik di belakangnya. */
    gsap.to(out,{x:(dir<0?1:-1)*innerWidth*(reduced?0.78:1.12),
      y:reduced?-14:-34,rotation:(dir<0?1:-1)*(reduced?10:24),
      scale:0.96,opacity:0.92,duration:reduced?0.38:0.5,
      ease:"power2.out",onComplete:done});
    setTimeout(done,reduced?700:900); /* jaga-jaga bila tween terhenti */
  }else{
    var anim=out.animate(
      [{transform:start,opacity:1},{transform:end,opacity:0.92}],
      {duration:reduced?380:500,easing:"cubic-bezier(.2,.7,.3,1)",fill:"forwards"});
    if(anim&&anim.finished&&anim.finished.then)anim.finished.then(done,done);
    else setTimeout(done,reduced?380:500);
  }
}
/* Mobile auto slide: tiap 2 detik kartu terlempar ke foto
   berikutnya saat section gallery terlihat; jeda 4 detik
   setelah interaksi user, berhenti saat section tidak
   terlihat / tab tidak aktif / mode desktop. Reduced-motion:
   interval sama, toss-nya sendiri sudah lebih lembut. */
function gAutoSchedule(delay){
  if(gAutoTimer){clearTimeout(gAutoTimer);gAutoTimer=null;}
  if(!gMobileMQ.matches||!gAutoVisible||document.hidden)return;
  gAutoTimer=setTimeout(function(){
    gAutoTimer=null;
    if(!gMobileMQ.matches||!gAutoVisible||document.hidden)return;
    if(!gTossing&&!gDrag){if(!gRevealed)gRevealed=true;gToss(1,0);}
    gAutoSchedule(2000);
  },delay||2000);
}
new IntersectionObserver(function(es){
  es.forEach(function(e){gAutoVisible=e.isIntersecting;});
  gAutoSchedule(2000);
},{threshold:0.2}).observe(gallerySec);
document.addEventListener("visibilitychange",function(){gAutoSchedule(2000);});
gTrack.addEventListener("pointerdown",function(e){
  if(!gMobileMQ.matches)return;
  gAutoSchedule(4000); /* jeda auto slide saat user berinteraksi */
  if(gTossing)return;
  gDrag={x:e.clientX,y:e.clientY,t:performance.now(),dx:0};
});
gTrack.addEventListener("pointermove",function(e){
  if(!gDrag||!gMobileMQ.matches)return;
  gDrag.dx=e.clientX-gDrag.x;
  var dy=e.clientY-gDrag.y;
  if(Math.abs(gDrag.dx)>Math.abs(dy)){
    var el=gCardEl(gActive);
    el.style.transform=gDeckTransform(0,gDrag.dx,gDrag.dx/16);
  }
});
function gDragEnd(e){
  if(!gDrag)return;
  var dx=gDrag.dx,dt=performance.now()-gDrag.t;
  gDrag=null;
  if(!gMobileMQ.matches)return;
  if(Math.abs(dx)>56){gToss(dx<0?1:-1,dx);}        /* swipe kiri=maju, kanan=mundur */
  else if(Math.abs(dx)<12&&dt<450){gToss(1,0);}    /* tap = maju */
  else gRenderDeck();                              /* batal: kartu kembali */
}
gTrack.addEventListener("pointerup",gDragEnd);
gTrack.addEventListener("pointercancel",function(){gDrag=null;gRenderDeck();});
/* Keyboard panah: desktop geser target, mobile toss. */
gTrack.addEventListener("keydown",function(e){
  var dir=0;
  if(e.key==="ArrowRight"||e.key==="ArrowDown")dir=1;
  else if(e.key==="ArrowLeft"||e.key==="ArrowUp")dir=-1;
  if(!dir)return;
  e.preventDefault();
  if(!gRevealed)gRevealed=true;
  if(gMobileMQ.matches){gToss(dir,0);gAutoSchedule(4000);}
  else{gTrailCenter(gWrap((gCaptionIdx<0?0:gCaptionIdx)+dir));}
});
addEventListener("resize",function(){gMeasure();gRender();},{passive:true});
if(gMobileMQ.addEventListener)gMobileMQ.addEventListener("change",function(){
  if(gMobileMQ.matches){gActive=(gCaptionIdx<0?0:gCaptionIdx);
    gTrail.innerHTML="";gTrailCount=0;gTrailLast=null;}
  else{gP=gTargetP=gActive;gTrailNext=gWrap(gActive+1);}
  gMeasure();gRender();gAutoSchedule(2000);
});
gMeasure();
gRender();


/* ----- Reveal + parallax + cabai jalan ----- */
var ioRev=new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ioRev.unobserve(e.target);}});
},{threshold:0,rootMargin:"0px 0px 14% 0px"});
document.querySelectorAll(".reveal").forEach(function(el){ioRev.observe(el);});

var parEls=document.querySelectorAll("[data-parallax]"), cabai=document.getElementById("jalanCabai"), ticking=false;
function onScrollFx(){
  if(ticking)return; ticking=true;
  requestAnimationFrame(function(){
    var vh=innerHeight;
    parEls.forEach(function(el){
      var r=el.parentElement.getBoundingClientRect();
      if(r.bottom>0&&r.top<vh){
        var p=(r.top+r.height/2-vh/2)*parseFloat(el.dataset.parallax);
        el.style.translate="0 "+(-p)+"px";
      }
    });
    if(cabai){
      var cr=cabai.parentElement.getBoundingClientRect();
      if(cr.bottom>0&&cr.top<vh){
        var prog=1-(cr.bottom/(vh+cr.height));
        cabai.style.transform="translateX("+(-prog*220)+"px) rotate("+(-prog*40)+"deg)";
      }
    }
    ticking=false;
  });
}
addEventListener("scroll",onScrollFx,{passive:true});
onScrollFx();

var topBtn=document.getElementById("topBtn");
function topBtnSync(){topBtn.classList.toggle("show",scrollY>innerHeight*0.8);}
addEventListener("scroll",topBtnSync,{passive:true});
addEventListener("resize",topBtnSync,{passive:true});
topBtnSync();
topBtn.addEventListener("click",function(){
  scrollTo({top:0,behavior:"smooth"});
});

}
