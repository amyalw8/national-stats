// China in Numbers — the figures behind the site.
// Every number below is a published figure from the National Bureau of
// of Statistics of China (NBS) statistical communiqués and releases.
// 2024 is preliminary; 2020-2023 GDP is revised after the fifth national
// economic census. Hong Kong, Macao and Taiwan are not included.
// Units are stated next to each series; nothing here is invented.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// GDP at current prices, billion yuan.
export const GDP = [103486.8, 117382.3, 123402.9, 129427.2, 134908.4];
// Real GDP growth, % year on year.
export const GDP_GROWTH = [2.2, 8.6, 3.0, 5.2, 5.0];
// Population at year end, million.
export const POPULATION = [1411.78, 1412.6, 1411.75, 1409.67, 1408.28];
// Consumer prices, % year on year.
export const CPI = [2.5, 0.9, 2.0, 0.2, 0.2];
// Surveyed urban unemployment rate, annual average, %.
export const JOBLESS = [5.6, 5.1, 5.6, 5.2, 5.1];
// Goods exports and imports, billion yuan.
export const EXPORTS = [17933, 21735, 23965, 23773, 25455];
export const IMPORTS = [14224, 17365, 18100, 17985, 18394];

// 2024 in more detail (preliminary, NBS statistical communiqué, Feb 2025).
export const FACTS_2024 = {
  gdpTrillion: 134.91,
  gdpUsdTrillion: 18.77,
  populationMillion: 1408.28,
  populationChange: -1.39,
  birthsMillion: 9.54,
  deathsMillion: 10.93,
  urbanShare: 67.0,
  urbanPopulationMillion: 943.5,
  perCapitaGdpYuan: 95749,
  cpi: 0.2,
  jobless: 5.1,
  newUrbanJobsMillion: 12.56,
  disposableIncomeYuan: 41314,
  disposableIncomeUrbanYuan: 54188,
  disposableIncomeRuralYuan: 23119,
  grainMillionTonnes: 706.5,
  nevMillionUnits: 12.89,
  rdBillionYuan: 3613.0,
  rdShareGdp: 2.68,
};

// Value added by sector, 2024 (billion yuan) and its share of GDP.
export const SECTORS_2024 = [
  { name: 'Primary (farming, forestry, fishing)', value: 9141.4, share: 6.8, growth: 3.5 },
  { name: 'Secondary (industry and construction)', value: 49208.5, share: 36.5, growth: 5.3 },
  { name: 'Tertiary (services)', value: 76558.5, share: 56.7, growth: 5.0 },
];

// Provincial GDP (billion yuan, preliminary) and year-end population
// (million), 2024, from the provincial statistical bureaus via NBS.
export const PROVINCES = [
  { name: 'Guangdong', region: 'East', gdp: 14163.4, pop: 127.8 },
  { name: 'Jiangsu', region: 'East', gdp: 13700.8, pop: 85.26 },
  { name: 'Shandong', region: 'East', gdp: 9856.6, pop: 99.39 },
  { name: 'Zhejiang', region: 'East', gdp: 9013.1, pop: 66.27 },
  { name: 'Sichuan', region: 'West', gdp: 6469.7, pop: 83.47 },
  { name: 'Henan', region: 'Central', gdp: 6359.0, pop: 98.15 },
  { name: 'Hubei', region: 'Central', gdp: 6001.3, pop: 58.38 },
  { name: 'Fujian', region: 'East', gdp: 5770.2, pop: 41.87 },
  { name: 'Shanghai', region: 'East', gdp: 5392.7, pop: 24.8 },
  { name: 'Hunan', region: 'Central', gdp: 5323.0, pop: 65.6 },
  { name: 'Anhui', region: 'Central', gdp: 5061.2, pop: 61.13 },
  { name: 'Beijing', region: 'East', gdp: 4984.3, pop: 21.86 },
];

// Per-capita GDP of a province, yuan, from its GDP and population.
export function perCapita(p) {
  return Math.round((p.gdp * 1e9) / (p.pop * 1e6));
}

// Short notes the site shows beside the figures.
export const NOTES = {
  gdp: 'GDP at current prices. 2024 is preliminary; 2020–2023 revised after the fifth national economic census.',
  population: 'Mainland population at year end. It has fallen for three years running: −0.85m in 2022, −2.08m in 2023, −1.39m in 2024.',
  trade: 'Goods trade at current prices, General Administration of Customs. 2024 surplus: ¥7.06 trillion (about $992 billion).',
  income: 'Per-capita disposable income, 2024: ¥41,314, up 5.1% in real terms. Urban ¥54,188; rural ¥23,119.',
};
