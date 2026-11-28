// China in Numbers — the figures behind the site.
// Every number below is a published figure from the National Bureau of
// Statistics of China (NBS) statistical communiqués and releases, the General
// Administration of Customs for trade, and the provincial statistical bureaus
// for the provincial table.
// 2025 is preliminary. Annual GDP for 2015–2024 is the series revised after
// the fifth national economic census (December 2024); growth rates are the
// revised ones too. Hong Kong, Macao and Taiwan are not included.
// Units are stated next to each series; nothing here is invented.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// GDP at current prices, billion yuan.
export const GDP = [70251.2, 76119.3, 84738.3, 93601.0, 100587.2, 103486.8, 117382.3, 123402.9, 129427.2, 134806.6, 140187.9];
// Real GDP growth, % year on year (revised series, fifth economic census).
export const GDP_GROWTH = [7.0, 6.8, 6.9, 6.8, 6.1, 2.3, 8.6, 3.1, 5.4, 5.0, 5.0];
// Population at year end, million.
export const POPULATION = [1374.62, 1382.71, 1390.08, 1395.38, 1400.05, 1411.78, 1412.6, 1411.75, 1409.67, 1408.28, 1404.89];
// Consumer prices, % year on year.
export const CPI = [1.4, 2.0, 1.6, 2.1, 2.9, 2.5, 0.9, 2.0, 0.2, 0.2, 0.0];
// Surveyed urban unemployment rate, annual average, %. The surveyed rate
// starts in 2018; 2015–2017 are null (the older registered urban rate was
// 4.05% in 2015, 4.02% in 2016 and 3.90% in 2017).
export const JOBLESS = [null, null, null, 4.9, 5.2, 5.6, 5.1, 5.6, 5.2, 5.1, 5.2];
// Goods exports and imports, billion yuan.
export const EXPORTS = [14117, 13842, 15330, 16424, 17234, 17933, 21735, 23965, 23773, 25455, 26990];
export const IMPORTS = [10434, 10497, 12456, 14091, 14314, 14224, 17365, 18100, 17985, 18394, 18480];

// United States, 2015–2025 — World Bank, World Development Indicators
// (WDI release 2026-11-11). GDP and trade in current US dollars; population is
// the midyear estimate; CPI is annual consumer-price inflation; unemployment is
// the modelled ILO estimate as a share of the labour force. Two series are not
// yet published for 2025 in WDI (CPI, goods-and-services trade), so those
// entries are null and shown as "not yet published" on the site.
export const US_GDP_USD_BN = [18295, 18805, 19612, 20657, 21540, 21375, 23726, 26055, 27812, 29298, 30770];
export const US_GDP_PC_USD = [56849, 57977, 60048, 62876, 65228, 64465, 71441, 78009, 82587, 86170, 90027];
export const US_POP_M = [321.82, 324.35, 326.61, 328.53, 330.23, 331.58, 332.10, 334.00, 336.76, 340.00, 341.78];
export const US_CPI = [0.12, 1.26, 2.13, 2.44, 1.81, 1.23, 4.70, 8.00, 4.12, 2.95, null];
export const US_JOBLESS = [5.28, 4.87, 4.36, 3.90, 3.67, 8.06, 5.35, 3.65, 3.64, 4.02, 4.20];
export const US_EXPORTS_BN = [2271, 2236, 2388, 2538, 2539, 2164, 2569, 3037, 3078, 3219, null];
export const US_IMPORTS_BN = [2795, 2739, 2932, 3131, 3117, 2782, 3418, 3974, 3860, 4114, null];

// Public money, 2015–2025. General public budget revenue and expenditure,
// billion yuan (Ministry of Finance budget reports and the NBS statistical
// communiqués; 2025 is the executive accounts). Broad money M2 at year end,
// trillion yuan (People's Bank of China financial statistics reports).
// Foreign-exchange reserves at year end, billion US dollars (State
// Administration of Foreign Exchange).
export const FISCAL_REVENUE_BN = [15222, 15955, 17257, 18335, 19038, 18285, 20254, 20370, 21678, 21970, 21605];
export const FISCAL_EXPENDITURE_BN = [17577, 18784, 20330, 22091, 23886, 24562, 24632, 26061, 27457, 28461, 28740];
export const M2_TN = [139.23, 155.01, 167.68, 182.67, 198.65, 218.68, 238.29, 266.43, 292.27, 313.53, 340.29];
export const FX_RESERVES_BN = [3330, 3011, 3140, 3073, 3108, 3217, 3250, 3128, 3240, 3202, 3358];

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
  ruralPopulationMillion: 451.09,
  maleMillion: 716.85,
  femaleMillion: 688.04,
  age015Million: 230.15,
  age015Share: 16.4,
  age1659Million: 851.36,
  age1659Share: 60.6,
  age60plusMillion: 323.38,
  age60plusShare: 23.0,
  age65plusMillion: 223.65,
  age65plusShare: 15.9,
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

// Biggest trading partners, 2025 (billion yuan, General Administration of
// Customs, January 2026). ASEAN is the largest partner for the sixth year
// running; the United States fell to third, down 18.2% on 2024.
export const PARTNERS_2025 = [
  { name: 'ASEAN', total: 7.55, exports: 4.76, imports: 2.79, share: 16.6 },
  { name: 'European Union', total: 5.93, exports: 4.01, imports: 1.92, share: 13.0 },
  { name: 'United States', total: 4.01, exports: 3.01, imports: 1.00, share: 8.8 },
];
export const BELT_ROAD_2025 = { total: 23.6, share: 51.9, growth: 6.3 };

