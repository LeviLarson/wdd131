const players = [
    { id: '1', name: 'Elige', team: 'Team Liquid', tags: ['Rifler', 'Player'], rating: '1.12', kd: '1.08', matches: 42, winRate: '58%' },
    { id: '2', name: 'Broky', team: 'FaZe Clan', tags: ['AWPer', 'Player'], rating: '1.18', kd: '1.21', matches: 39, winRate: '61%' },
    { id: '3', name: 's1mple', team: 'Natus Vincere', tags: ['IGL', 'Player'], rating: '1.09', kd: '1.03', matches: 36, winRate: '55%' }
];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

function renderTags(tags = []) {
  return tags.map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join(' ');
}

function renderRating(label, value) {
  return `<p>${escapeHTML(label)}: <strong>${escapeHTML(value)}</strong></p>`;
}

function renderPlayerCard(player) {
  const url = `player.html?id=${encodeURIComponent(player.id)}`;
  return `<article class="card">
    <h2><a href="${url}">${escapeHTML(player.name)}</a></h2>
    <p>${renderTags(player.tags)}</p>
    ${renderRating('Team', player.team)}
    ${renderRating('Rating', player.rating)}
    ${renderRating('Matches', player.matches)}
    ${renderRating('Win rate', player.winRate)}
    <a href="${url}">View details →</a>
  </article>`;
}

function matchesSearch(player, query) {
  return [player.name, player.team, ...player.tags].join(' ')
    .toLowerCase().includes(query.trim().toLowerCase());
}

function displayCards(container, items) {
  container.innerHTML = items.length
    ? items.map(renderPlayerCard).join('')
    : '<p>No results found</p>';
}

function loadCards(container, query = '') {
  displayCards(container, players.filter(player => matchesSearch(player, query)));
}

function loadDetails(container, id) {
  const player = players.find(item => item.id === id);
  if (!player) {
    container.textContent = 'No results found';
    return;
  }
  container.innerHTML = `<article class="card">
    <h2>${escapeHTML(player.name)}</h2>
    <p>${renderTags(player.tags)}</p>
    ${renderRating('Team', player.team)}
    ${renderRating('Rating', player.rating)}
    ${renderRating('K/D ratio', player.kd)}
    ${renderRating('Matches played', player.matches)}
    ${renderRating('Win rate', player.winRate)}
  </article>`;
}

const params = new URLSearchParams(window.location.search);
const featured = document.querySelector('#featured');
if (featured) {
  const randomPlayer = players[Math.floor(Math.random() * players.length)];
  displayCards(featured, randomPlayer ? [randomPlayer] : []);
}

const cards = document.querySelector('#players-cards');
if (cards) {
  loadCards(cards);
  const filter = document.querySelector('#filter');
  filter.addEventListener('input', () => loadCards(cards, filter.value));
}

const detail = document.querySelector('#player-detail');
if (detail) loadDetails(detail, params.get('id'));

const results = document.querySelector('#search-results');
if (results) {
  const query = params.get('q') || '';
  document.querySelector('[name="q"]').value = query;
  document.querySelector('#search-summary').textContent = `Results for "${query}"`;
  loadCards(results, query);
}
