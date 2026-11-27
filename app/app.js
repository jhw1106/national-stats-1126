/* Japan in Figures — the site's behaviour.
   Hash router (#/, #/population, #/economy, #/labour, #/sources) plus the
   controls on each page: the year selector, the economy tabs, the
   yen/dollar toggle, and the sortable, filterable prefecture table.
   All state lives in the page; nothing is fetched. */

const state = {
  year: 2024,
  econTab: "growth",
  currency: "usd",
  sortKey: "populationM",
  sortDir: -1,
  filter: ""
};

const $ = sel => document.querySelector(sel);

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function sourceLine(text) {
  return '<p class="source">Source: ' + esc(text) + '</p>';
}

function statCard(label, value, note) {
  return '<article class="card"><p class="card-label">' + esc(label) +
    '</p><p class="card-value">' + esc(value) + '</p><p class="card-note">' +
    esc(note) + '</p></article>';
}

/* ---------- Overview ---------- */

function renderOverview() {
  const y = DATA.byYear[state.year];
  const l = DATA.latest;
  return '' +
    '<section class="hero"><h1>Japan in figures</h1>' +
    '<p class="lede">One country, honestly counted. Population, economy, ' +
    'work and prices — every figure with its source and year.</p>' +
    '<p class="meta">Country: Japan (' + esc(DATA.country.japanese) + ') · ' +
    'Capital ' + esc(DATA.country.capital) + ' · Area ' +
    DATA.country.areaKm2.toLocaleString("en-US") + ' km² · ' +
    'Currency ' + esc(DATA.country.currency) + '</p></section>' +

    '<section class="panel"><h2>Pick a year</h2>' +
    '<div class="year-row" role="group" aria-label="Year selector">' +
    DATA.years.map(yr =>
      '<button type="button" class="year-btn' + (yr === state.year ? ' active' : '') +
      '" data-year="' + yr + '" aria-pressed="' + (yr === state.year) + '">' + yr +
      '</button>').join("") + '</div>' +
    '<p class="hint">The cards below switch to the year you pick. Figures are ' +
    'World Bank World Development Indicators unless noted.</p>' +
    '<div class="grid">' +
    statCard("Population, " + state.year, y.populationM.toFixed(1) + " million",
      "Exact 2024 count: 123,975,371 people") +
    statCard("GDP, " + state.year, "$" + y.gdpTn.toFixed(2) + " trillion",
      "4th largest economy in the world") +
    statCard("GDP growth, " + state.year, (y.gdpGrowth > 0 ? "+" : "") +
      y.gdpGrowth.toFixed(1) + "%", "Real, year on year") +
    statCard("GDP per person, " + state.year, "$" + y.gdpPerCapita.toLocaleString("en-US"),
      "PPP: $" + l.gdpPerCapitaPPP.value.toLocaleString("en-US")) +
    statCard("Inflation (CPI), " + state.year, (y.cpi > 0 ? "+" : "") +
      y.cpi.toFixed(1) + "%", "Consumer prices, annual change") +
    statCard("Unemployment, " + state.year, y.unemployment.toFixed(1) + "%",
      "Share of the labour force") +
    statCard("Life expectancy, " + state.year, y.lifeExpectancy.toFixed(1) + " years",
      "Men 81.1 · Women 87.1 (2023)") +
    statCard("People aged 65+, 2024", "29.8%", "11.4% are under 15") +
    '</div>' + sourceLine("World Bank, World Development Indicators, 2020–2024") +
    '</section>' +

    '<section class="panel"><h2>Population is shrinking — slowly, every year</h2>' +
    '<div class="chart" id="chart-pop"></div>' +
    '<p>Japan had 127.1 million people in 2015 and 124.0 million in 2024: ' +
    'nine straight years of decline, about 300,000 people a year. Births ' +
    'fell to a record low while the share of people over 65 passed 29%.</p>' +
    sourceLine(DATA.populationSource) + '</section>' +

    '<section class="panel"><h2>Where to look next</h2><div class="grid">' +
    '<a class="card link-card" href="#/population"><span class="card-label">Population &amp; demographics</span>' +
    '<span class="card-value">124.0m people</span><span class="card-note">Age structure, prefectures, fertility →</span></a>' +
    '<a class="card link-card" href="#/economy"><span class="card-label">Economy</span>' +
    '<span class="card-value">$4.03tn GDP</span><span class="card-note">Growth, trade and prices →</span></a>' +
    '<a class="card link-card" href="#/labour"><span class="card-label">Labour &amp; prices</span>' +
    '<span class="card-value">2.5% jobless</span><span class="card-note">Jobs, wages and inflation →</span></a>' +
    '<a class="card link-card" href="#/sources"><span class="card-label">Sources &amp; method</span>' +
    '<span class="card-value">7 sources</span><span class="card-note">Where every number comes from →</span></a>' +
    '</div></section>';
}

