// Router and controls for China in Numbers. Hash routes: #/ #/population
// #/economy #/regions #/trade. The year selector re-renders the current view;
// tables sort by clicking a heading, filter by the search box or region buttons.
import { YEARS, PROVINCES, perCapita } from './data.js';
import { viewOverview, viewPopulation, viewEconomy, viewRegions, viewTrade } from './views.js';

const app = document.getElementById('app');
let year = 2024;

const ROUTES = {
  '/': () => viewOverview(year),
  '/population': () => viewPopulation(),
  '/economy': () => viewEconomy(year),
  '/regions': () => viewRegions(),
  '/trade': () => viewTrade(),
};

function route() {
  const path = location.hash.replace(/^#/, '') || '/';
  const render = ROUTES[path] || ROUTES['/'];
  app.innerHTML = render();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('on', a.getAttribute('href') === '#' + (path === '/' ? '/' : path));
  });
  wire();
  window.scrollTo(0, 0);
}

// Sort state per table, kept across re-renders of the same view.
let sortKey = 'rank';
let sortDir = 1;

function rowData(tr) {
  const tds = tr.querySelectorAll('td');
  return {
    rank: Number(tds[0].textContent),
    name: tds[1].textContent,
    region: tds[2].textContent,
    gdp: Number(tds[3].textContent.replace(/[^0-9.]/g, '')),
    pop: Number(tds[4].textContent),
    pc: Number(tds[5].textContent.replace(/[^0-9.]/g, '')),
    el: tr,
  };
}

function sortTable(table, key) {
  if (sortKey === key) sortDir = -sortDir;
  else { sortKey = key; sortDir = 1; }
  const body = table.querySelector('tbody');
  const rows = [...body.querySelectorAll('tr')].map(rowData);
  rows.sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (typeof av === 'number') return (av - bv) * sortDir;
    return String(av).localeCompare(String(bv)) * sortDir;
  });
  rows.forEach((r, i) => {
    r.el.querySelector('td').textContent = String(i + 1);
    body.appendChild(r.el);
  });
}

function wire() {
  const sel = document.getElementById('yearSel');
  if (sel) sel.addEventListener('change', () => { year = Number(sel.value); route(); });

  const q = document.getElementById('q');
  if (q) {
    q.addEventListener('input', () => {
      const needle = q.value.trim().toLowerCase();
      document.querySelectorAll('#provTable tbody tr').forEach((tr) => {
        tr.style.display = tr.textContent.toLowerCase().includes(needle) ? '' : 'none';
      });
    });
  }

  document.querySelectorAll('#provTable th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => sortTable(th.closest('table'), th.dataset.sort));
  });

  // Region filter buttons: hide rows or cards that are not in the region.
  document.querySelectorAll('.filters button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filters button').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
      const want = btn.dataset.region;
      document.querySelectorAll('#provTable tbody tr').forEach((tr) => {
        tr.style.display = want === 'All' || tr.children[2].textContent === want ? '' : 'none';
      });
      document.querySelectorAll('.prov').forEach((card) => {
        card.style.display = want === 'All' || card.dataset.region === want ? '' : 'none';
      });
    });
  });
}

window.addEventListener('hashchange', route);
route();
