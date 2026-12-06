


const supportedLanguages = ['en', 'kk', 'ru'];
const fallbackLanguage = 'en';
const languageKey = 'ayaulym-portfolio-language';
const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('#site-navigation');
const header = document.querySelector('[data-header]');
const languageButtons = document.querySelectorAll('[data-language]');
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const translatableElements = document.querySelectorAll('[data-i18n]');
const filterButtons = document.querySelectorAll('[data-filter]');
const achievementGrid = document.querySelector('[data-achievement-grid]');
const albumGrid = document.querySelector('[data-album-grid]');
const projectGrid = document.querySelector('[data-project-grid]');
const mediaGrid = document.querySelector('[data-media-grid]');
const mediaToolbar = document.querySelector('[data-media-toolbar]');
const mediaFiltersWrap = document.querySelector('[data-media-filters]');
const mediaSearch = document.querySelector('[data-media-search]');
const mediaClear = document.querySelector('[data-media-clear]');
const mediaCount = document.querySelector('[data-media-count]');
const mediaEmpty = document.querySelector('[data-media-empty]');
const mediaToggle = document.querySelector('[data-media-toggle]');
const mediaLess = document.querySelector('[data-media-less]');
const featuredGrid = document.querySelector('[data-featured-grid]');
const futureThemes = document.querySelector('[data-future-themes]');
const galleryDialog = document.querySelector('[data-gallery-dialog]');
const galleryImage = document.querySelector('[data-gallery-image]');
const galleryCaption = document.querySelector('[data-gallery-caption]');
const galleryCounter = document.querySelector('[data-gallery-counter]');
const galleryTitle = document.querySelector('[data-gallery-title]');
const galleryClose = document.querySelector('[data-gallery-close]');
const galleryPrev = document.querySelector('[data-gallery-prev]');
const galleryNext = document.querySelector('[data-gallery-next]');
const mediaDialog = document.querySelector('[data-media-dialog]');
const mediaDialogArtwork = document.querySelector('[data-media-dialog-artwork]');
const mediaDialogTitle = document.querySelector('[data-media-dialog-title]');
const mediaDialogMeta = document.querySelector('[data-media-dialog-meta]');
const mediaDialogDesc = document.querySelector('[data-media-dialog-desc]');
const mediaDialogLink = document.querySelector('[data-media-dialog-link]');
const mediaDialogClose = document.querySelector('[data-media-close]');
const progressBar = document.querySelector('[data-progress-bar]');
const progressWrap = document.querySelector('[data-progress]');
const backToTop = document.querySelector('[data-back-to-top]');
const paletteToggle = document.querySelector('[data-palette-toggle]');
const paletteToggleText = document.querySelector('[data-palette-toggle-text]');
const heroImage = document.querySelector('[data-hero-image]');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const currentYear = document.querySelector('[data-current-year]');
const mobileNavigationQuery = window.matchMedia('(max-width: 1180px)');

let currentLanguage = fallbackLanguage;
let activeAlbum = null;
let activePhotoIndex = 0;
let activeMediaFilter = 'all';
let activeMediaItem = null;
let activeMediaQuery = '';
const MEDIA_STEP = 10;
const INITIAL_MEDIA = 10;
let mediaShown = INITIAL_MEDIA;

const editorialPhotos = {
  "university-event": {"src": "./assets/editorial/university-event.webp", "w": 937, "h": 1250, "altKey": "photos.university-eventAlt", "captionKey": "photos.university-eventCaption"},
  "turkistan-dinner": {"src": "./assets/editorial/turkistan-dinner.webp", "w": 937, "h": 1250, "altKey": "photos.turkistan-dinnerAlt", "captionKey": "photos.turkistan-dinnerCaption"},
  "school-studio": {"src": "./assets/editorial/school-studio.webp", "w": 1000, "h": 750, "altKey": "photos.school-studioAlt", "captionKey": "photos.school-studioCaption"},
  "graduation-stage": {"src": "./assets/editorial/graduation-stage.webp", "w": 703, "h": 1250, "altKey": "photos.graduation-stageAlt", "captionKey": "photos.graduation-stageCaption"},
  "volunteer-ceremony": {"src": "./assets/editorial/volunteer-ceremony.webp", "w": 937, "h": 1250, "altKey": "photos.volunteer-ceremonyAlt", "captionKey": "photos.volunteer-ceremonyCaption"},

  'graduation-2024': { src: './assets/editorial/graduation-2024.jpg', w: 960, h: 1280, altKey: 'photos.graduationAlt', captionKey: 'photos.graduationCaption' },
  'graduation-evening': { src: './assets/editorial/graduation-evening.jpg', w: 960, h: 1280, altKey: 'photos.eveningAlt', captionKey: 'photos.eveningCaption' },
  'school-friends': { src: './assets/editorial/school-friends.jpg', w: 960, h: 1280, altKey: 'photos.schoolFriendsAlt', captionKey: 'photos.schoolFriendsCaption' },
  'friendship-bracelets': { src: './assets/editorial/friendship-bracelets.jpg', w: 960, h: 1280, altKey: 'photos.braceletsAlt', captionKey: 'photos.braceletsCaption' },
  'turkistan-trip': { src: './assets/editorial/turkistan-trip.jpg', w: 960, h: 1280, altKey: 'photos.turkistanAlt', captionKey: 'photos.turkistanCaption' },
  'mountain-memories': { src: './assets/editorial/mountain-memories.jpg', w: 960, h: 1280, altKey: 'photos.mountainAlt', captionKey: 'photos.mountainCaption' },
  'university-friends': { src: './assets/editorial/university-friends.jpg', w: 960, h: 1280, altKey: 'photos.universityAlt', captionKey: 'photos.universityCaption' },
  'admissions-team': { src: './assets/editorial/admissions-team.jpg', w: 1280, h: 960, altKey: 'photos.admissionsAlt', captionKey: 'photos.admissionsCaption' }
};

