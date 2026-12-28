// Model portfolio: scores every company with the site's own maths at base-case commodity prices, then
// tracks a 25-stock portfolio weighted by score. Run by .github/workflows/update-prices.yml right after
// update_prices.js. Reads prices.json; writes portfolio.json (current state) and portfolio-history.json.
//
// Timing (no look-ahead): scores from one close set the target; the trades are booked at the NEXT close.
// Total return: cash dividends are credited on the ex-dividend date (gross, no withholding tax) and
// reinvested across the portfolio; splits adjust share counts. No trading costs are modelled.
// Safe by design: if the corporate-action feed fails, the day is still valued on prices and the missed
// dividends are picked up on a later run (the "checkedThrough" dates only advance on success).
const fs = require("fs"), vm = require("vm"), path = require("path");
const ROOT = process.env.PORTFOLIO_ROOT || path.join(__dirname, "..");
const rd = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8"));
const rdOpt = f => { try { return rd(f); } catch { return null; } };
const cfg = rd("portfolio-config.json"), feed = rd("price-feed-map.json"), px = rd("prices.json");
const KEY = process.env.MASSIVE_KEY, MOCK = process.env.MOCK_DIR;
const D = px.asOf;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const r2 = x => Math.round(x * 100) / 100, r4 = x => Math.round(x * 1e4) / 1e4;
const flags = [];
const flag = m => { flags.push(m); console.log("FLAG " + m); };

// ── the site's own scoring code, loaded unchanged ──────────────────────────
function loadSite() {
  const noop = () => {};
  const React = { createElement: () => null, useState: v => [typeof v === "function" ? v() : v, noop], useMemo: f => f(), useEffect: noop, useRef: v => ({ current: v }), useCallback: f => f };
  const ctx = vm.createContext({ React, ReactDOM: { createRoot: () => ({ render: noop }) }, document: { getElementById: () => null, addEventListener: noop }, window: { innerWidth: 1200, innerHeight: 800, addEventListener: noop }, localStorage: { getItem: () => null, setItem: noop }, fetch: () => new Promise(noop), console, setTimeout, clearTimeout, XLSX: {} });
  let appSrc = "";
  for (const f of ["data-oil.js", "data-metals.js", "data-bulk.js", "data-mgmt.js", "data-growth.js", "data-nav.js", "app.js"]) {
    if (f === "data-nav.js" && !fs.existsSync(path.join(ROOT, f))) continue;
    const s = fs.readFileSync(path.join(ROOT, f), "utf8");
    if (f === "app.js") appSrc = s;
    vm.runInContext(s, ctx, { filename: f });
  }
  const S = vm.runInContext("({ALL_COMPANIES, MGMT, GROWTH, BULK_PX_DEFAULT, calcFCFps, compositeScore, psGrowth, NAV_CFG: typeof NAV_CFG !== 'undefined' ? NAV_CFG : null, RESERVE_LIFE: typeof RESERVE_LIFE !== 'undefined' ? RESERVE_LIFE : {}})", ctx);
  // Base-case commodity prices = the sliders' starting values in app.js
  const deck = {};
  for (const m of appSrc.matchAll(/const \[(\w+Px), set\w+\] = useState\(([\d.]+)\)/g)) deck[m[1]] = +m[2];
  for (const k of ["goldPx", "silverPx", "copperPx", "uraniumPx", "lithiumPx", "oilPx", "gasPx"])
    if (!(deck[k] > 0)) { console.error("Could not read base-case price " + k + " from app.js"); process.exit(1); }
  return { S, deck: { ...deck, ...S.BULK_PX_DEFAULT } };
}