// Provincial GDP (billion yuan, preliminary) and year-end population
// (million), 2025 — all 31 provinces, from the provincial statistical
// bureaus via NBS. Regions follow the NBS four-region split.
export const PROVINCES = [
  { name: 'Guangdong', region: 'East', gdp: 14584.7, pop: 128.59 },
  { name: 'Jiangsu', region: 'East', gdp: 14235.2, pop: 85.18 },
  { name: 'Shandong', region: 'East', gdp: 10319.8, pop: 100.43 },
  { name: 'Zhejiang', region: 'East', gdp: 9454.5, pop: 67.01 },
  { name: 'Sichuan', region: 'West', gdp: 6766.5, pop: 83.18 },
  { name: 'Henan', region: 'Central', gdp: 6663.3, pop: 97.44 },
  { name: 'Hubei', region: 'Central', gdp: 6266.1, pop: 58.11 },
  { name: 'Fujian', region: 'East', gdp: 6019.9, pop: 41.90 },
  { name: 'Shanghai', region: 'East', gdp: 5670.9, pop: 24.85 },
  { name: 'Hunan', region: 'Central', gdp: 5530.9, pop: 64.92 },
  { name: 'Anhui', region: 'Central', gdp: 5298.9, pop: 60.82 },
  { name: 'Beijing', region: 'East', gdp: 5207.3, pop: 21.80 },
  { name: 'Hebei', region: 'East', gdp: 4930.5, pop: 73.54 },
  { name: 'Shaanxi', region: 'West', gdp: 3655.1, pop: 39.36 },
  { name: 'Jiangxi', region: 'Central', gdp: 3602.0, pop: 44.74 },
  { name: 'Chongqing', region: 'West', gdp: 3375.8, pop: 31.87 },
  { name: 'Liaoning', region: 'Northeast', gdp: 3318.3, pop: 41.31 },
  { name: 'Yunnan', region: 'West', gdp: 3276.6, pop: 46.44 },
  { name: 'Guangxi', region: 'West', gdp: 2972.7, pop: 49.89 },
  { name: 'Inner Mongolia', region: 'West', gdp: 2671.0, pop: 23.74 },
  { name: 'Shanxi', region: 'Central', gdp: 2549.6, pop: 34.24 },
  { name: 'Guizhou', region: 'West', gdp: 2356.2, pop: 38.57 },
  { name: 'Xinjiang', region: 'West', gdp: 2146.2, pop: 26.39 },
  { name: 'Tianjin', region: 'East', gdp: 1854.0, pop: 13.63 },
  { name: 'Heilongjiang', region: 'Northeast', gdp: 1687.8, pop: 30.01 },
  { name: 'Jilin', region: 'Northeast', gdp: 1497.4, pop: 22.97 },
  { name: 'Gansu', region: 'West', gdp: 1369.8, pop: 24.43 },
  { name: 'Hainan', region: 'East', gdp: 810.9, pop: 10.55 },
  { name: 'Ningxia', region: 'West', gdp: 569.6, pop: 7.32 },
  { name: 'Qinghai', region: 'West', gdp: 412.2, pop: 5.92 },
  { name: 'Tibet', region: 'West', gdp: 303.2, pop: 3.74 },
];

// Per-capita GDP of a province, yuan, from its GDP and population.
export function perCapita(p) {
  return Math.round((p.gdp * 1e9) / (p.pop * 1e6));
}

// The newest quarterly and monthly figures, 2026 so far (NBS releases of
// 19 October and 16 November 2026). Kept separate from the 2015–2025 annual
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
  gdp: 'GDP at current prices. 2025 is preliminary; 2015–2024 is the series revised after the fifth national economic census, so 2024 GDP is ¥134,806.6bn on the revised basis and growth rates are the revised ones (2023: 5.4%, 2022: 3.1%, 2020: 2.3%).',
  population: 'Mainland population at year end. It has fallen for four years running: −0.85m in 2022, −2.08m in 2023, −1.39m in 2024, −3.39m in 2025.',
  age: 'Age structure at the end of 2025 (NBS communiqué, Table 1): 0–15: 230.15m (16.4%), 16–59: 851.36m (60.6%), 60 and over: 323.38m (23.0%), of which 65 and over: 223.65m (15.9%).',
  trade: 'Goods trade at current prices, General Administration of Customs. 2025 surplus: ¥8.51 trillion (about $1.19 trillion).',
  partners: 'Biggest partners, 2025 (Customs, January 2026): ASEAN ¥7.55tn (16.6% of all trade), EU ¥5.93tn (13.0%), United States ¥4.01tn (8.8%). Trade with Belt and Road countries was ¥23.6tn, 51.9% of the total.',
  income: 'Per-capita disposable income, 2025: ¥43,377, up 5.0% in real terms. Urban ¥56,502; rural ¥24,456.',
  jobless: 'The surveyed urban unemployment rate starts in 2018 (2018: 4.9%, 2019: 5.2%). The older registered urban rate was 4.05% in 2015, 4.02% in 2016 and 3.90% in 2017.',
  fiscal: 'General public budget: revenue ¥21.60 trillion in 2025, down 1.7% on 2024 — the first fall since 2020 — against expenditure of ¥28.74 trillion, so spending exceeded revenue by ¥7.14 trillion. M2 was ¥340.29 trillion at the end of 2025 (+8.5%); foreign-exchange reserves were $3.36 trillion. Sources: Ministry of Finance budget reports, NBS statistical communiqués, People\u2019s Bank of China, State Administration of Foreign Exchange.',
  compare: 'United States figures: World Bank, World Development Indicators (release 2026-11-11). Currencies differ — China in yuan, the United States in dollars — except that the NBS communiqué also publishes China\u2019s 2025 GDP in dollars ($19.63 trillion). China\u2019s trade is goods only (Customs); the US trade figures are goods and services, so the two trade columns are not like-for-like. US CPI and US trade for 2025 are not yet published in WDI.',
};