const albums = [
  { id: 'graduation', cover: 'graduation-2024', photos: ['graduation-2024', 'graduation-stage', 'graduation-evening', 'mountain-memories'] },
  { id: 'school', cover: 'school-friends', photos: ['school-friends', 'school-studio', 'friendship-bracelets'] },
  { id: 'adventures', cover: 'turkistan-trip', photos: ['turkistan-trip', 'turkistan-dinner'] },
  { id: 'university', cover: 'university-friends', photos: ['university-friends', 'university-event'] },
  { id: 'volunteering', cover: 'admissions-team', photos: ['admissions-team', 'volunteer-ceremony'] }
];

const achievementData = [
  { key: 'academic1', cat: 'academic', level: 'distinction', featured: 'featured1' },
  { key: 'academic2', cat: 'academic', level: 'honours' },
  { key: 'academic3', cat: 'academic', level: 'firstPlace', featured: 'featured3' },
  { key: 'academic4', cat: 'academic', level: 'firstPlace', featured: 'featured3' },
  { key: 'academic5', cat: 'academic', level: 'diploma3', featured: 'featured3' },
  { key: 'academic6', cat: 'academic', level: 'diploma1', featured: 'featured3' },
  { key: 'academic7', cat: 'academic', level: 'diploma2', featured: 'featured3' },
  { key: 'academic8', cat: 'academic', level: 'diploma2', featured: 'featured3' },
  { key: 'dance1', cat: 'dance', level: 'grandPrix', featured: 'featured2' },
  { key: 'dance2', cat: 'dance', level: 'grandPrix', featured: 'featured2' },
  { key: 'dance3', cat: 'dance', level: 'grandPrix', featured: 'featured2' },
  { key: 'dance4', cat: 'dance', level: 'laureate1' },
  { key: 'dance5', cat: 'dance', level: 'diploma1' },
  { key: 'dance6', cat: 'dance', level: 'diplomaSpecial' },
  { key: 'dance7', cat: 'dance', level: 'laureate3' },
  { key: 'volunteering2', cat: 'volunteering', level: 'letter' },
  { key: 'other1', cat: 'other', level: 'firstPlace' },
  { key: 'other2', cat: 'other', level: 'firstPlace' },
  { key: 'other3', cat: 'other', level: 'participation' },
  { key: 'other4', cat: 'other', level: 'laureate3' },
  { key: 'dance8', cat: 'dance', level: 'laureate1' },
  { key: 'other5', cat: 'other', level: 'participation' },
  { key: 'other6', cat: 'other', level: 'participation' }
];