function mountOverviewCharts() {
  const host = $("#chart-pop");
  if (host) host.appendChild(lineChart(DATA.populationSeries,
    { yLabel: "Population in millions", decimals: 1, ymin: 122, ymax: 128 }));
}

/* ---------- Population ---------- */

function renderPopulation() {
  const a = DATA.ageStructure;
  return '' +
    '<section class="panel"><h1>Population &amp; demographics</h1>' +
    '<p class="lede">Japan is the world’s oldest large society — and its ' +
    'population has fallen every year since 2011.</p><div class="grid">' +
    statCard("Population, 2024", DATA.latest.population.display,
      DATA.latest.population.source) +
    statCard("Fertility rate, 2024", DATA.latest.fertility.display,
      DATA.latest.fertility.source) +
    statCard("Median age, 2024", DATA.latest.medianAge.display,
      DATA.latest.medianAge.source) +
    statCard("Urban population, 2024", DATA.latest.urbanShare.display,
      DATA.latest.urbanShare.source) +
    statCard("Life expectancy, 2024", DATA.latest.lifeExpectancy.display,
      DATA.latest.lifeExpectancy.source) +
    statCard("Infant mortality, 2024", DATA.latest.infantMortality.display,
      DATA.latest.infantMortality.source) +
    '</div></section>' +

    '<section class="panel"><h2>How the age mix changed</h2>' +
    '<p>Between 2015 and 2024 the share of children fell and the share of ' +
    'people over 65 rose by more than three points — the working-age share ' +
    'squeezed from both ends.</p>' +
    '<h3>2024</h3><div class="chart" id="chart-age-2024"></div>' +
    '<h3>2015</h3><div class="chart" id="chart-age-2015"></div>' +
    sourceLine(DATA.ageSource) + '</section>' +

    '<section class="panel"><h2>Ten largest prefectures</h2>' +
    '<p>One in nine Japanese people lives in Tokyo. Sort the table or ' +
    'filter it by name or region.</p>' +
    '<label class="filter-label" for="pref-filter">Filter prefectures ' +
    '<input id="pref-filter" type="search" placeholder="e.g. Kanto or Osaka" ' +
    'value="' + esc(state.filter) + '"></label>' +
    '<div class="table-wrap"><table id="pref-table"><thead><tr>' +
    '<th><button type="button" data-sort="name">Prefecture</button></th>' +
    '<th><button type="button" data-sort="region">Region</button></th>' +
    '<th><button type="button" data-sort="populationM">Population (2020)</button></th>' +
    '<th><button type="button" data-sort="share">Share of Japan</button></th>' +
    '</tr></thead><tbody id="pref-body"></tbody></table></div>' +
    sourceLine(DATA.prefectureSource) + '</section>';
}

function mountPopulationCharts() {
  const a24 = $("#chart-age-2024"), a15 = $("#chart-age-2015");
  const mk = y => [
    { label: "Ages 0–14", value: DATA.ageStructure[y].young },
    { label: "Ages 15–64", value: DATA.ageStructure[y].working },
    { label: "Ages 65+", value: DATA.ageStructure[y].senior }
  ];
  if (a24) a24.appendChild(hbarChart(mk(2024), { unit: "%" }));
  if (a15) a15.appendChild(hbarChart(mk(2015), { unit: "%" }));
  renderPrefTable();
}

