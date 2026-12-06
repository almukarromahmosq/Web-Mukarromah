function T() {
  return `
    <style>
      .hero-section::before,
      .hero-section::after {
        display: none !important;
        content: none !important;
        background: none !important;
      }
    </style>
    <div id="homeContent">
      <!-- Hero skeleton -->
      <div class="hero-section" style="position:relative;overflow:hidden;background:radial-gradient(ellipse at 70% 50%, rgba(10,35,20,0.35) 0%, rgba(7,26,15,0.88) 100%),linear-gradient(90deg, rgba(8,32,18,0.92) 0%, rgba(12,48,27,0.68) 55%, rgba(8,32,18,0.78) 100%),url('https://drive.google.com/thumbnail?id=1r1iI4NdLJK5v1CTm34JxqZTr2mkzzqqb&sz=w1920') center/cover no-repeat">
        <div class="container" style="position:relative;z-index:2">
          <div class="row align-items-center">
            <div class="col-lg-7">
              <div class="hero-badge"><i class="bi bi-building"></i> Selamat Datang</div>
              <h1 class="hero-title" id="heroTitle" style="text-shadow:0 2px 12px rgba(0,0,0,0.45)">Memuat...</h1>
              <p class="hero-subtitle" id="heroSubtitle" style="text-shadow:0 1px 8px rgba(0,0,0,0.45)"></p>
              <div class="hero-actions d-flex align-items-center gap-3">
                <a href="/donasi" id="heroDonasiBtn" class="btn-hero-primary"><i class="bi bi-qr-code"></i> Donasi Sekarang</a>
                <a href="/berita" class="btn-hero-outline"><i class="bi bi-newspaper"></i> Baca Berita</a>
              </div>
            </div>
          </div>
          <div class="hero-stats" id="heroStats" style="display:none">
            <div class="hero-stat-item"><span class="hero-stat-value">-</span><span class="hero-stat-label">Pemasukan</span></div>
            <div class="hero-stat-item"><span class="hero-stat-value">-</span><span class="hero-stat-label">Pengeluaran</span></div>
            <div class="hero-stat-item"><span class="hero-stat-value">-</span><span class="hero-stat-label">Saldo</span></div>
            <div class="hero-stat-item"><span class="hero-stat-value">-</span><span class="hero-stat-label">Program Aktif</span></div>
          </div>
        </div>
      </div>

      <!-- Prayer bar -->
      <div class="prayer-bar">
        <div class="container">
          <div class="prayer-bar-inner" id="prayerBar"><div class="prayer-bar-label"><i class="bi bi-clock"></i> Memuat jadwal...</div></div>
        </div>
      </div>

      <!-- Programs placeholder (DI ATAS Kegiatan) -->
      <div id="programsSection"></div>

      <!-- Kajian & Jumat section -->
      <div id="kajianJumatSection"></div>

      <!-- Donasi CTA placeholder -->
      <div id="donasiCtaSection"></div>

      <!-- Berita placeholder -->
      <div id="beritaSection"></div>
    </div>
  `;
}
