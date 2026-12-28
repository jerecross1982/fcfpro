const {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback
} = React;
function GlobalStyles() {
  return /*#__PURE__*/React.createElement("style", null, `
      @import url('https://fonts.googleapis.com/css2?family=Michroma&family=Space+Mono:wght@400;700&family=IBM+Plex+Mono:wght@400;500;600;700&family=Oswald:wght@500;600;700&family=Inter+Tight:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body, #root { background: #0A0908; min-height: 100vh; }
      .num { font-family: 'Inter Tight', 'Inter', system-ui, sans-serif !important; font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1; }
      ::-webkit-scrollbar { width: 5px; height: 5px; }
      ::-webkit-scrollbar-track { background: #0A0908; }
      ::-webkit-scrollbar-thumb { background: #2A2622; border-radius: 3px; }
      input[type=range].slider-reo {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 3px;
        border-radius: 2px;
        outline: none;
        cursor: pointer;
        margin: 0;
        padding: 0;
      }
      input[type=range].slider-reo::-webkit-slider-runnable-track {
        height: 3px;
        background: transparent;
        border-radius: 2px;
      }
      input[type=range].slider-reo::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 14px;
        height: 14px;
        background: #F2EDE6;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        margin-top: -5.5px;
        box-shadow: 0 0 0 0 transparent;
        transition: background 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
      }
      input[type=range].slider-reo:hover::-webkit-slider-thumb {
        background: #ffffff;
        box-shadow: 0 0 0 4px rgba(196, 163, 90, 0.28);
        transform: scale(1.1);
      }
      input[type=range].slider-reo:active::-webkit-slider-thumb {
        background: #C4A35A;
        box-shadow: 0 0 0 5px rgba(196, 163, 90, 0.35);
      }
      input[type=range].slider-reo::-moz-range-track {
        height: 3px;
        background: transparent;
        border-radius: 2px;
        border: none;
      }
      input[type=range].slider-reo::-moz-range-thumb {
        width: 14px;
        height: 14px;
        background: #F2EDE6;
        border: none;
        border-radius: 50%;
        cursor: pointer;
      }
      input[type=range].slider-reo:hover::-moz-range-thumb {
        background: #ffffff;
        box-shadow: 0 0 0 4px rgba(196, 163, 90, 0.28);
      }
      input[type=range].slider-reo:active::-moz-range-thumb {
        background: #C4A35A;
      }
.tab-btn { transition: all 0.15s ease; }
      .tab-btn:hover { opacity: 0.8; }
      .sort-col { cursor: pointer; user-select: none; }
      .sort-col:hover { opacity: 0.7; }
      .company-row { transition: background 0.1s; }
      .company-row:hover { background: rgba(255,255,255,0.025) !important; }
      .heatmap-cell { transition: transform 0.1s; cursor: default; }
      .heatmap-cell:hover { transform: scale(1.05); z-index: 10; }
      @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
      .fade-in { animation: fadeIn 0.2s ease; }

      /* ── MOBILE RESPONSIVE ── */
      @media (max-width: 700px) {
        .table-scroll { overflow-x: visible !important; }
        .table-inner { min-width: 0 !important; padding: 0 12px 12px !important; }
        .table-wrap { margin: 0 !important; }
      }
      @media (max-width: 900px) {
        .slider-grid { grid-template-columns: 1fr 1fr !important; gap: 8px !important; padding: 10px 12px 8px !important; }
        .slider-digits { gap: 2px !important; }
        .slider-digit { min-width: 18px !important; height: 26px !important; font-size: 15px !important; border-radius: 4px !important; }
        .slider-unit { font-size: 8px !important; margin-left: 4px !important; letter-spacing: 1px !important; }
      @media (max-width: 480px) {
        .slider-grid { grid-template-columns: 1fr 1fr !important; gap: 6px !important; padding: 8px 10px !important; }
        .slider-digit { min-width: 16px !important; height: 24px !important; font-size: 13px !important; }
        .slider-unit { font-size: 7px !important; }
      }

        .app-header { padding: 12px 14px 10px !important; flex-wrap: wrap !important; gap: 8px !important; }
        .header-right { gap: 12px !important; flex-wrap: wrap !important; }
        .app-legend { padding: 8px 12px 4px !important; }
        .tab-bar { padding: 8px 0 0 !important; flex-direction: column !important; align-items: flex-start !important; gap: 0 !important; border-bottom: none !important; }
        .etf-tabs { overflow-x: auto; white-space: nowrap; width: 100%; padding: 0 12px 8px; border-bottom: 1px solid #2A2622; -webkit-overflow-scrolling: touch; }
        .etf-tabs::-webkit-scrollbar { height: 2px; }
        .view-tabs { padding: 6px 12px; border-bottom: 1px solid #2A2622; width: 100%; }
        .table-wrap { margin: 0 !important; border-left: none !important; border-right: none !important; border-radius: 0 !important; }
        .table-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .table-scroll::-webkit-scrollbar { height: 3px; }
        .table-inner { min-width: 780px; }
        .heatmap-wrap { margin: 0 !important; border-left: none !important; border-right: none !important; border-radius: 0 !important; }
      }
      @media (max-width: 500px) {
        .slider-grid { grid-template-columns: 1fr 1fr !important; }
        .app-title { font-size: 11px !important; letter-spacing: 1px !important; }
      }
    `);
}

// ═══════════════════════════════════════════════════════════════════════════════
// PRECIOUS METALS COMPANIES
// ═══════════════════════════════════════════════════════════════════════════════
// FCF Model: Revenue − OpCosts − Royalties − G&A − Exploration − D&A → Pre-tax
//            Taxes = max(0, preTax) × taxRate
//            FCF labels = sustaining FCF: netIncome + D&A − sustaining capex
//            sustCapexM if set; else min(capex, daM). Growth capex not deducted.
// auProd in koz, agProd in Moz; all $M fields in $M

// ═══════════════════════════════════════════════════════════════════════════════
// COPPER COMPANIES
// ═══════════════════════════════════════════════════════════════════════════════
// cuProd in Mlbs; c1Cost $/lb net of by-product credits
// fixedRevM / fixedCostM: non-copper operations for diversified miners ($M)
// royaltyRate applied to copper revenue only

// ═══════════════════════════════════════════════════════════════════════════════
// URANIUM COMPANIES
// ═══════════════════════════════════════════════════════════════════════════════
// uProd in Mlbs U₃O₈/yr; uOpCost $/lb all-in operating cost
// Note: Many uranium companies sell at mix of spot + LT contracts; model uses spot price

// ═══════════════════════════════════════════════════════════════════════════════
// LITHIUM COMPANIES
// ═══════════════════════════════════════════════════════════════════════════════
// liProd in kt LCE/yr; liOpCost $/t LCE all-in operating cost
// Spodumene producers converted to LCE equivalent (~6:1 ratio for 6% Li₂O)
// Current market: ~$9-14k/t LCE (depressed from ~$80k peak 2022)

// ═══════════════════════════════════════════════════════════════════════════════
// OIL & GAS COMPANIES
// ═══════════════════════════════════════════════════════════════════════════════
// Model: oilProd (Mbbls/day oil+NGL) + gasProd (MMcf/day); opCostBoe ($/boe, cash opex)
// Revenue = oilPx×oilProd×1000×365 + gasPx×gasProd×1000×365 + fixedRevM (integrated)
// opCosts = opCostBoe × (oilProd×1000 + gasProd×1000/6) × 365 + fixedCostM
// royaltyRate applied to oilRev+gasRev only; gasPx in $/Mcf

// ═══════════════════════════════════════════════════════════════════════════════
// GROWTH — per-share value growth: prodChg & sharesChg (annualized %) → psGrowth
// ═══════════════════════════════════════════════════════════════════════════════
// pct = estimated annualized % growth in NAV per share / tangible book per share
// over the recent ~1–2 year window (production ramps, reserve adds, deleveraging,
// buybacks lift NAV/sh; equity issuance and value-destructive M&A compress it).
// Scoring: LOW <10% · MED 10–20% · HIGH ≥20%. Developers with no producing NAV
// use resource/FS NAV trajectory where meaningful; otherwise null → N/M.

const ALL_COMPANIES = [...PM_COMPANIES, ...COPPER_COMPANIES, ...URANIUM_COMPANIES, ...LITHIUM_COMPANIES, ...OIL_COMPANIES, ...(typeof BULK_COMPANIES !== "undefined" ? BULK_COMPANIES : [])];
const EXTRA_COMMODITIES = [{"key": "metcoalPx", "label": "Met Coal (HCC)", "ghost": "USD/T", "color": "#7A7570", "chip": "MET COAL", "sector": "coal", "pre": "$", "suf": "/t", "dec": 0, "min": 100, "max": 650, "step": 5, "default": 255}, {"key": "thermcoalPx", "label": "Thermal Coal (Newcastle)", "ghost": "USD/T", "color": "#5E5A55", "chip": "THERMAL", "sector": "coal", "pre": "$", "suf": "/t", "dec": 0, "min": 50, "max": 450, "step": 5, "default": 155}, {"key": "platinumPx", "label": "Platinum", "ghost": "USD/OZ", "color": "#B8C4CF", "chip": "PLATINUM", "sector": "pgm", "pre": "$", "suf": "/oz", "dec": 0, "min": 700, "max": 3000, "step": 25, "default": 1350}, {"key": "palladiumPx", "label": "Palladium", "ghost": "USD/OZ", "color": "#9AA7B2", "chip": "PALLADIUM", "sector": "pgm", "pre": "$", "suf": "/oz", "dec": 0, "min": 600, "max": 3500, "step": 25, "default": 925}, {"key": "ndprPx", "label": "NdPr Oxide (Rare Earths)", "ghost": "USD/KG", "color": "#9B6FB0", "chip": "NdPr", "sector": "crit", "pre": "$", "suf": "/kg", "dec": 0, "min": 40, "max": 175, "step": 5, "default": 90}, {"key": "antimonyPx", "label": "Antimony", "ghost": "USD/T", "color": "#8A6FA8", "chip": "ANTIMONY", "sector": "crit", "pre": "$", "suf": "/t", "dec": 0, "min": 5000, "max": 60000, "step": 500, "default": 18500}, {"key": "tungstenPx", "label": "Tungsten (APT)", "ghost": "USD/MTU", "color": "#7C628F", "chip": "TUNGSTEN", "sector": "crit", "pre": "$", "suf": "/mtu", "dec": 0, "min": 200, "max": 3600, "step": 50, "default": 2750}, {"key": "potashPx", "label": "Potash (MOP)", "ghost": "USD/T", "color": "#6FA26B", "chip": "POTASH", "sector": "fert", "pre": "$", "suf": "/t", "dec": 0, "min": 250, "max": 1000, "step": 10, "default": 360}, {"key": "ureaPx", "label": "Urea (Nitrogen)", "ghost": "USD/T", "color": "#82B77C", "chip": "UREA", "sector": "fert", "pre": "$", "suf": "/t", "dec": 0, "min": 200, "max": 900, "step": 10, "default": 380}, {"key": "dapPx", "label": "DAP (Phosphate)", "ghost": "USD/T", "color": "#5A8F57", "chip": "DAP", "sector": "fert", "pre": "$", "suf": "/t", "dec": 0, "min": 400, "max": 1100, "step": 10, "default": 750}, {"key": "ironPx", "label": "Iron Ore (62% Fe)", "ghost": "USD/DMT", "color": "#B5533C", "chip": "IRON ORE", "sector": "iron", "pre": "$", "suf": "/dmt", "dec": 0, "min": 60, "max": 200, "step": 1, "default": 90}, {"key": "lumberPx", "label": "Lumber", "ghost": "USD/MBF", "color": "#7A9A52", "chip": "LUMBER", "sector": "timber", "pre": "$", "suf": "/mbf", "dec": 0, "min": 300, "max": 1000, "step": 10, "default": 520}].map(c => ({...c, fmt: v => c.pre + Number(v).toLocaleString(undefined, {maximumFractionDigits: c.dec}) + c.suf}));
const EXTRA_BY_KEY = Object.fromEntries(EXTRA_COMMODITIES.map(c => [c.key, c]));
const BULK_PX_DEFAULT = {"metcoalPx": 255, "thermcoalPx": 155, "platinumPx": 1350, "palladiumPx": 925, "ndprPx": 90, "antimonyPx": 18500, "tungstenPx": 2750, "potashPx": 360, "ureaPx": 380, "dapPx": 750, "ironPx": 90, "lumberPx": 520};
const SECTOR_PX_KEYS = {"coal": ["metcoalPx", "thermcoalPx"], "pgm": ["platinumPx", "palladiumPx"], "crit": ["ndprPx", "antimonyPx", "tungstenPx"], "fert": ["potashPx", "ureaPx", "dapPx"], "iron": ["ironPx"], "timber": ["lumberPx"]};
const HM_EXTRA = Object.fromEntries(Object.entries({"coal": {"key": "metcoalPx", "label": "Met Coal (HCC)", "ticks": [155, 205, 230, 255, 280, 320, 380]}, "pgm": {"key": "platinumPx", "label": "Platinum", "ticks": [800, 1075, 1225, 1350, 1475, 1700, 2025]}, "crit": {"key": "ndprPx", "label": "NdPr Oxide", "ticks": [55, 70, 80, 90, 100, 110, 135]}, "fert": {"key": "potashPx", "label": "Potash (MOP)", "ticks": [250, 290, 320, 360, 400, 450, 540]}, "iron": {"key": "ironPx", "label": "Iron Ore (62% Fe)", "ticks": [60, 72, 81, 90, 99, 112, 135]}, "timber": {"key": "lumberPx", "label": "Lumber", "ticks": [310, 420, 470, 520, 570, 650, 780]}}).map(([sec, h]) => [sec, {...h, fmt: t => EXTRA_BY_KEY[h.key].fmt(t)}]));
const BULK_COLORS = {"coal": "#7A7570", "pgm": "#B8C4CF", "crit": "#9B6FB0", "fert": "#6FA26B", "iron": "#B5533C", "timber": "#7A9A52"};
const BULK_TAGS = {coal: "Coal", pgm: "PGM", crit: "Crit", fert: "Fert", iron: "Iron", timber: "Timber"};
const isBulk = co => co.type === "commodity_producer" || co.type === "commodity_developer";
const bulkColor = co => isBulk(co) ? (BULK_COLORS[co.commodity] || "#8A8278") : null;
const bulkPx = (px, k) => (px && px[k] != null ? px[k] : (BULK_PX_DEFAULT[k] != null ? BULK_PX_DEFAULT[k] : 0));
const bulkBase = (co, px) => isBulk(co) && co.products && co.products[0] ? bulkPx(px, co.products[0].k) : 0;
const bulkLabel = co => isBulk(co) && co.products && co.products[0] ? (co.products[0].name || "Commodity") : null;
// Generic multi-product producer economics: revenue = sum px*real*q*mult; opex = sum cost*q*mult; first product is hedgeable
function bulkCalc(co, px) {
  const h = co.hedge || {};
  let revenue = 0, opCosts = 0;
  const lines = [];
  (co.products || []).forEach((p, i) => {
    const spot = bulkPx(px, p.k);
    const eff = i === 0 ? hedgedPx(spot, h.pct, h.floor, h.ceil) : spot;
    const real = p.real == null ? 1 : p.real;
    const units = (p.q || 0) * (p.mult || 1);
    revenue += eff * real * units;
    opCosts += (p.cost || 0) * units;
    lines.push(`${p.name || p.k}: ${p.q} ${p.unit || ""} × $${(eff * real).toLocaleString(undefined, {maximumFractionDigits: 1})}${i === 0 ? hedgeTag(co, spot) : ""}`);
  });
  const fixedRev = (co.fixedRevM || 0) * 1e6;
  if (fixedRev) lines.push(`Other (fixed): $${co.fixedRevM}M`);
  const productRev = revenue;
  revenue += fixedRev;
  opCosts += (co.fixedCostM || 0) * 1e6;
  const royalties = co.type === "commodity_developer" ? 0 : (co.royaltyRate || 0) * productRev;
  return {revenue, opCosts, royalties, lines};
}


// ═══════════════════════════════════════════════════════════════════════════════
// FREE CASH FLOW ENGINE
// ═══════════════════════════════════════════════════════════════════════════════
// Hedge-aware realized price: the hedged fraction realizes spot clamped to its
// [floor, ceil] band (swaps have floor==ceil==strike; collars keep spot within the
// band); the unhedged fraction realizes spot. Bands are in the slider's benchmark
// (WTI USD/bbl, Henry Hub USD/Mcf); Canadian differentials stay in the volume haircut.
function hedgedPx(spot, pct, floor, ceil) {
  if (!pct || pct <= 0 || !floor || !ceil) return spot;
  const p = pct > 1 ? pct / 100 : pct; // accept 0-100 or 0-1
  const locked = Math.min(Math.max(spot, floor), ceil);
  return spot * (1 - p) + locked * p;
}
// Realized metal price for a company given its hedge/contract band (returns spot if unhedged).
function metalReal(spot, co) {
  const h = co.hedge || {};
  return hedgedPx(spot, h.pct, h.floor, h.ceil);
}
// Inline "(X% hdg → $Y)" tag for tooltip revenue lines; empty when unhedged/immaterial.
function hedgeTag(co, spot) {
  const h = co.hedge || {};
  const r = hedgedPx(spot, h.pct, h.floor, h.ceil);
  if (!h.pct || Math.abs(r - spot) < Math.max(0.005, spot * 0.0005)) return '';
  const pctv = Math.round(h.pct > 1 ? h.pct : h.pct * 100);
  const dec = spot < 10 ? 2 : spot < 1000 ? 1 : 0;
  return ` (${pctv}% hdg → $${r.toFixed(dec)})`;
}
// Sustaining capex ($M): explicit sustCapexM, else min(total capex, D&A) as flat-production proxy
function sustCapexM(co) {
  if (co.sustCapexM != null && co.sustCapexM >= 0) return co.sustCapexM;
  const cap = co.capex || 0;
  const da = co.daM || 0;
  if (cap <= 0) return 0;
  if (da <= 0) return cap * 0.5; // no D&A signal — assume half of program is sustaining
  return Math.min(cap, da);
}
function calcFCFps(co, {
  goldPx = 3625,
  silverPx = 42,
  copperPx = 5.45,
  uraniumPx = 90,
  lithiumPx = 13000,
  oilPx = 81,
  gasPx = 3.4,
  ...pxRest
} = {}) {
  const pxAll = {goldPx, silverPx, copperPx, uraniumPx, lithiumPx, oilPx, gasPx, ...pxRest};
  let revenue = 0,
    opCosts = 0,
    royalties = 0;
  if (co.type === "gold_miner") {
    revenue = metalReal(goldPx, co) * co.auProd * 1000;
    opCosts = co.opCostAu * co.auProd * 1000;
    royalties = co.royaltyRate * revenue;
  } else if (co.type === "silver_miner") {
    const agAuRev = metalReal(silverPx, co) * co.agProd * 1e6 + goldPx * (co.auProd || 0) * 1000;
    revenue = agAuRev + (co.fixedRevM || 0) * 1e6;
    opCosts = co.opCostAg * co.agProd * 1e6 + (co.opCostAu || 0) * (co.auProd || 0) * 1000 + (co.fixedCostM || 0) * 1e6;
    royalties = co.royaltyRate * agAuRev;
  } else if (co.type === "streamer_gold") {
    revenue = goldPx * co.streamAuProd * 1000;
    opCosts = co.streamCostAu * co.streamAuProd * 1000;
    royalties = 0;
  } else if (co.type === "streamer_mixed") {
    revenue = goldPx * co.streamAuProd * 1000 + silverPx * co.streamAgProd * 1e6;
    opCosts = co.streamCostAu * co.streamAuProd * 1000 + co.streamCostAg * co.streamAgProd * 1e6;
    royalties = 0;
  } else if (co.type === "copper_miner" || co.type === "copper_diversified") {
    const cuRev = metalReal(copperPx, co) * co.cuProd * 1e6;
    revenue = cuRev + (co.fixedRevM || 0) * 1e6;
    opCosts = co.c1Cost * co.cuProd * 1e6 + (co.fixedCostM || 0) * 1e6;
    royalties = co.royaltyRate * cuRev;
  } else if (co.type === "uranium_miner") {
    const uRev = metalReal(uraniumPx, co) * co.uProd * 1e6;
    revenue = uRev + (co.fixedRevM || 0) * 1e6;
    opCosts = co.uOpCost * co.uProd * 1e6 + (co.fixedCostM || 0) * 1e6;
    royalties = co.royaltyRate * uRev;
  } else if (co.type === "lithium_miner") {
    const liRev = metalReal(lithiumPx, co) * co.liProd * 1e3; // liProd kt × 1000 → t
    revenue = liRev + (co.fixedRevM || 0) * 1e6;
    opCosts = co.liOpCost * co.liProd * 1e3 + (co.fixedCostM || 0) * 1e6;
    royalties = co.royaltyRate * liRev;
  } else if (isBulk(co)) {
    const b = bulkCalc(co, pxAll);
    revenue = b.revenue;
    opCosts = b.opCosts;
    royalties = b.royalties;
  } else if (co.type === "oil_producer" || co.type === "oil_developer") {
    if (co.oilProd > 0 || co.gasProd > 0 || (co.nglProd || 0) > 0) {
      const h = co.hedge || {};
      const realOilPx = hedgedPx(oilPx, h.oilPct, h.oilFloor, h.oilCeil); // hedge-adjusted WTI
      const realGasPx = hedgedPx(gasPx, h.gasPct, h.gasFloor, h.gasCeil); // hedge-adjusted HH
      const nglPx = oilPx * (co.nglRatio || 0.30); // NGL $/bbl as % of WTI (unhedged)
      const oilRev = realOilPx * co.oilProd * 1000 * 365; // Mbbls/day → bbl/yr
      const nglRev = nglPx * (co.nglProd || 0) * 1000 * 365; // Mbbls/day → bbl/yr
      const gasRev = realGasPx * co.gasProd * 1000 * 365; // MMcf/day → Mcf/yr
      revenue = oilRev + nglRev + gasRev + (co.fixedRevM || 0) * 1e6;
      const boepd = co.oilProd * 1000 + (co.nglProd || 0) * 1000 + co.gasProd * 1000 / 6;
      opCosts = co.opCostBoe * boepd * 365 + (co.fixedCostM || 0) * 1e6;
      royalties = co.royaltyRate * (oilRev + nglRev + gasRev);
    }
  }
  // Developers (copper/uranium/lithium): revenue=0, only corporate burn

  const gaTotal = (co.gaM || 0) * 1e6;
  const exploTotal = (co.exploM || 0) * 1e6;
  const daTotal = (co.daM || 0) * 1e6;
  const capexTotal = co.capex * 1e6;
  const preTax = revenue - opCosts - royalties - gaTotal - exploTotal - daTotal;
  const taxes = preTax > 0 ? preTax * co.taxRate : 0;
  const netInc = preTax - taxes;
  // Sustaining FCF (labels still say FCF/SH · P/FCF):
  // cash earnings (NI + D&A) minus sustaining capex only; growth capex not deducted.
  const sustTotal = sustCapexM(co) * 1e6;
  const fcf = netInc + daTotal - sustTotal;
  return fcf / (co.shares * 1e6);
}