// Award photographs with previous targeted redactions; official grade records remain excluded.
const awardDetails = {volunteering2:1,dance4:2,dance1:3,dance3:4,dance6:5,dance2:6,dance8:7,dance7:8,dance5:9,academic3:10,academic4:11,academic5:12,academic6:13,academic8:14,academic7:15,other4:16,other2:17,other5:18,other1:19,other6:20,other3:21};
const awardScans = {academic1:'./assets/editorial/graduation-stage.webp',academic2:'./assets/award-details/school-covers.webp',...Object.fromEntries(Object.entries(awardDetails).map(([key,n])=>[key,`./assets/award-details/detail-${String(n).padStart(2,'0')}.webp`]))};
const scanPath = key => awardScans[key];
const awardDialog = document.querySelector('[data-award-dialog]');
let awardOpener;
function openAward(key, opener) {
  awardOpener = opener;
  const title = t(`awards.${key}Title`);
  awardDialog.querySelector('h3').textContent = title;
  const img = awardDialog.querySelector('img'); img.src = scanPath(key); img.alt = title;
  awardDialog.showModal(); document.body.classList.add('dialog-open');
  awardDialog.querySelector('button').focus();
}
awardDialog?.querySelector('button').addEventListener('click',()=>awardDialog.close());
awardDialog?.addEventListener('close',()=>{document.body.classList.remove('dialog-open'); awardOpener?.focus({preventScroll:true});});

const levelBadgeClass = {
  grandPrix: 'level-grand-prix', firstPlace: 'level-first', distinction: 'level-distinction',
  honours: 'level-distinction', untScore: 'level-distinction', diploma1: 'level-diploma', diploma2: 'level-diploma',
  diploma3: 'level-diploma', diplomaSpecial: 'level-diploma', laureate1: 'level-diploma',
  laureate3: 'level-diploma', volunteering: 'level-other', letter: 'level-other', participation: 'level-other'
};

const futureThemesData = [
  { icon: 'career', label: 'themeCareerLabel', text: 'themeCareerText' },
  { icon: 'travel', label: 'themeTravelLabel', text: 'themeTravelText' },
  { icon: 'finance', label: 'themeFinanceLabel', text: 'themeFinanceText' },
  { icon: 'business', label: 'themeBusinessLabel', text: 'themeBusinessText' },
  { icon: 'family', label: 'themeFamilyLabel', text: 'themeFamilyText' }
];

const themeIcons = {
  career: '<path d="M4 8h16v12H4z" /><path d="M9 8V5h6v3" /><path d="M4 13h16" />',
  travel: '<circle cx="12" cy="12" r="9" /><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5Z" />',
  finance: '<path d="M12 3v18" /><path d="M17 7.5c0-1.7-2.2-2.8-5-2.8s-5 1.1-5 2.8 2 2.5 5 3 5 1.3 5 3-2.2 2.8-5 2.8-5-1.1-5-2.8" />',
  business: '<path d="M3 20h18M6 20V9l6-5 6 5v11" /><path d="M10 20v-6h4v6" />',
  family: '<circle cx="8" cy="7" r="2.5" /><circle cx="16.5" cy="8.5" r="2" /><path d="M4 20v-3c0-2 1.8-3.5 4-3.5s4 1.5 4 3.5v3" /><path d="M13.5 20v-2.4c0-1.6 1.3-2.8 3-2.8s3 1.2 3 2.8V20" />'
};

function getSavedLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem(languageKey);
    return savedLanguage && supportedLanguages.includes(savedLanguage) ? savedLanguage : fallbackLanguage;
  } catch {
    return fallbackLanguage;
  }
}

function saveLanguage(language) {
  try {
    window.localStorage.setItem(languageKey, language);
  } catch {
    return;
  }
}

function getTranslation(language, key) {
  return key.split('.').reduce((value, part) => value?.[part], translations[language]);
}

function t(key) {
  return getTranslation(currentLanguage, key);
}

function fillTemplate(template, values) {
  return Object.entries(values).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), template);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function applyTranslation(language) {
  const dictionary = translations[language];
  if (!dictionary) return;
  currentLanguage = language;

  translatableElements.forEach((element) => {
    const key = element.dataset.i18n;
    const translatedText = getTranslation(language, key);
    if (typeof translatedText !== 'string') return;
    const attribute = element.dataset.i18nAttr;
    if (attribute) {
      element.setAttribute(attribute, translatedText);
    } else {
      element.innerHTML = translatedText;
    }
  });

  document.documentElement.lang = language;
  document.title = dictionary.meta.title;
  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  setMenuButtonLabel(menuToggle?.getAttribute('aria-expanded') === 'true');
  saveLanguage(language);
  renderDynamicContent();
  updateDisclosureLabels();
  refreshFacts();
}

function setMenuButtonLabel(isOpen) {
  if (!menuToggle) return;
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  const label = isOpen ? 'closeMenu' : 'openMenu';
  menuToggle.querySelector('.sr-only').textContent = translations[currentLanguage].navigation[label];
}

function syncNavigationAccessibility(isOpen) {
  if (!navigation) return;
  const isMobile = mobileNavigationQuery.matches;
  navigation.inert = isMobile && !isOpen;
  if (isMobile) {
    navigation.setAttribute('aria-hidden', String(!isOpen));
  } else {
    navigation.removeAttribute('aria-hidden');
  }
}

