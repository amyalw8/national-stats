# China in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/amyalw8/national-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/amyalw8/national-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for China, 2015–2025 — built as plain static files that run
offline in a browser, on desktop and on phone.

## What it covers

- **Overview** — six key indicators for the year you pick (GDP, population, CPI,
  unemployment, goods trade, GDP per person) and the GDP series 2015–2025, plus a
  "2026 so far" block with the latest quarterly and monthly figures (GDP, CPI,
  jobs, trade, industry, retail).
- **People** — population trend 2015–2025, births and deaths, age structure,
  who is growing and who is shrinking, and a sortable, searchable table of all
  31 provinces by population.
- **Economy** — GDP and growth 2015–2025, the three sectors as a donut chart,
  the provincial GDP ranking for all 31 provinces with a region filter
  (East / Central / West / Northeast), and a public-money block: general public
  budget revenue and spending, broad money M2 and foreign-exchange reserves.
- **Regions** — all thirty-one provinces side by side, filterable by region.
  Tick any two or three provinces to compare them in a side-by-side table
  (GDP, population, GDP per person, share of national GDP) with a bar chart.
- **Trade & prices** — exports vs imports 2015–2025, the biggest trading partners
  (ASEAN, EU, United States), CPI, unemployment and incomes.
- **China vs US** — the two largest economies side by side, 2015–2025: GDP,
  GDP per person, population, CPI, unemployment and trade, for the year you
  pick and for every year in the series.

Download the figures: a "Download data (CSV)" button on the Overview gives the
2015–2025 annual series, and the provincial tables on People and Economy give
the 31-province table — both built from the same figures the pages show.

Every figure is a published figure from the National Bureau of Statistics of China
(statistical communiqués; 2025 preliminary; 2015–2024 GDP is the series revised
after the fifth national economic census), the General Administration of Customs
for trade, and the provincial statistical bureaus. The public-money block adds
the Ministry of Finance budget reports, the People's Bank of China (M2) and the
State Administration of Foreign Exchange (reserves). The United States figures
on the comparison page are the World Bank's World Development Indicators;
China is shown in yuan and the United States in dollars, with no conversion
except the one dollar figure the NBS publishes (China's 2025 GDP, $19.63
trillion). Nothing is fetched over the network: charts are hand-drawn SVG, data
lives in `app/data.js`, and the whole site works from its own files.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Hand it in (writes `/output/dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/` — the site: `index.html`, `style.css`, `main.js` (router + controls),
  `views.js` (the six views), `charts.js` (SVG chart helpers), `data.js` (the figures)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — 4 real renders of the site running in a browser
- `main.ts` — copies `app/` + `screenshots/` to `/output` and writes `dossier.json`

---

<sub>Entered on [make.fun](https://make.fun/?ref=p1egp22a&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