// Returns full breakdown for tooltip display
function calcBreakdown(co, pxBundle) {
  const {
    goldPx = 3625,
    silverPx = 42,
    copperPx = 5.45,
    uraniumPx = 90,
    lithiumPx = 13000,
    oilPx = 81,
    gasPx = 3.4,
    ...pxRest
  } = pxBundle || {};
  const pxAll = {goldPx, silverPx, copperPx, uraniumPx, lithiumPx, oilPx, gasPx, ...pxRest};
  let revenue = 0,
    opCosts = 0,
    royalties = 0;
  let revenueLines = [];
  if (co.type === "gold_miner") {
    const r = metalReal(goldPx, co) * co.auProd * 1000;
    revenue = r;
    opCosts = co.opCostAu * co.auProd * 1000;
    royalties = co.royaltyRate * r;
    revenueLines = [`Au: ${co.auProd}K oz × $${goldPx.toLocaleString()}/oz${hedgeTag(co, goldPx)}`];
  } else if (co.type === "silver_miner") {
    const agR = metalReal(silverPx, co) * co.agProd * 1e6,
      auR = goldPx * (co.auProd || 0) * 1000;
    revenue = agR + auR + (co.fixedRevM || 0) * 1e6;
    opCosts = co.opCostAg * co.agProd * 1e6 + (co.opCostAu || 0) * (co.auProd || 0) * 1000 + (co.fixedCostM || 0) * 1e6;
    royalties = co.royaltyRate * (agR + auR);
    revenueLines = [`Ag: ${co.agProd}M oz × $${silverPx}/oz${hedgeTag(co, silverPx)}`];
    if (co.auProd) revenueLines.push(`Au: ${co.auProd}K oz × $${goldPx.toLocaleString()}/oz`);
    if (co.fixedRevM) revenueLines.push(`Other/Cu: $${co.fixedRevM}M`);
  } else if (co.type === "streamer_gold") {
    revenue = goldPx * co.streamAuProd * 1000;
    opCosts = co.streamCostAu * co.streamAuProd * 1000;
    royalties = 0;
    revenueLines = [`Au stream: ${co.streamAuProd}K oz × $${goldPx.toLocaleString()}/oz`];
  } else if (co.type === "streamer_mixed") {
    revenue = goldPx * co.streamAuProd * 1000 + silverPx * co.streamAgProd * 1e6;
    opCosts = co.streamCostAu * co.streamAuProd * 1000 + co.streamCostAg * co.streamAgProd * 1e6;
    royalties = 0;
    revenueLines = [`Au stream: ${co.streamAuProd}K oz × $${goldPx.toLocaleString()}/oz`, `Ag stream: ${co.streamAgProd}M oz × $${silverPx}/oz`];
  } else if (co.type === "copper_miner" || co.type === "copper_diversified") {
    const cuRev = metalReal(copperPx, co) * co.cuProd * 1e6;
    revenue = cuRev + (co.fixedRevM || 0) * 1e6;
    opCosts = co.c1Cost * co.cuProd * 1e6 + (co.fixedCostM || 0) * 1e6;
    royalties = co.royaltyRate * cuRev;
    revenueLines = [`Cu: ${co.cuProd}M lbs × $${copperPx.toFixed(2)}/lb${hedgeTag(co, copperPx)}`];
    if (co.fixedRevM) revenueLines.push(`Other (fixed): $${co.fixedRevM}M`);
  } else if (co.type === "uranium_miner") {
    const uRev = metalReal(uraniumPx, co) * co.uProd * 1e6;
    revenue = uRev + (co.fixedRevM || 0) * 1e6;
    opCosts = co.uOpCost * co.uProd * 1e6 + (co.fixedCostM || 0) * 1e6;
    royalties = co.royaltyRate * uRev;
    revenueLines = [`U₃O₈: ${co.uProd}M lbs × $${uraniumPx}/lb${hedgeTag(co, uraniumPx)}`];
    if (co.fixedRevM) revenueLines.push(`Other (Westinghouse): $${co.fixedRevM}M`);
  } else if (co.type === "lithium_miner") {
    const liRev = metalReal(lithiumPx, co) * co.liProd * 1e3;
    revenue = liRev + (co.fixedRevM || 0) * 1e6;
    opCosts = co.liOpCost * co.liProd * 1e3 + (co.fixedCostM || 0) * 1e6;
    royalties = co.royaltyRate * liRev;
    revenueLines = [`Li: ${co.liProd}kt LCE × $${(lithiumPx / 1000).toFixed(0)}k/t${hedgeTag(co, lithiumPx)}`];
    if (co.fixedRevM) revenueLines.push(`Other (fixed): $${co.fixedRevM}M`);
  } else if (isBulk(co)) {
    const b = bulkCalc(co, pxAll);
    revenue = b.revenue;
    opCosts = b.opCosts;
    royalties = b.royalties;
    revenueLines = b.lines;
  } else if (co.type === "oil_producer" || co.type === "oil_developer") {
    const h = co.hedge || {};
    const realOilPx = hedgedPx(oilPx, h.oilPct, h.oilFloor, h.oilCeil);
    const realGasPx = hedgedPx(gasPx, h.gasPct, h.gasFloor, h.gasCeil);
    const nglPx = oilPx * (co.nglRatio || 0.30);
    const oilRev = realOilPx * co.oilProd * 1000 * 365;
    const nglRev = nglPx * (co.nglProd || 0) * 1000 * 365;
    const gasRev = realGasPx * co.gasProd * 1000 * 365;
    const upstreamRev = oilRev + nglRev + gasRev;
    revenue = upstreamRev + (co.fixedRevM || 0) * 1e6;
    const boepd = co.oilProd * 1000 + (co.nglProd || 0) * 1000 + co.gasProd * 1000 / 6;
    opCosts = co.opCostBoe * boepd * 365 + (co.fixedCostM || 0) * 1e6;
    royalties = co.royaltyRate * upstreamRev;
    const oilTag = h.oilPct > 0 && Math.abs(realOilPx - oilPx) > 0.05 ? ` (${Math.round(h.oilPct > 1 ? h.oilPct : h.oilPct * 100)}% hdg → $${realOilPx.toFixed(1)})` : '';
    const gasTag = h.gasPct > 0 && Math.abs(realGasPx - gasPx) > 0.005 ? ` (${Math.round(h.gasPct > 1 ? h.gasPct : h.gasPct * 100)}% hdg → $${realGasPx.toFixed(2)})` : '';
    revenueLines = [`Oil: ${co.oilProd}K bbl/d × $${oilPx}/bbl${oilTag}`];
    if (co.nglProd) revenueLines.push(`NGL: ${co.nglProd}K bbl/d × $${nglPx.toFixed(1)}/bbl`);
    if (co.gasProd) revenueLines.push(`Gas: ${co.gasProd} MMcf/d × $${gasPx}/Mcf${gasTag}`);
    if (co.fixedRevM) revenueLines.push(`Downstream (fixed): $${co.fixedRevM}M`);
  }
  const gaTotal = (co.gaM || 0) * 1e6;
  const exploTotal = (co.exploM || 0) * 1e6;
  const daTotal = (co.daM || 0) * 1e6;
  const capexTotal = co.capex * 1e6;
  const preTax = revenue - opCosts - royalties - gaTotal - exploTotal - daTotal;
  const taxes = preTax > 0 ? preTax * co.taxRate : 0;
  const netInc = preTax - taxes;
  const sustTotal = sustCapexM(co) * 1e6;
  const fcf = netInc + daTotal - sustTotal; // sustaining FCF; labels still FCF
  const fcfps = fcf / (co.shares * 1e6);
  const fmt = v => {
    const abs = Math.abs(v / 1e6);
    const str = abs >= 1000 ? "$" + (abs / 1000).toFixed(1) + "B" : "$" + abs.toFixed(0) + "M";
    return v < 0 ? "(" + str + ")" : str;
  };
  return {
    revenueLines,
    revenue: fmt(revenue),
    opCosts: fmt(opCosts),
    royalties: fmt(royalties),
    ga: fmt(gaTotal),
    explo: exploTotal > 0 ? fmt(exploTotal) : null,
    da: fmt(daTotal),
    preTax: fmt(preTax),
    taxRate: (co.taxRate * 100).toFixed(0) + "%",
    taxes: fmt(taxes),
    netInc: fmt(netInc),
    capex: fmt(capexTotal),
    sustCapex: fmt(sustTotal),
    fcf: fmt(fcf),
    fcfps: fcfps > 0 ? "$" + fcfps.toFixed(2) : "($" + Math.abs(fcfps).toFixed(2) + ")",
    pfcf: fcfps > 0 ? (co.price / fcfps).toFixed(1) + "x" : "N/M",
    shares: co.shares >= 1000 ? (co.shares / 1000).toFixed(1) + "B" : co.shares + "M",
    price: "$" + co.price,
    isPositive: fcfps > 0,
    preTaxRaw: preTax
  };
}

// TORQUE ENGINE
// Torque = |FCFps_base / FCFps_up - 1| (P/FCF % change from +10% commodity move)
// HIGH > 1.25x avg, LOW < 0.75x avg, MED otherwise across the visible set
function bumpedBundle(co, pxBundle, mult) {
  mult = mult === undefined ? 1.10 : mult;
  const b = {
    ...pxBundle
  };
  const t = co.type;
  if (isBulk(co)) { const bk = co.products && co.products[0] && co.products[0].k; if (bk) b[bk] = bulkPx(b, bk) * mult; return b; }
  if (t === "gold_miner" || t === "streamer_gold" || t === "streamer_mixed") b.goldPx *= mult;else if (t === "silver_miner") b.silverPx *= mult;else if (t === "copper_miner" || t === "copper_diversified") b.copperPx *= mult;else if (t === "uranium_miner") b.uraniumPx *= mult;else if (t === "lithium_miner") b.lithiumPx *= mult;else if (t === "oil_producer" || t === "oil_developer") b.oilPx *= mult;
  return b;
}
function calcTorqueMap(companies, pxBundle) {
  const raw = companies.map(co => {
    const base = calcFCFps(co, pxBundle);
    if (!base || base <= 0) return {
      ticker: co.ticker,
      val: null
    };
    const up = calcFCFps(co, bumpedBundle(co, pxBundle));
    if (!up || up <= 0) return {
      ticker: co.ticker,
      val: null
    };
    return {
      ticker: co.ticker,
      val: Math.abs(base / up - 1)
    };
  });
  const vals = raw.filter(x => x.val !== null).map(x => x.val);
  if (!vals.length) return {};
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  const map = {};
  raw.forEach(({
    ticker,
    val
  }) => {
    if (val === null) map[ticker] = "nm";else if (val > avg * 1.25) map[ticker] = "high";else if (val < avg * 0.75) map[ticker] = "low";else map[ticker] = "med";
  });
  return map;
}

// ─── COLOUR SCALE ─────────────────────────────────────────────────────────────
function pfcfStyle(pfcf) {
  if (pfcf === null || pfcf === undefined) return {
    bg: "#141210",
    fg: "#6B6560",
    label: "N/M"
  };
  if (pfcf < 5) return {
    bg: "#1A1810",
    fg: "#C4A35A",
    label: pfcf.toFixed(1) + "x"
  };
  if (pfcf < 10) return {
    bg: "#1A1812",
    fg: "#C4A35A",
    label: pfcf.toFixed(1) + "x"
  };
  if (pfcf < 15) return {
    bg: "#1A1612",
    fg: "#B8A070",
    label: pfcf.toFixed(1) + "x"
  };
  if (pfcf < 20) return {
    bg: "#1A1410",
    fg: "#8B6B4A",
    label: pfcf.toFixed(1) + "x"
  };
  if (pfcf < 35) return {
    bg: "#181210",
    fg: "#8B6B4A",
    label: pfcf.toFixed(1) + "x"
  };
  return {
    bg: "#141210",
    fg: "#6B6560",
    label: pfcf.toFixed(1) + "x"
  };
}
function formatM(n) {
  if (n >= 1000) return "$" + (n / 1000).toFixed(1) + "B";
  return "$" + n.toFixed(0) + "M";
}
function commodityTag(co) {
  if (isBulk(co)) return {label: co.type === "commodity_developer" ? (BULK_TAGS[co.commodity] || "Bulk") + " Dev" : (BULK_TAGS[co.commodity] || "Bulk"), color: bulkColor(co)};
  switch (co.type) {
    case "gold_miner":
      return {
        label: co.agProd && co.agProd > 1 ? "PM" : "Au",
        color: "#C4A35A"
      };
    case "streamer_gold":
      return {
        label: "Au Stream",
        color: "#C4A35A"
      };
    case "streamer_mixed":
      return {
        label: "Au/Ag Str",
        color: "#A09588"
      };
    case "silver_miner":
      return {
        label: co.auProd > 50 ? "PM" : "Ag",
        color: "#9A9590"
      };
    case "copper_miner":
      return {
        label: "Cu",
        color: "#B8734A"
      };
    case "copper_diversified":
      return {
        label: "Cu Div",
        color: "#B8734A"
      };
    case "copper_developer":
      return {
        label: "Cu Dev",
        color: "#9A6540"
      };
    case "uranium_miner":
      return {
        label: "U₃O₈",
        color: "#7D8B5C"
      };
    case "uranium_developer":
      return {
        label: "U Dev",
        color: "#6A754C"
      };
    case "lithium_miner":
      return {
        label: "Li",
        color: "#7A6B6E"
      };
    case "lithium_developer":
      return {
        label: "Li Dev",
        color: "#5F5558"
      };
    case "oil_producer":
      return {
        label: "O&G",
        color: "#C4924A"
      };
    case "oil_developer":
      return {
        label: "O&G Dev",
        color: "#8A6838"
      };
    default:
      return {
        label: "?",
        color: "#6B6560"
      };
  }
}

// Revenue-weighted production mix at model prices (for Type column)
function productionMix(co, px = {}) {
  const goldPx = px.goldPx ?? 3625,
    silverPx = px.silverPx ?? 42,
    copperPx = px.copperPx ?? 5.45;
  const uraniumPx = px.uraniumPx ?? 90,
    lithiumPx = px.lithiumPx ?? 13000;
  const oilPx = px.oilPx ?? 81,
    gasPx = px.gasPx ?? 3.4;
  const parts = []; // { label, rev }

  const push = (label, rev) => {
    if (rev && rev > 0) parts.push({
      label,
      rev
    });
  };
  if (isBulk(co)) {
    for (const p of co.products || []) push(p.name || p.k, bulkPx(px, p.k) * (p.real == null ? 1 : p.real) * (p.q || 0) * (p.mult || 1));
    if (co.fixedRevM) push("Other", co.fixedRevM * 1e6);
  } else if (co.type === "gold_miner") {
    push("Gold", goldPx * (co.auProd || 0) * 1000);
    push("Silver", silverPx * (co.agProd || 0) * 1e6);
  } else if (co.type === "silver_miner") {
    push("Gold", goldPx * (co.auProd || 0) * 1000);
    push("Silver", silverPx * (co.agProd || 0) * 1e6);
    if (co.fixedRevM) push("Other", co.fixedRevM * 1e6);
  } else if (co.type === "streamer_gold") {
    push("Gold", goldPx * (co.streamAuProd || 0) * 1000);
  } else if (co.type === "streamer_mixed") {
    push("Gold", goldPx * (co.streamAuProd || 0) * 1000);
    push("Silver", silverPx * (co.streamAgProd || 0) * 1e6);
  } else if (co.type === "copper_miner" || co.type === "copper_diversified" || co.type === "copper_developer") {
    push("Copper", copperPx * (co.cuProd || 0) * 1e6);
    if (co.fixedRevM) push("By-product", co.fixedRevM * 1e6);
  } else if (co.type === "uranium_miner" || co.type === "uranium_developer") {
    push("Uranium", uraniumPx * (co.uProd || 0) * 1e6);
    if (co.fixedRevM) push("Other", co.fixedRevM * 1e6);
  } else if (co.type === "lithium_miner" || co.type === "lithium_developer") {
    push("Lithium", lithiumPx * (co.liProd || 0) * 1e3);
    if (co.fixedRevM) push("Other", co.fixedRevM * 1e6);
  } else if (co.type === "oil_producer" || co.type === "oil_developer") {
    // oilProd Mbbls/d * 365; gas MMcf/d * 365; classify heavy if note/type suggests - use oil as Oil
    const oilRev = oilPx * (co.oilProd || 0) * 365 * 1000; // $/bbl * Mbbl/d * days * 1000 bbl/Mbbl? 
    // co.oilProd is Mbbls/day → annual bbl = oilProd * 1e6 * 365? Check model
    // From calcFCFps: oilRev = realOilPx * co.oilProd * 1000 * 365  typically
    push("Oil", oilPx * (co.oilProd || 0) * 1000 * 365);
    push("Gas", gasPx * (co.gasProd || 0) * 1000 * 365);
    if (co.nglProd) push("NGL", oilPx * 0.30 * co.nglProd * 1000 * 365);
  }
  const total = parts.reduce((s, p) => s + p.rev, 0);
  if (total <= 0) return [];
  return parts.map(p => ({
    label: p.label,
    pct: Math.round(p.rev / total * 100)
  })).filter(p => p.pct > 0).sort((a, b) => b.pct - a.pct);
}
function formatMix(mix) {
  if (!mix || !mix.length) return "";
  // fix rounding to sum ~100
  let s = mix.reduce((a, p) => a + p.pct, 0);
  if (s !== 100 && mix.length) {
    mix[0].pct += 100 - s;
  }
  return mix.map(p => p.pct + "% " + p.label).join(" · ");
}
function prodLabel(co) {
  if (co.type === "gold_miner") return (co.auProd >= 1000 ? (co.auProd / 1000).toFixed(1) + "M" : co.auProd + "K") + " oz Au";
  if (co.type === "streamer_gold") return (co.streamAuProd || 0) + "K GEO";
  if (co.type === "streamer_mixed") return (co.streamAuProd || 0) + "K Au GEO";
  if (co.type === "silver_miner") return (co.agProd || 0) + "M Ag" + ((co.auProd || 0) > 0 ? ` + ${co.auProd}K Au` : "");
  if (co.type.startsWith("copper")) return co.cuProd > 0 ? co.cuProd + " Mlbs Cu" : "Pre-prod";
  if (co.type.startsWith("uranium")) return co.uProd > 0 ? co.uProd + " Mlbs U₃O₈" : "Pre-prod";
  if (co.type.startsWith("lithium")) return co.liProd > 0 ? co.liProd + " kt LCE" : "Pre-prod";
  if (co.type === "oil_producer") {
    const oilStr = co.oilProd > 0 ? co.oilProd + "K bbl/d" : "";
    const nglStr = (co.nglProd || 0) > 0 ? co.nglProd + "K NGL" : "";
    const gasStr = co.gasProd > 0 ? co.gasProd + " MMcf/d" : "";
    return [oilStr, nglStr, gasStr].filter(Boolean).join(" + ") || "Pre-prod";
  }
  if (co.type === "oil_developer") return "Exploration";
  if (isBulk(co)) return (co.products || []).filter(p => p.q > 0).map(p => p.q + " " + (p.unit || "") + " " + (p.name || "")).join(" + ") || "Pre-prod";
  return "—";
}
function costLabel(co) {
  if (co.type === "gold_miner") return "$" + co.opCostAu + " op";
  if (co.type === "streamer_gold") return "$" + co.streamCostAu + "/GEO";
  if (co.type === "streamer_mixed") return "Au:$" + co.streamCostAu;
  if (co.type === "silver_miner") return "$" + co.opCostAg + "/oz op";
  if (co.type === "copper_miner" || co.type === "copper_diversified") return co.cuProd > 0 ? "$" + co.c1Cost + "/lb C1" : "—";
  if (co.type === "uranium_miner") return "$" + co.uOpCost + "/lb";
  if (co.type === "lithium_miner") return "$" + (co.liOpCost / 1000).toFixed(1) + "k/t";
  if (co.type === "oil_producer") return co.opCostBoe > 0 ? "$" + co.opCostBoe + "/boe" : "—";
  if (co.type === "commodity_producer" && co.products && co.products[0]) {
    const k0 = co.products[0].k;
    const sfx = EXTRA_BY_KEY[k0] ? EXTRA_BY_KEY[k0].suf : ({goldPx: "/oz", silverPx: "/oz", copperPx: "/lb", uraniumPx: "/lb", lithiumPx: "/t", oilPx: "/bbl", gasPx: "/Mcf"})[k0] || "";
    return "$" + co.products[0].cost + sfx;
  }
  return "Dev";
}

// prodLines: returns array of strings for stacked tooltip display
function prodLines(co) {
  if (co.type === "gold_miner") return [(co.auProd >= 1000 ? (co.auProd / 1000).toFixed(1) + "M" : co.auProd + "K") + " oz Au"];
  if (co.type === "streamer_gold") return [(co.streamAuProd || 0) + "K GEO"];
  if (co.type === "streamer_mixed") return [(co.streamAuProd || 0) + "K Au GEO"];
  if (co.type === "silver_miner") {
    const lines = [(co.agProd || 0) + "M oz Ag"];
    if ((co.auProd || 0) > 0) lines.push(co.auProd + "K oz Au");
    return lines;
  }
  if (co.type.startsWith("copper")) return [co.cuProd > 0 ? co.cuProd + " Mlbs Cu" : "Pre-prod"];
  if (co.type.startsWith("uranium")) return [co.uProd > 0 ? co.uProd + " Mlbs U₃O₈" : "Pre-prod"];
  if (co.type.startsWith("lithium")) return [co.liProd > 0 ? co.liProd + " kt LCE" : "Pre-prod"];
  if (co.type === "oil_producer") {
    const lines = [];
    if (co.oilProd > 0) lines.push(co.oilProd + "K bbl/d oil");
    if ((co.nglProd || 0) > 0) lines.push(co.nglProd + "K bbl/d NGL");
    if (co.gasProd > 0) lines.push(co.gasProd + " MMcf/d gas");
    return lines.length ? lines : ["Pre-prod"];
  }
  if (co.type === "oil_developer") return ["Exploration"];
  if (isBulk(co)) { const l = (co.products || []).filter(p => p.q > 0).map(p => p.q + " " + (p.unit || "") + " " + (p.name || "")); return l.length ? l : ["Pre-prod"]; }
  return ["—"];
}

// ─── PRICE TICKS (for heatmaps) ───────────────────────────────────────────────
const GOLD_TICKS = [2500, 3000, 3500, 4000, 4500, 5500, 7000];
const SILVER_TICKS = [25, 35, 45, 55, 70, 90, 120];
const COPPER_TICKS = [3, 4, 5, 6, 7, 8, 10]; // $/lb
const URANIUM_TICKS = [40, 55, 70, 85, 100, 130, 160, 200]; // $/lb U₃O₈
const LITHIUM_TICKS = [8000, 10000, 13000, 16000, 20000, 30000, 40000, 60000]; // $/t LCE
const OIL_TICKS = [50, 60, 70, 80, 90, 100, 115]; // $/bbl WTI
const GAS_TICKS = [2.5, 3.0, 3.5, 4.0, 4.5, 5.0]; // $/Mcf HH

function formatLiPx(v) {
  return v >= 1000 ? "$" + (v / 1000).toFixed(0) + "k" : "$" + v;
}

// ETF → sector mapping
const ETF_SECTOR = {
  GDX: "pm",
  GDXJ: "pm",
  SIL: "pm",
  SILJ: "pm",
  COPX: "copper",
  COPJ: "copper",
  URNM: "uranium",
  LITP: "lithium",
  OIL: "oil",
  OILJ: "oil",
  COAL: "coal",
  PGMS: "pgm",
  REMX: "crit",
  FERT: "fert",
  IRON: "iron",
  WOOD: "timber",
  All: "all"
};