function closeNavigation(restoreFocus = false) {
  if (!menuToggle || !navigation) return;
  const wasOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMenuButtonLabel(false);
  navigation.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  syncNavigationAccessibility(false);
  if (restoreFocus && wasOpen && mobileNavigationQuery.matches) menuToggle.focus();
}

function toggleNavigation() {
  if (!menuToggle || !navigation) return;
  const nextIsOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
  setMenuButtonLabel(nextIsOpen);
  navigation.classList.toggle('is-open', nextIsOpen);
  document.body.classList.toggle('menu-open', nextIsOpen);
  syncNavigationAccessibility(nextIsOpen);
  if (!nextIsOpen && mobileNavigationQuery.matches) menuToggle.focus();
}

function renderAlbums() {
  if (!albumGrid) return;
  const albumLabels = t('albums.list');
  albumGrid.innerHTML = albums.map((album) => {
    const label = albumLabels.find((entry) => entry.id === album.id) || { title: album.id };
    const cover = editorialPhotos[album.cover];
    const coverAlt = t(cover.altKey);
    return `<article class="album-card reveal">
      <button type="button" class="album-open" data-album-open="${album.id}" aria-haspopup="dialog">
        <span class="album-cover"><img src="${cover.src}" width="${cover.w}" height="${cover.h}" loading="lazy" alt="${escapeHtml(coverAlt)}" /></span>
        <span class="album-meta">
          <span class="album-title">${escapeHtml(label.title)}</span>
          <span class="album-count">${escapeHtml(fillTemplate(t('extra.photoCount'), {n: album.photos.length}))}</span><span class="album-description">${escapeHtml(t(cover.captionKey))}</span>
          <span class="album-open-label">${escapeHtml(t('albums.openAlbum'))}</span>
        </span>
      </button>
    </article>`;
  }).join('');
  albumGrid.querySelectorAll('[data-album-open]').forEach((button) => button.addEventListener('click', () => openGallery(button.dataset.albumOpen)));
}

function openGallery(albumId) {
  const album = albums.find((entry) => entry.id === albumId);
  if (!album || !galleryDialog) return;
  activeAlbum = album;
  activePhotoIndex = 0;
  const albumLabels = t('albums.list');
  const label = albumLabels.find((entry) => entry.id === album.id) || { title: album.id };
  galleryTitle.textContent = label.title;
  updateGallerySlide();
  galleryDialog.showModal();
  document.body.classList.add('dialog-open');
  galleryClose?.focus();
}

function updateGallerySlide() {
  if (!activeAlbum || !galleryImage) return;
  const photoId = activeAlbum.photos[activePhotoIndex];
  const photo = editorialPhotos[photoId];
  galleryImage.src = photo.src;
  galleryImage.width = photo.w;
  galleryImage.height = photo.h;
  galleryImage.alt = t(photo.altKey);
  galleryCaption.textContent = t(photo.captionKey);
  galleryCounter.textContent = fillTemplate(t('albums.counter'), { n: activePhotoIndex + 1, total: activeAlbum.photos.length });
  const isFirst = activePhotoIndex === 0;
  const isLast = activePhotoIndex === activeAlbum.photos.length - 1;
  galleryPrev.disabled = isFirst;
  galleryNext.disabled = isLast;
}

function closeGallery() {
  if (!galleryDialog || !galleryDialog.open) return;
  galleryDialog.close();
  document.body.classList.remove('dialog-open');
  const trigger = albumGrid?.querySelector(`[data-album-open="${activeAlbum?.id}"]`);
  trigger?.focus();
}

function stepGallery(delta) {
  if (!activeAlbum) return;
  const next = activePhotoIndex + delta;
  if (next < 0 || next >= activeAlbum.photos.length) return;
  activePhotoIndex = next;
  updateGallerySlide();
}