function scoreAll(S, deck, held) {
  const skip = new Set(feed.skip), seen = new Set(), rows = [], excluded = {};
  const ex = r => { excluded[r] = (excluded[r] || 0) + 1; };
  for (const co of S.ALL_COMPANIES) {
    if (seen.has(co.ticker)) continue; seen.add(co.ticker);
    const p = px.prices[co.ticker];
    if (skip.has(co.ticker)) { ex("hand-set price"); continue; }
    if (!p || !(p.c > 0)) { ex("no feed price"); continue; }
    // A holding that just did not trade today stays scored at its last price, so a quiet day never sells it.
    if (p.date < D && !held.has(co.ticker)) { ex("stale price"); continue; }
    if (!S.MGMT[co.ticker]) { ex("no management grade"); continue; }
    if (S.psGrowth(S.GROWTH[co.ticker]) == null) { ex("no growth figure"); continue; }
    if (S.NAV_CFG && S.NAV_CFG.enabled && !(S.RESERVE_LIFE[co.ticker] && S.RESERVE_LIFE[co.ticker].years > 0)) { ex("no reserve life"); continue; }
    const fcfps = S.calcFCFps(co, deck);
    if (!(fcfps > 0) || !isFinite(fcfps)) { ex("negative free cash flow"); continue; }
    const mcap = p.c * co.shares, nd = co.netDebtM != null ? co.netDebtM : 0;
    if (!(mcap > 0)) { ex("no market value"); continue; }
    if (nd / mcap > cfg.maxNetDebtToMcap) { ex("debt above limit"); continue; }
    const row = { ...co, price: p.c, fcfps, pfcf: p.c / fcfps, mcap };
    const sc = S.compositeScore(row);
    if (!isFinite(sc.total)) { ex("score not computable"); continue; }
    rows.push({ t: co.ticker, name: co.name, etf: (co.etfs || [])[0] || "", score: sc.total, pfcf: row.pfcf });
  }
  rows.sort((a, b) => b.score - a.score || (a.t < b.t ? -1 : 1));
  rows.forEach((r, i) => { r.rank = i + 1; });
  return { rows, excluded, universe: seen.size };
}

// Which 25, and at what weights. `held` = tickers currently in the portfolio.
function buildTargets(rows, held) {
  const N = cfg.size, sel = [], inSel = new Set();
  const add = r => { if (sel.length < N && !inSel.has(r.t)) { sel.push(r); inSel.add(r.t); } };
  rows.filter(r => r.rank <= cfg.autoInRank).forEach(add);
  rows.filter(r => held.has(r.t) && r.rank <= cfg.bufferRank).forEach(add);
  rows.forEach(add);
  sel.sort((a, b) => a.rank - b.rank);
  const cut = rows[Math.min(N, rows.length) - 1].score;
  const units = sel.map(r => Math.max(cfg.baseUnits, cfg.baseUnits + cfg.unitsPerPoint * (r.score - cut)));
  const U = units.reduce((s, u) => s + u, 0);
  return sel.map((r, i) => ({ t: r.t, name: r.name, etf: r.etf, score: r2(r.score), rank: r.rank, w: units[i] / U }));
}

// ── dividends and splits (Massive corporate actions) ───────────────────────
async function getJson(urlPath) {
  for (const host of ["api.massive.com", "api.polygon.io"]) {
    try {
      const r = await fetch("https://" + host + urlPath + (urlPath.includes("?") ? "&" : "?") + "apiKey=" + KEY);
      const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {}
      return { status: r.status, json: j };
    } catch (e) { console.log(host + " unreachable"); }
  }
  return { status: 0, json: null };
}
async function corporateActions(kind, field, after, through, symbols) {
  if (!symbols.length || after >= through) return { ok: true, results: [] };
  const want = new Set(symbols);
  if (MOCK) {
    const f = path.join(MOCK, kind + ".json");
    const all = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : [];
    if (fs.existsSync(path.join(MOCK, kind + ".fail"))) return { ok: false, why: "mock failure" };
    return { ok: true, results: all.filter(r => r[field] > after && r[field] <= through && want.has(r.ticker)) };
  }
  if (!KEY) return { ok: false, why: "no API key" };
  const range = `${field}.gt=${after}&${field}.lte=${through}&limit=5000`;
  // First ask for just our tickers; if the feed rejects that filter, read the whole window and filter here.
  for (const q of [`ticker.any_of=${symbols.map(encodeURIComponent).join(",")}&${range}`, range]) {
    let next = `/stocks/v1/${kind}?${q}`, out = [], ok = true, why = "";
    for (let page = 0; next && page < 12; page++) {
      await sleep(13000); // free plan: 5 calls/min
      const r = await getJson(next);
      if (r.status !== 200 || !r.json || !Array.isArray(r.json.results)) { ok = false; why = "HTTP " + r.status; break; }
      out = out.concat(r.json.results);
      next = r.json.next_url ? r.json.next_url.replace(/^https?:\/\/[^/]+/, "") : null;
    }
    if (ok) return { ok: true, results: out.filter(r => want.has(r.ticker)) };
    console.log(`${kind}: ${why}` + (q === range ? "" : " with ticker filter, retrying without"));
    if (/HTTP (401|403|429|0)$/.test(why)) return { ok: false, why };
    if (q === range) return { ok: false, why };
  }
}

