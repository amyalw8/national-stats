// China in Numbers — the figures behind the site.
// Every number below is a published figure from the National Bureau of
// Statistics of China (NBS) statistical communiqués and releases, plus the
// provincial statistical bureaus for the provincial table.
// 2025 is preliminary; 2020-2023 GDP is revised after the fifth national
// economic census. Hong Kong, Macao and Taiwan are not included.
// Units are stated next to each series; nothing here is invented.

export const YEARS = [2020, 2021, 2022, 2023, 2024, 2025];

// GDP at current prices, billion yuan.
export const GDP = [103486.8, 117382.3, 123402.9, 129427.2, 134908.4, 140187.9];
// Real GDP growth, % year on year.
export const GDP_GROWTH = [2.2, 8.6, 3.0, 5.2, 5.0, 5.0];
// Population at year end, million.
export const POPULATION = [1411.78, 1412.6, 1411.75, 1409.67, 1408.28, 1404.89];
// Consumer prices, % year on year.
export const CPI = [2.5, 0.9, 2.0, 0.2, 0.2, 0.0];
// Surveyed urban unemployment rate, annual average, %.
export const JOBLESS = [5.6, 5.1, 5.6, 5.2, 5.1, 5.2];
// Goods exports and imports, billion yuan.
export const EXPORTS = [17933, 21735, 23965, 23773, 25455, 26990];
export const IMPORTS = [14224, 17365, 18100, 17985, 18394, 18480];

// 2025 in more detail (preliminary, NBS statistical communiqué, Feb 2026).
export const FACTS_2025 = {
  gdpTrillion: 140.19,
  gdpUsdTrillion: 19.63,
  populationMillion: 1404.89,
  populationChange: -3.39,
  birthsMillion: 7.92,
  deathsMillion: 11.31,
  urbanShare: 67.89,
  urbanPopulationMillion: 953.8,
  perCapitaGdpYuan: 99665,
  cpi: 0.0,
  jobless: 5.2,
  newUrbanJobsMillion: 12.67,
  disposableIncomeYuan: 43377,
  disposableIncomeUrbanYuan: 56502,
  disposableIncomeRuralYuan: 24456,
  grainMillionTonnes: 714.88,
  nevMillionUnits: 16.52,
  rdBillionYuan: 3926.2,
  rdShareGdp: 2.8,
};

// Value added by sector, 2025 (billion yuan) and its share of GDP.
export const SECTORS_2025 = [
  { name: 'Primary (farming, forestry, fishing)', value: 9334.7, share: 6.7, growth: 3.9 },
  { name: 'Secondary (industry and construction)', value: 49965.3, share: 35.6, growth: 4.5 },
  { name: 'Tertiary (services)', value: 80887.9, share: 57.7, growth: 5.4 },
];

// Provincial GDP (billion yuan, preliminary) and year-end population
// (million), 2025, from the provincial statistical bureaus via NBS.
export const PROVINCES = [
  { name: 'Guangdong', region: 'East', gdp: 14584.7, pop: 128.59 },
  { name: 'Jiangsu', region: 'East', gdp: 14235.2, pop: 85.18 },
  { name: 'Shandong', region: 'East', gdp: 10319.8, pop: 100.43 },
  { name: 'Zhejiang', region: 'East', gdp: 9454.5, pop: 67.01 },
  { name: 'Sichuan', region: 'West', gdp: 6766.5, pop: 83.18 },
  { name: 'Henan', region: 'Central', gdp: 6663.3, pop: 97.44 },
  { name: 'Hubei', region: 'Central', gdp: 6266.1, pop: 58.11 },
  { name: 'Fujian', region: 'East', gdp: 6019.9, pop: 41.9 },
  { name: 'Shanghai', region: 'East', gdp: 5670.9, pop: 24.85 },
  { name: 'Hunan', region: 'Central', gdp: 5530.9, pop: 65.13 },
  { name: 'Anhui', region: 'Central', gdp: 5298.9, pop: 60.82 },
  { name: 'Beijing', region: 'East', gdp: 5207.3, pop: 21.83 },
];

// Per-capita GDP of a province, yuan, from its GDP and population.
export function perCapita(p) {
  return Math.round((p.gdp * 1e9) / (p.pop * 1e6));
}

// The newest quarterly and monthly figures, 2026 so far (NBS releases of
// 19 October and 16 November 2026). Kept separate from the 2020–2025 annual
// series: the coverage is different, so they are shown in their own block.
export const LATEST_2026 = {
  gdpJanSepTrillion: 107.11,
  gdpGrowthJanSep: 4.6,
  gdpQ1: 5.0,
  gdpQ2: 4.3,
  gdpQ3: 4.5,
  gdpQ3QoQ: 1.2,
  gdpQ3Trillion: 37.54,
  cpiJanSep: 0.9,
  coreCpiJanSep: 1.1,
  cpiOct: 0.7,
  coreCpiOct: 0.8,
  joblessJanSep: 5.2,
  joblessOct: 5.1,
  joblessJanOct: 5.2,
  tradeJanOctTrillion: 44.81,
  tradeGrowthJanOct: 20.0,
  exportsJanOctTrillion: 25.99,
  exportsGrowthJanOct: 17.6,
  importsJanOctTrillion: 18.82,
  importsGrowthJanOct: 23.6,
  tradeOctTrillion: 4.87,
  tradeOctGrowth: 31.2,
  exportsOctGrowth: 28.7,
  importsOctGrowth: 34.7,
  industryOct: 4.8,
  retailOctTrillion: 4.65,
  retailOctGrowth: 0.4,
  retailJanOctTrillion: 41.65,
  retailJanOctGrowth: 1.0,
};

// Short notes the site shows beside the figures.
export const NOTES = {
  gdp: 'GDP at current prices. 2025 is preliminary; 2020–2023 revised after the fifth national economic census.',
  population: 'Mainland population at year end. It has fallen for four years running: −0.85m in 2022, −2.08m in 2023, −1.39m in 2024, −3.39m in 2025.',
  trade: 'Goods trade at current prices, General Administration of Customs. 2025 surplus: ¥8.51 trillion (about $1.19 trillion).',
  income: 'Per-capita disposable income, 2025: ¥43,377, up 5.0% in real terms. Urban ¥56,502; rural ¥24,456.',
};