function renderProjects() {
  if (!projectGrid) return;
  const items = t('projects.items');
  projectGrid.innerHTML = items.map((project, index) => {
    const tech = project.tech ? `<ul class="project-tech" aria-label="${escapeHtml(t('projects.techLabel'))}">${project.tech.map((name) => `<li>${escapeHtml(name)}</li>`).join('')}</ul>` : '';
    const badge = project.inDevelopment ? `<span class="project-badge" data-i18n="projects.inDevelopment">${escapeHtml(t('projects.inDevelopment'))}</span>` : '';
    const features = project.features ? `<p class="project-features">${escapeHtml(project.features)}</p>` : '';
    return `<article class="project-card reveal ${index % 2 ? 'reveal-delay' : ''}">
      <div class="project-card-top">
        <span class="project-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="m8 9 3 3-3 3M13 15h4" /></svg></span>
        <p class="project-card-category">${escapeHtml(project.category)}</p>
        ${badge}
      </div>
      <h3>${escapeHtml(project.name)}</h3>
      <p class="project-card-desc">${escapeHtml(project.desc)}</p>
      ${features}
      ${tech}
      <details class="project-details">
        <summary><span data-i18n="projects.detailsLabel">${escapeHtml(t('projects.detailsLabel'))}</span></summary>
        <p>${escapeHtml(project.detail || project.features || project.desc)}</p>
      </details>
      ${(project.links || project.repo) ? `<div class="project-links">${(project.links || [{url:project.repo,label:t('projects.sourceCode')}]).map(link=>`<a class="project-card-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`).join('')}</div>` : ''}
      ${project.status ? `<p class="project-status">${escapeHtml(project.status)}</p>` : ''}
    </article>`;
  }).join('');
}

function renderMediaFilters() {
  if (!mediaFiltersWrap) return;
  const cats = t('media.cats');
  mediaFiltersWrap.innerHTML = ['all', 'books', 'movies', 'anime', 'animation', 'manga']
    .map((cat) => `<button type="button" class="filter-button ${cat === activeMediaFilter ? 'is-active' : ''}" data-media-filter="${cat}" aria-pressed="${cat === activeMediaFilter}">${escapeHtml(cat === 'all' ? t('media.all') : cats[cat])}</button>`)
    .join('');
  mediaFiltersWrap.querySelectorAll('[data-media-filter]').forEach((button) => button.addEventListener('click', () => {
    activeMediaFilter = button.dataset.mediaFilter;
    mediaShown = INITIAL_MEDIA;
    renderMediaFilters();
    renderMedia();
    mediaFiltersWrap.querySelector(`[data-media-filter="${activeMediaFilter}"]`)?.focus({preventScroll:true});
  }));
}

function visibleMediaItems() {
  const items = t('media.items');
  const query = activeMediaQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCat = activeMediaFilter === 'all' || item.cat === activeMediaFilter;
    const matchesQuery = !query || supportedLanguages.some(lang => { const entry = translations[lang].media.items.find(candidate => candidate.id === item.id); return entry && `${entry.title} ${entry.creator || ''}`.toLowerCase().includes(query); });
    return matchesCat && matchesQuery;
  });
}

const coverMotifs = {
  books:'<path d="M12 7C8 4 4 4 2 5v14c3-1 7-1 10 2 3-3 7-3 10-2V5c-2-1-6-1-10 2Zm0 0v14"/>',
  movies:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4m-11-6 5 3-5 3z"/>',
  anime:'<path d="M12 2 15 9l7 3-7 3-3 7-3-7-7-3 7-3 3-7Z"/><path d="m4 3 2 3m12 12 2 3m0-18-2 3M4 21l2-3"/>',
  animation:'<path d="M12 3C7 3 3 7 3 12s4 9 9 9c1.5 0 2-1.1 2-2.2 0-1.3-.9-1.5-.9-2.5 0-1.2 1-1.6 2.3-1.6H18c2 0 3-1.3 3-3.1C21 6.8 17 3 12 3Z"/><circle cx="7" cy="10" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/>',
  manga:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v18M3 11h9m0 4h9M15 7h3M6 16h3"/>'
};
function coverMarkup(item) {
  const image = window.portfolioArtwork?.media?.[item.id];
  return `${image ? `<img class="real-poster" src="${escapeHtml(image)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="cover-category">${escapeHtml(t('media.cats')[item.cat])}</span><svg class="cover-motif" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${coverMotifs[item.cat]}</svg><span class="artwork-title">${escapeHtml(item.title)}</span>`;
}
function mediaCardMarkup(item) {
  return `<button type="button" class="media-card reveal" data-media-item="${item.id}" aria-haspopup="dialog">
    <span class="media-artwork artwork-${item.cat}" aria-hidden="true">${coverMarkup(item)}</span>
    <span class="media-card-title">${escapeHtml(item.title)}</span>
    ${item.creator ? `<span class="media-card-creator">${escapeHtml(item.creator)}</span>` : ''}
    <span class="media-card-genre">${escapeHtml(item.genre)}</span>
  </button>`;
}