function renderPrefTable() {
  const body = $("#pref-body");
  if (!body) return;
  const q = state.filter.trim().toLowerCase();
  const rows = DATA.prefectures
    .filter(p => !q || p.name.toLowerCase().includes(q) ||
      p.region.toLowerCase().includes(q))
    .slice()
    .sort((a, b) => {
      const k = state.sortKey;
      const d = state.sortDir;
      if (typeof a[k] === "string") return a[k].localeCompare(b[k]) * d;
      return (a[k] - b[k]) * d;
    });
  body.innerHTML = rows.length ? rows.map(p =>
    '<tr><td>' + esc(p.name) + '</td><td>' + esc(p.region) + '</td><td>' +
    p.populationM.toFixed(2) + ' million</td><td>' + p.share.toFixed(1) +
    '%</td></tr>').join("") :
    '<tr><td colspan="4">No prefecture matches that filter.</td></tr>';
  document.querySelectorAll("#pref-table th button").forEach(btn => {
    const on = btn.getAttribute("data-sort") === state.sortKey;
    btn.textContent = btn.textContent.replace(/ [▲▼]$/, "") +
      (on ? (state.sortDir === 1 ? " ▲" : " ▼") : "");
  });
}

/* ---------- Economy ---------- */

function renderEconomy() {
  const tabs = [["growth", "Growth"], ["trade", "Trade"], ["prices", "Prices"]];
  let body = "";
  if (state.econTab === "growth") {
    body = '<div class="grid">' +
      statCard("GDP, 2024", DATA.latest.gdp.display, DATA.latest.gdp.source) +
      statCard("GDP per person, 2024", DATA.latest.gdpPerCapita.display,
        DATA.latest.gdpPerCapita.source) +
      statCard("GDP per person (PPP), 2024", DATA.latest.gdpPerCapitaPPP.display,
        DATA.latest.gdpPerCapitaPPP.source) +
      statCard("Government debt, 2024", DATA.latest.govDebt.display,
        DATA.latest.govDebt.source) + '</div>' +
      '<h3>Real GDP growth, % per year</h3><div class="chart" id="chart-growth"></div>' +
      '<p>The pandemic knocked Japan’s economy down 4.2% in 2020. It bounced ' +
      'back in 2021, then grew barely at all: 1.0% in 2022, 1.9% in 2023 and ' +
      '0.1% in 2024 — the weakest run since the 1990s.</p>' +
      sourceLine(DATA.gdpGrowthSource) +
      '<h3>GDP in current US dollars, $ trillion</h3><div class="chart" id="chart-gdp"></div>' +
      '<p>In dollars Japan’s economy looks much smaller than it did in 2019 — ' +
      'not because it shrank, but because the yen weakened: $5.12 trillion ' +
      'in 2019 became $4.03 trillion in 2024.</p>' +
      sourceLine(DATA.gdpSource);
  } else if (state.econTab === "trade") {
    const t = DATA.trade[2024];
    body = '<div class="grid">' +
      statCard("Exports of goods, 2024", "¥" + t.exports.toFixed(1) + " trillion",
        DATA.trade.source) +
      statCard("Imports of goods, 2024", "¥" + t.imports.toFixed(1) + " trillion",
        DATA.trade.source) +
      statCard("Trade balance, 2024", "¥" + t.balance.toFixed(1) + " trillion",
        "A deficit for the fourth year running") +
      statCard("Trade, share of GDP, 2024", DATA.latest.tradeShareGdp.display,
        DATA.latest.tradeShareGdp.source) + '</div>' +
      '<h3>Exports vs imports, ¥ trillion</h3><div class="chart" id="chart-trade"></div>' +
      '<p>Japan has run a goods deficit since 2021 as energy import costs rose ' +
      'faster than export earnings. Cars, machinery and electronics still ' +
      'dominate what it sells; fuel and food dominate what it buys.</p>' +
      sourceLine(DATA.trade.source);
  } else {
    body = '<div class="grid">' +
      statCard("Inflation (CPI), 2024", "+2.7%", DATA.cpiSource) +
      statCard("Inflation (CPI), 2023", "+3.3%", DATA.cpiSource) +
      statCard("Inflation (CPI), 2022", "+2.5%", DATA.cpiSource) +
      statCard("Inflation (CPI), 2021", "−0.2%", DATA.cpiSource) + '</div>' +
      '<h3>Consumer prices, annual % change</h3><div class="chart" id="chart-cpi"></div>' +
      '<p>After two decades of near-zero inflation, prices rose 2.5% in 2022 ' +
      'and 3.3% in 2023 — the fastest in forty years — then eased to 2.7% ' +
      'in 2024. The Bank of Japan ended negative interest rates in March 2024.</p>' +
      sourceLine(DATA.cpiSource);
  }
  return '' +
    '<section class="panel"><h1>Economy</h1>' +
    '<p class="lede">The world’s fourth-largest economy, growing slowly and ' +
    'paying more for what it imports than it earns from what it exports.</p>' +
    '<div class="tabs" role="tablist" aria-label="Economy sections">' +
    tabs.map(([key, label]) =>
      '<button type="button" role="tab" class="tab' +
      (state.econTab === key ? ' active' : '') + '" data-tab="' + key +
      '" aria-selected="' + (state.econTab === key) + '">' + label +
      '</button>').join("") + '</div>' +
    '<div class="currency-row"><span>GDP in: </span>' +
    '<button type="button" class="pill' + (state.currency === "usd" ? ' active' : '') +
    '" data-cur="usd">US dollars</button> ' +
    '<button type="button" class="pill' + (state.currency === "jpy" ? ' active' : '') +
    '" data-cur="jpy">Yen</button>' +
    '<span class="hint" id="cur-note"></span></div>' + body + '</section>';
}

