// Search and display logic
const searchInput = document.getElementById('searchInput');
const clearBtn = document.getElementById('clearBtn');
const resultsGrid = document.getElementById('resultsGrid');
const noResults = document.getElementById('noResults');
const resultCount = document.getElementById('resultCount');
const filterTags = document.getElementById('filterTags');
const themeToggle = document.getElementById('themeToggle');
const randomBtn = document.getElementById('randomBtn');
const sortSelect = document.getElementById('sortSelect');
const viewFavorites = document.getElementById('viewFavorites');
const favoritesCount = document.getElementById('favoritesCount');

const FAVORITES_KEY = 'women-favorites';

// Quick filter tags (common fields/categories)
const QUICK_FILTERS = [
  'Space', 'Science', 'Politics', 'Activism', 'India', 'USA', 'Nobel', 'First'
];

function getFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setFavorites(ids) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  updateFavoritesUI();
}

function toggleFavorite(id) {
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx >= 0) favs.splice(idx, 1);
  else favs.push(id);
  setFavorites(favs);
}

function updateFavoritesUI() {
  const count = getFavorites().length;
  favoritesCount.textContent = count;
  viewFavorites.classList.toggle('has-favorites', count > 0);
}

function normalize(str) {
  return str.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function searchWomen(query) {
  if (!query) return [...WOMEN_DATABASE];
  if (query === '__favorites_empty__') return [];

  const terms = query.split(/\s+/).filter(Boolean).map(normalize);
  if (terms.length === 0) return [...WOMEN_DATABASE];

  return WOMEN_DATABASE.filter(woman => {
    const searchable = normalize([
      woman.name,
      woman.field,
      woman.country,
      woman.achievements,
      woman.bio,
      woman.year
    ].join(' '));

    return terms.every(term => searchable.includes(term));
  });
}

function sortWomen(women, sortBy) {
  const arr = [...women];
  switch (sortBy) {
    case 'name':
      return arr.sort((a, b) => a.name.localeCompare(b.name));
    case 'field':
      return arr.sort((a, b) => a.field.localeCompare(b.field));
    case 'year':
      return arr.sort((a, b) => {
        const yearA = parseInt(a.year, 10) || 0;
        const yearB = parseInt(b.year, 10) || 0;
        return yearA - yearB;
      });
    default:
      return arr;
  }
}

function createCard(woman) {
  const favs = getFavorites();
  const isFav = favs.includes(woman.id);

  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.id = woman.id;
  card.innerHTML = `
    <div class="card-image">
      <button type="button" class="card-favorite ${isFav ? 'is-favorite' : ''}" aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}" data-id="${woman.id}">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      <img src="${woman.image}" alt="${woman.name}" loading="lazy" onerror="this.src='https://placehold.co/400x300/f5e6e8/8b7355?text=${encodeURIComponent(woman.name.charAt(0))}'">
    </div>
    <div class="card-content">
      <span class="card-field">${woman.field}</span>
      <h3>${woman.name}</h3>
      <p class="card-year">${woman.year} · ${woman.country}</p>
      <p class="card-achievements">${woman.achievements}</p>
      <p class="card-bio">${woman.bio}</p>
    </div>
  `;

  card.querySelector('.card-favorite').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(woman.id);
    const btn = card.querySelector('.card-favorite');
    btn.classList.toggle('is-favorite', getFavorites().includes(woman.id));
    btn.setAttribute('aria-label', btn.classList.contains('is-favorite') ? 'Remove from favorites' : 'Add to favorites');
  });

  return card;
}

function renderResults(women) {
  const sortBy = sortSelect.value;
  const sorted = sortWomen(women, sortBy);

  resultsGrid.innerHTML = '';
  noResults.classList.remove('visible');

  if (sorted.length === 0) {
    noResults.classList.add('visible');
    const msg = noResults.querySelector('#noResultsMessage');
    const slogan = noResults.querySelector('#noResultsSlogan');
    const isFavorites = searchInput.value === '__favorites_empty__';
    msg.textContent = isFavorites
      ? 'No favorites yet. Click the heart on any card to add one.'
      : 'No matches found. Try a different search term.';
    slogan.textContent = isFavorites
      ? 'Your collection of inspiration starts with a single heart.'
      : 'Behind every milestone, a woman who dared. Keep searching.';
    searchInput.value = isFavorites ? '' : searchInput.value;
    resultCount.textContent = '0 results';
    return;
  }

  resultCount.textContent = `${sorted.length} ${sorted.length === 1 ? 'woman' : 'women'} found`;
  sorted.forEach(woman => {
    resultsGrid.appendChild(createCard(woman));
  });
}

function renderFilterTags() {
  filterTags.innerHTML = QUICK_FILTERS.map(tag =>
    `<button type="button" class="filter-tag" data-filter="${tag}">${tag}</button>`
  ).join('');

  filterTags.querySelectorAll('.filter-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      searchInput.value = btn.dataset.filter;
      searchInput.focus();
      performSearch();
    });
  });
}

function performSearch() {
  const query = searchInput.value.trim();
  const results = searchWomen(query);
  renderResults(results);
  clearBtn.classList.toggle('visible', query.length > 0);
}

function showRandom() {
  const results = searchWomen(searchInput.value.trim());
  if (results.length === 0) return;
  const random = results[Math.floor(Math.random() * results.length)];
  searchInput.value = random.name;
  performSearch();
  const card = resultsGrid.querySelector(`[data-id="${random.id}"]`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.style.animation = 'none';
    card.offsetHeight;
    card.style.animation = 'cardFadeIn 0.6s ease forwards';
  }
}

function showFavorites() {
  const favs = getFavorites();
  if (favs.length === 0) {
    searchInput.value = '__favorites_empty__';
    performSearch();
    return;
  }
  const filtered = WOMEN_DATABASE.filter(w => favs.includes(w.id));
  searchInput.value = '';
  renderResults(filtered);
}

// Theme
function initTheme() {
  const saved = localStorage.getItem('women-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : '');
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? '' : 'dark');
  localStorage.setItem('women-theme', isDark ? 'light' : 'dark');
}

// Event listeners
searchInput.addEventListener('input', performSearch);
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    searchInput.value = '';
    searchInput.blur();
    performSearch();
  }
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchInput.focus();
  performSearch();
});

themeToggle.addEventListener('click', toggleTheme);
randomBtn.addEventListener('click', showRandom);
sortSelect.addEventListener('change', performSearch);
viewFavorites.addEventListener('click', showFavorites);

// Initial
initTheme();
renderFilterTags();
updateFavoritesUI();
performSearch();