function renderMedia() {
  if (!mediaGrid || !mediaToolbar) return;
  mediaToolbar.hidden = false;
  const items = t('media.items');
  const filtered = visibleMediaItems();
  const shown = filtered.slice(0, mediaShown);
  mediaGrid.innerHTML = shown.map(mediaCardMarkup).join('');
  mediaGrid.querySelectorAll('[data-media-item]').forEach((card) => card.addEventListener('click', () => openMediaDialog(card.dataset.mediaItem)));
  observeRevealElements();
  mediaCount.textContent = fillTemplate(t('media.resultsTemplate'), { shown: shown.length, total: filtered.length });
  mediaEmpty.hidden = filtered.length > 0;
  mediaToggle.hidden = shown.length >= filtered.length;
  mediaToggle.textContent = t('media.showMore');
  mediaToggle.setAttribute('aria-expanded', String(shown.length > INITIAL_MEDIA));
  if (mediaLess) mediaLess.hidden = shown.length <= INITIAL_MEDIA;
}

function openMediaDialog(itemId) {
  const item = t('media.items').find((entry) => entry.id === itemId);
  if (!item || !mediaDialog) return;
  activeMediaItem=itemId;
  mediaDialogArtwork.innerHTML = coverMarkup(item);
  mediaDialogArtwork.className = `media-dialog-artwork artwork-${item.cat}`;
  mediaDialogTitle.textContent = item.title;
  mediaDialogDesc.textContent = item.desc;
  const cats = t('media.cats');
  mediaDialogMeta.innerHTML = [
    item.creator ? `<div><dt>${escapeHtml(t('media.creatorLabel'))}</dt><dd>${escapeHtml(item.creator)}</dd></div>` : '',
    `<div><dt>${escapeHtml(t('media.genreLabel'))}</dt><dd>${escapeHtml(item.genre)}</dd></div>`,
    `<div><dt>${escapeHtml(t('media.categoryLabel'))}</dt><dd>${escapeHtml(cats[item.cat])}</dd></div>`
  ].join('');
  const original = translations.en.media.items.find(entry => entry.id === item.id);
  const searchTitle = item.id.startsWith('fanfic-') ? translations.ru.media.items.find(entry => entry.id === item.id).title + ' фанфик' : `${original.title} ${original.creator || ''} ${item.cat === 'movies' ? 'film or series' : item.cat === 'books' ? 'book' : item.cat}`;
  mediaDialogLink.hidden = false;
  mediaDialogLink.href = `https://www.google.com/search?q=${encodeURIComponent(searchTitle)}`;
  mediaDialogLink.setAttribute('aria-label', `${t('extra.findWork')} — ${item.title}`);
  mediaDialogLink.title = t('extra.searchNote');
  mediaDialog.showModal();
  document.body.classList.add('dialog-open');
  mediaDialogClose?.focus();
}

function closeMediaDialog() {
  if (!mediaDialog || !mediaDialog.open) return;
  mediaDialog.close();
  document.body.classList.remove('dialog-open');
  mediaGrid.querySelector(`[data-media-item="${activeMediaItem}"]`)?.focus({preventScroll:true});
}

function renderAchievements() {
  if (!achievementGrid || !featuredGrid) return;
  featuredGrid.innerHTML = ['featured1', 'featured2', 'featured3'].map((featured, index) => `<article class="featured-card reveal ${index ? `reveal-delay${index === 1 ? '' : '-2'}` : ''}">
    <span class="featured-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0Z" /><path d="M7 6H4a3 3 0 0 0 3 5M17 6h3a3 3 0 0 1-3 5" /></svg></span>
    <h3>${escapeHtml(t(`achievements.${featured}Title`))}</h3>
    <p>${escapeHtml(t(`achievements.${featured}Text`))}</p><button type="button" class="featured-action" data-featured-filter="${featured === 'featured2' ? 'dance' : 'academic'}">${escapeHtml(t('extra.viewAwards'))} ↘</button>
  </article>`).join('');

  achievementGrid.innerHTML = achievementData.map((entry, index) => {
    const year = t(`awards.${entry.key}Year`);
    const title = t(`awards.${entry.key}Title`);
    const level = t(`levels.${entry.level}`);
    return `<details class="achievement-card reveal ${index % 2 ? 'reveal-delay' : ''}" data-achievement-card data-category="${entry.cat}">
      <summary>
        ${awardScans[entry.key] ? `<img class="award-thumbnail" src="${scanPath(entry.key)}" alt="${escapeHtml(title)}" loading="lazy">` : ''}
        <span class="achievement-top"><span class="achievement-year">${escapeHtml(year)}</span><span class="level-badge ${levelBadgeClass[entry.level]}">${escapeHtml(level)}</span></span>
        <span class="achievement-title">${escapeHtml(title)}</span>
        <span class="summary-toggle">${escapeHtml(t('achievements.details'))}</span>
      </summary>
      <div class="achievement-detail"><dl class="award-metadata"><div><dt>${escapeHtml(t('extra.awardYear'))}</dt><dd>${escapeHtml(year)}</dd></div><div><dt>${escapeHtml(t('extra.awardType'))}</dt><dd>${escapeHtml(t('achievements.'+entry.cat))}</dd></div><div><dt>${escapeHtml(t('extra.awardLevel'))}</dt><dd>${escapeHtml(level)}</dd></div></dl>${entry.key === 'academic1' || entry.cat === 'volunteering' ? `<a href="#gallery" class="text-link">${escapeHtml(t('extra.awardsGallery'))}</a>` : ''}${awardScans[entry.key] ? `<button type="button" class="button button-outline award-view" data-award-view="${entry.key}">${escapeHtml(t(entry.key === 'academic1' ? 'interactive.viewScan' : 'interactive.viewAwardDetail'))}</button>` : ''}</div>
    </details>`;
  }).join('');
  featuredGrid.querySelectorAll('[data-featured-filter]').forEach(button=>button.addEventListener('click',()=>{ applyAchievementFilter(button.dataset.featuredFilter); document.querySelector('.achievement-toolbar').scrollIntoView({block:'start'}); }));
  achievementGrid.querySelectorAll('[data-award-view]').forEach(button=>button.addEventListener('click',()=>openAward(button.dataset.awardView,button)));
  applyAchievementFilter(activeAchievementFilter);
}