// Accent colours per sector
const SECTOR_COLOR = {
  pm: "#C4A35A",
  copper: "#B8734A",
  uranium: "#7D8B5C",
  lithium: "#7A6B6E",
  oil: "#C4924A",
  coal: "#7A7570",
  pgm: "#B8C4CF",
  crit: "#9B6FB0",
  fert: "#6FA26B",
  iron: "#B5533C",
  timber: "#7A9A52",
  all: "#8A8278"
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════
// ─── FCF BREAKDOWN TOOLTIP ────────────────────────────────────────────────────

// ─── TORQUE TOOLTIP ───────────────────────────────────────────────────────────

// ─── DEBT TOOLTIP ────────────────────────────────────────────────────────────
function DebtTooltip({
  co,
  x,
  y
}) {
  const nd = co.netDebtM != null ? co.netDebtM : 0;
  const mcapM = co.price * co.shares; // already in millions (shares in M)
  const ratio = mcapM > 0 ? nd / mcapM : null;
  const tipW = 200;
  const left = x + tipW + 20 > window.innerWidth ? x - tipW - 8 : x + 12;
  const top = Math.min(y - 10, window.innerHeight - 160);
  const fmtM = v => {
    const abs = Math.abs(v);
    const s = abs >= 1000 ? "$" + (abs / 1000).toFixed(1) + "B" : "$" + Math.round(abs) + "M";
    return v < 0 ? "(" + s + ")" : s;
  };
  const ratioLabel = ratio === null ? "N/M" : nd < 0 ? "NET CASH" : (ratio * 100).toFixed(0) + "% of Mkt Cap";
  const ratioColor = nd < 0 ? "#8B9A6B" : ratio >= 0.50 ? "#A65D4E" : ratio >= 0.25 ? "#B8734A" : "#6aaecc";
  const accentCol = {
    gold_miner: "#C4A35A",
    silver_miner: "#9A9590",
    streamer_gold: "#C4A35A",
    streamer_mixed: "#A09588",
    copper_miner: "#B8734A",
    copper_diversified: "#c06030",
    uranium_miner: "#7D8B5C",
    lithium_miner: "#7A6B6E",
    oil_producer: "#C4924A",
    oil_developer: "#C4924A"
  }[co.type] || bulkColor(co) || "#6B6560";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 10000,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "10px 12px 10px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 8,
      paddingBottom: 6,
      borderBottom: "1px solid #2A2622"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      fontWeight: 700,
      color: accentCol
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 2,
      color: "#6B6560"
    }
  }, "DEBT")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      padding: "3px 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      color: "#5a5a7a"
    }
  }, "Net Debt"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      color: nd < 0 ? "#8B9A6B" : "#b0b0d0"
    }
  }, fmtM(nd))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      padding: "3px 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      color: "#5a5a7a"
    }
  }, "Market Cap"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      color: "#777777"
    }
  }, fmtM(mcapM))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      padding: "5px 0 0",
      marginTop: 4,
      borderTop: "1px solid #2A2622"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      color: "#777777",
      fontWeight: 600
    }
  }, "Net Debt / MCap"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 700,
      color: ratioColor
    }
  }, ratioLabel)));
}

// ─── HEDGE TOOLTIP ────────────────────────────────────────────────────────────
function HedgeTooltip({
  co,
  x,
  y
}) {
  const h = co.hedge || null;
  const pct = h && h.pct != null ? h.pct : null;
  const tipW = 240;
  const left = x + tipW + 20 > window.innerWidth ? x - tipW - 8 : x + 12;
  const top = Math.min(y - 10, window.innerHeight - 180);
  const lvl = pct == null ? "N/M" : pct >= 50 ? "HEAVILY HEDGED" : pct >= 20 ? "PARTLY HEDGED" : pct > 0 ? "LIGHTLY HEDGED" : "UNHEDGED";
  const col = pct == null ? "#777777" : pct >= 50 ? "#B8734A" : pct >= 20 ? "#6aaecc" : "#8B9A6B";
  const accentCol = {
    oil_producer: "#C4924A",
    oil_developer: "#C4924A"
  }[co.type] || bulkColor(co) || "#6B6560";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 10000,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "10px 12px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 8,
      paddingBottom: 6,
      borderBottom: "1px solid #2A2622"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      fontWeight: 700,
      color: accentCol
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 2,
      color: "#6B6560"
    }
  }, "HEDGE")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      padding: "3px 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      color: "#5a5a7a"
    }
  }, "% of 2026 production"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 13,
      fontWeight: 700,
      color: col
    }
  }, pct == null ? "Unknown" : pct + "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      padding: "0 0 4px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 1,
      color: col
    }
  }, lvl)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      paddingTop: 6,
      borderTop: "1px solid #2A2622",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      color: "#9a9ac0",
      lineHeight: 1.55
    }
  }, h && h.note ? h.note : "Hedge disclosure not available."));
}
function TorqueTooltip({
  co,
  pxBundle,
  x,
  y
}) {
  const accentCol = {
    gold_miner: "#C4A35A",
    silver_miner: "#9A9590",
    streamer_gold: "#C4A35A",
    streamer_mixed: "#A09588",
    copper_miner: "#B8734A",
    copper_diversified: "#c06030",
    uranium_miner: "#7D8B5C",
    lithium_miner: "#7A6B6E",
    oil_producer: "#C4924A",
    oil_developer: "#C4924A"
  }[co.type] || bulkColor(co) || "#6B6560";

  // commodity label + current px
  const commLabel = {
    gold_miner: "Gold",
    silver_miner: "Silver",
    streamer_gold: "Gold",
    streamer_mixed: "Gold",
    copper_miner: "Copper",
    copper_diversified: "Copper",
    uranium_miner: "Uranium",
    lithium_miner: "Lithium",
    oil_producer: "Oil",
    oil_developer: "Oil"
  }[co.type] || bulkLabel(co) || "Commodity";
  const basePx = {
    gold_miner: pxBundle.goldPx,
    silver_miner: pxBundle.silverPx,
    streamer_gold: pxBundle.goldPx,
    streamer_mixed: pxBundle.goldPx,
    copper_miner: pxBundle.copperPx,
    copper_diversified: pxBundle.copperPx,
    uranium_miner: pxBundle.uraniumPx,
    lithium_miner: pxBundle.lithiumPx,
    oil_producer: pxBundle.oilPx,
    oil_developer: pxBundle.oilPx
  }[co.type] || bulkBase(co, pxBundle) || 0;
  const fmt = px => {
    if (px >= 1000) return "$" + (px / 1000).toFixed(1) + "k";
    if (px < 10) return "$" + px.toFixed(2);
    return "$" + Math.round(px);
  };
  const pfcfAt = bundle => {
    const fcfps = calcFCFps(co, bundle);
    if (!fcfps || fcfps <= 0) return null;
    const px = co.price;
    return px / fcfps;
  };
  const downBundle = bumpedBundle({
    ...co,
    type: co.type
  }, pxBundle, 0.90);
  // override bumpedBundle to support downside — pass multiplier directly
  const makeBundle = mult => {
    const b = {
      ...pxBundle
    };
    const t = co.type;
    if (isBulk(co)) { const bk = co.products && co.products[0] && co.products[0].k; if (bk) b[bk] = bulkPx(b, bk) * mult; return b; }
    if (t === "gold_miner" || t === "streamer_gold" || t === "streamer_mixed") b.goldPx *= mult;else if (t === "silver_miner") b.silverPx *= mult;else if (t === "copper_miner" || t === "copper_diversified") b.copperPx *= mult;else if (t === "uranium_miner") b.uraniumPx *= mult;else if (t === "lithium_miner") b.lithiumPx *= mult;else if (t === "oil_producer" || t === "oil_developer") b.oilPx *= mult;
    return b;
  };
  const pfcfDown = pfcfAt(makeBundle(0.90));
  const pfcfBase = pfcfAt(pxBundle);
  const pfcfUp = pfcfAt(makeBundle(1.10));
  const fmtPfcf = v => v === null ? "N/M" : v.toFixed(1) + "x";
  const delta = (v, ref) => {
    if (v === null || ref === null) return "";
    const d = v - ref;
    return (d > 0 ? "+" : "") + d.toFixed(1) + "x";
  };
  const tipW = 220;
  const left = x + tipW + 20 > window.innerWidth ? x - tipW - 8 : x + 12;
  const top = Math.min(y - 10, window.innerHeight - 180);
  const Row = ({
    label,
    pfcf,
    deltaVal,
    isBase
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: isBase ? "5px 8px" : "4px 8px",
      background: isBase ? "#2A2622" : "transparent",
      borderRadius: isBase ? 4 : 0,
      margin: isBase ? "2px 0" : 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: isBase ? "#b0b0d0" : "#5a5a7a",
      fontSize: 10,
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      minWidth: 90
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      fontWeight: isBase ? 700 : 400,
      color: isBase ? accentCol : pfcf === null ? "#6B6560" : "#777777"
    }
  }, fmtPfcf(pfcf)), deltaVal !== undefined && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      minWidth: 36,
      textAlign: "right",
      color: deltaVal && deltaVal.startsWith("+") ? "#A65D4E" : deltaVal ? "#8B9A6B" : "transparent"
    }
  }, deltaVal || ""));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 10000,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "10px 10px 8px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 8,
      paddingBottom: 6,
      borderBottom: "1px solid #2A2622"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      fontWeight: 700,
      color: accentCol
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 2,
      color: "#6B6560"
    }
  }, "TORQUE")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 4,
      paddingBottom: 4,
      borderBottom: "1px solid #2A2622"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 9,
      letterSpacing: 1,
      color: "#6B6560",
      textTransform: "uppercase"
    }
  }, commLabel, " · ", fmt(basePx), " current")), /*#__PURE__*/React.createElement(Row, {
    label: "−10%  " + fmt(basePx * 0.90),
    pfcf: pfcfDown,
    deltaVal: delta(pfcfDown, pfcfBase)
  }), /*#__PURE__*/React.createElement(Row, {
    label: "  now  " + fmt(basePx),
    pfcf: pfcfBase,
    isBase: true
  }), /*#__PURE__*/React.createElement(Row, {
    label: "+10%  " + fmt(basePx * 1.10),
    pfcf: pfcfUp,
    deltaVal: delta(pfcfUp, pfcfBase)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      paddingTop: 4,
      borderTop: "1px solid #2A2622"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 9,
      color: "#4A453F"
    }
  }, "Red Δ = multiple expands (costly). Green Δ = compresses (cheap).")));
}

// ── MGMT SCORING ──────────────────────────────────────────────────────────
function mgmtScore(ticker) {
  const m = MGMT[ticker];
  if (!m) return null;
  return (m.g + m.r + m.p + m.s + m.c) / 5;
}
function mgmtLetter(score) {
  if (score === null) return "?";
  if (score >= 3.4) return "A";
  if (score >= 2.6) return "B";
  if (score >= 1.8) return "C";
  if (score >= 1.0) return "D";
  return "F";
}
function mgmtColor(letter) {
  return {
    A: "#A3BDD0",
    B: "#C4A35A",
    C: "#A66B5C",
    D: "#8B6B4A",
    F: "#5C534C",
    "?": "#6B6560"
  }[letter] || "#6B6560";
}
function effectiveMgmtLetter(co) {
  return mgmtLetter(mgmtScore(co.ticker));
}

// ── COMPOSITE SCORE (0–100) ────────────────────────────────────────────────
// 1/3 P/FCF (lower multiple = better)
// 1/3 debt + growth (net cash + high per-share growth = best)
// 1/3 management letter
// When NAV_CFG.enabled (data-nav.js): four equal legs, the fourth being price to NAV.
function scorePfcf(pfcf) {
  if (pfcf == null || !(pfcf > 0)) return 0;
  // Linear in inverse multiple: score ∝ 1/(P/FCF)
  // Anchor: 2x → 100, so 4x → 50, 8x → 25, 10x → 20, 20x → 10
  // Anything ≤2x caps at 100
  return Math.max(0, Math.min(100, 100 * (2 / pfcf)));
}
function scoreDebt(co) {
  const nd = co.netDebtM != null ? co.netDebtM : 0;
  const mcap = (co.price || 0) * (co.shares || 0);
  if (mcap <= 0) return 50;
  if (nd < 0) return 100; // net cash
  const ratio = nd / mcap;
  // 0% → 90, 25% → 55, 50% → 25, 75%+ → 0
  if (ratio <= 0) return 90;
  if (ratio >= 0.75) return 0;
  return Math.max(0, 90 * (1 - ratio / 0.75));
}
function scoreGrowth(ticker) {
  const ps = psGrowth(GROWTH[ticker]);
  if (ps == null) return 40; // neutral when unknown
  if (ps >= 13) return 100;
  if (ps >= 5) return 60 + 40 * ((ps - 5) / 8); // 5→60, 13→100
  if (ps >= 0) return 25 + 35 * (ps / 5); // 0→25, 5→60
  // negative PS growth
  return Math.max(0, 25 + ps * 2); // -12.5% → 0
}
function scoreMgmt(co) {
  const letter = effectiveMgmtLetter(co);
  return {
    A: 100,
    B: 80,
    C: 55,
    D: 30,
    F: 10,
    "?": 0
  }[letter] ?? 0;
}
// ── NAV LEG (price to net asset value) ─────────────────────────────────────
// NAV = annual free cash flow (at the slider prices) discounted over the reserve life, minus net debt.
// Reserve life comes from data-nav.js. Two output shapes (NAV_CFG.decline: "oil" | "all" | "none"):
//   flat    - output holds for N years, then stops (mines):            factor = (1 - (1+r)^-N) / r
//   decline - output falls a constant 1/N a year, so the total produced
//             equals the reserves (oil and gas wells):                 factor = 1 / (r + 1/N)
function navCalc(co) {
  if (typeof NAV_CFG === "undefined" || typeof RESERVE_LIFE === "undefined") return null;
  const rl = RESERVE_LIFE[co.ticker];
  if (!rl || !(rl.years > 0) || co.fcfps == null || !(co.shares > 0)) return null;
  const n = Math.min(rl.years, NAV_CFG.maxLifeYears),
    r = NAV_CFG.discountRate;
  const isOil = co.type === "oil_producer" || co.type === "oil_developer";
  const declines = NAV_CFG.decline === "all" || NAV_CFG.decline === "oil" && isOil;
  const annuity = declines ? 1 / (r + 1 / n) : r > 0 ? (1 - Math.pow(1 + r, -n)) / r : n;
  const navM = co.fcfps * co.shares * annuity - (co.netDebtM != null ? co.netDebtM : 0);
  const navps = navM / co.shares;
  return {
    years: rl.years,
    navps,
    pnav: navps > 0 && co.price > 0 ? co.price / navps : null
  };
}
function scorePnav(nav) {
  if (!nav) return 40; // neutral when reserve life is unknown
  if (nav.pnav == null) return 0; // NAV at or below zero
  // Linear in inverse multiple: 0.5x NAV → 100, 1.0x → 50, 2.0x → 25
  return Math.max(0, Math.min(100, 100 * (0.5 / nav.pnav)));
}
function compositeScore(co) {
  const p = scorePfcf(co.pfcf);
  const d = scoreDebt(co);
  const g = scoreGrowth(co.ticker);
  const m = scoreMgmt(co);
  const debtGrowth = 0.5 * d + 0.5 * g;
  const navOn = typeof NAV_CFG !== "undefined" && !!NAV_CFG.enabled;
  const nav = navOn ? navCalc(co) : null;
  const n = navOn ? scorePnav(nav) : null;
  return {
    total: navOn ? (p + debtGrowth + m + n) / 4 : (p + debtGrowth + m) / 3,
    pfcf: p,
    debt: d,
    growth: g,
    debtGrowth,
    mgmt: m,
    navOn,
    nav: n,
    pnav: nav ? nav.pnav : null,
    navYears: nav ? nav.years : null
  };
}

// ── GROWTH SCORING (per-share value growth) ────────────────────────────────
// psGrowth = (1 + prodChg/100) / (1 + sharesChg/100) - 1
// HIGH ≥13% · MED 5–12% · LOW <5% · null → N/M
// Captures shareholder-friendly growth: production gains that survive dilution,
// and buybacks that boost value even when volumes are flat.
function psGrowth(g) {
  if (!g || g.prodChg == null || g.sharesChg == null) return null;
  const p = g.prodChg / 100,
    s = g.sharesChg / 100;
  if (s <= -1) return null; // pathological
  return ((1 + p) / (1 + s) - 1) * 100;
}
function growthLevel(pct) {
  if (pct == null || isNaN(pct)) return null;
  if (pct >= 13) return "high";
  if (pct >= 5) return "med";
  return "low";
}
function growthColor(level) {
  return {
    high: "#B87A6A",
    med: "#B8A06A",
    low: "#A39E96",
    null: "#6B6560"
  }[level] || "#A39E96";
}
function growthLabel(level) {
  return {
    high: "HIGH",
    med: "MED",
    low: "LOW"
  }[level] || "—";
}
function GrowthTooltip({
  co,
  x,
  y
}) {
  const g = GROWTH[co.ticker];
  if (!g) return null;
  const ps = psGrowth(g);
  const level = growthLevel(ps);
  const col = growthColor(level);
  const tipW = 300;
  const left = x + tipW + 20 > window.innerWidth ? x - tipW - 8 : x + 12;
  const top = Math.min(y - 10, window.innerHeight - 260);
  const fmt = v => v == null ? "—" : (v >= 0 ? "+" : "") + v.toFixed(0) + "%";
  const psStr = ps == null ? "N/M" : (ps >= 0 ? "+" : "") + ps.toFixed(0) + "% / yr";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 9999,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "12px 14px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 700,
      color: col
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 2,
      color: "#6B6560"
    }
  }, "PER-SHARE VALUE")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 10,
      paddingBottom: 8,
      borderBottom: "1px solid #2A2622"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 22,
      fontWeight: 700,
      color: col,
      lineHeight: 1
    }
  }, growthLabel(level)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 13,
      color: "#777777"
    }
  }, psStr)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 6,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#2A2622",
      borderRadius: 4,
      padding: "6px 8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: "#6B6560",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      letterSpacing: 1
    }
  }, "PROD/SH Δ"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "#F2EDE6",
      fontFamily: "'Inter Tight', 'Inter', sans-serif"
    }
  }, fmt(g.prodChg))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#2A2622",
      borderRadius: 4,
      padding: "6px 8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: "#6B6560",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      letterSpacing: 1
    }
  }, "SHARES Δ"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: g.sharesChg != null && g.sharesChg < 0 ? "#8B9A6B" : "#F2EDE6",
      fontFamily: "'Inter Tight', 'Inter', sans-serif"
    }
  }, fmt(g.sharesChg))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#2A2622",
      borderRadius: 4,
      padding: "6px 8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: "#6B6560",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      letterSpacing: 1
    }
  }, "PS VALUE"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: col,
      fontFamily: "'Inter Tight', 'Inter', sans-serif"
    }
  }, psStr.replace(" / yr", "")))), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#777777",
      fontSize: 11,
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      lineHeight: 1.5,
      marginBottom: 8
    }
  }, g.note), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid #2A2622",
      paddingTop: 6,
      color: "#4A453F",
      fontSize: 9,
      fontFamily: "'Inter Tight', 'Inter', sans-serif"
    }
  }, "(1+prod/sh)÷(1+shares)−1 · HIGH ≥13% · MED 5–12% · LOW <5% · ignores ticker price"));
}
const MGMT_PILLARS = [{
  key: "g",
  label: "Guidance Accuracy",
  desc: "Does management consistently meet or beat production/cost guidance?"
}, {
  key: "r",
  label: "Shareholder Returns",
  desc: "Dividend/buyback policy appropriate for company stage and FCF generation?"
}, {
  key: "p",
  label: "Pedigree & Track Record",
  desc: "Operator experience, prior asset performance, and industry reputation."
}, {
  key: "s",
  label: "Per-Share Value Growth",
  desc: "NAV/BVPS per share growth and relative share price performance vs. peers."
}, {
  key: "c",
  label: "Capital Allocation",
  desc: "Quality of M&A, financing decisions, avoidance of dilutive issuances."
}];
const SCORE_LABELS = {
  4: "A",
  3: "B",
  2: "C",
  1: "D",
  0: "F"
};
function companyBioText(co) {
  const m = MGMT[co.ticker];
  if (m && m.note) {
    const t = m.note.replace(/\s+/g, " ").trim();
    // Prefer ~2 sentences or ~320 chars for a short bio
    const cut = t.slice(0, 340);
    const last = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
    if (last > 120) return cut.slice(0, last + 1).trim();
    return cut.trim() + (t.length > 340 ? "…" : "");
  }
  const tag = commodityTag(co);
  const bits = [co.name + " (" + co.ticker + ")"];
  if (tag && tag.label) bits.push(tag.label + " exposure");
  if (co.auProd) bits.push("~" + co.auProd + " koz Au/yr modeled");
  if (co.agProd) bits.push("~" + co.agProd + " Moz Ag/yr modeled");
  if (co.cuProd) bits.push("~" + co.cuProd + " Mlb Cu/yr modeled");
  if (co.netDebtM != null && co.netDebtM < 0) bits.push("net cash balance sheet");else if (co.netDebtM != null) bits.push("net debt position");
  return bits.join(" · ") + ".";
}
function ScoreTooltip({
  co,
  x,
  y
}) {
  if (!co) return null;
  const s = compositeScore(co);
  const tipW = 240;
  const left = x + tipW + 16 > window.innerWidth ? x - tipW - 8 : x + 14;
  const top = Math.min(Math.max(8, y - 10), window.innerHeight - 200);
  const row = (label, val, note) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', sans-serif",
      fontSize: 12,
      color: "#A39E96"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 12,
      fontWeight: 600,
      color: "#F2EDE6"
    }
  }, val));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 9999,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "12px 14px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 12,
      fontWeight: 700,
      color: "#F2EDE6"
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      letterSpacing: 1.2,
      color: "#6B6560"
    }
  }, "SCORE")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 22,
      fontWeight: 700,
      color: "#F2EDE6",
      marginBottom: 10,
      lineHeight: 1
    }
  }, s.total.toFixed(1)), row("Valuation (P/FCF)", s.pfcf.toFixed(0)), row("Debt + growth", s.debtGrowth.toFixed(0)), row("Management", s.mgmt.toFixed(0)), s.navOn ? row("Asset value (P/NAV" + (s.pnav != null ? " " + s.pnav.toFixed(2) + "x" : s.navYears == null ? " n/a" : " < 0") + ")", s.nav.toFixed(0)) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      paddingTop: 8,
      borderTop: "1px solid #2A2622",
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      color: "#4A453F",
      letterSpacing: 0.5
    }
  }, "EQUAL WEIGHT · EACH LEG 0–100"));
}
function HeaderTip({
  label,
  tip,
  x,
  y
}) {
  if (!tip) return null;
  const tipW = 280;
  const left = x + tipW + 16 > window.innerWidth ? x - tipW - 8 : x + 12;
  const top = Math.min(Math.max(8, y + 18), window.innerHeight - 160);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 10000,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "10px 12px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 11,
      fontWeight: 700,
      color: "#F2EDE6",
      letterSpacing: 1
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      letterSpacing: 1.2,
      color: "#6B6560"
    }
  }, "COLUMN")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "'Inter Tight', sans-serif",
      fontSize: 12,
      color: "#A39E96",
      lineHeight: 1.55
    }
  }, tip));
}
function MixTooltip({
  co,
  x,
  y,
  pxBundle
}) {
  if (!co) return null;
  const mix = productionMix(co, pxBundle);
  const tipW = 220;
  const left = x + tipW + 16 > window.innerWidth ? x - tipW - 8 : x + 14;
  const top = Math.min(Math.max(8, y - 10), window.innerHeight - 120);
  const tag = commodityTag(co);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 9999,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "10px 12px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 11,
      fontWeight: 700,
      color: "#F2EDE6"
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      letterSpacing: 1.2,
      color: "#6B6560"
    }
  }, "PROD MIX")), tag && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 10,
      color: tag.color,
      border: "1px solid " + tag.color + "44",
      background: tag.color + "14",
      padding: "2px 7px",
      borderRadius: 2
    }
  }, tag.label)), !mix.length && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 11,
      color: "#6B6560"
    }
  }, "No production modeled"), mix.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.label,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', sans-serif",
      fontSize: 12,
      color: "#A39E96"
    }
  }, p.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 12,
      fontWeight: 600,
      color: "#F2EDE6"
    }
  }, p.pct, "%"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 8,
      color: "#4A453F",
      letterSpacing: 0.5
    }
  }, "REVENUE-WEIGHTED @ MODEL PRICES"));
}
function BioTooltip({
  co,
  x,
  y
}) {
  if (!co) return null;
  const text = companyBioText(co);
  const tipW = 320;
  const left = x + tipW + 16 > window.innerWidth ? x - tipW - 8 : x + 14;
  const top = Math.min(Math.max(8, y - 20), window.innerHeight - 180);
  const tag = commodityTag(co);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 9999,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "12px 14px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 6,
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 12,
      fontWeight: 700,
      color: "#F2EDE6"
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      letterSpacing: 1.2,
      color: "#6B6560"
    }
  }, "COMPANY")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "'Inter Tight', sans-serif",
      fontSize: 13,
      fontWeight: 600,
      color: "#F2EDE6",
      marginBottom: 8
    }
  }, co.name), tag && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 10,
      color: tag.color,
      border: "1px solid " + tag.color + "44",
      background: tag.color + "14",
      padding: "2px 7px",
      borderRadius: 2
    }
  }, tag.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "'Inter Tight', sans-serif",
      fontSize: 12,
      color: "#A39E96",
      lineHeight: 1.55
    }
  }, text));
}
function ChartTooltip({
  tip
}) {
  if (!tip) return null;
  const W = 280,
    H = 120,
    pad = 12;
  const tipW = W + 28;
  const left = tip.x + tipW + 16 > window.innerWidth ? tip.x - tipW - 8 : tip.x + 14;
  const top = Math.min(Math.max(8, tip.y - 40), window.innerHeight - 200);
  const series = tip.series || [];
  let path = "",
    area = "",
    minC = 0,
    maxC = 0,
    last = null,
    first = null;
  if (series.length > 1) {
    minC = Math.min(...series.map(p => p.c));
    maxC = Math.max(...series.map(p => p.c));
    const span = maxC - minC || 1;
    const pts = series.map((p, i) => {
      const x = pad + i / (series.length - 1) * (W - pad * 2);
      const y = pad + (1 - (p.c - minC) / span) * (H - pad * 2);
      return [x, y];
    });
    path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
    area = path + ` L${pts[pts.length - 1][0].toFixed(1)},${H - pad} L${pts[0][0].toFixed(1)},${H - pad} Z`;
    first = series[0].c;
    last = series[series.length - 1].c;
  }
  const up = tip.changePct != null && tip.changePct >= 0;
  const col = tip.changePct == null ? "#8A8278" : up ? "#C4A35A" : "#A66B5C";
  const statusMsg = {
    loading: "Loading 3-month chart…",
    nokey: "Add Finnhub API key for charts",
    empty: "No chart data for this ticker",
    error: "Chart unavailable"
  }[tip.status];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 9999,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "12px 14px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 12,
      fontWeight: 700,
      color: "#F2EDE6"
    }
  }, tip.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      letterSpacing: 1.2,
      color: "#6B6560"
    }
  }, "3-MO PRICE")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "'Inter Tight', sans-serif",
      fontSize: 11,
      color: "#8A8278",
      marginBottom: 8,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, tip.name), statusMsg && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 11,
      color: "#6B6560",
      padding: "20px 0",
      textAlign: "center"
    }
  }, statusMsg), tip.status === "ok" && series.length > 1 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 16,
      fontWeight: 600,
      color: col
    }
  }, "$", last < 10 ? last.toFixed(2) : last.toFixed(1)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 12,
      color: col
    }
  }, tip.changePct >= 0 ? "+" : "", tip.changePct.toFixed(1), "%")), /*#__PURE__*/React.createElement("svg", {
    width: W,
    height: H,
    style: {
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "cg-" + tip.ticker,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: col,
    stopOpacity: "0.35"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: col,
    stopOpacity: "0"
  }))), /*#__PURE__*/React.createElement("path", {
    d: area,
    fill: "url(#cg-" + tip.ticker + ")"
  }), /*#__PURE__*/React.createElement("path", {
    d: path,
    fill: "none",
    stroke: col,
    strokeWidth: "1.5"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      color: "#4A453F"
    }
  }, "$", minC < 10 ? minC.toFixed(2) : minC.toFixed(1), " lo"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      color: "#4A453F"
    }
  }, "$", maxC < 10 ? maxC.toFixed(2) : maxC.toFixed(1), " hi"))));
}
function MgmtTooltip({
  co,
  x,
  y
}) {
  const m = MGMT[co.ticker];
  if (!m) return null;
  const score = mgmtScore(co.ticker);
  const baseLetter = mgmtLetter(score);
  const letter = effectiveMgmtLetter(co);
  const floored = letter !== baseLetter;
  const col = mgmtColor(letter);
  const tipW = 300;
  const left = x + tipW + 20 > window.innerWidth ? x - tipW - 8 : x + 12;
  const top = Math.min(y - 10, window.innerHeight - 480);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 9999,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "12px 14px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 700,
      color: col
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 2,
      color: "#6B6560"
    }
  }, "MGMT SCORE")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 10,
      paddingBottom: 8,
      borderBottom: "1px solid #2A2622"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 28,
      fontWeight: 700,
      color: col,
      lineHeight: 1
    }
  }, letter), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 12,
      color: "#777777"
    }
  }, score.toFixed(2), " / 4.00", floored ? " → B" : "")), floored && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 10,
      padding: "5px 8px",
      borderRadius: 4,
      background: "#6aaecc18",
      border: "1px solid #6aaecc44",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10.5,
      color: "#8fc4dc",
      lineHeight: 1.45
    }
  }, "⬆ Floored to B — generates positive FCF at default prices with a net-cash balance sheet."), MGMT_PILLARS.map(({
    key,
    label
  }) => {
    const val = m[key];
    const pl = mgmtLetter(val);
    const pc = mgmtColor(pl);
    return /*#__PURE__*/React.createElement("div", {
      key: key,
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "3px 0"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#777777",
        fontSize: 11,
        fontFamily: "'Inter Tight', 'Inter', sans-serif"
      }
    }, label), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "'Inter Tight', 'Inter', sans-serif",
        fontSize: 11,
        fontWeight: 700,
        color: pc,
        background: pc + "18",
        border: "1px solid " + pc + "44",
        borderRadius: 3,
        padding: "1px 6px"
      }
    }, pl));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      paddingTop: 8,
      borderTop: "1px solid #2A2622"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#777777",
      fontSize: 10,
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      lineHeight: 1.5
    }
  }, m.note)));
}

