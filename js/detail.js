const detailRoot = document.querySelector('#detailContent');
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

function statusClass(status = '') {
  const normalized = status.toLowerCase();
  if (normalized === 'active') return 'status-active';
  if (normalized === 'development') return 'status-development';
  return 'status-archived';
}

function statusLabel(status = '') {
  const labels = {
    active: 'Aktif',
    development: 'Dalam Pengembangan',
    archived: 'Diarsipkan'
  };
  return labels[String(status).toLowerCase()] || 'Diarsipkan';
}

function externalLink(url, label) {
  if (!url) return '';
  return `<a class="outline-button" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}


function renderGallery(images = []) {
  const validImages = images.filter(item => item && item.src);
  if (!validImages.length) return '';

  const cards = validImages.map((item, index) => `
    <button class="gallery-item" type="button"
      data-gallery-src="${escapeHTML(item.src)}"
      data-gallery-caption="${escapeHTML(item.caption || `Dokumentasi ${index + 1}`)}"
      aria-label="Perbesar ${escapeHTML(item.caption || `foto ${index + 1}`)}">
      <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.caption || `Dokumentasi ${index + 1}`)}" loading="lazy">
      <span class="gallery-zoom" aria-hidden="true">⌕</span>
      <span class="gallery-caption">${escapeHTML(item.caption || `Dokumentasi ${index + 1}`)}</span>
    </button>`).join('');

  return `
    <section class="gallery-section" id="projectGallery">
      <div class="gallery-heading">
        <div><div class="panel-kicker">DOKUMENTASI PROYEK</div><h2>Galeri Bot</h2></div>
        <span class="gallery-count">${validImages.length} foto</span>
      </div>
      <div class="gallery-grid">${cards}</div>
    </section>`;
  setupGallery();
}

function setupGallery() {
  const gallery = document.querySelector('#projectGallery');
  if (!gallery) return;

  const cards = [...gallery.querySelectorAll('.gallery-item')];
  cards.forEach(card => {
    const img = card.querySelector('img');
    img.addEventListener('error', () => {
      card.remove();
      if (!gallery.querySelector('.gallery-item')) gallery.remove();
      else {
        const count = gallery.querySelectorAll('.gallery-item').length;
        const label = gallery.querySelector('.gallery-count');
        if (label) label.textContent = `${count} foto`;
      }
    }, { once: true });

    card.addEventListener('click', () => openLightbox(
      card.dataset.gallerySrc,
      card.dataset.galleryCaption
    ));
  });
}

function openLightbox(src, caption) {
  let lightbox = document.querySelector('#imageLightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'imageLightbox';
    lightbox.className = 'image-lightbox';
    lightbox.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Tutup">×</button>
      <figure class="lightbox-figure">
        <img class="lightbox-image" alt="">
        <figcaption class="lightbox-caption"></figcaption>
      </figure>`;
    document.body.appendChild(lightbox);

    lightbox.addEventListener('click', event => {
      if (event.target === lightbox || event.target.closest('.lightbox-close')) {
        closeLightbox();
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeLightbox();
    });
  }

  lightbox.querySelector('.lightbox-image').src = src;
  lightbox.querySelector('.lightbox-image').alt = caption || 'Foto proyek';
  lightbox.querySelector('.lightbox-caption').textContent = caption || '';
  lightbox.classList.add('is-open');
  document.body.classList.add('lightbox-open');
}

function closeLightbox() {
  const lightbox = document.querySelector('#imageLightbox');
  if (lightbox) lightbox.classList.remove('is-open');
  document.body.classList.remove('lightbox-open');
}

