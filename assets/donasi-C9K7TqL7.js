import{a as o,t as y,f as u}from"./index-DWj9LPsn.js";var k="Donasi";function w(){return`
    <div class="section-block" style="padding-top:0">
      <div class="container">

        <!-- Hero Donasi -->
        <div class="donasi-hero mb-5">
          <div class="row align-items-center">
            <div class="col-lg-6 mb-4 mb-lg-0">
              <div class="section-badge" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.2)">
                <i class="bi bi-qr-code"></i> <span id="donasiBadgeText">Donasi</span> Online
              </div>
              <h2 id="donasiHeroTitle" style="font-family:var(--font-display);font-size:2.2rem;color:#fff;margin-bottom:14px">
                Berdonasi untuk<br>Kemajuan Masjid
              </h2>
              <p style="color:rgba(255,255,255,.75);font-size:.95rem;line-height:1.8;max-width:420px">
                Setiap rupiah yang Anda sumbangkan akan digunakan untuk membangun
                dan merawat masjid serta menjalankan program-program dakwah dan sosial.
              </p>
              <div class="d-flex gap-3 mt-3 flex-wrap" style="font-size:.85rem">
                <div class="d-flex align-items-center gap-2" style="color:rgba(255,255,255,.8)">
                  <i class="bi bi-shield-check" style="color:var(--accent-light);font-size:1.1rem"></i> Aman & Terpercaya
                </div>
                <div class="d-flex align-items-center gap-2" style="color:rgba(255,255,255,.8)">
                  <i class="bi bi-lightning" style="color:var(--accent-light);font-size:1.1rem"></i> Instan via QRIS
                </div>
                <div class="d-flex align-items-center gap-2" style="color:rgba(255,255,255,.8)">
                  <i class="bi bi-journal-check" style="color:var(--accent-light);font-size:1.1rem"></i> Transparan
                </div>
              </div>
            </div>
            <div class="col-lg-6" id="donasiQrisHero">
              <div class="text-center" style="color:rgba(255,255,255,.7)">Memuat QRIS...</div>
            </div>
          </div>
        </div>

        <!-- Cara Donasi -->
        <div class="row g-4 mb-5">
          <div class="col-12">
            <div class="section-header text-center" style="margin-bottom:30px">
              <div class="section-badge mx-auto"><i class="bi bi-info-circle"></i> Panduan</div>
              <h3 class="section-title" id="donasiCaraTitle" style="font-size:1.5rem">Cara Berdonasi</h3>
            </div>
          </div>
          <div class="col-md-4">
            <div class="stat-card" style="text-align:left;padding:24px">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--primary-bg);color:var(--primary);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;margin-bottom:12px">1</div>
              <h6 class="fw-bold" style="font-size:.92rem">Buka Aplikasi E-Wallet</h6>
              <p class="small text-muted mb-0">Buka GoPay, OVO, DANA, ShopeePay, LinkAja, atau mobile banking Anda.</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="stat-card" style="text-align:left;padding:24px">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--primary-bg);color:var(--primary);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;margin-bottom:12px">2</div>
              <h6 class="fw-bold" style="font-size:.92rem">Scan QRIS di Atas</h6>
              <p class="small text-muted mb-0">Gunakan fitur Scan/Pay di aplikasi Anda untuk memindai kode QRIS.</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="stat-card" style="text-align:left;padding:24px">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--primary-bg);color:var(--primary);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;margin-bottom:12px">3</div>
              <h6 class="fw-bold" style="font-size:.92rem">Masukkan Nominal</h6>
              <p class="small text-muted mb-0" id="donasiStep3Desc">Masukkan jumlah donasi sesuai keinginan Anda, lalu konfirmasi pembayaran.</p>
            </div>
          </div>
        </div>

        <!-- Program Aktif -->
        <div id="donasiProgramAktif">
          <div class="text-center text-muted py-5">Memuat program...</div>
        </div>

      </div>
    </div>
  `}function A(){Promise.all([o("getPublicConfig").catch(function(){return{}}),o("getInfaqPrograms").catch(function(){return[]})]).then(function(t){var n=t[0]||{},d=Array.isArray(t[1])?t[1]:t[1].data||[],r=n.DONASI_TEXT||"Donasi",c=document.getElementById("donasiBadgeText");c&&(c.textContent=r);var m=document.getElementById("donasiHeroTitle");m&&(m.innerHTML="Ber"+r.toLowerCase()+" untuk<br>Kemajuan Masjid");var g=document.getElementById("donasiCaraTitle");g&&(g.textContent="Cara Ber"+r.toLowerCase());var p=document.getElementById("donasiStep3Desc");p&&(p.textContent="Masukkan jumlah "+r.toLowerCase()+" sesuai keinginan Anda, lalu konfirmasi pembayaran.");var i="";n.QRIS_URL?(i+='<div class="qris-card">',i+='<div style="background:var(--primary-bg);border-radius:var(--radius-sm);padding:8px;margin-bottom:12px;display:inline-block">',i+='<i class="bi bi-qr-code" style="font-size:1.4rem;color:var(--primary)"></i></div>',i+='<img src="'+n.QRIS_URL+'" alt="QRIS Donasi '+(n.NAMA_MASJID||"Masjid")+'" referrerpolicy="no-referrer">',i+='<div class="qris-label">'+(n.NAMA_MASJID||"Masjid")+"</div>",i+='<div class="qris-name">Scan dengan semua aplikasi e-wallet & mobile banking</div>',i+='<div class="mt-3 d-flex justify-content-center gap-2 flex-wrap">',i+='<span style="font-size:.7rem;background:#f3f4f6;padding:3px 10px;border-radius:20px;color:#6b7280;font-weight:600">GoPay</span>',i+='<span style="font-size:.7rem;background:#f3f4f6;padding:3px 10px;border-radius:20px;color:#6b7280;font-weight:600">OVO</span>',i+='<span style="font-size:.7rem;background:#f3f4f6;padding:3px 10px;border-radius:20px;color:#6b7280;font-weight:600">DANA</span>',i+='<span style="font-size:.7rem;background:#f3f4f6;padding:3px 10px;border-radius:20px;color:#6b7280;font-weight:600">ShopeePay</span>',i+='<span style="font-size:.7rem;background:#f3f4f6;padding:3px 10px;border-radius:20px;color:#6b7280;font-weight:600">LinkAja</span>',i+="</div></div>"):(i+='<div class="qris-card">',i+='<i class="bi bi-qr-code" style="font-size:4rem;color:var(--text-light)"></i>',i+='<p class="mt-3 mb-0" style="color:#6b7280;font-size:.88rem">QRIS belum diatur.<br>Hubungi admin masjid.</p>',i+="</div>"),document.getElementById("donasiQrisHero").innerHTML=i;var f=function(e){var s=String(e||"").toLowerCase().trim();return s==="aktif"||s==="active"},l=(d||[]).filter(function(e){if(!e.status||!f(e.status))return!1;var s=parseFloat(e.target)||0,v=parseFloat(e.terkumpul)||0;return!(s>0&&v>=s)}),a="";if(l.length>0){a+='<div class="section-header" style="margin-bottom:24px">',a+='<div class="section-badge"><i class="bi bi-heart-fill"></i> Program</div>',a+='<h3 class="section-title" style="font-size:1.5rem">Program yang Bisa Didukung</h3>',a+='<p class="section-subtitle">Pilih program yang ingin Anda dukung dengan '+r.toLowerCase()+" Anda.</p>",a+="</div>",a+='<div class="row g-3">',l.forEach(function(e){var s=parseFloat(e.target)||0,v=parseFloat(e.terkumpul)||0,b=s>0?Math.min(100,Math.round(v/s*100)):0;a+='<div class="col-sm-6 col-lg-4"><div class="program-card h-100 d-flex flex-column border-0 shadow-sm" style="padding:14px; border-radius:12px">',a+='<div class="d-flex justify-content-between align-items-start gap-2 mb-2">',a+='<h6 class="fw-bold mb-0" style="color:var(--text-dark); line-height:1.3; font-size:0.85rem">'+e.judul+"</h6>",a+='<span class="program-badge rounded-pill flex-shrink-0 bg-success text-white border-0" style="padding:2px 8px; font-size:0.65rem; letter-spacing:0.3px">Aktif</span></div>',e.deskripsi&&(a+='<p class="text-muted mb-2" style="font-size:0.75rem; line-height:1.4; display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">'+y(e.deskripsi,80)+"</p>"),a+='<div class="mt-auto pt-2 border-top">',a+='<div class="d-flex justify-content-between align-items-end mb-1">',a+='<div><div class="text-muted" style="font-size:0.68rem">Terkumpul</div><div style="color:var(--primary); font-weight:700; font-size:0.85rem">'+u(e.terkumpul)+"</div></div>",a+='<div class="text-end"><div class="text-muted" style="font-size:0.68rem">Target</div><div style="font-weight:600; color:var(--text-dark); font-size:0.78rem">'+u(e.target)+"</div></div>",a+="</div>",a+='<div class="progress mb-2" style="height:5px; border-radius:10px; background-color:rgba(0,0,0,0.06)"><div class="progress-bar" style="width:'+b+'%; background:linear-gradient(90deg, var(--primary), var(--accent))"></div></div>',a+='<a href="/program/'+e.id+'" class="btn-primary-masjid w-100 fw-semibold text-center justify-content-center" style="border-radius:7px; padding:6px 10px; font-size:0.76rem"><i class="bi bi-arrow-right-circle me-1"></i>Detail & Donatur</a>',a+="</div></div></div>"}),a+="</div>"}else a='<div class="text-center py-5"><i class="bi bi-heart" style="font-size:3rem;color:var(--text-muted)"></i><p class="text-muted mt-2">Belum ada program aktif.</p></div>';document.getElementById("donasiProgramAktif").innerHTML=a})}export{A as init,k as pageTitle,w as render};
