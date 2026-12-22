import{a as s,h as b,c as m,i as d,d as r,k as g}from"./index-DWj9LPsn.js";

var h = "Tambah Berita", o = null;

function escHtml_(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function B(t) {
  var i = t && t.id;
  return h = i ? "Edit Berita" : "Tambah Berita", `
    <div class="admin-card">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h6 class="fw-bold mb-0">
          <i class="bi bi-${i ? "pencil" : "plus-circle"} me-2"></i>
          ${i ? "Edit Berita" : "Tambah Berita Baru"}
        </h6>
        <a href="/admin/berita" class="btn btn-sm btn-outline-secondary">
          <i class="bi bi-arrow-left me-1"></i>Kembali
        </a>
      </div>

      <form id="formBerita">
        <input type="hidden" id="beritaId" value="">

        <div class="mb-3">
          <label class="form-label fw-bold">Judul <span class="text-danger">*</span></label>
          <input type="text" id="judul" class="form-control" placeholder="Masukkan judul berita / artikel" required>
          <div class="form-text d-flex justify-content-between">
            <span>Ideal SEO: 50–60 karakter</span>
            <span id="judulCharCount">0 karakter</span>
          </div>
        </div>

        <div class="row g-3 mb-3">
          <div class="col-md-4">
            <label class="form-label fw-bold">Kategori</label>
            <select id="kategori" class="form-select">
              <option value="">-- Pilih Kategori --</option>
            </select>
          </div>
          <div class="col-md-4">
            <label class="form-label fw-bold">Jenis Tulisan</label>
            <select id="jenisTulisan" class="form-select">
              <option value="hardnews">Hard News (Berita Kegiatan)</option>
              <option value="artikel">Artikel / Kajian / Feature</option>
            </select>
          </div>
          <div class="col-md-4">
            <label class="form-label fw-bold">Status</label>
            <select id="status" class="form-select">
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold">Thumbnail</label>
          <input type="file" id="thumbnailFile" class="form-control" accept=".jpg,.jpeg,.png,.webp">
          <small class="text-muted">Max 10MB. Format: jpg, jpeg, png, webp</small>
          <div id="thumbnailPreview" class="mt-2"></div>
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold">Konten <span class="text-danger">*</span></label>
          <textarea id="konten"></textarea>
        </div>

        <!-- PANEL YOAST + KURASI JURNALISTIK (GEMINI AI) -->
        <div class="card border mb-3" id="seoPanelCard" style="border-radius:12px;overflow:hidden;">
          <div class="card-header bg-light d-flex justify-content-between align-items-center py-2 px-3">
            <span class="fw-bold small"><i class="bi bi-google me-1 text-success"></i> Yoast SEO & Kurasi Jurnalistik (Gemini AI)</span>
            <span id="seoQuickBadge" class="badge bg-secondary">Belum Dianalisis</span>
          </div>
          <div class="card-body p-3">
            <div class="row g-2 align-items-end mb-3">
              <div class="col-md-8">
                <label class="form-label small fw-bold mb-1">Fokus Kata Kunci (Focus Keyphrase)</label>
                <input type="text" id="focusKeyphrase" class="form-control form-control-sm" placeholder="Contoh: santunan yatim karanganyar">
              </div>
              <div class="col-md-4">
                <button type="button" class="btn btn-sm btn-success w-100" id="btnAnalyzeSeo">
                  <i class="bi bi-stars me-1"></i> Analisis SEO & Kurasi (AI)
                </button>
              </div>
            </div>

            <!-- Indikator Lokal Real-time -->
            <div id="seoLocalChecklist" class="small mb-3 p-2 rounded" style="background:#f8f9fa;border:1px solid #e9ecef;">
              <div class="text-muted">Ketik judul, konten, dan fokus kata kunci untuk melihat indikator cepat.</div>
            </div>

            <!-- Hasil Analisis Gemini AI -->
            <div id="seoAiResult" style="display:none;"></div>
          </div>
        </div>

        <button type="submit" class="btn btn-admin-primary w-100" id="btnSaveBerita">
          <i class="bi bi-save me-2"></i>Simpan Berita
        </button>
      </form>
    </div>
  `;
}

function fixSummernoteBootstrap5_() {
  // Sinkronkan atribut dropdown BS4 (data-toggle) ke BS5 (data-bs-toggle)
  var $editor = $(".note-editor");
  $editor.find('[data-toggle="dropdown"]').each(function () {
    $(this)
      .attr("data-bs-toggle", "dropdown")
      .removeAttr("data-toggle");
  });
  // Pastikan dropdown menu punya z-index tinggi dan tidak terpotong
  $editor.find(".note-toolbar").css({
    "position": "relative",
    "z-index": "20",
    "flex-wrap": "wrap",
    "gap": "4px"
  });
  $editor.find(".dropdown-menu").css("z-index", "1055");
}

function updateLocalSeoChecklist_() {
  var judul = ($("#judul").val() || "").trim();
  var keyphrase = ($("#focusKeyphrase").val() || "").trim().toLowerCase();
  var html = $("#konten").length ? ($("#konten").summernote("code") || "") : "";
  var text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  var words = text ? text.split(" ").length : 0;
  var hasH2H3 = /<h[23][^>]*>/i.test(html);

  $("#judulCharCount").text(judul.length + " karakter");

  var checks = [];
  var score = 0;

  if (judul.length >= 45 && judul.length <= 65) {
    checks.push('<div class="text-success"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Panjang judul ideal (' + judul.length + ' karakter).</div>');
    score += 25;
  } else {
    checks.push('<div class="text-warning"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Panjang judul ' + judul.length + ' karakter (ideal 50–60 karakter).</div>');
  }

  if (words >= 300) {
    checks.push('<div class="text-success"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Jumlah kata cukup (' + words + ' kata).</div>');
    score += 25;
  } else {
    checks.push('<div class="text-danger"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Jumlah kata masih sedikit (' + words + ' kata, disarankan minimal 300 kata).</div>');
  }

  if (hasH2H3) {
    checks.push('<div class="text-success"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Sudah menggunakan subjudul (H2/H3).</div>');
    score += 25;
  } else {
    checks.push('<div class="text-warning"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Belum ada subjudul (H2/H3) agar mudah dipindai pembaca & Google.</div>');
  }

  if (keyphrase) {
    var inJudul = judul.toLowerCase().indexOf(keyphrase) !== -1;
    var firstPara = text.slice(0, 250).toLowerCase();
    var inLead = firstPara.indexOf(keyphrase) !== -1;
    if (inJudul && inLead) {
      checks.push('<div class="text-success"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Fokus kata kunci ada di Judul dan paragraf awal.</div>');
      score += 25;
    } else if (inJudul || inLead) {
      checks.push('<div class="text-warning"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Fokus kata kunci baru ada di ' + (inJudul ? 'Judul' : 'paragraf awal') + ' (sebaiknya di keduanya).</div>');
      score += 12;
    } else {
      checks.push('<div class="text-danger"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Fokus kata kunci belum muncul di Judul maupun paragraf awal.</div>');
    }
  } else {
    checks.push('<div class="text-muted"><i class="bi bi-circle-fill me-1" style="font-size:.5rem"></i> Isi Fokus Kata Kunci untuk cek penempatan keyword.</div>');
  }

  var badge = $("#seoQuickBadge");
  if (score >= 80) {
    badge.attr("class", "badge bg-success").text("Skor Cepat: " + score + " (Hijau)");
  } else if (score >= 50) {
    badge.attr("class", "badge bg-warning text-dark").text("Skor Cepat: " + score + " (Kuning)");
  } else {
    badge.attr("class", "badge bg-danger").text("Skor Cepat: " + score + " (Merah)");
  }

  $("#seoLocalChecklist").html(checks.join(""));
}

function renderAiSeoResult_(res) {
  var seoColor = res.skor_seo >= 80 ? "success" : (res.skor_seo >= 50 ? "warning" : "danger");
  var jurColor = res.skor_jurnalistik >= 80 ? "success" : (res.skor_jurnalistik >= 50 ? "warning" : "danger");

  var revisiHtml = (res.revisi || []).map(function (item) {
    return "<li>" + escHtml_(item) + "</li>";
  }).join("");

  var html = `
    <div class="border-top pt-3">
      <div class="row g-2 mb-3">
        <div class="col-6">
          <div class="p-2 rounded border text-center">
            <div class="small text-muted">Skor SEO</div>
            <div class="fs-4 fw-bold text-${seoColor}">${res.skor_seo || 0}/100</div>
          </div>
        </div>
        <div class="col-6">
          <div class="p-2 rounded border text-center">
            <div class="small text-muted">Kualitas Jurnalistik / Artikel</div>
            <div class="fs-4 fw-bold text-${jurColor}">${res.skor_jurnalistik || 0}/100</div>
          </div>
        </div>
      </div>

      <div class="mb-3 p-2 rounded" style="background:#fff;border:1px solid #dfe1e5;">
        <div class="small text-muted mb-1"><i class="bi bi-eye me-1"></i> Pratinjau Google Search (SERP)</div>
        <div style="color:#1a0dab;font-size:1rem;font-weight:500;">${escHtml_(res.judul_seo || $("#judul").val())}</div>
        <div style="color:#006621;font-size:.8rem;">almukarromahmosq.github.io › berita › ${escHtml_(res.slug || "slug-berita")}</div>
        <div style="color:#4d5156;font-size:.85rem;">${escHtml_(res.meta_description || "")}</div>
      </div>

      <div class="mb-2 small"><strong>Saran Judul SEO:</strong> ${escHtml_(res.judul_seo || "-")}
        <button type="button" class="btn btn-xs btn-outline-primary py-0 px-1 ms-1" id="btnApplyJudulSeo">Pakai</button>
      </div>
      <div class="mb-2 small"><strong>URL Slug:</strong> <code>${escHtml_(res.slug || "-")}</code></div>
      <div class="mb-2 small"><strong>Meta Description:</strong> ${escHtml_(res.meta_description || "-")}</div>
      <div class="mb-2 small"><strong>Tag Disarankan:</strong> ${escHtml_((res.tags || []).join(", "))}</div>
      <div class="mb-2 small"><strong>Alt Text Thumbnail:</strong> ${escHtml_(res.alt_text || "-")}</div>

      <div class="mb-2 small">
        <strong>Catatan Kurasi & Revisi:</strong>
        <ul class="mb-0 mt-1">${revisiHtml || "<li>Sudah baik.</li>"}</ul>
      </div>

      ${res.caption_wa ? `
      <div class="mt-3 p-2 rounded bg-light border small">
        <strong>Caption WhatsApp Siap Sebar:</strong>
        <div class="mt-1" style="white-space:pre-line;">${escHtml_(res.caption_wa)}</div>
      </div>` : ""}
    </div>
  `;

  $("#seoAiResult").html(html).show();

  $("#btnApplyJudulSeo").off("click").on("click", function () {
    if (res.judul_seo) {
      $("#judul").val(res.judul_seo);
      updateLocalSeoChecklist_();
      r("Judul SEO diterapkan!");
    }
  });
}

function w(t) {
  var i = t && t.id;
  o = null;

  s("getKategoriList").then(function (e) {
    var n = document.getElementById("kategori");
    (e || []).forEach(function (a) {
      var l = document.createElement("option");
      l.value = a.nama;
      l.textContent = a.nama;
      n.appendChild(l);
    });
    o && o.kategori && (n.value = o.kategori);
  }).catch(function () {});

  if (i) {
    b("Memuat data...");
    s("getBeritaById", { id: t.id, token: m() }).then(function (e) {
      d();
      o = e;
      document.getElementById("beritaId").value = e.id || "";
      document.getElementById("judul").value = e.judul || "";
      document.getElementById("kategori").value = e.kategori || "";
      document.getElementById("status").value = e.status || "published";
      e.thumbnail && (document.getElementById("thumbnailPreview").innerHTML = '<img src="' + e.thumbnail + '" style="max-width:200px;border-radius:8px">');
      $("#konten").summernote("code", e.konten || "");
      document.getElementById("btnSaveBerita").innerHTML = '<i class="bi bi-save me-2"></i>Update Berita';
      updateLocalSeoChecklist_();
    }).catch(function (e) {
      d();
      r("Gagal memuat: " + e.message, "error");
    });
  }

  $("#konten").summernote({
    height: 420,
    placeholder: "Tulis konten berita di sini...",
    tabsize: 2,
    dialogsInBody: true,
    fontNames: [
      "Inter", "Arial", "Arial Black", "Comic Sans MS", "Courier New",
      "Georgia", "Helvetica", "Impact", "Tahoma", "Times New Roman",
      "Trebuchet MS", "Verdana", "Amiri", "Noto Sans Arabic"
    ],
    fontNamesIgnoreCheck: ["Inter", "Amiri", "Noto Sans Arabic"],
    fontSizes: ["10", "12", "14", "16", "18", "20", "24", "28", "32", "36"],
    toolbar: [
      ["style", ["style"]],
      ["fontname", ["fontname"]],
      ["fontsize", ["fontsize"]],
      ["color", ["color"]],
      ["font", ["bold", "italic", "underline", "strikethrough", "superscript", "subscript", "clear"]],
      ["para", ["ul", "ol", "paragraph", "height"]],
      ["table", ["table"]],
      ["insert", ["link", "picture", "video", "hr"]],
      ["history", ["undo", "redo"]],
      ["view", ["fullscreen", "codeview", "help"]]
    ],
    callbacks: {
      onInit: function () {
        setTimeout(fixSummernoteBootstrap5_, 50);
      },
      onImageUpload: function (e) {
        k(e[0]);
      },
      onChange: function () {
        updateLocalSeoChecklist_();
      }
    },
    codemirror: { mode: "text/html", htmlMode: true, lineNumbers: true, theme: "monokai" }
  });

  $("#judul, #focusKeyphrase").on("input", updateLocalSeoChecklist_);

  $("#btnAnalyzeSeo").on("click", function () {
    var judul = $("#judul").val().trim();
    var konten = $("#konten").summernote("code");
    var jenis = $("#jenisTulisan").val();
    var keyphrase = $("#focusKeyphrase").val().trim();

    if (!judul || !konten || konten === "<p><br></p>") {
      r("Isi judul dan konten terlebih dahulu sebelum analisis SEO.", "warning");
      return;
    }

    b("Menganalisis SEO & kurasi dengan Gemini AI...");
    s("analyzeSeoWithGemini", {}, {
      judul: judul,
      konten: konten,
      jenis_tulisan: jenis,
      focus_keyphrase: keyphrase,
      token: m()
    }).then(function (res) {
      d();
      renderAiSeoResult_(res);
      r("Analisis SEO & kurasi selesai!");
    }).catch(function (err) {
      d();
      r("Gagal analisis SEO: " + err.message, "error");
    });
  });

  $("#thumbnailFile").on("change", function () {
    var e = this.files[0];
    if (e) {
      var n = new FileReader();
      n.onload = function (a) {
        $("#thumbnailPreview").html('<img src="' + a.target.result + '" style="max-width:200px;border-radius:8px">');
      };
      n.readAsDataURL(e);
    }
  });

  $("#formBerita").on("submit", function (e) {
    e.preventDefault();
    var n = $("#judul").val().trim(), a = $("#konten").summernote("code");
    if (!n || !a || a === "<p><br></p>") {
      r("Judul dan konten wajib diisi!", "warning");
      return;
    }
    b("Menyimpan berita...");
    var l = document.getElementById("thumbnailFile").files[0];
    if (l) {
      var c = new FileReader();
      c.onload = function (p) {
        var v = p.target.result.split(",")[1];
        s("uploadImage", {}, { base64Data: v, filename: l.name, mimeType: l.type, token: m() })
          .then(function (u) { f(u.url || u); })
          .catch(function (u) { d(); r("Gagal upload gambar: " + u.message, "error"); });
      };
      c.readAsDataURL(l);
    } else {
      f(o && o.thumbnail ? o.thumbnail : "");
    }
  });
}

function f(t) {
  var i = g(), e = {
    id: $("#beritaId").val(),
    judul: $("#judul").val().trim(),
    kategori: $("#kategori").val(),
    konten: $("#konten").summernote("code"),
    status: $("#status").val(),
    thumbnail: t,
    created_by: i ? i.username : "admin",
    token: m()
  };
  s("saveBerita", {}, e).then(function () {
    d();
    r(e.id ? "Berita berhasil diupdate!" : "Berita berhasil disimpan!");
    setTimeout(function () { navigate("/admin/berita"); }, 1500);
  }).catch(function (n) {
    d();
    r("Gagal: " + n.message, "error");
  });
}

function k(t) {
  var i = new FileReader();
  i.onload = function (e) {
    var n = e.target.result.split(",")[1];
    s("uploadImage", {}, { base64Data: n, filename: t.name, mimeType: t.type, token: m() })
      .then(function (a) { $("#konten").summernote("insertImage", a.url || a); })
      .catch(function (a) { r("Gagal upload gambar: " + a.message, "error"); });
  };
  i.readAsDataURL(t);
}

function x() {
  if ($("#konten").length && $("#konten").summernote) try { $("#konten").summernote("destroy"); } catch {}
}

export{x as destroy, w as init, h as pageTitle, B as render};