function renderDetail(bot) {
  const features = (bot.features || []).map(feature => `<li><span class="check-icon">✓</span>${escapeHTML(feature)}</li>`).join('');
  const stack = (bot.stack || []).map(item => `<span class="stack-chip">${escapeHTML(item)}</span>`).join('');
  const commands = (bot.commands || []).map(item => `
    <div class="command-row"><code>${escapeHTML(item.command)}</code><span>${escapeHTML(item.description)}</span></div>`).join('');
  const links = `${externalLink(bot.github, 'Lihat source code')}${externalLink(bot.demo, 'Buka demo')}`;

  document.title = `${bot.name} — BotVault`;
  detailRoot.innerHTML = `
    <section class="detail-hero">
      <div class="detail-cover cover-${escapeHTML(bot.accent || 'purple')}">
        <span class="cover-orbit cover-orbit-one"></span><span class="cover-orbit cover-orbit-two"></span>
        <span class="detail-symbol">${escapeHTML(bot.icon || '✳')}</span>
        <span class="detail-cover-label">ARSIP PROYEK / ${escapeHTML(bot.platform || 'LAINNYA')}</span>
      </div>
      <div class="detail-heading">
        <div class="detail-meta"><span>${escapeHTML(bot.category || 'Proyek')}</span><span class="status-pill ${statusClass(bot.status || '')}"><i></i>${escapeHTML(statusLabel(bot.status || 'Archived'))}</span></div>
        <h1>${escapeHTML(bot.name)}</h1>
        <p>${escapeHTML(bot.summary || bot.description || '')}</p>
        <div class="detail-actions">${links || '<span class="muted-note">Tautan proyek belum ditambahkan.</span>'}</div>
      </div>
    </section>
    ${renderGallery(bot.images || [])}
    <section class="detail-content-grid">
      <div class="detail-main-column">
        <article class="content-panel"><div class="panel-kicker">01 / RINGKASAN</div><h2>Tentang proyek ini</h2><p>${escapeHTML(bot.description || 'Deskripsi belum tersedia.')}</p></article>
        <article class="content-panel"><div class="panel-kicker">02 / FITUR</div><h2>Fitur yang tersedia</h2><ul class="feature-list">${features || '<li>Fitur belum didokumentasikan.</li>'}</ul></article>
        ${commands ? `<article class="content-panel"><div class="panel-kicker">03 / PERINTAH</div><h2>Daftar command</h2><div class="command-list">${commands}</div></article>` : ''}
      </div>
      <aside class="detail-side-column">
        <article class="content-panel"><div class="panel-kicker">INFORMASI PROYEK</div><div class="info-row"><span>Platform</span><strong>${escapeHTML(bot.platform || 'Lainnya')}</strong></div><div class="info-row"><span>Bahasa pemrograman</span><strong>${escapeHTML(bot.language || 'Belum ditentukan')}</strong></div><div class="info-row"><span>Tanggal dibuat</span><strong>${bot.createdAt ? new Date(`${bot.createdAt}T00:00:00`).toLocaleDateString('id-ID', {day:'numeric',month:'short',year:'numeric'}) : 'Belum ditentukan'}</strong></div><div class="info-row"><span>Status</span><strong>${escapeHTML(statusLabel(bot.status || 'Archived'))}</strong></div></article>
        <article class="content-panel"><div class="panel-kicker">TEKNOLOGI YANG DIGUNAKAN</div><div class="stack-list">${stack || '<span class="muted-note">Informasi teknologi belum tersedia.</span>'}</div></article>
        ${bot.notes ? `<article class="note-panel"><span>✳ CATATAN</span><p>${escapeHTML(bot.notes)}</p></article>` : ''}
      </aside>
    </section>`;
  setupGallery();
}

async function init() {
  const id = new URLSearchParams(window.location.search).get('id');
  if (!id) {
    detailRoot.innerHTML = '<div class="not-found"><h2>Bot belum dipilih.</h2><p>Pilih salah satu bot dari halaman koleksi.</p><a class="primary-button" href="index.html#collection">Kembali ke koleksi →</a></div>';
    return;
  }
  try {
    const response = await fetch('data/bots.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bots = await response.json();
    const bot = bots.find(item => item.id === id);
    if (!bot) {
      detailRoot.innerHTML = '<div class="not-found"><h2>Bot tidak ditemukan.</h2><p>Data bot tersebut tidak ada di dalam arsip.</p><a class="primary-button" href="index.html#collection">Kembali ke koleksi →</a></div>';
      return;
    }
    renderDetail(bot);
  } catch (error) {
    detailRoot.innerHTML = '<div class="load-error"><strong>Gagal memuat detail bot.</strong><p>Pastikan website dibuka melalui VS Code Live Server dan file data/bots.json tersedia.</p></div>';
  }
}

const year = document.querySelector('#currentYear');
if (year) year.textContent = new Date().getFullYear();
init();