(async () => {
  const { S, deck } = loadSite();
  const st = rdOpt("portfolio.json");
  const live = !!(st && st.status === "live");
  const { rows, excluded, universe } = scoreAll(S, deck, new Set(live ? st.holdings.map(h => h.t) : []));
  if (rows.length < cfg.size) { console.error(`Only ${rows.length} eligible companies - leaving the portfolio unchanged`); process.exit(1); }
  const byT = Object.fromEntries(rows.map(r => [r.t, r]));
  const hist = rdOpt("portfolio-history.json") || [];
  if (live && D <= st.asOf) { console.log(`Portfolio is already at the ${st.asOf} close - nothing to do`); return; }
  const feedPrice = t => { const p = px.prices[t]; return p && p.c > 0 ? p : null; };
  const common = { navPillar: !!(S.NAV_CFG && S.NAV_CFG.enabled), asOf: D, generated: new Date().toISOString(), rules: cfg, basePrices: deck, universe, eligible: rows.length, excluded };
  const diff = (targets, heldSet) => ({ adds: targets.filter(x => !heldSet.has(x.t)).map(x => x.t), drops: [...heldSet].filter(t => !targets.some(x => x.t === t)) });
  const write = (out, history) => {
    fs.writeFileSync(path.join(ROOT, "portfolio.json"), JSON.stringify(out));
    if (history) fs.writeFileSync(path.join(ROOT, "portfolio-history.json"), JSON.stringify(history));
  };

  // ── before the start date: publish a preview only ────────────────────────
  if (!live && D < cfg.inceptionDate) {
    const targets = buildTargets(rows, new Set());
    // Dry run of the dividend and split feeds, so a plan or key problem shows up before tracking starts.
    const feedCheck = {};
    if (KEY || MOCK) {
      const from = new Date(Date.parse(D) - 45 * 86400000).toISOString().slice(0, 10), syms = targets.map(x => feed.alias[x.t] || x.t);
      for (const [kind, field] of [["dividends", "ex_dividend_date"], ["splits", "execution_date"]]) {
        const r = await corporateActions(kind, field, from, D, syms);
        feedCheck[kind] = r.ok ? `ok - ${r.results.length} records for the preview list since ${from}` : "FAILED: " + r.why;
        console.log(`Feed check, ${kind}: ${feedCheck[kind]}`);
        if (!r.ok) flag(`The ${kind} feed did not answer (${r.why}); fix this before the start date`);
      }
    }
    write({ status: "preview", feedCheck, ...common, inception: { date: cfg.inceptionDate, value: cfg.startValue },
      holdings: targets.map(x => ({ t: x.t, name: x.name, etf: x.etf, score: x.score, rank: x.rank, weight: r4(x.w), price: feedPrice(x.t).c })),
      pending: { scoredAt: D, targets }, flags });
    console.log(`Preview written (close ${D}); tracking starts at the first close on or after ${cfg.inceptionDate}`);
    return;
  }

  let H, nav, divCash = 0, divLog = [], changes, divState, splitState, prevNav = null;

  if (!live) {
    // ── start: buy the list picked from the previous close, at this close ──
    const pend = st && st.pending && st.pending.scoredAt < D ? st.pending : null;
    if (!pend) flag(`No earlier preview found, so the starting list was picked from the same close it was bought at (${D})`);
    const targets = (pend ? pend.targets : buildTargets(rows, new Set())).filter(x => feedPrice(x.t) || (flag(`${x.t}: no price at the start, left out`), false));
    const W = targets.reduce((s, x) => s + x.w, 0);
    nav = cfg.startValue;
    H = targets.map(x => { const p = feedPrice(x.t); return { t: x.t, name: x.name, etf: x.etf, shares: nav * (x.w / W) / p.c, price: p.c, priceDate: p.date, entryDate: D, entryPrice: p.c, divPS: 0 }; });
    changes = { date: D, added: H.map(h => h.t), dropped: [], resized: [] };
    divState = { status: "ok", checkedThrough: D, totalCash: 0 };
    splitState = { status: "ok", checkedThrough: D };
  } else {
    // ── a normal day ───────────────────────────────────────────────────────
    H = st.holdings.map(h => ({ t: h.t, name: h.name, etf: h.etf, shares: h.shares, price: h.price, priceDate: h.priceDate, entryDate: h.entryDate, entryPrice: h.entryPrice, divPS: h.divPS || 0 }));
    prevNav = st.nav;
    divState = { ...st.dividends }; splitState = { ...st.splits };
    const sym = t => feed.alias[t] || t;
    const sinceTickers = from => [...new Set([...H.map(h => h.t), ...hist.filter(e => e.date >= from).flatMap(e => Object.keys(e.holdings))])];
    const ours = (list, s) => list.filter(t => sym(t) === s);

    // 1. splits: more (or fewer) shares, same value
    const spT = sinceTickers(splitState.checkedThrough);
    const sp = await corporateActions("splits", "execution_date", splitState.checkedThrough, D, spT.map(sym));
    if (sp.ok) {
      for (const s of sp.results) {
        const ratio = s.split_to / s.split_from;
        if (!(ratio > 0)) continue;
        for (const h of H) if (sym(h.t) === s.ticker) {
          h.shares *= ratio; h.price /= ratio; h.entryPrice /= ratio; h.divPS /= ratio;
          console.log(`Split ${h.t} ${s.split_to}-for-${s.split_from} on ${s.execution_date}`);
        }
      }
      splitState = { status: "ok", checkedThrough: D };
    } else { splitState.status = "not checked since " + splitState.checkedThrough + " (" + sp.why + ")"; flag("Splits feed unavailable: " + sp.why); }

    // 2. today's prices (a holding with no new trade keeps its last price)
    for (const h of H) {
      const p = feedPrice(h.t);
      if (p && p.date > h.priceDate) {
        if (Math.abs(p.c / h.price - 1) > 0.4) flag(`${h.t}: price moved ${r2((p.c / h.price - 1) * 100)}% since ${h.priceDate} - check for a split or bad print`);
        h.price = p.c; h.priceDate = p.date;
      } else if (!p || p.date < D) flag(`${h.t}: no trade on ${D}, valued at the ${h.priceDate} price`);
    }

    // 3. dividends: shares held going into the ex-dividend date earn the cash
    const dvT = sinceTickers(divState.checkedThrough);
    const dv = await corporateActions("dividends", "ex_dividend_date", divState.checkedThrough, D, dvT.map(sym));
    if (dv.ok) {
      for (const d of dv.results) {
        if (!(d.cash_amount > 0)) continue;
        if (d.currency && d.currency !== "USD") { flag(`${d.ticker}: ${d.currency} dividend on ${d.ex_dividend_date} not counted (not in US dollars)`); continue; }
        for (const t of ours(dvT, d.ticker)) {
          let sh = 0;
          if (d.ex_dividend_date > st.asOf) { const h = H.find(x => x.t === t); sh = h ? h.shares : 0; }
          else { const e = [...hist].reverse().find(x => x.date < d.ex_dividend_date); sh = e && e.holdings[t] ? e.holdings[t] : 0; }
          if (!(sh > 0)) continue;
          divCash += sh * d.cash_amount;
          const h = H.find(x => x.t === t); if (h) h.divPS += d.cash_amount;
          divLog.push({ t, ex: d.ex_dividend_date, perShare: d.cash_amount, cash: r4(sh * d.cash_amount) });
          console.log(`Dividend ${t} $${d.cash_amount}/sh ex ${d.ex_dividend_date} -> +${r4(sh * d.cash_amount)}`);
        }
      }
      divState = { status: "ok", checkedThrough: D, totalCash: r4((divState.totalCash || 0) + divCash) };
    } else { divState.status = "not checked since " + divState.checkedThrough + " (" + dv.why + ")"; flag("Dividend feed unavailable: " + dv.why + " - today is price-only; missed dividends are added when the feed is back"); }

    // 4. value, then make yesterday's planned trades at today's close
    nav = H.reduce((s, h) => s + h.shares * h.price, 0) + divCash;
    const cur = new Map(H.map(h => [h.t, h]));
    let targets = (st.pending && st.pending.scoredAt < D ? st.pending.targets : H.map(h => ({ t: h.t, name: h.name, etf: h.etf, w: h.shares * h.price / nav })))
      .filter(x => cur.has(x.t) || feedPrice(x.t) || (flag(`${x.t}: no price to buy at, left out`), false));
    const W = targets.reduce((s, x) => s + x.w, 0);
    const frozen = [], trade = [];
    for (const x of targets) {
      const h = cur.get(x.t), wt = x.w / W, wc = h ? h.shares * h.price / nav : 0;
      (h && Math.abs(wt - wc) < cfg.minTradePct / 100 ? frozen : trade).push({ x, h, wt, wc });
    }
    const Vf = frozen.reduce((s, f) => s + f.h.shares * f.h.price, 0), tw = trade.reduce((s, f) => s + f.wt, 0);
    const newH = [];
    changes = { date: D, added: [], dropped: H.filter(h => !targets.some(x => x.t === h.t)).map(h => h.t), resized: [] };
    for (const f of frozen) newH.push({ ...f.h, shares: trade.length ? f.h.shares : f.h.shares * nav / Vf });
    for (const f of trade) {
      const value = (nav - Vf) * f.wt / tw;
      if (f.h) { newH.push({ ...f.h, shares: value / f.h.price }); changes.resized.push({ t: f.x.t, from: r4(f.wc), to: r4(value / nav) }); }
      else { const p = feedPrice(f.x.t); newH.push({ t: f.x.t, name: f.x.name, etf: f.x.etf, shares: value / p.c, price: p.c, priceDate: p.date, entryDate: D, entryPrice: p.c, divPS: 0 }); changes.added.push(f.x.t); }
    }
    H = newH;
  }

  // 5. today's scores set the list for the next close
  const pendingTargets = buildTargets(rows, new Set(H.map(h => h.t)));
  const heldSet = new Set(H.map(h => h.t));
  H.sort((a, b) => b.shares * b.price - a.shares * a.price);
  const entry = { date: D, nav: r4(nav), holdings: Object.fromEntries(H.map(h => [h.t, h.shares])) };
  if (divCash > 0) { entry.div = r4(divCash); entry.divLog = divLog; }
  hist.push(entry);
  const inception = live ? st.inception : { date: D, value: cfg.startValue };
  write({ status: "live", ...common, inception, nav: r4(nav),
    totalReturnPct: r2((nav / inception.value - 1) * 100), dayChangePct: prevNav ? r2((nav / prevNav - 1) * 100) : null, prevDate: live ? st.asOf : null,
    dividends: divState, splits: splitState,
    holdings: H.map(h => ({ ...h, weight: r4(h.shares * h.price / nav), score: byT[h.t] ? r2(byT[h.t].score) : null, rank: byT[h.t] ? byT[h.t].rank : null,
      retPct: r2(((h.price + h.divPS) / h.entryPrice - 1) * 100) })),
    pending: { scoredAt: D, targets: pendingTargets, ...diff(pendingTargets, heldSet) }, changes, flags }, hist);
  console.log(`Portfolio at close ${D}: value ${r4(nav)} (${r2((nav / inception.value - 1) * 100)}% since ${inception.date}), ${H.length} holdings, +${changes.added.length} -${changes.dropped.length} names`);
})().catch(e => { console.error(e); process.exit(1); });
