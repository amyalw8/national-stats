// The five views of China in Numbers. Each returns an HTML string for #app.
// main.js renders one view per hash route and wires the controls after render.
import {
  YEARS, GDP, GDP_GROWTH, POPULATION, CPI, JOBLESS, EXPORTS, IMPORTS,
  FACTS_2024, SECTORS_2024, PROVINCES, perCapita, NOTES,
} from './data.js';
import { barChart, lineChart, groupedBars, donut, COLORS } from './charts.js';

const yearOptions = YEARS.map((y) => `<option value="${y}">${y}</option>`).join('');

function yearPicker(selected) {
  return `<label class="year-pick">Year <select id="yearSel">${YEARS.map((y) =>
    `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('')}</select></label>`;
}

function kpi(label, value, sub) {
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}

export function viewOverview(year) {
  const i = YEARS.indexOf(year);
  const trade = EXPORTS[i] + IMPORTS[i];
  return `
  <section class="hero">
    <h1>China in Numbers</h1>
    <p class="lede">The country's economy and people, 2020–2024 — every figure published by the
    National Bureau of Statistics of China. Pick a year and the whole page follows it.</p>
    ${yearPicker(year)}
  </section>
  <section class="kpis">
    ${kpi('GDP', '¥' + GDP[i].toLocaleString('en-US') + ' bn', '+' + GDP_GROWTH[i] + '% real growth')}
    ${kpi('Population', (POPULATION[i] / 1000).toFixed(3) + ' bn', 'year end, mainland')}
    ${kpi('Consumer prices', '+' + CPI[i] + '%', 'CPI, year on year')}
    ${kpi('Unemployment', JOBLESS[i] + '%', 'surveyed urban, average')}
    ${kpi('Goods trade', '¥' + trade.toLocaleString('en-US') + ' bn', 'exports + imports')}
    ${kpi('GDP per person', year === 2024 ? '¥95,749' : '¥' + Math.round(GDP[i] * 1e9 / (POPULATION[i] * 1e6)).toLocaleString('en-US'), year === 2024 ? 'NBS, 2024' : 'GDP ÷ population')}
  </section>
  <section class="cards">
    <article class="card wide">
      <h2>GDP, 2020–2024 <span class="unit">billion yuan, current prices</span></h2>
      ${barChart(GDP, YEARS.map(String), { highlight: i })}
      <p class="note">${NOTES.gdp}</p>
    </article>
    <article class="card">
      <h2>2024 at a glance</h2>
      <ul class="facts">
        <li><strong>¥134.91 trillion</strong> GDP — about $18.77 trillion, the world's second largest economy.</li>
        <li><strong>1.408 billion</strong> people, down 1.39 million on 2023 — the third yearly fall in a row.</li>
        <li><strong>67.0%</strong> of people live in cities; urban population 943.5 million.</li>
        <li><strong>¥41,314</strong> disposable income per person, up 5.1% in real terms.</li>
        <li><strong>706.5 million tonnes</strong> of grain — the first harvest above 700 million tonnes.</li>
        <li><strong>12.89 million</strong> new-energy vehicles built, up 34.4% on 2023.</li>
      </ul>
    </article>
  </section>
  <section class="cards">
    <article class="card wide">
      <h2>Where to look next</h2>
      <div class="links">
        <a href="#/population"><strong>People</strong><span>Population, births, cities and the provinces</span></a>
        <a href="#/economy"><strong>Economy</strong><span>Growth, sectors and the provincial ranking</span></a>
        <a href="#/regions"><strong>Regions</strong><span>Twelve provinces side by side</span></a>
        <a href="#/trade"><strong>Trade &amp; prices</strong><span>Exports, imports, inflation and jobs</span></a>
      </div>
      <p class="note">Source: National Bureau of Statistics of China, Statistical Communiqué on the 2024 National
      Economic and Social Development (28 February 2025) and provincial statistical bureaus. Figures are
      preliminary where marked; Hong Kong, Macao and Taiwan are not included.</p>
    </article>
  </section>`;
}

export function viewPopulation() {
  const rows = [...PROVINCES].sort((a, b) => b.pop - a.pop).map((p, n) => `
    <tr><td>${n + 1}</td><td>${p.name}</td><td>${p.region}</td><td class="num">${p.pop.toFixed(2)}</td>
    <td class="num">${p.gdp.toLocaleString('en-US')}</td><td class="num">${perCapita(p).toLocaleString('en-US')}</td></tr>`).join('');
  return `
  <section class="hero slim"><h1>People</h1>
  <p class="lede">1.408 billion people at the end of 2024 — fewer than the year before, and more urban than ever.</p></section>
  <section class="cards">
    <article class="card wide">
      <h2>Population at year end <span class="unit">million</span></h2>
      ${lineChart(POPULATION, YEARS.map(String), { unit: '' })}
      <p class="note">${NOTES.population}</p>
    </article>
    <article class="card">
      <h2>Births and deaths, 2024</h2>
      <ul class="facts">
        <li><strong>9.54 million</strong> babies born — 520,000 more than in 2023.</li>
        <li><strong>10.93 million</strong> deaths — the third year deaths outnumbered births.</li>
        <li><strong>67.0%</strong> urban share, up from 66.2% in 2023.</li>
        <li><strong>943.5 million</strong> people live in cities; 464.8 million in the countryside.</li>
        <li><strong>~153</strong> people per square kilometre on average.</li>
      </ul>
    </article>
  </section>
  <section class="card wide">
    <h2>Provinces by population, 2024</h2>
    <div class="toolbar"><input id="q" type="search" placeholder="Search a province…" aria-label="Search provinces">
    <span class="hint">Click a column heading to sort.</span></div>
    <div class="table-wrap"><table id="provTable">
      <thead><tr><th data-sort="rank">#</th><th data-sort="name">Province</th><th data-sort="region">Region</th>
      <th data-sort="pop" class="num">Population (m)</th><th data-sort="gdp" class="num">GDP (¥bn)</th>
      <th data-sort="pc" class="num">GDP per person (¥)</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <p class="note">Year-end resident population, provincial statistical bureaus. Per-person GDP is the province's
    GDP divided by its population.</p>
  </section>`;
}

export function viewEconomy(year) {
  const i = YEARS.indexOf(year);
  const rows = [...PROVINCES].sort((a, b) => b.gdp - a.gdp).map((p, n) => `
    <tr><td>${n + 1}</td><td>${p.name}</td><td>${p.region}</td>
    <td class="num">${p.gdp.toLocaleString('en-US')}</td><td class="num">${p.pop.toFixed(2)}</td>
    <td class="num">${perCapita(p).toLocaleString('en-US')}</td></tr>`).join('');
  return `
  <section class="hero slim"><h1>Economy</h1>
  <p class="lede">GDP grew 5.0% in 2024 to ¥134.91 trillion. Services are now well over half of the economy.</p>
  ${yearPicker(year)}</section>
  <section class="cards">
    <article class="card wide">
      <h2>GDP and real growth, 2020–2024</h2>
      ${barChart(GDP, YEARS.map((y) => y + ' (+' + GDP_GROWTH[YEARS.indexOf(y)] + '%)'), { highlight: i })}
      <p class="note">${NOTES.gdp} Growth rates are at constant prices.</p>
    </article>
    <article class="card">
      <h2>What makes up GDP, 2024</h2>
      ${donut(SECTORS_2024.map((s) => ({ name: s.name, value: s.share, color: s.name.startsWith('Primary') ? COLORS.TEAL : s.name.startsWith('Secondary') ? COLORS.NAVY : COLORS.AMBER })))}
      <ul class="facts">
        <li>Primary: <strong>¥9,141 bn</strong>, +3.5%</li>
        <li>Secondary: <strong>¥49,209 bn</strong>, +5.3%</li>
        <li>Services: <strong>¥76,559 bn</strong>, +5.0%</li>
        <li>R&amp;D spending: <strong>¥3,613 bn</strong>, 2.68% of GDP</li>
      </ul>
    </article>
  </section>
  <section class="card wide">
    <h2>Provincial GDP ranking, 2024</h2>
    <div class="toolbar">
      <div class="filters" role="group" aria-label="Filter by region">
        <button data-region="All" class="on">All regions</button>
        <button data-region="East">East</button>
        <button data-region="Central">Central</button>
        <button data-region="West">West</button>
      </div>
      <span class="hint">Click a column heading to sort. Guangdong has led every year since 1989.</span>
    </div>
    <div class="table-wrap"><table id="provTable">
      <thead><tr><th data-sort="rank">#</th><th data-sort="name">Province</th><th data-sort="region">Region</th>
      <th data-sort="gdp" class="num">GDP (¥bn)</th><th data-sort="pop" class="num">Population (m)</th>
      <th data-sort="pc" class="num">GDP per person (¥)</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <p class="note">Preliminary gross regional product, provincial statistical bureaus. Guangdong ¥14.16 trillion,
    Jiangsu ¥13.70 trillion — together a fifth of the national economy.</p>
  </section>`;
}

export function viewRegions() {
  const cards = PROVINCES.map((p) => `
    <article class="prov" data-region="${p.region}">
      <h3>${p.name} <span class="tag">${p.region}</span></h3>
      <dl>
        <div><dt>GDP</dt><dd>¥${p.gdp.toLocaleString('en-US')} bn</dd></div>
        <div><dt>Population</dt><dd>${p.pop.toFixed(2)} million</dd></div>
        <div><dt>GDP per person</dt><dd>¥${perCapita(p).toLocaleString('en-US')}</dd></div>
        <div><dt>Share of national GDP</dt><dd>${(p.gdp / FACTS_2024.gdpTrillion / 10).toFixed(1)}%</dd></div>
      </dl>
    </article>`).join('');
  return `
  <section class="hero slim"><h1>Regions</h1>
  <p class="lede">Twelve provinces side by side — the east earns the most, the centre holds the most people,
  the west is catching up fastest.</p></section>
  <section class="card wide">
    <div class="toolbar">
      <div class="filters" role="group" aria-label="Filter by region">
        <button data-region="All" class="on">All regions</button>
        <button data-region="East">East</button>
        <button data-region="Central">Central</button>
        <button data-region="West">West</button>
      </div>
      <span class="hint">Guangdong alone is 10.5% of national GDP; the twelve shown here are 68% of it.</span>
    </div>
    <div class="prov-grid">${cards}</div>
    <p class="note">GDP and year-end population, 2024, preliminary. Regions follow the NBS four-region split
    (East, Central, West, Northeast); no northeastern province is in this dozen.</p>
  </section>`;
}

export function viewTrade() {
  return `
  <section class="hero slim"><h1>Trade &amp; prices</h1>
  <p class="lede">Goods trade hit ¥43.85 trillion in 2024, with a surplus of ¥7.06 trillion — while consumer
  prices barely moved.</p></section>
  <section class="cards">
    <article class="card wide">
      <h2>Exports and imports <span class="unit">billion yuan</span></h2>
      ${groupedBars(EXPORTS, IMPORTS, YEARS.map(String), { aLabel: 'Exports', bLabel: 'Imports' })}
      <p class="note">${NOTES.trade}</p>
    </article>
    <article class="card">
      <h2>2024 in trade</h2>
      <ul class="facts">
        <li>Exports <strong>¥25.45 trillion</strong>, +7.1%</li>
        <li>Imports <strong>¥18.39 trillion</strong>, +2.3%</li>
        <li>Surplus <strong>¥7.06 trillion</strong> — about $992 billion</li>
        <li>New-energy vehicle exports are counted in the total; 12.89 million NEVs were built in 2024.</li>
      </ul>
    </article>
  </section>
  <section class="cards">
    <article class="card">
      <h2>Consumer prices <span class="unit">CPI, %</span></h2>
      ${lineChart(CPI, YEARS.map(String), { unit: '%' })}
      <p class="note">CPI rose 0.2% in both 2023 and 2024 — the lowest since 2009.</p>
    </article>
    <article class="card">
      <h2>Unemployment <span class="unit">surveyed urban, %</span></h2>
      ${lineChart(JOBLESS, YEARS.map(String), { unit: '%' })}
      <p class="note">12.56 million new urban jobs were created in 2024; the average surveyed rate was 5.1%.</p>
    </article>
    <article class="card">
      <h2>Incomes, 2024</h2>
      <ul class="facts">
        <li>Per person: <strong>¥41,314</strong>, +5.1% real</li>
        <li>Urban residents: <strong>¥54,188</strong></li>
        <li>Rural residents: <strong>¥23,119</strong></li>
        <li>Urban income is <strong>2.34×</strong> rural income</li>
      </ul>
      <p class="note">${NOTES.income}</p>
    </article>
  </section>`;
}