function mountEconomyCharts() {
  const g = $("#chart-growth"), d = $("#chart-gdp"),
        t = $("#chart-trade"), c = $("#chart-cpi");
  if (g) g.appendChild(barChart(DATA.gdpGrowthSeries, { unit: "%" }));
  if (d) d.appendChild(lineChart(DATA.gdpSeries,
    { yLabel: "GDP, trillion US$", decimals: 2, ymin: 3.5, ymax: 5.5 }));
  if (t) {
    const exp = [{ year: 2024, value: DATA.trade[2024].exports }];
    const imp = [{ year: 2024, value: DATA.trade[2024].imports }];
    t.appendChild(groupedBarChart(exp, imp,
      { labelA: "Exports", labelB: "Imports" }));
  }
  if (c) c.appendChild(lineChart(DATA.cpiSeries,
    { yLabel: "CPI, % change", decimals: 1, ymin: -1, ymax: 4 }));
  const note = $("#cur-note");
  if (note) {
    note.textContent = state.currency === "jpy"
      ? "GDP 2024 ≈ ¥604 trillion at an illustrative ¥150 per US$1."
      : "GDP 2024: $4.03 trillion (World Bank, 2024).";
  }
}

/* ---------- Labour ---------- */

function renderLabour() {
  return '' +
    '<section class="panel"><h1>Labour &amp; prices</h1>' +
    '<p class="lede">Almost everyone who wants a job has one — the open ' +
    'question is what the job pays.</p><div class="grid">' +
    statCard("Unemployment, 2024", "2.5%", DATA.unemploymentSource) +
    statCard("Youth unemployment, 2025", DATA.labour.youthUnemployment.display,
      DATA.labour.youthUnemployment.source) +
    statCard("Labour force participation, 2025", DATA.labour.participation.display,
      DATA.labour.participation.source) +
    statCard("Life expectancy — men, 2023", DATA.labour.lifeMen.display,
      DATA.labour.lifeMen.source) +
    statCard("Life expectancy — women, 2023", DATA.labour.lifeWomen.display,
      DATA.labour.lifeWomen.source) +
    statCard("Inflation, 2024", "+2.7%", DATA.cpiSource) +
    '</div></section>' +
    '<section class="panel"><h2>Unemployment stayed low through everything</h2>' +
    '<div class="chart" id="chart-unemp"></div>' +
    '<p>Unemployment never topped 3% in the last six years — 2.4% before the ' +
    'pandemic, 2.8% at its worst, 2.5% in 2024. Japan’s labour market adjusts ' +
    'through hours and pay rather than layoffs, which is why wages, not jobs, ' +
    'are the live debate.</p>' + sourceLine(DATA.unemploymentSource) +
    '</section>' +
    '<section class="panel"><h2>What to watch</h2><ul class="watch">' +
    '<li><strong>Spring wage talks (shuntō):</strong> the 2024 round delivered ' +
    'the biggest base-pay rise in 33 years — about 5.1% — and the 2025 round ' +
    'held near it. Whether pay keeps beating prices decides if the 2.7% ' +
    'inflation of 2024 becomes normal.</li>' +
    '<li><strong>Worker shortages:</strong> with the working-age population ' +
    'falling, employers in care, construction and hospitality report the ' +
    'tightest hiring in decades.</li>' +
    '<li><strong>Women at work:</strong> participation keeps rising, but the ' +
    'pay gap and the share of women in management remain wide by OECD standards.</li>' +
    '</ul><p class="source">Wage-talk figures: Japanese Trade Union Confederation (Rengo), 2024–2025.</p></section>';
}