function renderFutureThemes() {
  if (!futureThemes) return;
  futureThemes.innerHTML = futureThemesData.map((theme, index) => `<article class="future-theme reveal ${index % 2 ? 'reveal-delay' : ''}">
    <span class="future-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${themeIcons[theme.icon]}</svg></span>
    ${window.portfolioArtwork?.future?.[theme.icon] ? `<img class="future-photo" src="${escapeHtml(window.portfolioArtwork.future[theme.icon])}" alt="" loading="lazy" onerror="this.remove()">` : ''}
    <div class="future-theme-copy"><h3>${escapeHtml(t(`future.${theme.label}`))}</h3><p>${escapeHtml(t(`future.${theme.text}`))}</p></div>
  </article>`).join('');
}

function renderDynamicContent() {
  renderAlbums();
  renderProjects();
  renderMediaFilters();
  renderMedia();
  renderAchievements();
  renderFutureThemes();
  observeRevealElements();
}

const factResult = document.querySelector('[data-fact-result]');
const factButtons = document.querySelectorAll('[data-fact]');
let factActive = null;
let factIndex = {humour:-1,kindness:-1};
let alternateTheme = false;
try { alternateTheme = localStorage.getItem('ayaulym-portfolio-theme') === 'berry'; } catch {}
function refreshFacts() {
  document.documentElement.dataset.palette = alternateTheme ? 'berry' : 'classic';
  const themeText = t(alternateTheme ? 'interactive.restoreTheme' : 'interactive.changeTheme');
  const colour = document.querySelector('[data-fact="colours"]');
  colour?.setAttribute('aria-pressed',String(alternateTheme));
  if (colour) colour.querySelector('.fact-action').textContent = themeText;
  paletteToggle?.setAttribute('aria-pressed', String(alternateTheme));
  if (paletteToggleText) paletteToggleText.textContent = themeText;
  if (heroImage) heroImage.src = alternateTheme ? heroImage.dataset.berrySrc : heroImage.dataset.defaultSrc;
  if (themeMeta) themeMeta.setAttribute('content', alternateTheme ? '#66305c' : '#244C40');
  if (factResult && factActive) factResult.textContent = t(`interactive.${factActive}`)[factIndex[factActive]];
}
paletteToggle?.addEventListener('click',()=>{
  alternateTheme=!alternateTheme;
  try {localStorage.setItem('ayaulym-portfolio-theme',alternateTheme?'berry':'classic');} catch {}
  refreshFacts();
});

