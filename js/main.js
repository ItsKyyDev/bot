const DATA_URL = 'data/bots.json';

const projectGrid = document.querySelector('#projectGrid');
const searchInput = document.querySelector('#searchInput');
const sortSelect = document.querySelector('#sortSelect');
const filterList = document.querySelector('#filterList');
const emptyState = document.querySelector('#emptyState');
const collectionCount = document.querySelector('#collectionCount');

let allBots = [];
let activeFilter = 'all';

const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

function setYear() {
  const year = document.querySelector('#currentYear');
  if (year) year.textContent = new Date().getFullYear();
}

function updateStats(bots) {
  const total = document.querySelector('#totalBots');
  const platforms = document.querySelector('#totalPlatforms');
  const active = document.querySelector('#activeBots');
  if (total) total.textContent = bots.length;
  if (platforms) platforms.textContent = new Set(bots.map(bot => bot.platform)).size;
  if (active) active.textContent = bots.filter(bot => String(bot.status).toLowerCase() === 'active').length;
}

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

function createCard(bot) {
  const name = escapeHTML(bot.name);
  const summary = escapeHTML(bot.summary || bot.description || 'Deskripsi belum tersedia.');
  const platform = escapeHTML(bot.platform || 'Lainnya');
  const category = escapeHTML(bot.category || 'Proyek');
  const status = escapeHTML(statusLabel(bot.status || 'Archived'));
  const icon = escapeHTML(bot.icon || '✳');
  const accent = escapeHTML(bot.accent || 'purple');
  const id = encodeURIComponent(bot.id);

  return `
    <article class="project-card" data-project="${id}">
      <a class="project-card-link" href="bot.html?id=${id}" aria-label="Lihat detail ${name}">
        <div class="project-cover cover-${accent}">
          <span class="cover-orbit cover-orbit-one"></span><span class="cover-orbit cover-orbit-two"></span>
          <span class="project-symbol">${icon}</span>
          <span class="cover-platform">${platform}</span>
          <span class="cover-arrow" aria-hidden="true">↗</span>
        </div>
        <div class="project-card-body">
          <div class="project-card-meta"><span>${category}</span><span class="status-pill ${statusClass(bot.status || '')}"><i></i>${status}</span></div>
          <h3>${name}</h3>
          <p>${summary}</p>
          <div class="project-card-footer"><span class="platform-label">${platform}</span><span class="view-details">Lihat detail <b>→</b></span></div>
        </div>
      </a>
    </article>`;
}

function getVisibleBots() {
  const query = (searchInput?.value || '').trim().toLowerCase();
  let result = allBots.filter(bot => {
    const matchesPlatform = activeFilter === 'all' ||
      (activeFilter === 'Other' ? !['whatsapp', 'discord', 'telegram'].includes(String(bot.platform).toLowerCase()) : String(bot.platform).toLowerCase() === activeFilter.toLowerCase());
    const searchable = [bot.name, bot.platform, bot.category, bot.description, bot.summary, ...(bot.stack || [])].join(' ').toLowerCase();
    return matchesPlatform && searchable.includes(query);
  });

  const sort = sortSelect?.value || 'newest';
  result.sort((a, b) => {
    if (sort === 'az') return a.name.localeCompare(b.name, 'id');
    if (sort === 'za') return b.name.localeCompare(a.name, 'id');
    const dateA = new Date(a.createdAt || '2000-01-01').getTime();
    const dateB = new Date(b.createdAt || '2000-01-01').getTime();
    return sort === 'oldest' ? dateA - dateB : dateB - dateA;
  });
  return result;
}

function renderProjects() {
  if (!projectGrid) return;
  const visibleBots = getVisibleBots();
  projectGrid.innerHTML = visibleBots.map(createCard).join('');
  emptyState?.classList.toggle('hidden', visibleBots.length !== 0);
  projectGrid.classList.toggle('hidden', visibleBots.length === 0);
  if (collectionCount) collectionCount.textContent = `${visibleBots.length} bot ditemukan`;
}

function setActiveFilter(button) {
  filterList?.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter || 'all';
  renderProjects();
}

async function loadProjects() {
  if (!projectGrid) return;
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Format data/bots.json harus berupa array.');
    allBots = data;
    updateStats(allBots);
    renderProjects();
  } catch (error) {
    projectGrid.innerHTML = `<div class="load-error"><strong>Gagal memuat daftar bot.</strong><p>Pastikan website dibuka melalui VS Code Live Server, lalu periksa file <code>data/bots.json</code>.</p><small>${escapeHTML(error.message)}</small></div>`;
    if (collectionCount) collectionCount.textContent = 'Daftar bot tidak dapat dimuat';
  }
}

if (filterList) {
  filterList.addEventListener('click', event => {
    const button = event.target.closest('.filter-button');
    if (button) setActiveFilter(button);
  });
}
searchInput?.addEventListener('input', renderProjects);
sortSelect?.addEventListener('change', renderProjects);
document.querySelector('#resetFilters')?.addEventListener('click', () => {
  if (searchInput) searchInput.value = '';
  if (sortSelect) sortSelect.value = 'newest';
  const allButton = filterList?.querySelector('[data-filter="all"]');
  if (allButton) setActiveFilter(allButton);
  else renderProjects();
});

document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput?.focus();
  }
  if (event.key === 'Escape') searchInput?.blur();
});

const mobileMenuBtn = document.querySelector('#mobileMenuBtn');
mobileMenuBtn?.addEventListener('click', () => {
  const nav = document.querySelector('.main-nav');
  const isOpen = nav?.classList.toggle('nav-open');
  mobileMenuBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

setYear();
loadProjects();