function mountLabourCharts() {
  const host = $("#chart-unemp");
  if (host) host.appendChild(lineChart(DATA.unemploymentSeries,
    { yLabel: "Unemployment, % of labour force", decimals: 1, ymin: 2, ymax: 3 }));
}

/* ---------- Sources ---------- */

function renderSources() {
  return '' +
    '<section class="panel"><h1>Sources &amp; method</h1>' +
    '<p class="lede">Every figure on this site names where it came from and ' +
    'which year it describes. If a number has no source here, it is not on the site.</p>' +
    '<table class="sources-table"><thead><tr><th>Source</th><th>What it covers</th></tr></thead><tbody>' +
    DATA.sources.map(s => '<tr><td><strong>' + esc(s.name) + '</strong><br>' +
      '<span class="muted">' + esc(s.url) + '</span></td><td>' + esc(s.note) +
      '</td></tr>').join("") + '</tbody></table></section>' +
    '<section class="panel"><h2>Method</h2><p>' + esc(DATA.methodNote) + '</p>' +
    '<p>Figures were collected on 26 November 2026. Where a source has since ' +
    'revised a value, the figure shown is the one published at collection time.</p>' +
    '<p class="source">Japan in Figures is an independent atlas. It is not ' +
    'affiliated with the World Bank, the Statistics Bureau of Japan, or any ' +
    'other statistics office, and it uses none of their branding.</p></section>';
}

/* ---------- Router ---------- */

const ROUTES = {
  "/": { render: renderOverview, mount: mountOverviewCharts, title: "Japan in Figures — overview" },
  "/population": { render: renderPopulation, mount: mountPopulationCharts, title: "Population & demographics — Japan in Figures" },
  "/economy": { render: renderEconomy, mount: mountEconomyCharts, title: "Economy — Japan in Figures" },
  "/labour": { render: renderLabour, mount: mountLabourCharts, title: "Labour & prices — Japan in Figures" },
  "/sources": { render: renderSources, mount: null, title: "Sources & method — Japan in Figures" }
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  const page = ROUTES[route];
  $("#page").innerHTML = page.render();
  document.title = page.title;
  document.querySelectorAll(".nav-link").forEach(a => {
    const href = a.getAttribute("href");
    a.classList.toggle("active", href === "#" + route);
    if (href === "#" + route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (page.mount) page.mount();
  window.scrollTo(0, 0);
}

document.addEventListener("click", ev => {
  const yearBtn = ev.target.closest(".year-btn");
  if (yearBtn) { state.year = Number(yearBtn.getAttribute("data-year")); render(); return; }
  const tab = ev.target.closest(".tab");
  if (tab) { state.econTab = tab.getAttribute("data-tab"); render(); return; }
  const cur = ev.target.closest(".pill");
  if (cur) { state.currency = cur.getAttribute("data-cur"); render(); return; }
  const sortBtn = ev.target.closest("#pref-table th button");
  if (sortBtn) {
    const key = sortBtn.getAttribute("data-sort");
    if (state.sortKey === key) state.sortDir = -state.sortDir;
    else { state.sortKey = key; state.sortDir = key === "name" || key === "region" ? 1 : -1; }
    renderPrefTable();
    return;
  }
});

document.addEventListener("input", ev => {
  if (ev.target && ev.target.id === "pref-filter") {
    state.filter = ev.target.value;
    renderPrefTable();
  }
});

window.addEventListener("hashchange", render);
render();
