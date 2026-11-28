// Router and controls for China in Numbers. Hash routes: #/ #/population
// #/economy #/regions #/trade #/compare. The year selector re-renders the current view;
// tables sort by clicking a heading, filter by the search box or region buttons.
import { YEARS, GDP, GDP_GROWTH, POPULATION, CPI, JOBLESS, EXPORTS, IMPORTS, PROVINCES, FACTS_2025, perCapita } from './data.js';
import { viewOverview, viewPopulation, viewEconomy, viewRegions, viewTrade, viewCompare } from './views.js';
import { barChart } from './charts.js';

const app = document.getElementById('app');
let year = 2025;

const ROUTES = {
  '/': () => viewOverview(year),
  '/population': () => viewPopulation(),
  '/economy': () => viewEconomy(year),
  '/regions': () => viewRegions(),
  '/trade': () => viewTrade(),
  '/compare': () => viewCompare(year),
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

function downloadCSV(filename, text) {
  const blob = new Blob([text], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// CSVs are built from the same data.js constants the pages show, never from
// hardcoded strings. GDP per person uses the published NBS values for
// 2024–2025 and GDP ÷ population otherwise, as on the Overview.
function pcFor(i) {
  if (YEARS[i] === 2025) return 99665;
  if (YEARS[i] === 2024) return 95749;
  return Math.round((GDP[i] * 1e9) / (POPULATION[i] * 1e6));
}

function annualCSV() {
  const head = 'Year,GDP (billion yuan),Real GDP growth (%),Population (million),CPI (%),Surveyed urban unemployment (%),Goods exports (billion yuan),Goods imports (billion yuan),GDP per person (yuan)';
  const rows = YEARS.map((y, i) => [y, GDP[i], GDP_GROWTH[i], POPULATION[i], CPI[i],
    JOBLESS[i] === null ? '' : JOBLESS[i], EXPORTS[i], IMPORTS[i], pcFor(i)].join(','));
  return [head, ...rows].join('\n');
}

function provincesCSV() {
  const head = 'Province,Region,GDP (billion yuan),Population (million),GDP per person (yuan),Share of national GDP (%)';
  const rows = [...PROVINCES].sort((a, b) => b.gdp - a.gdp).map((p) =>
    [p.name, p.region, p.gdp, p.pop, perCapita(p),
      (p.gdp / FACTS_2025.gdpTrillion / 10).toFixed(1)].join(','));
  return [head, ...rows].join('\n');
}

function wire() {
  const sel = document.getElementById('yearSel');
  if (sel) sel.addEventListener('change', () => { year = Number(sel.value); route(); });

  document.querySelectorAll('[data-csv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.csv === 'annual') downloadCSV('china-in-numbers-2015-2025.csv', annualCSV());
      else downloadCSV('china-provinces-2025.csv', provincesCSV());
    });
  });

  // Province compare (Regions view): tick any 2–3 provinces for a side-by-side
  // table and a GDP bar chart, from the same provincial data as the cards.
  const boxes = [...document.querySelectorAll('.cmp')];
  if (boxes.length) {
    const renderCompare = () => {
      const panel = document.getElementById('provCompare');
      if (!panel) return;
      const picked = boxes.filter((b) => b.checked)
        .map((b) => PROVINCES.find((p) => p.name === b.value));
      if (picked.length < 2) {
        panel.innerHTML = '<p class="note" style="margin-top:0">Nothing picked yet — tick two or three '
          + '“Compare this province” boxes and the comparison appears here.</p>';
        return;
      }
      const head = picked.map((p) => `<th class="num nosort">${p.name}</th>`).join('');
      const row = (label, fn) => `<tr><td>${label}</td>${picked.map((p) => `<td class="num">${fn(p)}</td>`).join('')}</tr>`;
      panel.innerHTML = `
        <div class="table-wrap"><table>
          <thead><tr><th class="nosort"></th>${head}</tr></thead>
          <tbody>
            ${row('GDP (¥bn)', (p) => p.gdp.toLocaleString('en-US'))}
            ${row('Population (m)', (p) => p.pop.toFixed(2))}
            ${row('GDP per person (¥)', (p) => perCapita(p).toLocaleString('en-US'))}
            ${row('Share of national GDP', (p) => (p.gdp / FACTS_2025.gdpTrillion / 10).toFixed(1) + '%')}
          </tbody></table></div>
        ${barChart(picked.map((p) => p.gdp), picked.map((p) => p.name), {})}
        <p class="note">GDP, 2025, billion yuan. All figures are the provincial statistical
        bureaus' preliminary releases; per-person GDP is each province's GDP divided by its
        population.</p>`;
    };
    boxes.forEach((b) => b.addEventListener('change', () => {
      if (boxes.filter((x) => x.checked).length > 3) { b.checked = false; return; }
      renderCompare();
    }));
  }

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
