// The five views of China in Numbers. Each returns an HTML string for #app.
// main.js renders one view per hash route and wires the controls after render.
import {
  YEARS, GDP, GDP_GROWTH, POPULATION, CPI, JOBLESS, EXPORTS, IMPORTS,
  FACTS_2025, SECTORS_2025, PROVINCES, PARTNERS_2025, BELT_ROAD_2025,
  perCapita, NOTES, LATEST_2026,
} from './data.js';
import { barChart, lineChart, groupedBars, donut, stackedBar, COLORS } from './charts.js';

const yearOptions = YEARS.map((y) => `<option value="${y}">${y}</option>`).join('');

function yearPicker(selected) {
  return `<label class="year-pick">Year <select id="yearSel">${YEARS.map((y) =>
    `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('')}</select></label>`;
}

function kpi(label, value, sub) {
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}

// 2026 so far: the newest quarterly and monthly figures, in their own block —
// never mixed into the 2015–2025 annual series, whose coverage is different.
function section2026() {
  const L = LATEST_2026;
  return `
  <section class="card wide">
    <div class="latest-head"><h2>2026 so far</h2><span class="unit">Quarterly and monthly figures — the newest data available</span></div>
    <div class="kpis latest">
      ${kpi('GDP', '¥' + L.gdpJanSepTrillion + ' trillion', 'Jan–Sep 2026, +' + L.gdpGrowthJanSep + '% (Q1 +' + L.gdpQ1 + '%, Q2 +' + L.gdpQ2 + '%, Q3 +' + L.gdpQ3 + '%; Q3 ¥' + L.gdpQ3Trillion + 'tn, +' + L.gdpQ3QoQ + '% on Q2)')}
      ${kpi('Consumer prices', '+' + L.cpiJanSep + '%', 'CPI Jan–Sep 2026, core +' + L.coreCpiJanSep + '%; Oct +' + L.cpiOct + '%, core +' + L.coreCpiOct + '%')}
      ${kpi('Unemployment', L.joblessJanSep + '%', 'surveyed urban, Jan–Sep average; Oct ' + L.joblessOct + '%, Jan–Oct avg ' + L.joblessJanOct + '%')}
      ${kpi('Goods trade', '¥' + L.tradeJanOctTrillion + ' trillion', 'Jan–Oct 2026, +' + L.tradeGrowthJanOct + '% (exports +' + L.exportsGrowthJanOct + '%, imports +' + L.importsGrowthJanOct + '%)')}
      ${kpi('Industry', '+' + L.industryOct + '%', 'industrial value added, Oct 2026')}
      ${kpi('Retail sales', '¥' + L.retailOctTrillion + ' trillion', 'Oct 2026, +' + L.retailOctGrowth + '%; Jan–Oct ¥' + L.retailJanOctTrillion + 'tn, +' + L.retailJanOctGrowth + '%')}
    </div>
    <p class="note">October alone: goods trade ¥${L.tradeOctTrillion} trillion, +${L.tradeOctGrowth}% (exports +${L.exportsOctGrowth}%, imports +${L.importsOctGrowth}%); CPI flat month-on-month.</p>
    <p class="note">Annual figures are the latest full year, 2025 (published February 2026); quarterly and
    monthly figures run to October 2026. Sources: National Bureau of Statistics, releases of
    19 October and 16 November 2026.</p>
  </section>`;
}

export function viewOverview(year) {
  const i = YEARS.indexOf(year);
  const trade = EXPORTS[i] + IMPORTS[i];
  const pcPublished = year === 2025 ? '¥99,665' : year === 2024 ? '¥95,749' : null;
  const pcValue = pcPublished ?? ('¥' + Math.round(GDP[i] * 1e9 / (POPULATION[i] * 1e6)).toLocaleString('en-US'));
  const pcSub = pcPublished ? 'NBS, ' + year : 'GDP ÷ population';
  const job = JOBLESS[i];
  return `
  <section class="hero">
    <h1>China in Numbers</h1>
    <p class="lede">The country's economy and people, 2015–2025 — every figure published by the
    National Bureau of Statistics of China. Pick a year and the whole page follows it.</p>
    ${yearPicker(year)}
  </section>
  ${section2026()}
  <section class="kpis">
    ${kpi('GDP', '¥' + GDP[i].toLocaleString('en-US') + ' bn', '+' + GDP_GROWTH[i] + '% real growth')}
    ${kpi('Population', (POPULATION[i] / 1000).toFixed(3) + ' bn', 'year end, mainland')}
    ${kpi('Consumer prices', CPI[i] === 0 ? '0.0%' : '+' + CPI[i] + '%', 'CPI, year on year')}
    ${job === null
      ? kpi('Unemployment', '—', 'surveyed rate starts 2018')
      : kpi('Unemployment', job + '%', 'surveyed urban, average')}
    ${kpi('Goods trade', '¥' + trade.toLocaleString('en-US') + ' bn', 'exports + imports')}
    ${kpi('GDP per person', pcValue, pcSub)}
  </section>
  <section class="cards">
    <article class="card wide">
      <h2>GDP, 2015–2025 <span class="unit">billion yuan, current prices</span></h2>
      ${barChart(GDP, YEARS.map(String), { highlight: i })}
      <p class="note">${NOTES.gdp}</p>
    </article>
    <article class="card">
      <h2>2025 at a glance</h2>
      <ul class="facts">
        <li><strong>¥140.19 trillion</strong> GDP — about $19.63 trillion, the world's second largest economy.</li>
        <li><strong>1.405 billion</strong> people, down 3.39 million on 2024 — the fourth yearly fall in a row.</li>
        <li><strong>67.9%</strong> of people live in cities; urban population 953.8 million.</li>
        <li><strong>¥43,377</strong> disposable income per person, up 5.0% in real terms.</li>
        <li><strong>714.9 million tonnes</strong> of grain — the second harvest above 700 million tonnes.</li>
        <li><strong>16.52 million</strong> new-energy vehicles built, up 25.1% on 2024.</li>
      </ul>
    </article>
  </section>
  <section class="cards">
    <article class="card wide">
      <h2>Where to look next</h2>
      <div class="links">
        <a href="#/population"><strong>People</strong><span>Population, births, cities, age structure and the provinces</span></a>
        <a href="#/economy"><strong>Economy</strong><span>Growth, sectors and the provincial ranking</span></a>
        <a href="#/regions"><strong>Regions</strong><span>All thirty-one provinces side by side</span></a>
        <a href="#/trade"><strong>Trade &amp; prices</strong><span>Exports, imports, partners, inflation and jobs</span></a>
      </div>
      <p class="note">Source: National Bureau of Statistics of China, Statistical Communiqué on the 2025 National
      Economic and Social Development (28 February 2026) and provincial statistical bureaus. Figures are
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
  <p class="lede">1.405 billion people at the end of 2025 — fewer than the year before, and more urban than ever.</p></section>
  <section class="cards">
    <article class="card wide">
      <h2>Population at year end <span class="unit">million</span></h2>
      ${lineChart(POPULATION, YEARS.map(String), { unit: '', labelIdx: [0, 6, 10] })}
      <p class="note">${NOTES.population}</p>
    </article>
    <article class="card">
      <h2>Births and deaths, 2025</h2>
      <ul class="facts">
        <li><strong>7.92 million</strong> babies born — 1.62 million fewer than in 2024.</li>
        <li><strong>11.31 million</strong> deaths — the fourth year deaths outnumbered births.</li>
        <li><strong>67.9%</strong> urban share, up from 67.0% in 2024.</li>
        <li><strong>953.8 million</strong> people live in cities; 451.1 million in the countryside.</li>
        <li><strong>~146</strong> people per square kilometre on average.</li>
      </ul>
    </article>
    <article class="card">
      <h2>Who is growing, who is shrinking</h2>
      <ul class="facts">
        <li>Only <strong>7 provinces grew</strong> in 2025: Guangdong (+0.79m), Zhejiang (+0.31m), Xinjiang (+0.16m), Hainan (+0.07m), Shanghai (+0.05m), Tibet (+0.04m), Ningxia (+0.03m).</li>
        <li>The other <strong>24 shrank</strong>, most of all Hunan (−0.47m) and Sichuan (−0.46m); the three northeastern provinces together lost 0.71m.</li>
        <li><strong>Guangdong</strong> has been the most populous province for 19 years running, at 128.59 million.</li>
        <li>Guangdong also had <strong>1.00 million births</strong> in 2025 — one in every eight babies born in China.</li>
      </ul>
    </article>
  </section>
  <section class="cards">
    <article class="card wide">
      <h2>Age structure, end of 2025 <span class="unit">share of population</span></h2>
      ${stackedBar([
        { name: 'Aged 0–15 — 230.15m', value: FACTS_2025.age015Share, color: COLORS.TEAL },
        { name: 'Aged 16–59 — 851.36m', value: FACTS_2025.age1659Share, color: COLORS.NAVY },
        { name: 'Aged 60 and over — 323.38m', value: FACTS_2025.age60plusShare, color: COLORS.AMBER },
      ])}
      <p class="note">${NOTES.age} Working-age people (16–59) are 60.6% of the population; 15–64 year olds
      are 968.48m, 68.9%. Men 716.85m (51.0%), women 688.04m (49.0%).</p>
    </article>
  </section>
  <section class="card wide">
    <h2>Provinces by population, 2025</h2>
    <div class="toolbar"><input id="q" type="search" placeholder="Search a province…" aria-label="Search provinces">
    <span class="hint">Click a column heading to sort. All 31 provinces.</span></div>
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
  <p class="lede">GDP grew 5.0% in 2025 to ¥140.19 trillion. Services are now well over half of the economy.</p>
  ${yearPicker(year)}</section>
  <section class="cards">
    <article class="card wide">
      <h2>GDP and real growth, 2015–2025</h2>
      ${barChart(GDP, YEARS.map(String), { highlight: i })}
      <p class="note">${NOTES.gdp} Growth rates are at constant prices.</p>
    </article>
    <article class="card">
      <h2>Real growth, 2015–2025 <span class="unit">% year on year</span></h2>
      ${lineChart(GDP_GROWTH, YEARS.map(String), { unit: '%' })}
      <p class="note">Growth peaked at 8.6% in the 2021 rebound, then settled at 5.0% in 2024 and 2025.
      Rates are the revised series published after the fifth national economic census.</p>
    </article>
    <article class="card">
      <h2>What makes up GDP, 2025</h2>
      ${donut(SECTORS_2025.map((s) => ({ name: s.name, value: s.share, color: s.name.startsWith('Primary') ? COLORS.TEAL : s.name.startsWith('Secondary') ? COLORS.NAVY : COLORS.AMBER })))}
      <ul class="facts">
        <li>Primary: <strong>¥9,335 bn</strong>, +3.9%</li>
        <li>Secondary: <strong>¥49,965 bn</strong>, +4.5%</li>
        <li>Services: <strong>¥80,888 bn</strong>, +5.4%</li>
        <li>R&amp;D spending: <strong>¥3,926 bn</strong>, 2.80% of GDP</li>
      </ul>
    </article>
  </section>
  <section class="card wide">
    <h2>Provincial GDP ranking, 2025</h2>
    <div class="toolbar">
      <div class="filters" role="group" aria-label="Filter by region">
        <button data-region="All" class="on">All regions</button>
        <button data-region="East">East</button>
        <button data-region="Central">Central</button>
        <button data-region="West">West</button>
        <button data-region="Northeast">Northeast</button>
      </div>
      <span class="hint">Click a column heading to sort. Guangdong has led every year since 1989.</span>
    </div>
    <div class="table-wrap"><table id="provTable">
      <thead><tr><th data-sort="rank">#</th><th data-sort="name">Province</th><th data-sort="region">Region</th>
      <th data-sort="gdp" class="num">GDP (¥bn)</th><th data-sort="pop" class="num">Population (m)</th>
      <th data-sort="pc" class="num">GDP per person (¥)</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <p class="note">Preliminary gross regional product, provincial statistical bureaus. Guangdong ¥14.58 trillion,
    Jiangsu ¥14.24 trillion — together a fifth of the national economy. Chongqing passed Liaoning in 2025;
    Tibet grew fastest, at 7.0%.</p>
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
        <div><dt>Share of national GDP</dt><dd>${(p.gdp / FACTS_2025.gdpTrillion / 10).toFixed(1)}%</dd></div>
      </dl>
    </article>`).join('');
  return `
  <section class="hero slim"><h1>Regions</h1>
  <p class="lede">All thirty-one provinces side by side — the east earns the most, the centre holds the most
  people, the west is catching up fastest, and the northeast is restructuring.</p></section>
  <section class="card wide">
    <div class="toolbar">
      <div class="filters" role="group" aria-label="Filter by region">
        <button data-region="All" class="on">All regions</button>
        <button data-region="East">East</button>
        <button data-region="Central">Central</button>
        <button data-region="West">West</button>
        <button data-region="Northeast">Northeast</button>
      </div>
      <span class="hint">Guangdong alone is 10.4% of national GDP; the top five provinces are 39.5% of it.</span>
    </div>
    <div class="prov-grid">${cards}</div>
    <p class="note">GDP and year-end population, 2025, preliminary. Regions follow the NBS four-region split
    (East, Central, West, Northeast); all 31 provinces are shown. The three northeastern provinces —
    Liaoning, Jilin and Heilongjiang — together are ¥6.50 trillion, 4.6% of national GDP.</p>
  </section>`;
}

export function viewTrade() {
  const partnerRows = PARTNERS_2025.map((p) => `
    <tr><td>${p.name}</td><td class="num">${p.total.toFixed(2)}</td><td class="num">${p.exports.toFixed(2)}</td>
    <td class="num">${p.imports.toFixed(2)}</td><td class="num">${p.share.toFixed(1)}%</td></tr>`).join('');
  return `
  <section class="hero slim"><h1>Trade &amp; prices</h1>
  <p class="lede">Goods trade hit ¥45.47 trillion in 2025, with a surplus of ¥8.51 trillion — while consumer
  prices were flat.</p></section>
  <section class="cards">
    <article class="card wide">
      <h2>Exports and imports <span class="unit">billion yuan</span></h2>
      ${groupedBars(EXPORTS, IMPORTS, YEARS.map(String), { aLabel: 'Exports', bLabel: 'Imports' })}
      <p class="note">${NOTES.trade}</p>
    </article>
    <article class="card">
      <h2>2025 in trade</h2>
      <ul class="facts">
        <li>Exports <strong>¥26.99 trillion</strong>, +6.1%</li>
        <li>Imports <strong>¥18.48 trillion</strong>, +0.5%</li>
        <li>Surplus <strong>¥8.51 trillion</strong> — about $1.19 trillion</li>
        <li>New-energy vehicle exports are counted in the total; 16.52 million NEVs were built in 2025.</li>
      </ul>
    </article>
  </section>
  <section class="card wide">
    <h2>Biggest trading partners, 2025 <span class="unit">trillion yuan</span></h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Partner</th><th class="num">Total trade</th><th class="num">Exports</th>
      <th class="num">Imports</th><th class="num">Share</th></tr></thead>
      <tbody>${partnerRows}</tbody></table></div>
    <p class="note">${NOTES.partners}</p>
  </section>
  <section class="cards">
    <article class="card">
      <h2>Consumer prices <span class="unit">CPI, %</span></h2>
      ${lineChart(CPI, YEARS.map(String), { unit: '%' })}
      <p class="note">CPI was flat in 2025 (0.0%), after +0.2% in both 2023 and 2024.</p>
    </article>
    <article class="card">
      <h2>Unemployment <span class="unit">surveyed urban, %</span></h2>
      ${lineChart(JOBLESS, YEARS.map(String), { unit: '%' })}
      <p class="note">12.67 million new urban jobs were created in 2025; the average surveyed rate was 5.2%. ${NOTES.jobless}</p>
    </article>
    <article class="card">
      <h2>Incomes, 2025</h2>
      <ul class="facts">
        <li>Per person: <strong>¥43,377</strong>, +5.0% real</li>
        <li>Urban residents: <strong>¥56,502</strong></li>
        <li>Rural residents: <strong>¥24,456</strong></li>
        <li>Urban income is <strong>2.31×</strong> rural income</li>
      </ul>
      <p class="note">${NOTES.income}</p>
    </article>
  </section>`;
}
