// Daily price snapshot: reads closing prices for every ticker on the site from Massive's free
// "daily market summary" endpoint (one call returns the whole US market, OTC included) and writes prices.json.
// Run by .github/workflows/update-prices.yml; needs the MASSIVE_KEY environment variable (a GitHub secret).
// Safe by design: on any bad/partial response it exits non-zero WITHOUT touching prices.json.
const fs = require("fs"), vm = require("vm"), path = require("path");
const ROOT = path.join(__dirname, "..");
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "price-feed-map.json"), "utf8"));
const KEY = process.env.MASSIVE_KEY, MOCK = process.env.MOCK_DIR;
if (!KEY && !MOCK) { console.error("MASSIVE_KEY is not set"); process.exit(1); }

const ctx = vm.createContext({});
for (const f of ["data-oil.js", "data-metals.js", "data-bulk.js"])
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\bconst\b/g, "var"), ctx);
const all = [...ctx.OIL_COMPANIES, ...ctx.PM_COMPANIES, ...ctx.COPPER_COMPANIES, ...ctx.URANIUM_COMPANIES, ...ctx.LITHIUM_COMPANIES, ...ctx.BULK_COMPANIES];
const site = Object.fromEntries(all.map(c => [c.ticker, c.price]));
const skip = new Set(cfg.skip);
const ymd = d => d.toISOString().slice(0, 10);
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function grouped(date) {
  if (MOCK) { const f = path.join(MOCK, date + ".json"); return fs.existsSync(f) ? { status: 200, json: JSON.parse(fs.readFileSync(f, "utf8")) } : { status: 200, json: { results: [] } }; }
  const p = `/v2/aggs/grouped/locale/us/market/stocks/${date}?adjusted=true&include_otc=true&apiKey=${KEY}`;
  for (const host of ["api.massive.com", "api.polygon.io"]) {
    try {
      const r = await fetch("https://" + host + p); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {}
      return { status: r.status, json: j, text: t.replace(KEY, "***").slice(0, 160) };
    } catch (e) { console.log(host + " unreachable"); }
  }
  return { status: 0, text: "no host reachable" };
}

(async () => {
  const latest = {}; let used = 0, calls = 0, seen = 0;
  for (let back = 0; back < 14 && used < 6; back++) {
    const dt = new Date(Date.now() - back * 86400000);
    if ([0, 6].includes(dt.getUTCDay())) continue;
    if (calls++ > 0 && !MOCK) await sleep(13000); // free plan: 5 calls/min
    const r = await grouped(ymd(dt));
    if (r.status === 401) { console.error("API key rejected (401)"); process.exit(1); }
    if (r.status === 403 && /before end of day|today/i.test(r.text || "")) { console.log(ymd(dt) + ": not released yet, skipping"); continue; }
    if (r.status !== 200 || !r.json) { console.error(`${ymd(dt)}: HTTP ${r.status} ${r.text || ""}`); if (r.status === 403 || r.status === 429 || r.status === 0) process.exit(1); continue; }
    if (!r.json.results || !r.json.results.length) { console.log(ymd(dt) + ": no data (market closed)"); continue; }
    used++; seen = Math.max(seen, r.json.results.length); console.log(`${ymd(dt)}: ${r.json.results.length} tickers`);
    for (const x of r.json.results) if (latest[x.T] === undefined) latest[x.T] = { c: x.c, date: ymd(dt) };
  }
  if (seen < cfg.minResults || used === 0) { console.error("Feed looks incomplete/empty - leaving prices.json unchanged"); process.exit(1); }

  const prev = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, "prices.json"), "utf8")); } catch { return null; } })();
  const newest = Object.values(latest).reduce((m, x) => x.date > m ? x.date : m, "");
  const ageDays = d => (Date.parse(newest) - Date.parse(d)) / 86400000;
  const prices = {}, flags = [];
  for (const t of Object.keys(site)) {
    if (skip.has(t)) continue;
    let f = latest[cfg.alias[t] || t];
    if (f && ageDays(f.date) > cfg.maxAgeDays) f = null;
    if (f && !(f.c > 0)) f = null;
    if (f && Math.abs(f.c / site[t] - 1) > cfg.maxMismatch) { flags.push(`${t}: feed ${f.c} vs site ${site[t]} - rejected`); f = null; }
    if (!f && prev && prev.prices && prev.prices[t] && ageDays(prev.prices[t].date) <= cfg.maxAgeDays) f = prev.prices[t];
    if (f) prices[t] = { c: Math.round(f.c * 1e5) / 1e5, date: f.date };
  }
  const out = { asOf: newest, generated: new Date().toISOString(), source: "Massive daily market summary (end of day, include_otc)", count: Object.keys(prices).length, prices };
  fs.writeFileSync(path.join(ROOT, "prices.json"), JSON.stringify(out));
  console.log(`Wrote prices.json: ${out.count}/${Object.keys(site).length} tickers, close ${newest}`);
  flags.forEach(f => console.log("FLAG " + f));
})();