// ── TA ENGINE ──────────────────────────────────────────────────────────────
function calcRSI(closes, period = 14) {
  if (closes.length < period + 1) return null;
  let gains = 0,
    losses = 0;
  for (let i = 1; i <= period; i++) {
    const d = closes[i] - closes[i - 1];
    if (d >= 0) gains += d;else losses -= d;
  }
  let avgGain = gains / period,
    avgLoss = losses / period;
  for (let i = period + 1; i < closes.length; i++) {
    const d = closes[i] - closes[i - 1];
    avgGain = (avgGain * (period - 1) + Math.max(d, 0)) / period;
    avgLoss = (avgLoss * (period - 1) + Math.max(-d, 0)) / period;
  }
  if (avgLoss === 0) return 100;
  return 100 - 100 / (1 + avgGain / avgLoss);
}
function calcEMA(closes, period) {
  if (closes.length < period) return null;
  const k = 2 / (period + 1);
  let ema = closes.slice(0, period).reduce((a, b) => a + b, 0) / period;
  for (let i = period; i < closes.length; i++) ema = closes[i] * k + ema * (1 - k);
  return ema;
}
function calcMACD(closes) {
  if (closes.length < 35) return null;
  const ema12 = calcEMA(closes, 12);
  const ema26 = calcEMA(closes, 26);
  if (ema12 === null || ema26 === null) return null;
  const macdLine = ema12 - ema26;
  // Signal = 9-day EMA of MACD — approximate with last 9 MACD values
  const macdSeries = [];
  for (let i = closes.length - 9; i <= closes.length - 1; i++) {
    const e12 = calcEMA(closes.slice(0, i + 1), 12);
    const e26 = calcEMA(closes.slice(0, i + 1), 26);
    if (e12 && e26) macdSeries.push(e12 - e26);
  }
  const signal = calcEMA(macdSeries, 9);
  return {
    macdLine,
    signal,
    histogram: macdLine - (signal || 0)
  };
}
function computeTA(candles) {
  // candles: array of {t, c} sorted oldest→newest
  const closes = candles.map(c => c.c);
  const n = closes.length;
  if (n < 30) return null;
  const rsi = calcRSI(closes);
  const ma50 = closes.length >= 50 ? closes.slice(-50).reduce((a, b) => a + b, 0) / 50 : closes.reduce((a, b) => a + b, 0) / closes.length;
  const currentPrice = closes[n - 1];
  const macd = calcMACD(closes);
  const mom20 = n >= 21 ? (currentPrice - closes[n - 21]) / closes[n - 21] * 100 : null;

  // Score each signal: +1 bull, 0 neutral, -1 bear
  const signals = [];
  if (rsi !== null) {
    const rsiVote = rsi < 40 ? 1 : rsi > 65 ? -1 : 0;
    signals.push({
      name: 'RSI(14)',
      value: rsi.toFixed(1),
      vote: rsiVote,
      bull: '<40',
      bear: '>65',
      display: rsi.toFixed(1)
    });
  }
  const maVote = currentPrice > ma50 ? 1 : currentPrice < ma50 * 0.97 ? -1 : 0;
  const maPct = ((currentPrice - ma50) / ma50 * 100).toFixed(1);
  signals.push({
    name: 'vs 50MA',
    value: (maPct > 0 ? '+' : '') + maPct + '%',
    vote: maVote,
    bull: 'Price>MA',
    bear: 'Price<MA',
    display: (maPct > 0 ? '+' : '') + maPct + '%'
  });
  if (macd !== null) {
    const macdVote = macd.histogram > 0 ? 1 : macd.histogram < 0 ? -1 : 0;
    signals.push({
      name: 'MACD',
      value: macd.histogram.toFixed(3),
      vote: macdVote,
      bull: 'Hist>0',
      bear: 'Hist<0',
      display: (macd.histogram > 0 ? '+' : '') + macd.histogram.toFixed(3)
    });
  }
  if (mom20 !== null) {
    const momVote = mom20 > 8 ? 1 : mom20 < -8 ? -1 : 0;
    signals.push({
      name: 'Mom(20d)',
      value: mom20.toFixed(1) + '%',
      vote: momVote,
      bull: '>+8%',
      bear: '<-8%',
      display: (mom20 > 0 ? '+' : '') + mom20.toFixed(1) + '%'
    });
  }
  const totalVote = signals.reduce((s, sg) => s + sg.vote, 0);
  const composite = totalVote >= 2 ? 'bull' : totalVote <= -2 ? 'bear' : 'neut';
  return {
    signals,
    composite,
    totalVote,
    rsi,
    ma50,
    currentPrice
  };
}
function TATooltip({
  co,
  ta,
  x,
  y
}) {
  if (!ta) return null;
  const colMap = {
    bull: '#8B9A6B',
    neut: '#8A8278',
    bear: '#A65D4E'
  };
  const col = colMap[ta.composite];
  const tipW = 240;
  const left = x + tipW + 20 > window.innerWidth ? x - tipW - 8 : x + 12;
  const top = Math.min(y - 10, window.innerHeight - 320);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      left,
      top,
      zIndex: 9999,
      width: tipW,
      background: '#141210',
      border: '1px solid #2A2622',
      borderRadius: 8,
      padding: '12px 14px',
      pointerEvents: 'none',
      boxShadow: '0 8px 32px #0A090899'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 700,
      color: col
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 2,
      color: '#6B6560'
    }
  }, "TECH ANALYSIS")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid #2A2622',
      marginBottom: 8,
      paddingBottom: 8
    }
  }, ta.signals.map((sig, i) => {
    const sigCol = sig.vote === 1 ? '#8B9A6B' : sig.vote === -1 ? '#A65D4E' : '#8A8278';
    const label = sig.vote === 1 ? '▲' : sig.vote === -1 ? '▼' : '—';
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '3px 0'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: '#777777',
        fontSize: 11,
        fontFamily: "'Inter Tight', 'Inter', sans-serif"
      }
    }, sig.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "'Inter Tight', 'Inter', sans-serif",
        fontSize: 11,
        color: sigCol
      }
    }, sig.display, " ", label));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#777777',
      fontSize: 11,
      fontFamily: "'Inter Tight', 'Inter', sans-serif"
    }
  }, "Score ", ta.totalVote > 0 ? '+' : '', ta.totalVote, "/", ta.signals.length), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 13,
      fontWeight: 700,
      color: col,
      background: col + '18',
      border: '1px solid ' + col + '44',
      borderRadius: 3,
      padding: '2px 8px',
      textTransform: 'uppercase'
    }
  }, ta.composite)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      color: '#3D3832355',
      fontSize: 9,
      fontFamily: "'Inter Tight', 'Inter', sans-serif"
    }
  }, "BULL: score≥+2 · BEAR: score≤−2 · RSI thresholds: <40/>65"));
}
function FCFTooltip({
  co,
  pxBundle,
  x,
  y
}) {
  const d = calcBreakdown(co, pxBundle);
  const accentCol = {
    gold_miner: "#C4A35A",
    silver_miner: "#9A9590",
    streamer_gold: "#C4A35A",
    streamer_mixed: "#A09588",
    copper_miner: "#B8734A",
    copper_diversified: "#c06030",
    uranium_miner: "#7D8B5C",
    lithium_miner: "#7A6B6E",
    oil_producer: "#C4924A",
    oil_developer: "#C4924A"
  }[co.type] || bulkColor(co) || "#6B6560";
  const Row = ({
    label,
    value,
    indent,
    bold,
    separator,
    highlight,
    dim
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: separator ? "4px 0 2px" : "2px 0",
      marginLeft: indent ? 10 : 0,
      borderTop: separator ? "1px solid #2A2622" : "none",
      marginTop: separator ? 4 : 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: dim ? "#6B6560" : "#777777",
      fontSize: 11,
      fontFamily: "'Inter Tight', 'Inter', sans-serif"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      color: highlight ? accentCol : bold ? "#F2EDE6" : dim ? "#6B6560" : "#b0b0d0",
      fontSize: 11,
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontWeight: bold ? 700 : 400
    }
  }, value));

  // Position tooltip — flip left if near right edge
  const tipW = 260;
  const left = x + tipW + 20 > window.innerWidth ? x - tipW - 8 : x + 12;
  const top = Math.min(y - 10, window.innerHeight - 420);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left,
      top,
      zIndex: 9999,
      width: tipW,
      background: "#141210",
      border: "1px solid #2A2622",
      borderRadius: 8,
      padding: "12px 14px",
      pointerEvents: "none",
      boxShadow: "0 8px 32px #0A090899"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 700,
      color: accentCol
    }
  }, co.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 2,
      color: "#6B6560"
    }
  }, "FCF MODEL")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: "1px solid #2A2622",
      marginBottom: 6,
      paddingBottom: 6
    }
  }, prodLines(co).map((line, i) => /*#__PURE__*/React.createElement(Row, {
    key: i,
    label: i === 0 ? "2026E Prod" : "",
    value: line
  })), /*#__PURE__*/React.createElement(Row, {
    label: "Op Cost",
    value: costLabel(co)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 2
    }
  }, d.revenueLines.map((l, i) => /*#__PURE__*/React.createElement(Row, {
    key: i,
    label: i === 0 ? "Revenue" : "",
    value: i === 0 ? d.revenue : "",
    indent: i > 0,
    dim: i > 0
  })), d.revenueLines.length > 1 && /*#__PURE__*/React.createElement(Row, {
    label: "Total Revenue",
    value: d.revenue,
    bold: true,
    separator: true
  })), /*#__PURE__*/React.createElement(Row, {
    label: "− Operating Costs",
    value: "(" + d.opCosts.replace(/[()]/g, "") + ")"
  }), parseFloat(d.royalties.replace(/[$MB()]/g, "")) > 0.5 && /*#__PURE__*/React.createElement(Row, {
    label: "− Royalties",
    value: "(" + d.royalties.replace(/[()]/g, "") + ")"
  }), /*#__PURE__*/React.createElement(Row, {
    label: "− G&A",
    value: "(" + d.ga.replace(/[()]/g, "") + ")"
  }), d.explo && /*#__PURE__*/React.createElement(Row, {
    label: "− Exploration",
    value: "(" + d.explo.replace(/[()]/g, "") + ")"
  }), /*#__PURE__*/React.createElement(Row, {
    label: "− D&A",
    value: "(" + d.da.replace(/[()]/g, "") + ")"
  }), /*#__PURE__*/React.createElement(Row, {
    label: "= Pre-Tax Income",
    value: d.preTax,
    bold: true,
    separator: true,
    highlight: d.preTaxRaw > 0
  }), /*#__PURE__*/React.createElement(Row, {
    label: `− Tax (${d.taxRate})`,
    value: d.taxes === "$0M" ? "$0M" : "(" + d.taxes.replace(/[()]/g, "") + ")"
  }), /*#__PURE__*/React.createElement(Row, {
    label: "= Net Income",
    value: d.netInc,
    bold: true,
    separator: true
  }), /*#__PURE__*/React.createElement(Row, {
    label: "+ D&A (non-cash add-back)",
    value: d.da
  }), /*#__PURE__*/React.createElement(Row, {
    label: "− Capex",
    value: "(" + d.capex.replace(/[()]/g, "") + ")"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid #2A2622",
      marginTop: 6,
      paddingTop: 6
    }
  }, /*#__PURE__*/React.createElement(Row, {
    label: "= Free Cash Flow",
    value: d.fcf,
    bold: true,
    highlight: d.isPositive
  }), /*#__PURE__*/React.createElement(Row, {
    label: `÷ Shares (${d.shares})`,
    value: ""
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "3px 0",
      borderTop: "1px solid #2A2622",
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      color: "#777777"
    }
  }, "FCF / Share"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 13,
      fontWeight: 700,
      color: d.isPositive ? accentCol : "#A65D4E"
    }
  }, d.fcfps)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "3px 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 11,
      color: "#777777"
    }
  }, d.price, " ÷ FCF/sh"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 13,
      fontWeight: 700,
      color: d.isPositive ? "#ffffff" : "#A65D4E"
    }
  }, d.pfcf))));
}
// Daily price snapshot (prices.json, written by the GitHub Actions job). Tries the copy deployed with the site and,
// if window.PRICES_REMOTE is set (prices-config.js), the GitHub copy; the newest one wins. Silent fallback to built-in prices.
async function loadPriceSnapshot() {
  const urls = ["prices.json"];
  if (typeof window !== "undefined" && window.PRICES_REMOTE) urls.push(window.PRICES_REMOTE);
  let best = null;
  for (const u of urls) {
    try {
      const r = await fetch(u + (u.indexOf("?") >= 0 ? "&" : "?") + "t=" + Math.floor(Date.now() / 600000), {cache: "no-cache"});
      if (!r.ok) continue;
      const j = await r.json();
      if (j && j.prices && (!best || (j.generated || "") > (best.generated || ""))) best = j;
    } catch (e) {}
  }
  return best;
}
// ── MODEL PORTFOLIO ────────────────────────────────────────────────────────
// portfolio.json / portfolio-history.json are written by the daily GitHub job (scripts/update_portfolio.js).
// Like prices.json, the copy deployed with the site and the GitHub copy are both tried; the newest wins.
async function loadPortfolioFiles() {
  const pick = async (name, valid, key) => {
    const urls = [name];
    if (typeof window !== "undefined" && window.PRICES_REMOTE) urls.push(window.PRICES_REMOTE.replace(/prices\.json(\?.*)?$/, name));
    let best = null;
    for (const u of urls) {
      try {
        const r = await fetch(u + (u.indexOf("?") >= 0 ? "&" : "?") + "t=" + Math.floor(Date.now() / 600000), {cache: "no-cache"});
        if (!r.ok) continue;
        const j = await r.json();
        if (valid(j) && (!best || key(j) > key(best))) best = j;
      } catch (e) {}
    }
    return best;
  };
  const pf = await pick("portfolio.json", j => j && Array.isArray(j.holdings), j => j.generated || "");
  const hist = await pick("portfolio-history.json", j => Array.isArray(j), j => j.length ? j[j.length - 1].date : "");
  return {pf, hist: hist || []};
}
function PortfolioView({pf, hist, loaded, isMobile}) {
  const h = React.createElement;
  const MONO = "'IBM Plex Mono', monospace", SANS = "'Inter Tight', 'Inter', sans-serif";
  const fmtD = d => d ? new Date(d + "T12:00:00").toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"}) : "";
  const sign = (x, dp = 2) => (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x).toFixed(dp) + "%";
  const tone = x => x < 0 ? "#A65D4E" : "#F2EDE6";
  const pad = isMobile ? "4px 12px 28px" : "4px 28px 36px";
  const label = t => h("div", {style: {fontFamily: MONO, fontSize: 10, fontWeight: 600, letterSpacing: 2, color: "#6B6560", textTransform: "uppercase", padding: "14px 0 8px"}}, t);
  if (!pf) return h("div", {className: "fade-in", style: {padding: pad}}, label("Model Portfolio"),
    h("div", {style: {fontFamily: SANS, fontSize: 13, color: "#8A8278", padding: "12px 0"}}, loaded ? "The model portfolio file has not been published yet." : "Loading the model portfolio…"));
  const live = pf.status === "live", R = pf.rules || {};
  const tile = (k, v, sub, col) => h("div", {key: k, style: {border: "1px solid #2A2622", padding: "12px 14px", minWidth: 0}},
    h("div", {style: {fontFamily: MONO, fontSize: 9, letterSpacing: 1.6, color: "#6B6560", textTransform: "uppercase"}}, k),
    h("div", {style: {fontFamily: SANS, fontSize: isMobile ? 20 : 24, fontWeight: 600, color: col || "#F2EDE6", fontVariantNumeric: "tabular-nums", marginTop: 4}}, v),
    sub ? h("div", {style: {fontFamily: SANS, fontSize: 10, color: "#8A8278", marginTop: 2}}, sub) : null);
  const top = pf.holdings.reduce((m, x) => Math.max(m, x.weight || 0), 0);
  const tiles = live ? [
    tile("Value", pf.nav.toFixed(2), "started at " + pf.inception.value + " on " + fmtD(pf.inception.date)),
    tile("Total return", sign(pf.totalReturnPct), "dividends included", tone(pf.totalReturnPct)),
    tile("Last day", pf.dayChangePct == null ? "—" : sign(pf.dayChangePct), "close " + fmtD(pf.asOf), tone(pf.dayChangePct || 0)),
    tile("Dividends", ((pf.dividends && pf.dividends.totalCash) || 0).toFixed(2), pf.dividends && pf.dividends.status === "ok" ? "index points received" : "feed " + ((pf.dividends && pf.dividends.status) || "not checked"))
  ] : [
    tile("Starts", fmtD(pf.inception.date), "at a value of " + pf.inception.value),
    tile("Holdings", String(pf.holdings.length), "largest " + (top * 100).toFixed(1) + "%"),
    tile("Eligible", pf.eligible + " of " + pf.universe, "companies that pass the filters"),
    tile("Scored at", fmtD(pf.asOf), "closing prices")
  ];
  // value line
  let chart = null;
  if (live && hist && hist.length >= 2) {
    const W = 600, H = 150, navs = hist.map(e => e.nav), lo = Math.min(...navs, pf.inception.value), hi = Math.max(...navs, pf.inception.value), span = (hi - lo) || 1;
    const X = i => 4 + i * (W - 8) / (hist.length - 1), Y = v => 10 + (H - 20) * (1 - (v - lo) / span);
    chart = h("div", {style: {border: "1px solid #2A2622", padding: "10px 12px 6px", marginTop: 12}},
      h("div", {style: {display: "flex", flexDirection: isMobile ? "column" : "row", gap: 2, justifyContent: "space-between", fontFamily: MONO, fontSize: 9, color: "#6B6560", letterSpacing: 1.2}},
        h("span", null, "VALUE · HIGH " + hi.toFixed(2) + " · LOW " + lo.toFixed(2)), h("span", null, fmtD(hist[0].date) + " → " + fmtD(hist[hist.length - 1].date))),
      h("svg", {viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "none", style: {width: "100%", height: isMobile ? 110 : 150, display: "block", marginTop: 6}},
        h("line", {x1: 0, x2: W, y1: Y(pf.inception.value), y2: Y(pf.inception.value), stroke: "#4A453F", strokeWidth: 1, strokeDasharray: "3 4", vectorEffect: "non-scaling-stroke"}),
        h("polyline", {points: hist.map((e, i) => X(i).toFixed(1) + "," + Y(e.nav).toFixed(1)).join(" "), fill: "none", stroke: "#C4A35A", strokeWidth: 1.6, vectorEffect: "non-scaling-stroke"})),
      h("div", {style: {fontFamily: SANS, fontSize: 10, color: "#6B6560", paddingTop: 4}}, "Dashed line = starting value (" + pf.inception.value + ")."));
  }
  const note = (k, body) => h("div", {key: k, style: {fontFamily: SANS, fontSize: 12, color: "#B8B0A4", lineHeight: 1.5, padding: "3px 0"}}, body);
  const names = a => a.join(", ");
  const moves = [];
  if (!live) moves.push(note("pv", "Preview only. Tracking starts at the " + fmtD(pf.inception.date) + " close at a value of " + pf.inception.value + ". This is the list the rules pick from the " + fmtD(pf.asOf) + " close; the starting list is set from the last close before the start date, so it can differ."));
  if (live && pf.changes) {
    const c = pf.changes, parts = [];
    if (c.added.length) parts.push("added " + names(c.added));
    if (c.dropped.length) parts.push("dropped " + names(c.dropped));
    if (c.resized.length) parts.push(c.resized.length + " resized");
    moves.push(note("ch", "At the " + fmtD(c.date) + " close: " + (parts.length ? parts.join(" · ") : "no trades") + "."));
  }
  if (live && pf.pending) {
    const p = pf.pending, parts = [];
    if (p.adds && p.adds.length) parts.push("add " + names(p.adds));
    if (p.drops && p.drops.length) parts.push("drop " + names(p.drops));
    moves.push(note("pd", "Planned for the next close: " + (parts.length ? parts.join(" · ") : "no names change") + "."));
  }
  (pf.flags || []).forEach((f, i) => moves.push(note("f" + i, "Note: " + f)));
  // holdings
  const cols = isMobile
    ? [["#", "9%", "left"], ["Ticker", "25%", "left"], ["Score", "17%", "right"], ["Weight", live ? "24%" : "49%", "right"]].concat(live ? [["Return", "25%", "right"]] : [])
    : [["#", "4%", "left"], ["Ticker", "9%", "left"], ["Company", "29%", "left"], ["Score", "8%", "right"], ["Rank", "7%", "right"], ["Weight", "23%", "right"]].concat(live ? [["Return", "10%", "right"], ["Held since", "10%", "right"]] : [["Price", "10%", "right"], ["", "10%", "right"]]);
  const cell = (i, body, extra) => h("div", {key: i, style: {width: cols[i][1], textAlign: cols[i][2], padding: "7px 6px", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: SANS, fontSize: 12, fontVariantNumeric: "tabular-nums", color: "#F2EDE6", ...(extra || {})}}, body);
  const weightCell = (i, w) => cell(i, h("div", {style: {display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8}},
    h("div", {style: {flex: 1, height: 3, background: "#1C1917", minWidth: 20}}, h("div", {style: {width: (top ? w / top * 100 : 0) + "%", height: 3, background: "#C4A35A"}})),
    h("span", {style: {minWidth: 40, textAlign: "right"}}, (w * 100).toFixed(1) + "%")));
  const rows = pf.holdings.map((x, n) => {
    const c = [];
    let i = 0;
    c.push(cell(i++, String(n + 1), {color: "#6B6560"}));
    c.push(cell(i++, x.t, {color: "#C4A35A", fontWeight: 600}));
    if (!isMobile) c.push(cell(i++, x.name, {color: "#B8B0A4"}));
    c.push(cell(i++, x.score == null ? "—" : x.score.toFixed(1)));
    if (!isMobile) c.push(cell(i++, x.rank == null ? "—" : "#" + x.rank, {color: "#8A8278"}));
    c.push(weightCell(i++, x.weight || 0));
    if (live) {
      c.push(cell(i++, x.retPct == null ? "—" : sign(x.retPct, 1), {color: tone(x.retPct || 0)}));
      if (!isMobile) c.push(cell(i++, fmtD(x.entryDate), {color: "#8A8278"}));
    } else if (!isMobile) {
      c.push(cell(i++, x.price == null ? "—" : "$" + x.price.toFixed(2), {color: "#8A8278"}));
      c.push(cell(i++, ""));
    }
    return h("div", {key: x.t, style: {display: "flex", alignItems: "center", borderBottom: "1px solid #1C1917"}}, c);
  });
  const head = h("div", {style: {display: "flex", borderBottom: "1px solid #2A2622"}}, cols.map((c, i) => h("div", {key: i, style: {width: c[1], textAlign: c[2], padding: "6px", fontFamily: MONO, fontSize: 9, letterSpacing: 1.4, color: "#6B6560", textTransform: "uppercase"}}, c[0])));
  const ex = pf.excluded ? Object.entries(pf.excluded).map(([k, v]) => v + " " + k).join(", ") : "";
  const method = [
    "How it works. The " + R.size + " companies with the highest Score, calculated at the base-case commodity prices (the sliders' starting values). Moving the sliders changes the table but not this portfolio.",
    "Weights. The #" + R.size + " score gets " + R.baseUnits + " units and every score point above it adds " + R.unitsPerPoint + ".",
    "Timing. Scores from one close set the list; the trades are booked at the next close. A holding stays until it ranks below " + R.bufferRank + "; any company ranked " + R.autoInRank + " or better always enters; a position that would change by less than " + R.minTradePct + " percentage points is left alone.",
    "Left out. Hand-set or stale prices, no growth figure or management grade, negative free cash flow, and net debt above " + R.maxNetDebtToMcap + "× the market value of the equity" + (ex ? " (now: " + ex + ")" : "") + "." + (pf.navPillar ? " Companies with no reserve-life figure are also left out." : ""),
    "Return. " + (live ? "Value" : "Value will be") + " measured from " + (pf.inception.value) + ". Cash dividends are counted in full on the ex-dividend date, before any withholding tax, and reinvested; dividends not paid in US dollars are not counted. No trading costs or taxes.",
    "A hypothetical model for research. Not investment advice, and not a record of real trades."
  ];
  return h("div", {className: "fade-in", style: {padding: pad}},
    label("Model Portfolio" + (live ? " · close " + fmtD(pf.asOf) : " · preview")),
    h("div", {style: {display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: isMobile ? 8 : 12}}, tiles),
    chart,
    h("div", {style: {padding: "12px 0 4px"}}, moves),
    label("Holdings"),
    h("div", null, head, rows),
    label("Method"),
    h("div", {style: {maxWidth: 860}}, method.map((m, i) => h("div", {key: i, style: {fontFamily: SANS, fontSize: 11, color: "#8A8278", lineHeight: 1.55, padding: "2px 0"}}, m))));
}
function App() {
  const [goldPx, setGoldPx] = useState(3625);
  const [silverPx, setSilverPx] = useState(42);
  const [copperPx, setCopperPx] = useState(5.45);
  const [uraniumPx, setUraniumPx] = useState(90);
  const [lithiumPx, setLithiumPx] = useState(13000);
  const [oilPx, setOilPx] = useState(81);
  const [gasPx, setGasPx] = useState(3.40);
  const [extraPx, setExtraPx] = useState(() => ({...BULK_PX_DEFAULT}));
  const [activeETF, setActiveETF] = useState("All");
  const [view, setView] = useState("table");
  const [sortCol, setSortCol] = useState("score");
  const [sortDir, setSortDir] = useState("desc");
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 700 : false);
  const [expandedCard, setExpandedCard] = useState(null);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 700);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const [hmTicker, setHmTicker] = useState("NEM");
  const [prices, setPrices] = useState(() => Object.fromEntries(ALL_COMPANIES.map(c => [c.ticker, c.price])));
  const [editingPrice, setEditingPrice] = useState(null);
  const [tempPrice, setTempPrice] = useState("");
  const [tooltip, setTooltip] = useState(null); // { co, x, y }
  const [torqueTip, setTorqueTip] = useState(null); // { co, x, y }
  const [debtTip, setDebtTip] = useState(null); // { co, x, y }
  const [hedgeTip, setHedgeTip] = useState(null); // { co, x, y }
  const [mgmtTip, setMgmtTip] = useState(null); // { co, x, y }
  const [growthTip, setGrowthTip] = useState(null); // { co, x, y }
  const [taTip, setTaTip] = useState(null); // { co, ta, x, y }
  const [taData, setTaData] = useState({}); // ticker -> null|'loading'|{signals,composite}
  const [chartTip, setChartTip] = useState(null); // { ticker, name, x, y, status, series, changePct }
  const [bioTip, setBioTip] = useState(null); // { co, x, y }
  const [mixTip, setMixTip] = useState(null); // { co, x, y }
  const [headTip, setHeadTip] = useState(null); // { label, tip, x, y }
  const [scoreTip, setScoreTip] = useState(null); // { co, x, y }
  const chartCacheRef = useRef({});
  const [finnhubKey, setFinnhubKey] = useState(() => {
    try {
      return localStorage.getItem("fcfp_fh_key") || "";
    } catch (e) {
      return "";
    }
  });
  const [keyInput, setKeyInput] = useState("");
  const [showKeyBar, setShowKeyBar] = useState(() => {
    try {
      return !localStorage.getItem("fcfp_fh_key");
    } catch (e) {
      return true;
    }
  });
  const [priceSource, setPriceSource] = useState({}); // ticker -> "live"
  const [fetchStatus, setFetchStatus] = useState({
    loading: false,
    loaded: 0,
    total: 0,
    lastUpdated: null,
    error: null
  });
  const [snapshot, setSnapshot] = useState(null); // { asOf, generated, n } once prices.json has loaded
  useEffect(() => {
    let on = true;
    loadPriceSnapshot().then(snap => {
      if (!on || !snap) return;
      const base = Object.fromEntries(ALL_COMPANIES.map(c => [c.ticker, c.price]));
      const upd = {};
      let n = 0;
      for (const [t, v] of Object.entries(snap.prices)) {
        const b = base[t];
        if (b && v && v.c > 0 && v.c / b > 0.5 && v.c / b < 2) { upd[t] = v.c; n++; }
      }
      setPrices(p => ({...p, ...upd}));
      setSnapshot({asOf: snap.asOf, generated: snap.generated, n});
    });
    return () => { on = false; };
  }, []);
  // Model portfolio (portfolio.json + history, written by the daily job)
  const [pfData, setPfData] = useState({pf: null, hist: [], loaded: false});
  useEffect(() => {
    let on = true;
    loadPortfolioFiles().then(d => { if (on) setPfData({...d, loaded: true}); }).catch(() => { if (on) setPfData({pf: null, hist: [], loaded: true}); });
    return () => { on = false; };
  }, []);
  const pfHeld = useMemo(() => new Set(pfData.pf && pfData.pf.holdings ? pfData.pf.holdings.map(x => x.t) : []), [pfData]);
  const pfMark = t => pfHeld.has(t) ? /*#__PURE__*/React.createElement("span", {title: "In the model portfolio", style: {color: "#C4A35A", fontSize: 8, marginLeft: 4, verticalAlign: "middle"}}, "◆") : null;
  const fetchAbortRef = useRef(null);
  const fetchAllPrices = useCallback(async key => {
    if (!key) return;
    if (fetchAbortRef.current) fetchAbortRef.current = false;
    const abort = {
      active: true
    };
    fetchAbortRef.current = abort;
    const tickers = ALL_COMPANIES.map(c => c.ticker);
    setFetchStatus({
      loading: true,
      loaded: 0,
      total: tickers.length,
      lastUpdated: null,
      error: null
    });
    let loaded = 0;
    for (let i = 0; i < tickers.length; i++) {
      if (!abort.active) break;
      const ticker = tickers[i];
      try {
        const res = await fetch(`https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${key}`);
        if (res.status === 429) {
          setFetchStatus(s => ({
            ...s,
            error: "Rate limit hit — try again in 1 min"
          }));
          break;
        }
        if (res.ok) {
          const data = await res.json();
          if (data.c && data.c > 0) {
            setPrices(p => ({
              ...p,
              [ticker]: data.c
            }));
            setPriceSource(s => ({
              ...s,
              [ticker]: "live"
            }));
          }
        }
      } catch (e) {/* fall back to hardcoded */}
      loaded++;
      setFetchStatus(s => ({
        ...s,
        loaded
      }));
      if (i < tickers.length - 1 && abort.active) {
        await new Promise(r => setTimeout(r, 1050));
      }
    }
    if (abort.active) {
      setFetchStatus(s => ({
        ...s,
        loading: false,
        lastUpdated: new Date()
      }));
    }
  }, []);
  const fetchSinglePrice = useCallback(async ticker => {
    if (!finnhubKey) return;
    setPriceSource(s => ({
      ...s,
      [ticker]: "fetching"
    }));
    try {
      const res = await fetch(`https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${finnhubKey}`);
      if (res.status === 429) {
        setPriceSource(s => ({
          ...s,
          [ticker]: "error"
        }));
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (data.c && data.c > 0) {
          setPrices(p => ({
            ...p,
            [ticker]: data.c
          }));
          setPriceSource(s => ({
            ...s,
            [ticker]: "live"
          }));
          setFetchStatus(s => ({
            ...s,
            lastUpdated: new Date()
          }));
          return;
        }
      }
    } catch (e) {}
    setPriceSource(s => {
      const n = {
        ...s
      };
      delete n[ticker];
      return n;
    });
  }, [finnhubKey]);
  const loadChartTip = useCallback(async (co, x, y) => {
    const ticker = co.ticker;
    setChartTip({
      ticker,
      name: co.name,
      x,
      y,
      status: "loading",
      series: null,
      changePct: null
    });
    const cached = chartCacheRef.current[ticker];
    if (cached && Date.now() - cached.ts < 30 * 60 * 1000) {
      setChartTip({
        ticker,
        name: co.name,
        x,
        y,
        status: "ok",
        series: cached.series,
        changePct: cached.changePct
      });
      return;
    }
    if (!finnhubKey) {
      setChartTip({
        ticker,
        name: co.name,
        x,
        y,
        status: "nokey",
        series: null,
        changePct: null
      });
      return;
    }
    try {
      const to = Math.floor(Date.now() / 1000);
      const from = to - 100 * 24 * 3600; // ~3 months buffer
      const res = await fetch(`https://finnhub.io/api/v1/stock/candle?symbol=${encodeURIComponent(ticker)}&resolution=D&from=${from}&to=${to}&token=${finnhubKey}`);
      if (!res.ok) throw new Error("http " + res.status);
      const data = await res.json();
      if (data.s !== "ok" || !data.c || data.c.length < 2) {
        setChartTip({
          ticker,
          name: co.name,
          x,
          y,
          status: "empty",
          series: null,
          changePct: null
        });
        return;
      }
      // keep last ~66 trading days (~3 months)
      const n = data.c.length;
      const start = Math.max(0, n - 66);
      const series = [];
      for (let i = start; i < n; i++) series.push({
        t: data.t[i],
        c: data.c[i]
      });
      const first = series[0].c,
        last = series[series.length - 1].c;
      const changePct = first > 0 ? (last - first) / first * 100 : null;
      chartCacheRef.current[ticker] = {
        series,
        changePct,
        ts: Date.now()
      };
      setChartTip(tip => tip && tip.ticker === ticker ? {
        ...tip,
        status: "ok",
        series,
        changePct
      } : tip);
    } catch (e) {
      setChartTip(tip => tip && tip.ticker === ticker ? {
        ...tip,
        status: "error",
        series: null,
        changePct: null
      } : tip);
    }
  }, [finnhubKey]);
  const fetchTA = async ticker => {
    if (!finnhubKey) return;
    setTaData(d => ({
      ...d,
      [ticker]: 'loading'
    }));
    try {
      // Use stock/metric - confirmed free tier endpoint
      // Gives us 52W high/low, price returns, beta - enough for meaningful signals
      const [metRes, quoteRes] = await Promise.all([fetch(`https://finnhub.io/api/v1/stock/metric?symbol=${ticker}&metric=all&token=${finnhubKey}`), fetch(`https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${finnhubKey}`)]);
      const [metRaw, quoteRaw] = await Promise.all([metRes.json(), quoteRes.json()]);

      // Check for API-level errors
      if (metRaw.error) {
        setTaData(d => ({
          ...d,
          [ticker]: {
            error: metRaw.error
          }
        }));
        return;
      }
      const m = metRaw.metric || {};
      const price = quoteRaw.c || 0;
      const prevClose = quoteRaw.pc || 0;

      // Need at least some metric data
      if (!m['52WeekHigh'] && !m['13WeekPriceReturnDaily']) {
        setTaData(d => ({
          ...d,
          [ticker]: {
            error: 'No metric data'
          }
        }));
        return;
      }
      const signals = [];
      let totalVote = 0;

      // ── Signal 1: 52-Week Range Position ──────────────────────────────
      if (m['52WeekHigh'] && m['52WeekLow'] && price) {
        const hi = m['52WeekHigh'],
          lo = m['52WeekLow'];
        const pct = (price - lo) / (hi - lo) * 100;
        // Contrarian for resource stocks: low in range = potential value
        const vote = pct < 35 ? 1 : pct > 80 ? -1 : 0;
        totalVote += vote;
        signals.push({
          name: '52W Position',
          display: pct.toFixed(0) + '% of range',
          vote
        });
      }

      // ── Signal 2: 13-Week Momentum ────────────────────────────────────
      if (m['13WeekPriceReturnDaily'] != null) {
        const ret = m['13WeekPriceReturnDaily'];
        const vote = ret > 10 ? 1 : ret < -10 ? -1 : 0;
        totalVote += vote;
        signals.push({
          name: '13W Momentum',
          display: (ret >= 0 ? '+' : '') + ret.toFixed(1) + '%',
          vote
        });
      }

      // ── Signal 3: 26-Week Momentum ────────────────────────────────────
      if (m['26WeekPriceReturnDaily'] != null) {
        const ret = m['26WeekPriceReturnDaily'];
        const vote = ret > 15 ? 1 : ret < -15 ? -1 : 0;
        totalVote += vote;
        signals.push({
          name: '26W Momentum',
          display: (ret >= 0 ? '+' : '') + ret.toFixed(1) + '%',
          vote
        });
      }

      // ── Signal 4: vs 3-Month Average Volume (Beta as proxy) ──────────
      if (m['beta'] != null) {
        const beta = m['beta'];
        // Low beta on a commodity stock = defensive / lower vol = slight positive
        const vote = beta < 0.8 ? 1 : beta > 1.5 ? -1 : 0;
        totalVote += vote;
        signals.push({
          name: 'Beta',
          display: beta.toFixed(2),
          vote
        });
      }
      if (signals.length === 0) {
        setTaData(d => ({
          ...d,
          [ticker]: {
            error: 'Insufficient metrics'
          }
        }));
        return;
      }
      const composite = totalVote >= 2 ? 'bull' : totalVote <= -2 ? 'bear' : 'neut';
      setTaData(d => ({
        ...d,
        [ticker]: {
          signals,
          composite,
          totalVote
        }
      }));
    } catch (e) {
      setTaData(d => ({
        ...d,
        [ticker]: {
          error: e.message || 'Fetch failed'
        }
      }));
    }
  };
  useEffect(() => {
    // No auto-fetch on mount — prices start from model defaults
    // User clicks price cell to fetch live quote, or uses REFRESH ALL button
    return () => {
      if (fetchAbortRef.current) fetchAbortRef.current.active = false;
    };
  }, []);
  function saveApiKey() {
    const k = keyInput.trim();
    if (!k) return;
    try {
      localStorage.setItem("fcfp_fh_key", k);
    } catch (e) {}
    setFinnhubKey(k);
    setShowKeyBar(false);
    setKeyInput("");
  }
  const sector = ETF_SECTOR[activeETF] || "pm";
  const accentColor = SECTOR_COLOR[sector];
  const pxBundle = {
    goldPx,
    silverPx,
    copperPx,
    uraniumPx,
    lithiumPx,
    oilPx,
    gasPx,
    ...extraPx
  };

  // ETF tab groups
  const ETF_TABS = [{
    etf: "All",
    color: "#8A8278"
  }, null, {
    etf: "GDX",
    color: "#c4a85a"
  }, {
    etf: "GDXJ",
    color: "#c4a85a"
  }, {
    etf: "SIL",
    color: "#9A9590"
  }, {
    etf: "SILJ",
    color: "#9A9590"
  }, null,
  // separator
  {
    etf: "COPX",
    color: "#B8734A"
  }, {
    etf: "COPJ",
    color: "#B8734A"
  }, null, {
    etf: "URNM",
    color: "#7D8B5C"
  }, null, {
    etf: "LITP",
    color: "#7A6B6E"
  }, null, {
    etf: "OIL",
    color: "#C4924A"
  }, {
    etf: "OILJ",
    color: "#C4924A"
  }, null, {
    etf: "COAL",
    color: "#7A7570"
  }, null, {
    etf: "PGMS",
    color: "#B8C4CF"
  }, {
    etf: "REMX",
    color: "#9B6FB0"
  }, null, {
    etf: "FERT",
    color: "#6FA26B"
  }, {
    etf: "IRON",
    color: "#B5533C"
  }, {
    etf: "WOOD",
    color: "#7A9A52"
  }];
  const filtered = useMemo(() => {
    const list = activeETF === "All" ? ALL_COMPANIES : ALL_COMPANIES.filter(c => c.etfs.includes(activeETF));
    return list.map(co => {
      const px = prices[co.ticker] ?? co.price;
      const fcfps = calcFCFps(co, pxBundle);
      const pfcf = fcfps > 0 ? px / fcfps : null;
      const mcap = px * co.shares;
      const row = {
        ...co,
        price: px,
        fcfps,
        pfcf,
        mcap
      };
      const sc = compositeScore(row);
      return {
        ...row,
        score: sc.total,
        scoreParts: sc
      };
    });
  }, [goldPx, silverPx, copperPx, uraniumPx, lithiumPx, oilPx, gasPx, activeETF, prices]);
  const torqueMap = useMemo(() => calcTorqueMap(filtered, pxBundle), [goldPx, silverPx, copperPx, uraniumPx, lithiumPx, oilPx, gasPx, filtered]);
  const sorted = useMemo(() => {
    const torqueRank = {
      high: 3,
      med: 2,
      low: 1,
      nm: 0
    };
    const letterRank = {
      A: 5,
      B: 4,
      C: 3,
      D: 2,
      F: 1,
      "?": 0
    };
    return [...filtered].sort((a, b) => {
      let av = a[sortCol],
        bv = b[sortCol];
      if (sortCol === "pfcf") {
        av = a.pfcf ?? 9999;
        bv = b.pfcf ?? 9999;
      }
      if (sortCol === "growth") {
        av = psGrowth(GROWTH[a.ticker]);
        bv = psGrowth(GROWTH[b.ticker]);
        if (av == null) av = sortDir === "asc" ? 9999 : -9999;
        if (bv == null) bv = sortDir === "asc" ? 9999 : -9999;
      }
      if (sortCol === "torque") {
        av = torqueRank[torqueMap[a.ticker] || "nm"] ?? 0;
        bv = torqueRank[torqueMap[b.ticker] || "nm"] ?? 0;
      }
      if (sortCol === "hedge") {
        // Sort by hedge % (metal pct, or oil/gas pct for E&P)
        const hp = co => {
          const h = co.hedge || {};
          if (h.pct != null && h.pct > 0) return h.pct;
          return Math.max(h.oilPct || 0, h.gasPct || 0, h.pct || 0);
        };
        av = hp(a);
        bv = hp(b);
      }
      if (sortCol === "debt") {
        // ND/MCap ratio; net cash (negative ND) sorts as most conservative
        const dr = co => {
          const nd = co.netDebtM != null ? co.netDebtM : 0;
          const mc = co.price * co.shares;
          if (mc <= 0) return sortDir === "asc" ? 9999 : -9999;
          return nd / mc;
        };
        av = dr(a);
        bv = dr(b);
      }
      if (sortCol === "mgmt") {
        av = letterRank[effectiveMgmtLetter(a)] ?? 0;
        bv = letterRank[effectiveMgmtLetter(b)] ?? 0;
      }
      if (sortCol === "score") {
        av = a.score ?? compositeScore(a).total;
        bv = b.score ?? compositeScore(b).total;
      }
      if (typeof av === "string") return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      return sortDir === "asc" ? av - bv : bv - av;
    });
  }, [filtered, sortCol, sortDir, torqueMap]);
  function toggleSort(col) {
    if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc");else {
      setSortCol(col);
      setSortDir("asc");
    }
  }
  function startEdit(ticker, currentPrice) {
    setEditingPrice(ticker);
    setTempPrice(String(currentPrice));
  }
  function commitEdit(ticker) {
    const v = parseFloat(tempPrice);
    if (!isNaN(v) && v > 0) setPrices(p => ({
      ...p,
      [ticker]: v
    }));
    setEditingPrice(null);
  }

  // PM single-company heatmap
  const hmCompany = useMemo(() => ALL_COMPANIES.find(c => c.ticker === hmTicker) || PM_COMPANIES[0], [hmTicker]);
  const hmPriceOverride = prices[hmTicker] ?? hmCompany.price;
  const pmHeatmap = useMemo(() => {
    if (sector !== "pm") return null;
    return GOLD_TICKS.map(g => SILVER_TICKS.map(s => {
      const fcfps = calcFCFps(hmCompany, {
        ...pxBundle,
        goldPx: g,
        silverPx: s
      });
      return fcfps > 0 ? hmPriceOverride / fcfps : null;
    }));
  }, [hmCompany, hmPriceOverride, sector]);

  // Multi-company commodity sensitivity heatmap
  const commodityHeatmap = useMemo(() => {
    if (sector === "pm" || sector === "all") return null;
    const ticks = HM_EXTRA[sector] ? HM_EXTRA[sector].ticks : sector === "copper" ? COPPER_TICKS : sector === "uranium" ? URANIUM_TICKS : sector === "oil" ? OIL_TICKS : LITHIUM_TICKS;
    const comps = filtered.slice(0, 10); // max 10 companies
    return {
      ticks,
      comps
    };
  }, [sector, filtered]);
  function nearestIdx(arr, val) {
    return arr.reduce((best, v, i) => Math.abs(v - val) < Math.abs(arr[best] - val) ? i : best, 0);
  }
  const activeGRow = nearestIdx(GOLD_TICKS, goldPx);
  const activeSCol = nearestIdx(SILVER_TICKS, silverPx);
  const activeCuRow = nearestIdx(COPPER_TICKS, copperPx);
  const activeURow = nearestIdx(URANIUM_TICKS, uraniumPx);
  const activeLiRow = nearestIdx(LITHIUM_TICKS, lithiumPx);
  const activeOilRow = nearestIdx(OIL_TICKS, oilPx);
  const S = styles;

  // ── SLIDERS — always visible regardless of active tab ─────────────────────
  function renderSliders() {
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "16px 28px 10px",
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: 2,
        color: "#6B6560",
        textTransform: "uppercase"
      }
    }, "01  Price Inputs"), /*#__PURE__*/React.createElement("div", {
      className: "slider-grid",
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr",
        gap: 16,
        padding: "8px 28px 20px",
        background: "transparent",
        borderBottom: "1px solid #2A2622"
      }
    }, /*#__PURE__*/React.createElement(SliderCard, {
      label: "Gold Price",
      unitGhost: "USD/OZ",
      color: "#C4A35A",
      value: goldPx,
      min: 2000,
      max: 7000,
      step: 25,
      onChange: setGoldPx,
      formatVal: v => "$" + v.toLocaleString() + "/oz",
      prefix: "$2,000",
      suffix: "$7,000"
    }), /*#__PURE__*/React.createElement(SliderCard, {
      label: "Silver Price",
      unitGhost: "USD/OZ",
      color: "#9A9590",
      value: silverPx,
      min: 20,
      max: 125,
      step: 1,
      onChange: setSilverPx,
      formatVal: v => "$" + v + "/oz",
      prefix: "$20",
      suffix: "$125"
    }), /*#__PURE__*/React.createElement(SliderCard, {
      label: "Copper Price",
      unitGhost: "USD/LB",
      color: "#B8734A",
      value: copperPx,
      min: 3,
      max: 10,
      step: 0.05,
      onChange: setCopperPx,
      formatVal: v => "$" + v.toFixed(2) + "/lb",
      prefix: "$3.00/lb",
      suffix: "$10.00/lb"
    }), /*#__PURE__*/React.createElement(SliderCard, {
      label: "Uranium (U₃O₈)",
      unitGhost: "USD/LB",
      color: "#7D8B5C",
      value: uraniumPx,
      min: 40,
      max: 200,
      step: 5,
      onChange: setUraniumPx,
      formatVal: v => "$" + v + "/lb",
      prefix: "$40/lb",
      suffix: "$200/lb"
    }), /*#__PURE__*/React.createElement(SliderCard, {
      label: "Lithium (LCE)",
      unitGhost: "USD/T",
      color: "#7A6B6E",
      value: lithiumPx,
      min: 8000,
      max: 60000,
      step: 500,
      onChange: setLithiumPx,
      formatVal: v => "$" + (v / 1000).toFixed(v % 1000 ? 1 : 0) + "k/t",
      prefix: "$8k/t",
      suffix: "$60k/t"
    }), /*#__PURE__*/React.createElement(SliderCard, {
      label: "Oil Price (WTI)",
      unitGhost: "USD/BBL",
      color: "#C4924A",
      value: oilPx,
      min: 40,
      max: 130,
      step: 1,
      onChange: setOilPx,
      formatVal: v => "$" + v + "/bbl",
      prefix: "$40/bbl",
      suffix: "$130/bbl"
    }), /*#__PURE__*/React.createElement(SliderCard, {
      label: "Nat Gas (Henry Hub)",
      unitGhost: "USD/MCF",
      color: "#7A8B9A",
      value: gasPx,
      min: 2.5,
      max: 5.0,
      step: 0.05,
      onChange: setGasPx,
      formatVal: v => "$" + v.toFixed(2) + "/Mcf",
      prefix: "$2.50/Mcf",
      suffix: "$5.00/Mcf"
    })), renderExtraSliders());
  }
  function renderExtraSliders() {
    return /*#__PURE__*/React.createElement("div", {
      className: "slider-grid",
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr",
        gap: 16,
        padding: "0 28px 20px",
        background: "transparent",
        borderBottom: "1px solid #2A2622"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        gridColumn: "1 / -1",
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: 2,
        color: "#6B6560",
        textTransform: "uppercase",
        paddingTop: 4
      }
    }, "01b  Additional Commodities"), ...EXTRA_COMMODITIES.map(c => /*#__PURE__*/React.createElement(SliderCard, {
      key: c.key,
      label: c.label,
      unitGhost: c.ghost,
      color: c.color,
      value: extraPx[c.key],
      min: c.min,
      max: c.max,
      step: c.step,
      onChange: v => setExtraPx(prev => ({...prev, [c.key]: v})),
      formatVal: v => c.fmt(v),
      prefix: c.fmt(c.min),
      suffix: c.fmt(c.max)
    })));
  }

  // ── HEADER CHIPS ─────────────────────────────────────────────────────────
  function renderChips() {
    if (SECTOR_PX_KEYS[sector]) return /*#__PURE__*/React.createElement(React.Fragment, null, ...SECTOR_PX_KEYS[sector].map(k => /*#__PURE__*/React.createElement(PriceChip, {
      key: k,
      label: EXTRA_BY_KEY[k].chip,
      value: EXTRA_BY_KEY[k].pre + Number(extraPx[k]).toLocaleString(),
      color: EXTRA_BY_KEY[k].color,
      suffix: EXTRA_BY_KEY[k].suf
    })));
    if (sector === "pm" || sector === "all") return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PriceChip, {
      label: "GOLD",
      value: "$" + goldPx.toLocaleString(),
      color: "#C4A35A"
    }), /*#__PURE__*/React.createElement(PriceChip, {
      label: "SILVER",
      value: "$" + silverPx,
      color: "#9A9590",
      suffix: "/oz"
    }));
    if (sector === "copper") return /*#__PURE__*/React.createElement(PriceChip, {
      label: "COPPER",
      value: "$" + copperPx.toFixed(2),
      color: "#B8734A",
      suffix: "/lb"
    });
    if (sector === "uranium") return /*#__PURE__*/React.createElement(PriceChip, {
      label: "URANIUM",
      value: "$" + uraniumPx,
      color: "#7D8B5C",
      suffix: "/lb U₃O₈"
    });
    if (sector === "lithium") return /*#__PURE__*/React.createElement(PriceChip, {
      label: "LITHIUM",
      value: "$" + (lithiumPx / 1000).toFixed(0) + "k",
      color: "#7A6B6E",
      suffix: "/t LCE"
    });
    if (sector === "oil") return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PriceChip, {
      label: "OIL (WTI)",
      value: "$" + oilPx,
      color: "#C4924A",
      suffix: "/bbl"
    }), /*#__PURE__*/React.createElement(PriceChip, {
      label: "GAS (HH)",
      value: "$" + gasPx.toFixed(2),
      color: "#7A8B9A",
      suffix: "/Mcf"
    }));
  }

  // ── EXCEL EXPORT ─────────────────────────────────────────────────────────
  function exportToExcel() {
    const sectorLabels = {
      pm: "Precious Metals",
      copper: "Copper",
      uranium: "Uranium",
      lithium: "Lithium",
      oil: "Oil & Gas",
      coal: "Coal",
      pgm: "PGMs",
      crit: "Critical Minerals",
      fert: "Fertilizer",
      iron: "Iron Ore",
      timber: "Timber & Lumber",
      all: "All"
    };
    const priceInfo = SECTOR_PX_KEYS[sector] ? SECTOR_PX_KEYS[sector].map(k => EXTRA_BY_KEY[k].chip + " " + EXTRA_BY_KEY[k].fmt(extraPx[k])).join(" / ") : sector === "pm" ? `Au $${goldPx.toLocaleString()} / Ag $${silverPx}/oz` : sector === "copper" ? `Cu $${copperPx.toFixed(2)}/lb` : sector === "uranium" ? `U₃O₈ $${uraniumPx}/lb` : sector === "lithium" ? `Li $${(lithiumPx / 1000).toFixed(0)}k/t LCE` : sector === "oil" ? `Oil $${oilPx}/bbl / Gas $${gasPx.toFixed(2)}/Mcf` : `Au $${goldPx.toLocaleString()} / Cu $${copperPx.toFixed(2)} / U $${uraniumPx} / Li $${(lithiumPx / 1000).toFixed(0)}k`;
    const rows = sorted.map(co => {
      const isOil = co.type === "oil_producer" || co.type === "oil_developer";
      const h = co.hedge || {};
      const metalSpot = {
        gold_miner: goldPx,
        silver_miner: silverPx,
        streamer_gold: goldPx,
        streamer_mixed: goldPx,
        copper_miner: copperPx,
        copper_diversified: copperPx,
        uranium_miner: uraniumPx,
        lithium_miner: lithiumPx
      }[co.type] ?? (isBulk(co) ? bulkBase(co, pxBundle) : undefined);
      const realOil = isOil ? hedgedPx(oilPx, h.oilPct, h.oilFloor, h.oilCeil) : null;
      const realGas = isOil ? hedgedPx(gasPx, h.gasPct, h.gasFloor, h.gasCeil) : null;
      const realMetal = !isOil && metalSpot != null ? metalReal(metalSpot, co) : null;
      const hedgePct = h.pct;
      const hedgeLvl = hedgePct == null ? "" : hedgePct >= 50 ? "HIGH" : hedgePct >= 20 ? "MED" : "LOW";
      return {
        "Ticker": co.ticker,
        "Company": co.name,
        "Type": commodityTag(co).label,
        "Torque": (torqueMap[co.ticker] || "nm").toUpperCase(),
        "Hedge %": hedgePct == null ? "" : hedgePct + "%",
        "Hedge": hedgeLvl,
        "Net Debt ($M)": co.netDebtM != null ? co.netDebtM : 0,
        "ND/MCap": (() => {
          const nd = co.netDebtM || 0;
          const mc = co.price * co.shares;
          return mc > 0 ? (nd / mc * 100).toFixed(0) + "%" : "N/M";
        })(),
        "PS Value Growth %": (() => {
          const g = GROWTH[co.ticker];
          const ps = psGrowth(g);
          return ps != null ? +ps.toFixed(1) : "";
        })(),
        "Prod/sh Δ %": (() => {
          const g = GROWTH[co.ticker];
          return g && g.prodChg != null ? g.prodChg : "";
        })(),
        "Shares Δ %": (() => {
          const g = GROWTH[co.ticker];
          return g && g.sharesChg != null ? g.sharesChg : "";
        })(),
        "Growth": (() => {
          const g = GROWTH[co.ticker];
          const ps = psGrowth(g);
          if (ps == null) return "";
          const lvl = growthLevel(ps);
          return lvl ? lvl.toUpperCase() : "";
        })(),
        "Price ($)": co.price,
        "Mkt Cap": co.mcap >= 1000 ? `$${(co.mcap / 1000).toFixed(1)}B` : `$${co.mcap.toFixed(0)}M`,
        "Production": prodLabel(co),
        "Realized Oil ($/bbl)": realOil != null && co.oilProd > 0 ? +realOil.toFixed(2) : "",
        "Realized Gas ($/Mcf)": realGas != null && co.gasProd > 0 ? +realGas.toFixed(2) : "",
        "Realized Metal ($/unit)": realMetal != null ? +realMetal.toFixed(realMetal < 100 ? 2 : realMetal < 1000 ? 1 : 0) : "",
        "Op Cost": costLabel(co),
        "Capex ($M)": co.capex,
        "FCF/Share ($)": co.fcfps > 0 ? +co.fcfps.toFixed(3) : co.fcfps <= 0 ? +co.fcfps.toFixed(3) : null,
        "P/FCF": co.pfcf ? +co.pfcf.toFixed(1) : null,
        "Score": +compositeScore(co).total.toFixed(0),
        "FCF Note": co.fcfps <= 0 ? "Negative FCF" : co.pfcf > 35 ? "Expensive" : co.pfcf < 10 ? "Cheap" : "",
        "Hedge Detail (2026)": h.note || ""
      };
    });
    const ws = XLSX.utils.json_to_sheet(rows);

    // Column widths
    ws["!cols"] = [{
      wch: 8
    }, {
      wch: 28
    }, {
      wch: 12
    }, {
      wch: 10
    }, {
      wch: 9
    }, {
      wch: 8
    }, {
      wch: 11
    }, {
      wch: 9
    }, {
      wch: 9
    }, {
      wch: 12
    }, {
      wch: 22
    }, {
      wch: 15
    }, {
      wch: 15
    }, {
      wch: 15
    }, {
      wch: 12
    }, {
      wch: 10
    }, {
      wch: 12
    }, {
      wch: 8
    }, {
      wch: 12
    }, {
      wch: 70
    }];

    // Add price assumption header rows above the data
    const wb = XLSX.utils.book_new();
    const headerRows = [[`FREE CASH FLOW PRO — ${sectorLabels[sector] || sector}`], [`Price assumptions: ${priceInfo}`]];
    headerRows.push([`FCF/Share, P/FCF, Torque & Realized prices reflect 2026 hedge/contract books: the hedged/contracted % of each commodity is priced within its floor/ceiling band; the rest is spot.`]);
    headerRows.push([`Growth = estimated annualized NAV/share (or TBV/share) growth: HIGH ≥20% · MED 10–20% · LOW <10%.`]);
    headerRows.push([`Generated: ${new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    })}`]);
    headerRows.push([]);
    XLSX.utils.sheet_add_aoa(ws, headerRows, {
      origin: "A1"
    });
    XLSX.utils.sheet_add_json(ws, rows, {
      origin: "A" + (headerRows.length + 1)
    });
    ws["!cols"] = [{
      wch: 8
    }, {
      wch: 28
    }, {
      wch: 12
    }, {
      wch: 10
    }, {
      wch: 9
    }, {
      wch: 8
    }, {
      wch: 11
    }, {
      wch: 9
    }, {
      wch: 9
    }, {
      wch: 12
    }, {
      wch: 22
    }, {
      wch: 15
    }, {
      wch: 15
    }, {
      wch: 15
    }, {
      wch: 12
    }, {
      wch: 10
    }, {
      wch: 12
    }, {
      wch: 8
    }, {
      wch: 12
    }, {
      wch: 70
    }];
    XLSX.utils.book_append_sheet(wb, ws, sectorLabels[sector] || "Data");
    const filename = `pfcf_${activeETF}_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, filename);
  }
  return /*#__PURE__*/React.createElement("div", {
    style: S.root
  }, /*#__PURE__*/React.createElement(GlobalStyles, null), tooltip && /*#__PURE__*/React.createElement(FCFTooltip, {
    co: tooltip.co,
    pxBundle: pxBundle,
    x: tooltip.x,
    y: tooltip.y
  }), torqueTip && /*#__PURE__*/React.createElement(TorqueTooltip, {
    co: torqueTip.co,
    pxBundle: pxBundle,
    x: torqueTip.x,
    y: torqueTip.y
  }), debtTip && /*#__PURE__*/React.createElement(DebtTooltip, {
    co: debtTip.co,
    x: debtTip.x,
    y: debtTip.y
  }), hedgeTip && /*#__PURE__*/React.createElement(HedgeTooltip, {
    co: hedgeTip.co,
    x: hedgeTip.x,
    y: hedgeTip.y
  }), mgmtTip && /*#__PURE__*/React.createElement(MgmtTooltip, {
    co: mgmtTip.co,
    x: mgmtTip.x,
    y: mgmtTip.y
  }), growthTip && /*#__PURE__*/React.createElement(GrowthTooltip, {
    co: growthTip.co,
    x: growthTip.x,
    y: growthTip.y
  }), chartTip && /*#__PURE__*/React.createElement(ChartTooltip, {
    tip: chartTip
  }), bioTip && /*#__PURE__*/React.createElement(BioTooltip, {
    co: bioTip.co,
    x: bioTip.x,
    y: bioTip.y
  }), mixTip && /*#__PURE__*/React.createElement(MixTooltip, {
    co: mixTip.co,
    x: mixTip.x,
    y: mixTip.y,
    pxBundle: pxBundle
  }), headTip && /*#__PURE__*/React.createElement(HeaderTip, {
    label: headTip.label,
    tip: headTip.tip,
    x: headTip.x,
    y: headTip.y
  }), scoreTip && /*#__PURE__*/React.createElement(ScoreTooltip, {
    co: scoreTip.co,
    x: scoreTip.x,
    y: scoreTip.y
  }), taTip && /*#__PURE__*/React.createElement(TATooltip, {
    co: taTip.co,
    ta: taTip.ta,
    x: taTip.x,
    y: taTip.y
  }), /*#__PURE__*/React.createElement("div", {
    className: "app-header",
    style: S.header
  }, /*#__PURE__*/React.createElement("div", {
    style: S.headerLeft
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "app-title",
    style: S.title,
    "aria-label": "Free Cash Flow Pro"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#F2EDE6"
    }
  }, "FREE CASH FLOW"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#F2EDE6"
    }
  }, "\xA0"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#C4A35A"
    }
  }, "PRO")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "#7A9BB5",
      display: "inline-block",
      boxShadow: "0 0 8px #7A9BB566"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: 1.8,
      color: "#7A9BB5",
      textTransform: "uppercase"
    }
  }, "Live"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "6px 28px",
      borderBottom: "1px solid #2A2622",
      background: "#0A0908"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      fontWeight: 500,
      letterSpacing: 1.6,
      color: "#6B6560",
      textTransform: "uppercase"
    }
  }, "Commodity Producer FCF Model // Build 2026.07"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      fontWeight: 500,
      letterSpacing: 1.4,
      color: "#4A453F",
      textTransform: "uppercase"
    }
  }, "Beta Version // Not Advice // DYODD")), snapshot && /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#0E0D0B",
      borderBottom: "1px solid #2A2622",
      padding: "6px 20px",
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 10,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: Date.now() - Date.parse(snapshot.generated) > 4 * 86400000 ? "#C4924A" : "#7D8B5C"
    },
    title: "Closing prices refresh automatically each weekday after the market closes. Names without a recent US trade keep a hand-set price."
  }, "Prices · close " + new Date(snapshot.asOf + "T12:00:00").toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"}) + " · " + snapshot.n + " updated automatically" + (Date.now() - Date.parse(snapshot.generated) > 4 * 86400000 ? " · STALE (feed has not refreshed in 4+ days)" : "")), showKeyBar && /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#141210",
      borderBottom: "1px solid #2A2622",
      padding: "10px 20px",
      display: "flex",
      alignItems: "center",
      gap: 10,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#8A8278",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 1.6,
      textTransform: "uppercase",
      fontWeight: 600
    }
  }, "LIVE PRICES VIA FINNHUB"), /*#__PURE__*/React.createElement("input", {
    value: keyInput,
    onChange: e => setKeyInput(e.target.value),
    onKeyDown: e => e.key === "Enter" && saveApiKey(),
    placeholder: "Paste your Finnhub API key...",
    style: {
      background: "#2A2622",
      border: "1px solid #3D3832",
      color: "#F2EDE6",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 12,
      padding: "5px 10px",
      borderRadius: 4,
      outline: "none",
      width: 260
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: saveApiKey,
    style: {
      background: "#0a1a0a",
      border: "1px solid #2a4a2a",
      color: "#6a9a7a",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 1,
      padding: "5px 14px",
      borderRadius: 4,
      cursor: "pointer"
    }
  }, "CONNECT"), /*#__PURE__*/React.createElement("a", {
    href: "https://finnhub.io/register",
    target: "_blank",
    rel: "noreferrer",
    style: {
      color: "#6B6560",
      fontSize: 11,
      fontFamily: "'Inter Tight', 'Inter', sans-serif"
    }
  }, "Get free key →"), finnhubKey && /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowKeyBar(false),
    style: {
      marginLeft: "auto",
      background: "none",
      border: "none",
      color: "#6B6560",
      cursor: "pointer",
      fontSize: 16
    }
  }, "✕")), finnhubKey && !showKeyBar && /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#070714",
      borderBottom: "1px solid #2A2622",
      padding: "5px 20px",
      display: "flex",
      alignItems: "center",
      gap: 12,
      flexWrap: "wrap"
    }
  }, fetchStatus.loading ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "#C4A35A",
      display: "inline-block",
      animation: "pulse 1s infinite"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#7080a0",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10
    }
  }, "FETCHING LIVE PRICES... ", fetchStatus.loaded, "/", fetchStatus.total), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 2,
      background: "#2A2622",
      borderRadius: 1,
      maxWidth: 200
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 2,
      background: "#C4A35A",
      borderRadius: 1,
      width: `${fetchStatus.loaded / fetchStatus.total * 100}%`,
      transition: "width 0.3s"
    }
  }))) : fetchStatus.error ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#A65D4E",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10
    }
  }, "⚠ ", fetchStatus.error) : fetchStatus.lastUpdated ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "#8B9A6B",
      display: "inline-block"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#44664a",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10
    }
  }, "LIVE · ", Object.values(priceSource).filter(v => v === "live").length, " prices updated · ", fetchStatus.lastUpdated.toLocaleTimeString()), /*#__PURE__*/React.createElement("button", {
    onClick: () => fetchAllPrices(finnhubKey),
    style: {
      marginLeft: 8,
      background: "none",
      border: "1px solid #1a2a1a",
      color: "#44664a",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 9,
      padding: "2px 8px",
      borderRadius: 3,
      cursor: "pointer",
      letterSpacing: 1
    }
  }, "↻ REFRESH")) : null, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowKeyBar(true),
    style: {
      marginLeft: "auto",
      background: "none",
      border: "none",
      color: "#2a2a44",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 9,
      cursor: "pointer",
      letterSpacing: 1
    }
  }, "⚙ API KEY")), renderSliders(), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 28px 10px",
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: 2,
      color: "#6B6560",
      textTransform: "uppercase",
      borderBottom: "1px solid #2A2622"
    }
  }, "02  Producer Matrix"), /*#__PURE__*/React.createElement("div", {
    className: "tab-bar",
    style: S.tabBar
  }, /*#__PURE__*/React.createElement("div", {
    className: "etf-tabs",
    style: S.etfTabs
  }, ETF_TABS.map((item, i) => {
    if (!item) return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        color: "#2A2622",
        padding: "0 4px",
        alignSelf: "center"
      }
    }, "│");
    const {
      etf,
      color
    } = item;
    const isActive = activeETF === etf;
    return /*#__PURE__*/React.createElement("button", {
      key: etf,
      className: "tab-btn",
      onClick: () => {
        setActiveETF(etf);
        setHmTicker(etf === "GDX" ? "NEM" : etf === "GDXJ" ? "AGI" : etf === "SIL" ? "WPM" : etf === "SILJ" ? "AG" : etf === "COPX" ? "FCX" : etf === "COPJ" ? "ERO" : etf === "URNM" ? "CCJ" : etf === "LITP" ? "ALB" : etf === "OIL" ? "XOM" : etf === "OILJ" ? "OBE" : "NEM");
      },
      style: {
        ...S.tabBtn,
        ...(isActive ? {
          ...S.tabActive,
          borderBottomColor: color,
          color
        } : {
          color: color + "88"
        })
      }
    }, etf);
  })), (activeETF === "OILJ" || activeETF === "OIL") && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#6B6560",
      fontSize: 10,
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontStyle: "italic",
      padding: "0 12px",
      alignSelf: "center"
    }
  }, "Foreign producer volumes have been adjusted to compensate for WCS, AECO and TTF price differentials."), /*#__PURE__*/React.createElement("div", {
    className: "view-tabs",
    style: S.viewTabs
  }, /*#__PURE__*/React.createElement("button", {
    className: "tab-btn",
    onClick: () => setView("table"),
    style: {
      ...S.viewBtn,
      ...(view === "table" ? S.viewActive : {})
    }
  }, "⊞ TABLE"), /*#__PURE__*/React.createElement("button", {
    className: "tab-btn",
    onClick: () => setView("heatmap"),
    style: {
      ...S.viewBtn,
      ...(view === "heatmap" ? S.viewActive : {})
    }
  }, "◫ HEATMAP"), /*#__PURE__*/React.createElement("button", {
    className: "tab-btn",
    onClick: () => setView("portfolio"),
    style: {
      ...S.viewBtn,
      ...(view === "portfolio" ? S.viewActive : {})
    }
  }, "◆ PORTFOLIO"))), view === "portfolio" ? /*#__PURE__*/React.createElement(PortfolioView, {
    pf: pfData.pf,
    hist: pfData.hist,
    loaded: pfData.loaded,
    isMobile
  }) : view === "table" ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "table-wrap fade-in",
    style: S.tableWrap
  }, /*#__PURE__*/React.createElement("div", {
    className: "table-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "table-inner"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: isMobile ? "stretch" : "flex-end",
      alignItems: "center",
      gap: 8,
      padding: isMobile ? "10px 12px" : "8px 12px 0",
      borderBottom: "1px solid #2A2622"
    }
  }, isMobile ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      width: "100%",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setSortCol("pfcf");
      setSortDir("asc");
    },
    style: {
      flex: 1,
      background: sortCol === "pfcf" ? "#C4A35A" : "transparent",
      border: "1px solid " + (sortCol === "pfcf" ? "#C4A35A" : "#2A2622"),
      color: sortCol === "pfcf" ? "#0A0908" : "#8A8278",
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: 1.2,
      padding: "10px 8px",
      borderRadius: 2,
      cursor: "pointer",
      textTransform: "uppercase"
    }
  }, "Sort · P/FCF"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setSortCol("score");
      setSortDir("desc");
    },
    style: {
      flex: 1,
      background: sortCol === "score" ? "#C4A35A" : "transparent",
      border: "1px solid " + (sortCol === "score" ? "#C4A35A" : "#2A2622"),
      color: sortCol === "score" ? "#0A0908" : "#8A8278",
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: 1.2,
      padding: "10px 8px",
      borderRadius: 2,
      cursor: "pointer",
      textTransform: "uppercase"
    }
  }, "Sort · Score")) : /*#__PURE__*/React.createElement("button", {
    onClick: exportToExcel,
    style: {
      background: "#C4A35A",
      border: "none",
      color: "#0A0908",
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: 1.4,
      padding: "8px 16px",
      borderRadius: 2,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 6,
      textTransform: "uppercase"
    }
  }, "[ Export · XLSX ]")), /*#__PURE__*/React.createElement("div", {
    style: {
      ...S.tableHead,
      display: isMobile ? "none" : "flex"
    }
  }, [{
    col: null,
    label: "#",
    w: "3%",
    tip: "Row number in the current list."
  }, {
    col: "ticker",
    label: "TICKER",
    w: "7%",
    tip: "Stock symbol. Hover to see a three-month price chart."
  }, {
    col: "name",
    label: "COMPANY",
    w: "18%",
    tip: "Company name. Hover to read a short overview."
  }, {
    col: null,
    label: "TYPE",
    w: "7%",
    tip: "Main commodity exposure. Hover to see the production mix by revenue."
  }, {
    col: "mcap",
    label: "MKT CAP",
    w: "7%",
    tip: "Share price times shares outstanding."
  }, {
    col: "price",
    label: "PRICE*",
    w: "6%",
    tip: "Share price used in the model. Click for a live quote, or double-click to edit."
  }, {
    col: "fcfps",
    label: "FCF/SH",
    w: "8%",
    tip: "Cash earned per share after maintenance spending only. Growth investment is not subtracted. Hover the cell for the full breakdown."
  }, {
    col: "pfcf",
    label: "P/FCF",
    w: "7%",
    tip: "Share price divided by cash per share. Lower means cheaper."
  }, {
    col: "score",
    label: "SCORE",
    w: "6%",
    tip: "Overall rank from 0 to 100. Combines valuation, debt and growth, and management. Hover to see each part."
  }, {
    col: "torque",
    label: "TORQUE",
    w: "7%",
    tip: "How much cash per share moves when the commodity price rises 10%. Higher means more leverage."
  }, {
    col: "hedge",
    label: "HEDGE",
    w: "6%",
    tip: "How much production is locked at set prices. Higher means less exposure to spot moves."
  }, {
    col: "debt",
    label: "DEBT",
    w: "6%",
    tip: "Net debt compared with market value. NONE means net cash. Hover for detail."
  }, {
    col: "growth",
    label: "GROWTH",
    w: "7%",
    tip: "Production growth versus share count change. Higher means more value per share. Hover for inputs."
  }, {
    col: "mgmt",
    label: "MGMT",
    w: "7%",
    tip: "Management grade from A to F. Hover for the written assessment."
  }, {
    col: null,
    label: "TA",
    w: "7%",
    tip: "Short technical snapshot. Needs an API key. Click LOAD on a row."
  }].map(h => /*#__PURE__*/React.createElement("div", {
    key: h.label,
    className: h.col ? "sort-col" : "",
    onClick: h.col ? () => toggleSort(h.col) : undefined,
    onMouseEnter: e => h.tip && setHeadTip({
      label: h.label,
      tip: h.tip,
      x: e.clientX,
      y: e.clientY
    }),
    onMouseMove: e => setHeadTip(t => t && t.label === h.label ? {
      ...t,
      x: e.clientX,
      y: e.clientY
    } : t),
    onMouseLeave: () => setHeadTip(null),
    style: {
      ...S.th,
      width: h.w,
      cursor: h.col ? "pointer" : "help"
    }
  }, h.label, h.col && sortCol === h.col && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 3
    }
  }, sortDir === "asc" ? "↑" : "↓")))), isMobile ? sorted.map((co, rowIdx) => {
    const ps = pfcfStyle(co.pfcf);
    const tag = commodityTag(co);
    const fcfDisplay = co.fcfps > 0 ? "$" + co.fcfps.toFixed(2) : co.fcfps <= 0 ? "($" + Math.abs(co.fcfps).toFixed(2) + ")" : "—";
    const fcfColor = co.fcfps > 0 ? "#C4A35A" : "#8B6B4A";
    const expanded = expandedCard === co.ticker;
    const g = GROWTH[co.ticker];
    const gPs = psGrowth(g);
    const gLvl = gPs == null ? null : growthLevel(gPs);
    const nd = co.netDebtM != null ? co.netDebtM : 0;
    const mcapM = co.price * co.shares;
    const debtRatio = mcapM > 0 ? nd / mcapM : null;
    let debtLabel = "N/M";
    if (nd < 0) debtLabel = "NET CASH";else if (debtRatio != null && debtRatio >= 0.50) debtLabel = "HIGH DEBT";else if (debtRatio != null && debtRatio >= 0.25) debtLabel = "MED DEBT";else if (debtRatio != null) debtLabel = "LOW DEBT";
    const tq = (torqueMap[co.ticker] || "nm").toUpperCase();
    const h = co.hedge || {};
    let hedgeLabel = "—";
    if (h.pct != null) hedgeLabel = h.pct >= 50 ? "HIGH" : h.pct >= 20 ? "MED" : "LOW";
    const mgmt = effectiveMgmtLetter(co);
    const px = prices[co.ticker] ?? co.price;
    return /*#__PURE__*/React.createElement("div", {
      key: co.ticker,
      onClick: () => setExpandedCard(expanded ? null : co.ticker),
      style: {
        border: "1px solid #2A2622",
        borderRadius: 10,
        padding: "12px 14px",
        marginBottom: 8,
        background: "rgba(255,255,255,0.02)",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10,
        color: "#4A453F"
      }
    }, String(rowIdx + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "'Inter Tight', sans-serif",
        fontWeight: 700,
        fontSize: 14,
        color: accentColor,
        letterSpacing: 0.5
      },
      onMouseEnter: e => {
        e.stopPropagation();
        loadChartTip(co, e.clientX, e.clientY);
      },
      onMouseMove: e => setChartTip(t => t && t.ticker === co.ticker ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : t),
      onMouseLeave: () => setChartTip(null)
    }, co.ticker, pfMark(co.ticker)), /*#__PURE__*/React.createElement("span", {
      style: {
        ...S.badge,
        color: tag.color,
        borderColor: tag.color + "44",
        background: tag.color + "11",
        fontSize: 10,
        cursor: "default"
      },
      onMouseEnter: e => {
        e.stopPropagation();
        setMixTip({
          co,
          x: e.clientX,
          y: e.clientY
        });
      },
      onMouseMove: e => setMixTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setMixTip(null)
    }, tag.label)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'Inter Tight', sans-serif",
        fontSize: 12,
        color: "#8A8278",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      },
      onMouseEnter: e => {
        e.stopPropagation();
        setBioTip({
          co,
          x: e.clientX,
          y: e.clientY
        });
      },
      onMouseMove: e => setBioTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setBioTip(null)
    }, co.name)), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 14,
        fontWeight: 600,
        color: "#F2EDE6",
        cursor: "default"
      },
      onMouseEnter: e => {
        e.stopPropagation();
        setScoreTip({
          co,
          x: e.clientX,
          y: e.clientY
        });
      },
      onMouseMove: e => setScoreTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setScoreTip(null)
    }, compositeScore(co).total.toFixed(1)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10,
        color: "#6B6560",
        marginTop: 2
      }
    }, "SCORE"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 11,
        color: "#8A8278",
        marginTop: 4
      }
    }, co.pfcf != null && co.pfcf < 99 ? co.pfcf.toFixed(1) + "x" : "N/M", " P/FCF"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
        gap: 8,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        flexWrap: "wrap",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12,
        fontWeight: 600,
        color: fcfColor
      }
    }, fcfDisplay), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        color: "#4A453F"
      }
    }, "FCF/SH"), gLvl === "high" && /*#__PURE__*/React.createElement("span", {
      style: S.growthHigh
    }, "HIGH GROWTH"), gLvl === "med" && /*#__PURE__*/React.createElement("span", {
      style: S.growthMed
    }, "MED GROWTH"), gLvl === "low" && /*#__PURE__*/React.createElement("span", {
      style: S.growthLow
    }, "LOW GROWTH"), debtLabel === "NET CASH" && /*#__PURE__*/React.createElement("span", {
      style: S.debtCash
    }, "NET CASH"), debtLabel === "HIGH DEBT" && /*#__PURE__*/React.createElement("span", {
      style: S.debtHigh
    }, "HIGH DEBT"), debtLabel === "MED DEBT" && /*#__PURE__*/React.createElement("span", {
      style: S.debtMed
    }, "MED DEBT"), debtLabel === "LOW DEBT" && /*#__PURE__*/React.createElement("span", {
      style: S.debtLow
    }, "LOW DEBT")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 9,
        color: "#4A453F"
      }
    }, expanded ? "▲" : "▼")), expanded && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12,
        paddingTop: 12,
        borderTop: "1px solid #2A2622",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "8px 12px"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "#6B6560",
        letterSpacing: 1,
        fontFamily: "'IBM Plex Mono', monospace"
      }
    }, "PRICE"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 13,
        color: "#C4A35A"
      }
    }, "$", px < 10 ? px.toFixed(2) : px.toFixed(1))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "#6B6560",
        letterSpacing: 1,
        fontFamily: "'IBM Plex Mono', monospace"
      }
    }, "MKT CAP"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 13,
        color: "#aaa"
      }
    }, formatM(co.mcap))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "#6B6560",
        letterSpacing: 1,
        fontFamily: "'IBM Plex Mono', monospace"
      }
    }, "TORQUE"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12,
        color: "#8A8278"
      }
    }, tq)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "#6B6560",
        letterSpacing: 1,
        fontFamily: "'IBM Plex Mono', monospace"
      }
    }, "HEDGE"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12,
        color: "#8A8278"
      }
    }, hedgeLabel)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "#6B6560",
        letterSpacing: 1,
        fontFamily: "'IBM Plex Mono', monospace"
      }
    }, "DEBT"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12,
        color: "#8A8278"
      }
    }, debtLabel)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "#6B6560",
        letterSpacing: 1,
        fontFamily: "'IBM Plex Mono', monospace"
      }
    }, "MGMT"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12,
        color: "#8A8278"
      }
    }, mgmt))));
  }) : sorted.map((co, rowIdx) => {
    const ps = pfcfStyle(co.pfcf);
    const tag = commodityTag(co);
    const fcfDisplay = co.fcfps > 0 ? "$" + co.fcfps.toFixed(2) : co.fcfps <= 0 ? "($" + Math.abs(co.fcfps).toFixed(2) + ")" : "—";
    const fcfColor = co.fcfps > 0 ? "#C4A35A" : "#8B6B4A";
    const isEditing = editingPrice === co.ticker;
    return /*#__PURE__*/React.createElement("div", {
      key: co.ticker,
      className: "company-row",
      style: S.tr
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "3%",
        color: "#4A453F",
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10,
        fontWeight: 500,
        letterSpacing: 0.5
      }
    }, String(rowIdx + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "6%",
        color: accentColor,
        fontFamily: "'Inter Tight', 'Inter', sans-serif",
        fontWeight: 600,
        fontVariantNumeric: "tabular-nums",
        cursor: "default"
      },
      onMouseEnter: e => loadChartTip(co, e.clientX, e.clientY),
      onMouseMove: e => setChartTip(t => t && t.ticker === co.ticker ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : t),
      onMouseLeave: () => setChartTip(null)
    }, co.ticker, pfMark(co.ticker)), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "18%",
        color: "#F2EDE6",
        cursor: "default"
      },
      onMouseEnter: e => setBioTip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setBioTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setBioTip(null)
    }, co.name), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "7%"
      },
      onMouseEnter: e => setMixTip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setMixTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setMixTip(null)
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        ...S.badge,
        color: tag.color,
        borderColor: tag.color + "44",
        background: tag.color + "11",
        cursor: "default"
      }
    }, tag.label)), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "7%",
        color: "#8A8278",
        fontFamily: "'Inter Tight', 'Inter', sans-serif"
      }
    }, formatM(co.mcap)), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "6%",
        fontFamily: "'Inter Tight', 'Inter', sans-serif"
      }
    }, isEditing ? /*#__PURE__*/React.createElement("input", {
      autoFocus: true,
      value: tempPrice,
      onChange: e => setTempPrice(e.target.value),
      onBlur: () => commitEdit(co.ticker),
      onKeyDown: e => e.key === "Enter" && commitEdit(co.ticker),
      style: S.priceInput
    }) : /*#__PURE__*/React.createElement("span", {
      title: finnhubKey ? "Click to fetch live price · Double-click to edit" : "Double-click to edit price (add API key for live quotes)",
      onClick: () => finnhubKey && fetchSinglePrice(co.ticker),
      onDoubleClick: () => startEdit(co.ticker, prices[co.ticker] ?? co.price),
      style: {
        color: "#C4A35A",
        cursor: finnhubKey ? "pointer" : "default",
        borderBottom: "1px dashed #4A453F",
        display: "flex",
        alignItems: "center",
        gap: 3
      }
    }, priceSource[co.ticker] === "fetching" ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#c4a85a",
        fontSize: 9,
        letterSpacing: 0.5
      }
    }, "…") : priceSource[co.ticker] === "live" ? /*#__PURE__*/React.createElement("span", {
      style: {
        width: 5,
        height: 5,
        borderRadius: "50%",
        background: "#8B9A6B",
        display: "inline-block",
        flexShrink: 0
      }
    }) : null, "$", (prices[co.ticker] ?? co.price) < 10 ? (prices[co.ticker] ?? co.price).toFixed(2) : (prices[co.ticker] ?? co.price).toFixed(1))), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "8%",
        color: fcfColor,
        fontFamily: "'Inter Tight', 'Inter', sans-serif",
        cursor: "default"
      },
      onMouseEnter: e => setTooltip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setTooltip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setTooltip(null)
    }, fcfDisplay), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "7%",
        cursor: "default"
      },
      onMouseEnter: e => setTooltip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setTooltip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setTooltip(null)
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        ...S.pfcfBadge,
        background: ps.bg,
        color: ps.fg
      }
    }, ps.label)), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "6%",
        fontFamily: "'IBM Plex Mono', monospace",
        fontWeight: 600,
        fontVariantNumeric: "tabular-nums",
        color: "#F2EDE6",
        cursor: "default"
      },
      onMouseEnter: e => setScoreTip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setScoreTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setScoreTip(null)
    }, compositeScore(co).total.toFixed(1)), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "7%",
        cursor: "default"
      },
      onMouseEnter: e => setTorqueTip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setTorqueTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setTorqueTip(null)
    }, (() => {
      const t = torqueMap[co.ticker];
      if (!t || t === "nm") return /*#__PURE__*/React.createElement("span", {
        style: S.torqueNm
      }, "N/M");
      if (t === "high") return /*#__PURE__*/React.createElement("span", {
        style: S.torqueHigh
      }, "HIGH");
      if (t === "med") return /*#__PURE__*/React.createElement("span", {
        style: S.torqueMed
      }, "MED");
      return /*#__PURE__*/React.createElement("span", {
        style: S.torqueLow
      }, "LOW");
    })()), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "6%",
        cursor: "default"
      },
      onMouseEnter: e => setHedgeTip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setHedgeTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setHedgeTip(null)
    }, (() => {
      const h = co.hedge;
      if (!h || h.pct == null) return /*#__PURE__*/React.createElement("span", {
        style: S.torqueNm
      }, "—");
      if (h.pct >= 50) return /*#__PURE__*/React.createElement("span", {
        style: S.hedgeHigh
      }, "HIGH");
      if (h.pct >= 20) return /*#__PURE__*/React.createElement("span", {
        style: S.hedgeMed
      }, "MED");
      return /*#__PURE__*/React.createElement("span", {
        style: S.hedgeLow
      }, "LOW");
    })()), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "6%",
        cursor: "default"
      },
      onMouseEnter: e => setDebtTip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setDebtTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setDebtTip(null)
    }, (() => {
      const nd = co.netDebtM != null ? co.netDebtM : 0;
      const mcapM = co.price * co.shares;
      const ratio = mcapM > 0 ? nd / mcapM : null;
      if (nd < 0) return /*#__PURE__*/React.createElement("span", {
        style: {
          ...S.debtCash,
          background: "#A7A59F",
          border: "1px solid #A7A59F",
          color: "#0A0908",
          fontWeight: 700
        }
      }, "NONE");
      if (ratio === null) return /*#__PURE__*/React.createElement("span", {
        style: S.torqueNm
      }, "N/M");
      if (ratio >= 0.50) return /*#__PURE__*/React.createElement("span", {
        style: S.debtHigh
      }, "HIGH");
      if (ratio >= 0.25) return /*#__PURE__*/React.createElement("span", {
        style: S.debtMed
      }, "MED");
      return /*#__PURE__*/React.createElement("span", {
        style: S.debtLow
      }, "LOW");
    })()), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "7%",
        cursor: "default"
      },
      onMouseEnter: e => setGrowthTip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setGrowthTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setGrowthTip(null)
    }, (() => {
      const g = GROWTH[co.ticker];
      const ps = psGrowth(g);
      if (ps == null) return /*#__PURE__*/React.createElement("span", {
        style: S.torqueNm
      }, "—");
      const lvl = growthLevel(ps);
      if (lvl === "high") return /*#__PURE__*/React.createElement("span", {
        style: S.growthHigh
      }, "HIGH");
      if (lvl === "med") return /*#__PURE__*/React.createElement("span", {
        style: S.growthMed
      }, "MED");
      return /*#__PURE__*/React.createElement("span", {
        style: S.growthLow
      }, "LOW");
    })()), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "7%",
        cursor: "default"
      },
      onMouseEnter: e => setMgmtTip({
        co,
        x: e.clientX,
        y: e.clientY
      }),
      onMouseMove: e => setMgmtTip(t => t ? {
        ...t,
        x: e.clientX,
        y: e.clientY
      } : null),
      onMouseLeave: () => setMgmtTip(null)
    }, (() => {
      const m = MGMT[co.ticker];
      if (!m) return /*#__PURE__*/React.createElement("span", {
        style: S.torqueNm
      }, "—");
      const letter = effectiveMgmtLetter(co);
      const col2 = mgmtColor(letter);
      return /*#__PURE__*/React.createElement("span", {
        style: {
          ...S.badge,
          color: col2,
          borderColor: col2 + "44",
          background: col2 + "18",
          fontFamily: "'Inter Tight', 'Inter', sans-serif",
          fontWeight: 700,
          fontSize: 12
        }
      }, letter);
    })()), /*#__PURE__*/React.createElement("div", {
      style: {
        ...S.td,
        width: "7%",
        cursor: "default"
      }
    }, (() => {
      const ta = taData[co.ticker];
      if (!ta) {
        return /*#__PURE__*/React.createElement("span", {
          onClick: () => finnhubKey && fetchTA(co.ticker),
          style: {
            fontFamily: "'Inter Tight', 'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1,
            color: finnhubKey ? '#4466aa' : '#2A2622',
            cursor: finnhubKey ? 'pointer' : 'default',
            border: '1px solid ' + (finnhubKey ? '#4466aa44' : '#2A2622'),
            borderRadius: 3,
            padding: '2px 6px',
            background: finnhubKey ? '#4466aa11' : 'transparent'
          },
          title: finnhubKey ? 'Click to load TA' : 'Enter Finnhub API key to enable TA'
        }, finnhubKey ? 'LOAD' : '—');
      }
      if (ta === 'loading') return /*#__PURE__*/React.createElement("span", {
        style: {
          color: '#6B6560',
          fontSize: 11,
          fontFamily: "'Inter Tight', 'Inter', sans-serif"
        }
      }, "···");
      if (ta.error) return /*#__PURE__*/React.createElement("span", {
        onClick: () => fetchTA(co.ticker),
        title: 'Error: ' + ta.error + ' — click to retry',
        style: {
          fontFamily: "'Inter Tight', 'Inter', sans-serif",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1,
          color: '#aa4444',
          cursor: 'pointer',
          border: '1px solid #aa444444',
          borderRadius: 3,
          padding: '2px 6px',
          background: '#aa444411'
        }
      }, "RETRY");
      const taCol = {
        bull: '#8B9A6B',
        neut: '#8A8278',
        bear: '#A65D4E'
      }[ta.composite];
      return /*#__PURE__*/React.createElement("span", {
        style: {
          ...S.badge,
          color: taCol,
          borderColor: taCol + '44',
          background: taCol + '18',
          fontFamily: "'Inter Tight', 'Inter', sans-serif",
          fontWeight: 700,
          fontSize: 12
        },
        onMouseEnter: e => setTaTip({
          co,
          ta,
          x: e.clientX,
          y: e.clientY
        }),
        onMouseMove: e => setTaTip(t => t ? {
          ...t,
          x: e.clientX,
          y: e.clientY
        } : null),
        onMouseLeave: () => setTaTip(null)
      }, ta.composite.toUpperCase());
    })()));
  }), /*#__PURE__*/React.createElement("div", {
    style: S.disclaimer
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      letterSpacing: 1.2,
      color: "#4A453F",
      textTransform: "uppercase"
    }
  }, "Sources: Company filings · Prices: User set · Cash model (FCF labels): NI + D&A − sustaining capex (sustCapexM or min(capex,D&A); growth capex excluded)"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      marginTop: 6,
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      letterSpacing: 1.2,
      color: "#3D3832",
      textTransform: "uppercase"
    }
  }, "Not investment advice · Verify production data independently · Pre-production developers show N/M")))))) :
  /*#__PURE__*/
  /* ── HEATMAP VIEW ────────────────────────────────────────────────── */
  React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 28px 10px",
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: 2,
      color: "#6B6560",
      textTransform: "uppercase"
    }
  }, "03  Sensitivity Grid"), /*#__PURE__*/React.createElement("div", {
    className: "heatmap-wrap fade-in",
    style: S.heatmapWrap
  }, (sector === "pm" || sector === "all") && pmHeatmap && (() => {
    const pmComps = filtered.filter(c => c.commodity === "pm");
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: S.hmControls
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#7080a0",
        fontSize: 13
      }
    }, "Select company:"), /*#__PURE__*/React.createElement("select", {
      value: hmTicker,
      onChange: e => setHmTicker(e.target.value),
      style: S.select
    }, pmComps.map(c => /*#__PURE__*/React.createElement("option", {
      key: c.ticker,
      value: c.ticker
    }, c.ticker, " — ", c.name))), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#8A8278",
        fontSize: 12
      }
    }, "Price:", " ", editingPrice === hmTicker ? /*#__PURE__*/React.createElement("input", {
      autoFocus: true,
      value: tempPrice,
      onChange: e => setTempPrice(e.target.value),
      onBlur: () => commitEdit(hmTicker),
      onKeyDown: e => e.key === "Enter" && commitEdit(hmTicker),
      style: {
        ...S.priceInput,
        width: 70,
        marginLeft: 6
      }
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#C4A35A",
        cursor: "pointer",
        borderBottom: "1px dashed #6B6560",
        marginLeft: 4
      },
      onClick: () => startEdit(hmTicker, hmPriceOverride)
    }, "$", hmPriceOverride.toFixed(2)))), /*#__PURE__*/React.createElement("div", {
      style: S.hmTitle
    }, "P/FCF Sensitivity — ", hmCompany.name, " (", hmTicker, ")"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#6B6560",
        fontSize: 13,
        marginBottom: 16
      }
    }, "⊙ = current slider position \xA0|\xA0 Rows: Gold price \xA0|\xA0 Cols: Silver price"), /*#__PURE__*/React.createElement("div", {
      style: {
        overflowX: "auto"
      }
    }, /*#__PURE__*/React.createElement("table", {
      style: S.hmTable
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
      style: S.hmTh
    }, "Au ↓ / Ag →"), SILVER_TICKS.map(s => /*#__PURE__*/React.createElement("th", {
      key: s,
      style: {
        ...S.hmTh,
        color: "#9A9590"
      }
    }, "$", s)))), /*#__PURE__*/React.createElement("tbody", null, GOLD_TICKS.map((g, gi) => /*#__PURE__*/React.createElement("tr", {
      key: g
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        ...S.hmRowLabel,
        color: "#c4a85a"
      }
    }, "$", g.toLocaleString()), SILVER_TICKS.map((s, si) => {
      const ps = pfcfStyle(pmHeatmap[gi][si]);
      const isActive = gi === activeGRow && si === activeSCol;
      return /*#__PURE__*/React.createElement("td", {
        key: s,
        className: "heatmap-cell",
        style: {
          background: ps.bg,
          color: ps.fg,
          padding: "10px 14px",
          fontFamily: "'Inter Tight', 'Inter', sans-serif",
          fontSize: 13,
          textAlign: "center",
          fontWeight: isActive ? 800 : 400,
          border: isActive ? "2px solid #ffffff88" : "1px solid #2A2622",
          position: "relative",
          minWidth: 72,
          lineHeight: 1.2
        }
      }, ps.label, isActive && /*#__PURE__*/React.createElement("span", {
        style: {
          position: "absolute",
          top: 2,
          right: 3,
          fontSize: 8,
          color: "#fff8"
        }
      }, "⊙"));
    })))))));
  })(), sector !== "pm" && sector !== "all" && commodityHeatmap && (() => {
    const {
      ticks,
      comps
    } = commodityHeatmap;
    const activeTickIdx = HM_EXTRA[sector] ? nearestIdx(HM_EXTRA[sector].ticks, extraPx[HM_EXTRA[sector].key]) : sector === "copper" ? activeCuRow : sector === "uranium" ? activeURow : sector === "oil" ? activeOilRow : activeLiRow;
    const tickLabel = t => HM_EXTRA[sector] ? HM_EXTRA[sector].fmt(t) : sector === "lithium" ? formatLiPx(t) + "/t" : sector === "oil" ? "$" + t + "/bbl" : "$" + t + "/lb";
    const sectorLabel = HM_EXTRA[sector] ? HM_EXTRA[sector].label : sector === "copper" ? "Copper" : sector === "uranium" ? "Uranium (U₃O₈)" : sector === "oil" ? "Oil (WTI)" : "Lithium (LCE)";
    const visComps = comps.filter(c => !c.type.includes("developer")).slice(0, 8);
    const devComps = comps.filter(c => c.type.includes("developer"));
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: S.hmTitle
    }, "P/FCF Sensitivity — ", sectorLabel, " Price vs ", activeETF, " Companies"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#6B6560",
        fontSize: 13,
        marginBottom: 16
      }
    }, "⊙ = current slider position \xA0|\xA0 Developers excluded (no production, always N/M) \xA0|\xA0 Click company price in Table view to edit"), /*#__PURE__*/React.createElement("div", {
      style: {
        overflowX: "auto"
      }
    }, /*#__PURE__*/React.createElement("table", {
      style: {
        ...S.hmTable,
        width: "auto"
      }
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
      style: {
        ...S.hmTh,
        minWidth: 90,
        textAlign: "right"
      }
    }, "Price →"), visComps.map(c => /*#__PURE__*/React.createElement("th", {
      key: c.ticker,
      style: {
        ...S.hmTh,
        color: accentColor,
        minWidth: 80
      }
    }, c.ticker)))), /*#__PURE__*/React.createElement("tbody", null, ticks.map((tick, ti) => {
      const isActive = ti === activeTickIdx;
      // Build px bundle for this row's tick
      const rowBundle = HM_EXTRA[sector] ? {
        ...pxBundle,
        [HM_EXTRA[sector].key]: tick
      } : sector === "copper" ? {
        ...pxBundle,
        copperPx: tick
      } : sector === "uranium" ? {
        ...pxBundle,
        uraniumPx: tick
      } : sector === "oil" ? {
        ...pxBundle,
        oilPx: tick
      } : {
        ...pxBundle,
        lithiumPx: tick
      };
      return /*#__PURE__*/React.createElement("tr", {
        key: tick
      }, /*#__PURE__*/React.createElement("td", {
        style: {
          ...S.hmRowLabel,
          color: accentColor,
          fontWeight: isActive ? 800 : 400,
          border: isActive ? "2px solid #ffffff44" : "1px solid #2A2622",
          minWidth: 90
        }
      }, tickLabel(tick), isActive ? " ⊙" : ""), visComps.map(c => {
        const px = prices[c.ticker] ?? c.price;
        const fcfps = calcFCFps(c, rowBundle);
        const pfcf = fcfps > 0 ? px / fcfps : null;
        const ps = pfcfStyle(pfcf);
        return /*#__PURE__*/React.createElement("td", {
          key: c.ticker,
          className: "heatmap-cell",
          style: {
            background: ps.bg,
            color: ps.fg,
            padding: "9px 12px",
            fontFamily: "'Inter Tight', 'Inter', sans-serif",
            fontSize: 13,
            textAlign: "center",
            fontWeight: isActive ? 700 : 400,
            border: isActive ? "2px solid #ffffff33" : "1px solid #2A2622",
            minWidth: 80
          }
        }, ps.label);
      }));
    })))), devComps.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 16,
        color: "#4A453F",
        fontSize: 13,
        fontFamily: "'Inter Tight', 'Inter', sans-serif"
      }
    }, "Pre-production developers (not shown): ", devComps.map(c => c.ticker).join(", "), " — N/M at all price scenarios."));
  })(), sector === "all" && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "40px 28px",
      textAlign: "center",
      color: "#6B6560",
      fontSize: 13,
      fontFamily: "'Inter Tight', 'Inter', sans-serif"
    }
  }, "Select a commodity tab above (GDX, GDXJ, SIL, SILJ, COPX, COPJ, URNM, LITP, OIL, OILJ) to view its price-sensitivity heatmap — the grid needs one commodity's price axis and can't span every company at once."), /*#__PURE__*/React.createElement("div", {
    style: S.disclaimer
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      letterSpacing: 1.2,
      color: "#4A453F",
      textTransform: "uppercase"
    }
  }, "FCF estimates only · Not investment advice · Adjust prices via table view")))));
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────
function PriceChip({
  label,
  value,
  color,
  suffix = "/oz"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      minWidth: 90
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#6B6560577",
      fontSize: 10,
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      letterSpacing: 2
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      color,
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 20,
      fontWeight: 700
    }
  }, value));
}
function SliderCard({
  label,
  value,
  min,
  max,
  step,
  color,
  onChange,
  formatVal,
  prefix,
  suffix,
  code,
  unitGhost
}) {
  const c = color || "#C4A35A";
  const pct = Math.max(0, Math.min(100, (value - min) / (max - min) * 100));
  const raw = formatVal(value);
  const unitMatch = String(raw).match(/(\/[A-Za-z³₀-₉]+|k\/t)$/);
  const unit = unitGhost || (unitMatch ? unitMatch[1] : "");
  const main = unitMatch ? String(raw).slice(0, -unitMatch[1].length) : String(raw);
  const mainCells = main.split("");
  const tickPcts = [0, 50, 100];
  const tickVals = tickPcts.map(t => min + (max - min) * (t / 100));
  const fmtTick = v => {
    if (max >= 10000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + "k";
    if (max >= 1000) return v.toLocaleString(undefined, {
      maximumFractionDigits: 0
    });
    if (step < 1) return v.toFixed(2);
    return String(Math.round(v));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      border: "1px solid #2A2622",
      borderRadius: 10,
      padding: "14px 14px 12px",
      background: "rgba(255,255,255,0.015)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#8A8278",
      fontFamily: "'Inter Tight', 'Inter', sans-serif",
      fontSize: 10,
      letterSpacing: 2,
      fontWeight: 600,
      marginBottom: 10,
      textTransform: "uppercase"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "slider-digits",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 3,
      flexWrap: "nowrap",
      marginBottom: 14,
      whiteSpace: "nowrap",
      overflow: "hidden"
    }
  }, mainCells.map((ch, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "slider-digit",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      minWidth: ch === "," || ch === "." ? 6 : 22,
      height: 30,
      flexShrink: 0,
      padding: ch === "," || ch === "." ? "0 1px" : 0,
      border: ch === "," || ch === "." || ch === "$" ? "none" : "1px solid #3D3832",
      borderRadius: ch === "," || ch === "." || ch === "$" ? 0 : 5,
      color: ch === "$" ? "#6B6560" : "#F2EDE6",
      fontFamily: "'IBM Plex Mono', ui-monospace, monospace",
      fontSize: ch === "$" ? 12 : 18,
      fontWeight: 500,
      lineHeight: 1,
      background: ch === "," || ch === "." || ch === "$" ? "transparent" : "rgba(255,255,255,0.02)"
    }
  }, ch)), unit && /*#__PURE__*/React.createElement("span", {
    className: "slider-unit",
    style: {
      marginLeft: 6,
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: 9,
      fontWeight: 500,
      letterSpacing: 1.2,
      color: "#6B6560",
      textTransform: "uppercase",
      flexShrink: 0
    }
  }, unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 20,
      displayItems: "center",
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value)),
    className: "slider-reo",
    style: {
      background: `linear-gradient(to right, ${c}99 0%, ${c}99 ${pct}%, #2A2622 ${pct}%, #2A2622 100%)`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      marginTop: 4,
      height: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      top: 0,
      height: 1,
      background: "#2A2622"
    }
  }), tickPcts.map((t, i) => {
    const major = t === 0 || t === 50 || t === 100;
    return /*#__PURE__*/React.createElement("div", {
      key: t,
      style: {
        position: "absolute",
        left: `${t}%`,
        transform: t === 0 ? "none" : t === 100 ? "translateX(-100%)" : "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: t === 0 ? "flex-start" : t === 100 ? "flex-end" : "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1,
        height: major ? 10 : 4,
        background: major ? "#6B6560" : "#3D3832",
        marginBottom: 5
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: major ? 9 : 8,
        fontWeight: major ? 600 : 500,
        letterSpacing: 0.3,
        color: major ? "#777" : "#4A453F",
        whiteSpace: "nowrap"
      }
    }, fmtTick(tickVals[i])));
  })));
}
const styles = {
  root: {
    background: "#0A0908",
    minHeight: "100vh",
    fontFamily: "'Inter Tight', 'Inter', system-ui, sans-serif",
    color: "#8A8278",
    padding: "0 0 60px 0"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 28px 18px",
    borderBottom: "1px solid #2A2622",
    background: "#0A0908"
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 14
  },
  title: {
    fontFamily: "'Michroma', 'Space Mono', sans-serif",
    fontSize: 15,
    fontWeight: 400,
    letterSpacing: 1.5,
    lineHeight: 1.2,
    textTransform: "uppercase",
    display: "flex",
    alignItems: "center"
  },
  subtitle: {
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontSize: 10,
    color: "#8A8278",
    letterSpacing: 1.8,
    marginTop: 4,
    fontWeight: 500,
    textTransform: "uppercase"
  },
  headerRight: {
    display: "flex",
    gap: 28,
    alignItems: "center"
  },
  sliderRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 8,
    padding: "20px 28px 8px",
    borderBottom: "1px solid #2A2622"
  },
  sliderCard: {
    background: "transparent",
    border: "none",
    borderRadius: 0,
    padding: "4px 0 8px"
  },
  legend: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "10px 28px 4px",
    flexWrap: "wrap"
  },
  legendItem: {
    padding: "3px 10px",
    borderRadius: 4,
    border: "1px solid #2A2622"
  },
  tabBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 28px 0",
    borderBottom: "1px solid #2A2622"
  },
  etfTabs: {
    display: "flex",
    gap: 2,
    alignItems: "center",
    flexWrap: "wrap"
  },
  tabBtn: {
    background: "transparent",
    border: "1px solid transparent",
    padding: "6px 12px",
    cursor: "pointer",
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: 1.4,
    borderRadius: 0,
    borderBottom: "none",
    textTransform: "uppercase",
    color: "#8A8278"
  },
  tabActive: {
    background: "transparent",
    borderColor: "transparent",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#C4A35A",
    color: "#F2EDE6"
  },
  viewTabs: {
    display: "flex",
    flexShrink: 0,
    gap: 8
  },
  viewBtn: {
    background: "transparent",
    border: "none",
    color: "#8A8278",
    padding: "6px 12px",
    cursor: "pointer",
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 10,
    letterSpacing: 1.6,
    fontWeight: 600,
    whiteSpace: "nowrap",
    textTransform: "uppercase"
  },
  viewActive: {
    color: "#C4A35A",
    borderBottom: "1px solid #C4A35A"
  },
  tableWrap: {
    margin: "0 28px 0",
    border: "none",
    borderRadius: 0,
    background: "transparent"
  },
  tableHead: {
    display: "flex",
    background: "transparent",
    borderBottom: "1px solid #2A2622",
    padding: "10px 4px"
  },
  th: {
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontSize: 10,
    color: "#8A8278",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: 1.4,
    paddingRight: 8
  },
  tr: {
    display: "flex",
    padding: "12px 4px",
    borderBottom: "1px solid #2A2622",
    alignItems: "center"
  },
  td: {
    fontSize: 13,
    paddingRight: 8,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: "'Inter Tight', 'Inter', sans-serif"
  },
  badge: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    border: "1px solid",
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: 1,
    textTransform: "uppercase"
  },
  pfcfBadge: {
    display: "inline-block",
    padding: "3px 7px",
    borderRadius: 2,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontSize: 13,
    fontWeight: 600,
    minWidth: 44,
    textAlign: "center"
  },
  torqueHigh: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #4A453F",
    color: "#B87A6A"
  },
  torqueMed: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #3D3832",
    color: "#B8A06A"
  },
  torqueLow: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #2A2622",
    color: "#A39E96"
  },
  debtHigh: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #4A453F",
    color: "#B87A6A"
  },
  debtMed: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #3D3832",
    color: "#B8A06A"
  },
  debtLow: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #2A2622",
    color: "#A39E96"
  },
  debtCash: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #4A453F",
    color: "#C5C2BB"
  },
  hedgeHigh: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #4A453F",
    color: "#B87A6A"
  },
  hedgeMed: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #3D3832",
    color: "#B8A06A"
  },
  hedgeLow: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #2A2622",
    color: "#A39E96"
  },
  growthHigh: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #4A453F",
    color: "#B87A6A"
  },
  growthMed: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #3D3832",
    color: "#B8A06A"
  },
  growthLow: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: 2,
    background: "transparent",
    fontSize: 10,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    border: "1px solid #2A2622",
    color: "#A39E96"
  },
  torqueNm: {
    display: "inline-block",
    padding: "2px 9px",
    borderRadius: 2,
    border: "1px solid #2A2622",
    background: "transparent",
    color: "#4A453F",
    fontSize: 11,
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums"
  },
  priceInput: {
    background: "#2A2622",
    border: "1px solid #C4A35A88",
    color: "#C4A35A",
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontSize: 12,
    padding: "2px 6px",
    width: 60,
    borderRadius: 3,
    outline: "none"
  },
  disclaimer: {
    padding: "14px 28px",
    color: "#4A453F",
    fontSize: 9,
    fontFamily: "'IBM Plex Mono', monospace",
    borderTop: "1px solid #2A2622",
    lineHeight: 1.7,
    letterSpacing: 0.5
  },
  heatmapWrap: {
    margin: "0 28px 0",
    border: "none",
    borderRadius: 0,
    background: "transparent",
    padding: "20px 4px"
  },
  hmControls: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
    flexWrap: "wrap"
  },
  hmTitle: {
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: 1.6,
    color: "#8A8278",
    marginBottom: 6,
    textTransform: "uppercase"
  },
  hmTable: {
    borderCollapse: "collapse",
    fontSize: 13
  },
  hmTh: {
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontSize: 11,
    color: "#4A453F",
    padding: "8px 14px",
    background: "#141210",
    border: "1px solid #2A2622",
    textAlign: "center",
    minWidth: 72
  },
  hmRowLabel: {
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontVariantNumeric: "tabular-nums",
    fontSize: 11,
    padding: "10px 14px",
    background: "#141210",
    border: "1px solid #2A2622",
    textAlign: "right",
    whiteSpace: "nowrap"
  },
  select: {
    background: "#141210",
    border: "1px solid #2A2622",
    color: "#F2EDE6",
    padding: "5px 10px",
    fontFamily: "'Inter Tight', 'Inter', sans-serif",
    fontSize: 12,
    borderRadius: 4,
    outline: "none",
    cursor: "pointer",
    maxWidth: 280
  }
};
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));