factButtons.forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.fact;
  if(key==='colours') {
    alternateTheme=!alternateTheme;
    try {localStorage.setItem('ayaulym-portfolio-theme',alternateTheme?'berry':'classic');} catch {}
    refreshFacts();
  } else if(key==='place') {
    activeMediaFilter='books'; mediaShown=INITIAL_MEDIA; activeMediaQuery=''; mediaSearch.value=''; renderMediaFilters(); renderMedia();
    document.querySelector('#media-collection').scrollIntoView({block:'start'});
    mediaFiltersWrap.querySelector('[data-media-filter="books"]')?.focus({preventScroll:true});
  } else {
    factActive=key; factIndex[key]=(factIndex[key]+1)%t(`interactive.${key}`).length;
    factResult.hidden=false; refreshFacts();
  }
}));
let activeAchievementFilter = 'all';
function applyAchievementFilter(filter) {
  activeAchievementFilter = filter;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.setAttribute('aria-pressed', String(isActive));
    button.classList.toggle('is-active', isActive);
  });
  let count=0;
  achievementGrid?.querySelectorAll('[data-achievement-card]').forEach((card) => {
    card.hidden = !(filter === 'all' || card.dataset.category === filter);
    if (!card.hidden) count++;
  });
  const status = document.querySelector('[data-achievement-count]');
  if (status) status.textContent = fillTemplate(t('extra.awardCount'),{n:count});
}

function observeSections() {
  const sections = document.querySelectorAll('main section[id]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));
}

function updateDisclosureLabels() {
  document.querySelectorAll('.timeline-details,.subject-details,.achievement-card').forEach(details => {
    const label=details.querySelector('.summary-toggle') || details.querySelector('summary[data-i18n]');
    if (!label) return;
    const closed=details.classList.contains('timeline-details') ? t('education.readMore') : details.classList.contains('subject-details') ? t('extra.studyMore') : t('achievements.details');
    label.textContent=details.open ? t('extra.readLess') : closed;
  });
}
document.addEventListener('toggle',event=>{if(event.target.matches('details')) updateDisclosureLabels();},true);

function observeRevealElements() {
  document.querySelectorAll('.reveal:not(.is-visible)').forEach(element => element.classList.add('is-visible'));
}

function updateReadingProgress() {
  if (!progressBar || !progressWrap) return;
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollHeight > 0 ? Math.min(scrollTop / scrollHeight, 1) : 0;
  progressBar.style.transform = `scaleX(${progress})`;
  progressWrap.hidden = false;
  progressWrap.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
  progressWrap.setAttribute('aria-valuemin','0');
  progressWrap.setAttribute('aria-valuemax','100');
  if (backToTop) {
    const visible = scrollTop > 700;
    backToTop.hidden = !visible;
    backToTop.setAttribute('aria-hidden', String(!visible));
    backToTop.tabIndex = visible ? 0 : -1;
  }
}

languageButtons.forEach((button) => button.addEventListener('click', () => applyTranslation(button.dataset.language)));
filterButtons.forEach((button) => button.addEventListener('click', () => applyAchievementFilter(button.dataset.filter)));
menuToggle?.addEventListener('click', toggleNavigation);
navigationLinks.forEach((link) => link.addEventListener('click', () => closeNavigation(true)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNavigation(true);
});
mediaSearch?.addEventListener('input', () => {
  activeMediaQuery = mediaSearch.value;
  mediaShown = INITIAL_MEDIA;
  renderMedia();
});
mediaClear?.addEventListener('click', () => {
  if (!mediaSearch) return;
  mediaSearch.value = '';
  activeMediaQuery = '';
  mediaShown = INITIAL_MEDIA;
  renderMedia();
  mediaSearch.focus();
});
mediaToggle?.addEventListener('click', () => {
  const filtered = visibleMediaItems();
  mediaShown = Math.min(filtered.length, mediaShown + MEDIA_STEP);
  renderMedia();
  if (mediaToggle.hidden) mediaLess?.focus();
});
document.querySelector('.dance-awards-link')?.addEventListener('click', () => applyAchievementFilter('dance'));
mediaLess?.addEventListener('click', () => {
  mediaShown = INITIAL_MEDIA;
  renderMedia();
  mediaToggle?.focus();
});
galleryClose?.addEventListener('click', closeGallery);
galleryPrev?.addEventListener('click', () => stepGallery(-1));
galleryNext?.addEventListener('click', () => stepGallery(1));
galleryDialog?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') stepGallery(-1);
  if (event.key === 'ArrowRight') stepGallery(1);
});
galleryDialog?.addEventListener('close', () => document.body.classList.remove('dialog-open'));
mediaDialogClose?.addEventListener('click', closeMediaDialog);
mediaDialog?.addEventListener('close', () => document.body.classList.remove('dialog-open'));
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  document.querySelector('.brand')?.focus({preventScroll:true});
});
window.addEventListener('scroll', () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 12);
  updateReadingProgress();
}, { passive: true });
window.addEventListener('resize', () => syncNavigationAccessibility(menuToggle?.getAttribute('aria-expanded') === 'true'));
currentYear.textContent = String(new Date().getFullYear());
applyTranslation(getSavedLanguage());
syncNavigationAccessibility(false);
observeSections();
updateReadingProgress();
