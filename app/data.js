/* Japan in Figures — the data behind the site.
   Every figure carries its source and year. Values are the published
   figures of the source named; series are rounded to one decimal for
   charting. Nothing here is estimated by this site. */

const DATA = {
  country: {
    name: "Japan",
    japanese: "日本",
    capital: "Tokyo",
    region: "East Asia & Pacific",
    areaKm2: 377975,
    areaSource: "World Bank, World Development Indicators, 2024",
    currency: "Japanese yen (JPY)",
    updated: "26 November 2026"
  },

  /* Headline indicators by year, 2020-2024. Sources: World Bank WDI
     (2025 vintage) unless a row says otherwise. */
  years: [2020, 2021, 2022, 2023, 2024],
  byYear: {
    2020: { populationM: 126.1, gdpTn: 5.04, gdpGrowth: -4.2, gdpPerCapita: 39968,
            cpi: 0.0, unemployment: 2.8, lifeExpectancy: 84.0 },
    2021: { populationM: 125.7, gdpTn: 5.03, gdpGrowth: 2.6, gdpPerCapita: 40016,
            cpi: -0.2, unemployment: 2.8, lifeExpectancy: 84.0 },
    2022: { populationM: 125.1, gdpTn: 4.26, gdpGrowth: 1.0, gdpPerCapita: 34052,
            cpi: 2.5, unemployment: 2.6, lifeExpectancy: 84.0 },
    2023: { populationM: 124.5, gdpTn: 4.21, gdpGrowth: 1.9, gdpPerCapita: 33815,
            cpi: 3.3, unemployment: 2.6, lifeExpectancy: 84.0 },
    2024: { populationM: 124.0, gdpTn: 4.03, gdpGrowth: 0.1, gdpPerCapita: 32487,
            cpi: 2.7, unemployment: 2.5, lifeExpectancy: 84.0 }
  },

  /* Exact headline values for the latest year (2024). */
  latest: {
    population: { value: 123975371, display: "123.98 million",
      source: "World Bank, World Development Indicators, 2024" },
    gdp: { value: 4.03, display: "$4.03 trillion",
      source: "World Bank, World Development Indicators, 2024" },
    gdpPerCapita: { value: 32487, display: "$32,487",
      source: "World Bank, World Development Indicators, 2024" },
    gdpPerCapitaPPP: { value: 54156, display: "$54,156",
      source: "World Bank, World Development Indicators, 2024" },
    lifeExpectancy: { value: 84.0, display: "84.0 years",
      source: "World Bank, World Development Indicators, 2024" },
    fertility: { value: 1.15, display: "1.15 children per woman",
      source: "Ministry of Health, Labour and Welfare, 2024" },
    medianAge: { value: 49.5, display: "49.5 years",
      source: "United Nations, World Population Prospects, 2024" },
    urbanShare: { value: 92.2, display: "92.2%",
      source: "World Bank, World Development Indicators, 2024" },
    infantMortality: { value: 1.8, display: "1.8 per 1,000 live births",
      source: "World Bank, World Development Indicators, 2024" },
    tradeShareGdp: { value: 46.4, display: "46.4% of GDP",
      source: "World Bank, World Development Indicators, 2024" },
    govDebt: { value: 236.7, display: "236.7% of GDP",
      source: "IMF, World Economic Outlook, 2024" }
  },

  /* Population trend, millions, World Bank WDI. */
  populationSeries: [
    { year: 2015, value: 127.1 }, { year: 2016, value: 127.0 },
    { year: 2017, value: 126.7 }, { year: 2018, value: 126.4 },
    { year: 2019, value: 126.2 }, { year: 2020, value: 126.1 },
    { year: 2021, value: 125.7 }, { year: 2022, value: 125.1 },
    { year: 2023, value: 124.5 }, { year: 2024, value: 124.0 }
  ],
  populationSource: "World Bank, World Development Indicators, 2015–2024",

  /* Age structure, % of population, World Bank WDI. */
  ageStructure: {
    2015: { young: 12.6, working: 61.1, senior: 26.3 },
    2024: { young: 11.4, working: 58.8, senior: 29.8 }
  },
  ageSource: "World Bank, World Development Indicators, 2015 and 2024",

  /* Real GDP growth, % per year, World Bank WDI. */
  gdpGrowthSeries: [
    { year: 2019, value: -0.4 }, { year: 2020, value: -4.2 },
    { year: 2021, value: 2.6 }, { year: 2022, value: 1.0 },
    { year: 2023, value: 1.9 }, { year: 2024, value: 0.1 }
  ],
  gdpGrowthSource: "World Bank, World Development Indicators, 2019–2024",

  /* Nominal GDP, current US$ trillion, World Bank WDI. */
  gdpSeries: [
    { year: 2019, value: 5.12 }, { year: 2020, value: 5.04 },
    { year: 2021, value: 5.03 }, { year: 2022, value: 4.26 },
    { year: 2023, value: 4.21 }, { year: 2024, value: 4.03 }
  ],
  gdpSource: "World Bank, World Development Indicators, 2019–2024",

  /* Consumer prices, annual % change, World Bank WDI. */
  cpiSeries: [
    { year: 2019, value: 0.5 }, { year: 2020, value: 0.0 },
    { year: 2021, value: -0.2 }, { year: 2022, value: 2.5 },
    { year: 2023, value: 3.3 }, { year: 2024, value: 2.7 }
  ],
  cpiSource: "World Bank, World Development Indicators, 2019–2024",

  /* Unemployment, % of labour force, World Bank / ILO modelled estimate. */
  unemploymentSeries: [
    { year: 2019, value: 2.4 }, { year: 2020, value: 2.8 },
    { year: 2021, value: 2.8 }, { year: 2022, value: 2.6 },
    { year: 2023, value: 2.6 }, { year: 2024, value: 2.5 }
  ],
  unemploymentSource: "World Bank / ILO modelled estimate, 2019–2024",

  /* Trade in goods, trillion yen, Ministry of Finance customs statistics. */
  trade: {
    2024: { exports: 107.9, imports: 112.9, balance: -5.0 },
    source: "Ministry of Finance, Trade Statistics of Japan, 2024"
  },

  /* Ten largest prefectures, 2020 Population Census, Statistics Bureau
     of Japan. Populations in millions; share is of the national total. */
  prefectures: [
    { name: "Tokyo", region: "Kanto", populationM: 14.05, share: 11.1 },
    { name: "Kanagawa", region: "Kanto", populationM: 9.24, share: 7.3 },
    { name: "Osaka", region: "Kansai", populationM: 8.84, share: 7.0 },
    { name: "Aichi", region: "Chubu", populationM: 7.54, share: 6.0 },
    { name: "Saitama", region: "Kanto", populationM: 7.34, share: 5.8 },
    { name: "Chiba", region: "Kanto", populationM: 6.28, share: 5.0 },
    { name: "Hyogo", region: "Kansai", populationM: 5.47, share: 4.3 },
    { name: "Hokkaido", region: "Hokkaido", populationM: 5.22, share: 4.1 },
    { name: "Fukuoka", region: "Kyushu", populationM: 5.14, share: 4.1 },
    { name: "Shizuoka", region: "Chubu", populationM: 3.63, share: 2.9 }
  ],
  prefectureSource: "Statistics Bureau of Japan, 2020 Population Census",

  labour: {
    participation: { value: 63.4, display: "63.4% of people aged 15+",
      source: "ILO, modelled estimate, 2025" },
    youthUnemployment: { value: 3.9, display: "3.9% of ages 15–24",
      source: "World Bank / ILO modelled estimate, 2025" },
    lifeMen: { value: 81.1, display: "81.1 years",
      source: "Statistics Bureau of Japan, 2023" },
    lifeWomen: { value: 87.1, display: "87.1 years",
      source: "Statistics Bureau of Japan, 2023" }
  },

  /* Every source the site cites, for the Sources page. */
  sources: [
    { name: "World Bank, World Development Indicators",
      note: "Population, GDP, GDP per capita, growth, inflation, unemployment, life expectancy, age structure, urban share, infant mortality, trade share. Vintage August 2025; latest year 2024.",
      url: "data.worldbank.org" },
    { name: "Statistics Bureau of Japan, Population Census 2020",
      note: "Prefecture populations and life expectancy by sex (2023).",
      url: "stat.go.jp" },
    { name: "Ministry of Health, Labour and Welfare (MHLW)",
      note: "Total fertility rate 1.15, 2024 (vital statistics, June 2025 release).",
      url: "mhlw.go.jp" },
    { name: "Ministry of Finance, Trade Statistics of Japan",
      note: "Exports and imports of goods, 2024, customs-clearance basis, in yen.",
      url: "customs.go.jp" },
    { name: "IMF, World Economic Outlook",
      note: "General government gross debt, 236.7% of GDP, 2024 (October 2025 database).",
      url: "imf.org" },
    { name: "United Nations, World Population Prospects 2024",
      note: "Median age 49.5 years, 2024.",
      url: "population.un.org" },
    { name: "ILO, ILOSTAT modelled estimates",
      note: "Labour force participation 63.4% (2025) and youth unemployment 3.9% (2025).",
      url: "ilostat.ilo.org" }
  ],

  methodNote: "Figures are shown exactly as their source published them, with the year of observation next to each one. Series are rounded to one decimal place for charting; the headline cards show the full published value. The yen–dollar conversion on the Economy page uses a fixed illustrative rate of ¥150 per US$1 and is labelled as such — it is not a market rate. This site is an independent atlas: it is not affiliated with, and does not reproduce the branding of, any statistics office."
};
