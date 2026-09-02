// data-metals.js — Precious metals, copper, uranium & lithium company records
// Loaded as a classic script BEFORE app.js, so PM_COMPANIES, COPPER_COMPANIES, URANIUM_COMPANIES, LITHIUM_COMPANIES are globals available to app.js.
// Edit this file alone when updating precious metals, copper, uranium & lithium company records.

const PM_COMPANIES = [
  // ── AUG 2026 post-earnings audit (guidance/MD&A) ──────────────────────────
  // Applied material Q2'26 updates: AEM prod low-end + Hope Bay capex; Barrick TCC↑;
  // KGC costs↑ net cash $1.9B; CDE Au guide↓ + New Afton/Rainy River; AG Ag/Au guide↑ (kept mid);
  // OILSF prod+capex↑; RUBLF opex↓ capex↑; IPOOF guide+acq; HBM costs/net cash.
  // NEM/SCCO/Kinross production guidance reaffirmed vs prior model — left in place where matched.
  // Pass 2 (Aug 25): AGI prod/cost/capex cut; BTG prod narrowed; PAAS Au low-end; CVE prod↑ opex↓;
  // CNQ prod↑; TRMLF scale to 630k boe/d; HL Au corrected to guide; EXK costs to cash-cost band.
  // OILJ pass: REI oil/capex; OBE prod/opex/debt; KELTF gas↑; AAVVF to 83k boe; PED nd; ATHOF thermal↑.
  // OIL pass: BTE 71k; AETUF 412k; MTDR/PR raised; CHRD LOE; EXE/NOG/SM tweaks. CVE/CNQ/TRMLF prior.
  // LITP pass: ALB 230kt LCE + capex $500M; SQM 285kt Chile LCE; SGML costs/nd; LAR cost touch.
  // Hedge pass (OIL/OILJ): OBE/PR/SM/NOG/TRMLF/REI/AMPY books refreshed from Q2 decks; BTE remains unhedged WTI.
  // Step1 OIL BS: XOM 31.8B; CVX 28.6B; COP 15.6B; CHRD 0.89B; SM 6.25B; DVN ~9B; CNQ 10.5B; PR 2.89B; MTDR 4.19B; PRMRF/EXE/BTE/CVE/AETUF confirmed.
  // Step2 OILJ BS: ATHOF/CDDRF net cash; PEYUF 735; AAVVF 405; DALXF 217; OBE 256; IPOOF 156. Hedges already refreshed REI/AMPY/OBE.
  // Step3 PM BS: NEM -3.4B; B -1.25B; AEM -3.3B; PAAS -0.78B; EGO 0.27B; IAG net cash; HL -0.48B; CDE -0.35B; BTG ~net cash.
  // Step4 Cu BS: FCX net debt 2.1B (ex PTFI downstream); HBM net cash -80 confirmed.
  // Step5 U+Li BS: ALB net debt ~0.27B (debt 1.9 - cash 1.6); CCJ net cash confirmed; U developers mostly net cash.
  // Step6 Streamers: FNV net cash -1.0B (debt-free); WPM net debt 1.9B post Antamina stream funding.
  // Step7 sweep: TRMLF 1.09B; GPOR 0.92B; SCCO 1.30B.
  // A-Z COMPLETE. Final: WPM 1877; VET/XOM absent from model.

  // ── GDX ──────────────────────────────────────────────────────────────────
  // NEM: CAS $1,055/oz at $4,500 gold (2026 guidance); royalty sensitivity $6/$100 → 6% rate
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): netDebtM 8300→-3400, shares 1090→1067, price 130→95.75. [Q2 2026 results (period ended Jun 30 2026, reported Jul 23 2; src newmont.com]
  // ⟳ Q2-2026 refresh (Sep 2026): CAS 785→1055 (major correction — FY26 guidance $1,055/oz ±5%, AISC guide $1,680/oz for context), px 95.75→122.45. Production/capex/net debt/hedge confirmed unchanged. Ghana enacted a sliding gold-price-linked royalty (5-12%) effective Mar 2026 — no new blended rate published but trending up with gold price; royaltyRate left at 0.060 pending disclosure. [Q2 2026 (period ended Jun 30 2026), reported Jul 23 2026; src newmont.com]
  { ticker: "NEM",  name: "Newmont",               etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 5260, opCostAu: 1055, royaltyRate: 0.060,
    gaM: 400, exploM: 525, daM: 2890, taxRate: 0.32, capex: 3350, shares: 1067, price: 122.45, netDebtM: -3411, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net cash $3.4B (cash $9.0B); FY attr 5.3Moz on track; CAS $1,055/oz ±5%, AISC $1,680/oz ±5% (Q2 actuals tracking below both); unhedged; strong buybacks"} },
  // AEM: TCC $1,070/oz; AISC $1,475/oz; 2026 capex $2.4–$2.5B; royalty ~3%; majority Canadian
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): opCostAu 935→1070, netDebtM 1500→-2915, gaM 200→245, exploM 225→290, capex 2450→2595, shares 502→500, price 251.6→141.62. [Q1 2026 results (period ended Mar 31 2026, reported Apr 30 2; src agnicoeagle.com]
  // ⟳ Q2-2026 refresh (Sep 2026): px 141.62→193.46. All cost/production/capex/net-debt guidance confirmed unchanged and already correctly encoded. Hope Bay: positive investment decision announced May 19 2026 (PEA 400-435koz/yr over 11-yr life); construction advancing; no new capex revision beyond already-encoded raise. [Q2 2026 (period ended Jun 30 2026), reported ~Jul 30 2026; src sec.gov 6-K]
  { ticker: "AEM",  name: "Agnico Eagle",           etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 3350, opCostAu: 1070, royaltyRate: 0.030,
    gaM: 245, exploM: 310, daM: 1650, taxRate: 0.35, capex: 2700, shares: 507, price: 193.46, netDebtM: -3267, hedge:{pct:0, floor:0, ceil:0, note:"Q2\'26: net cash $3,267M; FY gold 3.3-3.5Moz (near low end, Barnat Pit rock movement, mining resumes Q4); TCC $1,020-1,120; AISC $1,400-1,550 (Q2 actual $1,459); capex $2.6-2.8B (Hope Bay); no gold hedges (FX/diesel input hedges only)"} },
  // B: TCC $1,400/oz; AISC $1,855; production midpoint 3,075 koz; ~3% buyback in 2025
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): netDebtM 700→-2405, capex 2400→3020, shares 1650→1675, price 50.74→36.37. [Q1 2026 Results (period ended Mar 31 2026, reported May 11 2; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): roy 0.050→0.045, G&A 200→180, exploM 350→475 (explor+project expenses incl. NA-IPO costs + Fourmile drilling ramp), D&A 2400→2050, capex 3020→4000 (FY guide cut to $3.8-4.2B on Reko Diq slowdown, still above), sh 1675→1646, px 36.37→43.10. ⚠ MAJOR: model previously assumed fully unhedged but Barrick has held ~10% gold collars since Q3 2025 — corrected. [Q2 2026 (period ended Jun 30 2026), reported Aug 10 2026; src sec.gov 6-K]
  { ticker: "B",    name: "Barrick Mining",         etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 3075, opCostAu: 1400, royaltyRate: 0.045,
    gaM: 180, exploM: 475, daM: 2050, taxRate: 0.38, capex: 4000, shares: 1646, price: 43.10, netDebtM: -1245, hedge:{pct:10, floor:3100, ceil:4310, note:"Q2'26: net cash $1,245M (cash $5.93B − debt $4.68B); FY gold 2.90-3.25Moz on track; TCC $1,330-1,470; AISC $1,760-1,950; ~10% hedged via zero-cost gold collars (25k oz/mo, Sep'25-Aug'28, 900koz total)"} },
  // FNV: Streamer — no royalties, no mining exploration
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): streamAuProd 700→540, netDebtM -300→-715, shares 190→193, price 135→213.47. [Q1 2026 Results (news release, 6-K), period ended Mar 31 202; src s201.q4cdn.com]
  // \u27f3 Q2-2026 refresh (Sep 2026): G&A 55\u219234, D&A 200\u2192324 (Cobre Panam\u00e1 restart + C\u00f4t\u00e9 Gold + Greenstone ramping), capex 50\u2192530 (H1 acquisition spend: Casa Berardi stream $100M, i-80 Gold NSR $250M, Bullabulling royalty $120M + smaller Q2 adds), px 213.47\u2192255.42. GEO guidance reaffirmed 510-570K (not raised despite "tracking to upper half" language); Cascabel royalty bought back Q1'26 ($63.8M gain). [Q2 2026 (period ended Jun 30 2026), reported Aug 11 2026; src prnewswire.com / SEC 6-K]
  { ticker: "FNV",  name: "Franco-Nevada",          etfs: ["GDX"],            commodity: "pm",
    type: "streamer_gold", streamAuProd: 540, streamCostAu: 347,
    gaM: 34, exploM: 0, daM: 324, taxRate: 0.22, capex: 530, shares: 193, price: 255.42, netDebtM: -1014, hedge:{pct:0, floor:0, ceil:0, note:"Streamer \u2014 full spot metal exposure (cost is fixed by stream, not sale price). Confirmed unhedged Q2'26; four new stream/royalty deals added in H1 (Casa Berardi, i-80 Gold, Bullabulling, Victoria Gold/Youanmi/Comet Vale)."} },
  // WPM: Streamer — Au + Ag + Pd streams; Cayman tax-efficient structure
  //      2026E: ~550K oz Au stream + 30 Moz Ag stream + ~35K Pd GEO → ~894K GEO at mid-cycle prices
  //      Stream costs fixed by contract: $450/oz Au, $5.25/oz Ag (disclosed by WPM)
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): streamAuProd 550→415, streamAgProd 30→28, streamCostAu 450→556, streamCostAg 5.25→13.53, shares 450→454, price 95→110.03, netDebtM -200→2100. [Q1 2026 results (period ended Mar 31 2026; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): streamCostAg 13.53→11.30 (Antamina's spot-linked cost mechanism dilutes blend, still up ~115% YoY), G&A 60→48, capex 80→4500 (BHP Antamina silver-stream expansion $4.3B upfront closed Apr 1 2026, attributable interest jumped 33.75%→67.5% of payable silver until 100Moz delivered — a one-time acquisition-heavy year, not a representative sustaining run-rate; + Koné $156M, Spanish Mountain $23M, Jervois $16M, Cipango $4.5M), px 110.03→158. GEO guidance confirmed unchanged. Net debt confirmed essentially unchanged, validating prior estimate. [Q2 2026 (period ended Jun 30 2026), reported Aug 6-7 2026; src sec.gov 6-K]
  { ticker: "WPM",  name: "Wheaton Precious Metals",etfs: ["GDX","SIL"],     commodity: "pm",
    type: "streamer_mixed", streamAuProd: 415, streamCostAu: 556,
    streamAgProd: 28, streamCostAg: 11.30,
    gaM: 48, exploM: 0, daM: 500, taxRate: 0.18, capex: 4500, shares: 454, price: 158, netDebtM: 1877, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: record revenue $929M; GEO 202koz (+6%); Antamina silver-stream expansion closed (attrib. interest now 67.5% of payable Ag), funded by $4.3B upfront + ongoing 20% of spot silver price; streamer low fixed cost, full spot upside; confirmed unhedged"} },
  // GFI: Ghana/S.Africa/Australia/Peru → blended ~4%
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): auProd 2200→2500, capex 900→2000, netDebtM 1000→1304, shares 900→895, price 32.5→31.99. [Q1 2026 Operational Update (quarter ended 31 Mar 2026), re; src sec.gov]
  // ⟳ H1-2026 refresh (Sep 2026): opex 1125→1180, px 31.99→45.96. AISC guidance unchanged $1,800-2,000 but H1 actual $1,893 running above midpoint. ⚠ exploM potentially jumped >100% per a low-confidence single-source estimate (likely Windfall capex-to-exploration reclassification) — NOT applied pending confirmation against full financial statements. G&A/D&A/royalty rate not disclosed in reviewed sources this pass, kept as-is. Windfall (Canada) EIA decision expected H2'26; Salares Norte (Chile) outperforming, raised to 550-600koz eq. [H1 2026 (period ended Jun 30 2026), reported Aug 25 2026; src goldfields.com]
  { ticker: "GFI",  name: "Gold Fields",            etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 2500, opCostAu: 1180, royaltyRate: 0.040,
    gaM: 100, exploM: 150, daM: 770, taxRate: 0.28, capex: 1700, shares: 895, price: 45.96, netDebtM: 437, hedge:{pct:0, floor:0, ceil:0, note:"H1'26: prod 1.267Moz (+12% YoY, on track upper end 2.4-2.6Moz); AISC guide $1,800-2,000 unchanged (H1 actual $1,893); capex $1.6-1.8B unchanged; net debt/EBITDA 0.06x; unhedged"} },
  // AU: Ghana/Tanzania/Brazil/Argentina → high royalty burden ~6%; AISC ≈ $1,750+
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): auProd 2600→2985, opCostAu 1175→1373, capex 950→1900, netDebtM 1500→-868, price 127.77→78.5. [Q1 2026 results (period ended 31 Mar 2026, released 8 May 20; src businesswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 120→180, D&A 900→1200, px 78.5→97. Production/TCC/AISC/capex guidance all reaffirmed unchanged at existing midpoints (Q2 actuals running above guidance on royalties/inflation/FX/fuel but FY guide unmoved). [Q2 2026 (period ended Jun 30 2026), reported Jul 31 2026; src sec.gov 6-K]
  { ticker: "AU",   name: "AngloGold Ashanti",      etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 2985, opCostAu: 1373, royaltyRate: 0.060,
    gaM: 180, exploM: 200, daM: 1200, taxRate: 0.35, capex: 1900, shares: 504, price: 97, netDebtM: -991, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net cash $991M; FY guidance (prod/TCC/AISC/capex) reaffirmed unchanged; Q2 TCC $1,481/oz, AISC $2,039/oz (both above guide); $2bn buyback approved; no gold hedges"} },
  // KGC: COS $1,360/oz; AISC $1,730/oz; royalty $5/$100 → 5%; ~2.0 Moz guidance; D&A $1,080M
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): shares 1210→1194, netDebtM 1100→-1447, price 36.99→23.67. [Q1 2026 results (period ended Mar 31 2026), reported Apr 30 ; src kinross.com]
  // ⟳ Q2-2026 refresh (Sep 2026): COS 1300→1360, G&A 100→135, exploM 120→185, px 23.67→29.43. Production/capex/net debt/hedge confirmed unchanged. Great Bear: AEX ~93% complete, first gold targeted late 2029. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src kinross.com]
  { ticker: "KGC",  name: "Kinross Gold",           etfs: ["GDX","GDXJ"],    commodity: "pm",
    type: "gold_miner",
    auProd: 2000, opCostAu: 1360, royaltyRate: 0.050,
    gaM: 135, exploM: 185, daM: 1080, taxRate: 0.27, capex: 1500, shares: 1194, price: 29.43, netDebtM: -1900, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net cash $1.9B (cash $2.7B); FY attr 2.0Moz AuEq ±5%; cost of sales $1,360 ±5%; AISC $1,730 ±5% (Q2 actual $1,821, elevated on waste stripping); unhedged on gold"} },
  // PAAS: 26 Moz Ag + 725 koz Au (2026 guidance); Peru/Mexico/Argentina ~5% royalty
  //       opCostAg $13/oz = gross silver cash cost (NOT net of gold credits — gold modeled separately)
  //       AISC ~$16/oz AgEq reported = net of gold credits; using gross here avoids double-counting
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): capex 532→578, netDebtM 500→-679, price 68.7→44.31. [Q1 2026 Financial Results (period ended Mar 31 2026), report; src panamericansilver.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opCostAu 1100→1585 (Q2 actual, gold AISC also running above guide at $1,984 vs $1,700-1,850), exploM 60→24, D&A 400→512 (Juanicipio/MAG acquisition assets), netCash 860→777, px 44.31→50.00. Ag/Au production and G&A confirmed unchanged. Juanicipio now a 44%-owned equity-method investment (MAG Silver deal, Sept 2025); La Colorada Skarn accelerating. [Q2 2026 (period ended Jun 30 2026), reported Aug 11-12 2026; src sec.gov 6-K]
  { ticker: "PAAS", name: "Pan American Silver",    etfs: ["GDX","GDXJ","SIL"],commodity: "pm",
    type: "silver_miner",
    agProd: 26, opCostAg: 13, auProd: 700, opCostAu: 1585, royaltyRate: 0.050,
    gaM: 100, exploM: 24, daM: 512, taxRate: 0.32, capex: 600, shares: 422, price: 50.00, netDebtM: -777, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net cash $777M (cash+inv $1.62B, debt $841M); FY Ag 25-27Moz / Au 700-750koz reaffirmed; Ag AISC guide $15.75-18.25 (Q2 actual $17.80); confirmed unhedged on precious metals since 2013"} },
  // HMY: S.Africa + PNG; high D&A (deep mining); effective royalty ~4%
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): auProd 1600→1450, opCostAu 1320→1786, netDebtM 200→-78, price 14.5→15.33. [Q3 FY2026 operational update (9 months ended 31 Mar 2026), f; src sec.gov]
  // ⟳ FY2026 refresh (Sep 2026): capex 550→1013 (Eva Copper FID + CSA — transforming into gold+copper producer), netCash -78→net debt +52, sh 622→635, px 15.33→19.23, hedge collar strikes updated (Rand-denominated, approximate USD conversion). Gold reserves +1.7% to 27.4Moz; copper reserves +71% to 4.0Mt. G&A/exploM/D&A/exact royalty rate not disclosed in press-level sources reviewed — kept as-is pending full 20-F. [FY2026 annual results (year ended Jun 30 2026), reported Aug 27 2026; src harmony.co.za / SEC 6-K]
  { ticker: "HMY",  name: "Harmony Gold",           etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 1450, opCostAu: 1826, royaltyRate: 0.040,
    gaM: 60, exploM: 50, daM: 560, taxRate: 0.32, capex: 1013, shares: 635, price: 19.23, netDebtM: 52, hedge:{pct:20, floor:3541, ceil:3995, note:"FY26 (ended Jun 30): gold 1.43Moz (guidance met 11th year); AISC US$2,195/oz; net DEBT US$52M (flipped from net cash on MAC Copper/CSA acquisition + Eva Copper capex); CSA copper FY26 18,207t at C1 $2.47/lb; rand zero-cost collars"} },
  // ── GDXJ ─────────────────────────────────────────────────────────────────
  // AGI: Canadian + Mexico; ~3% blended; 2026: 570–650 koz mid 610 koz (Island Gold ramp)
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): opCostAu 780→1070, netDebtM 400→-459.5, price 54.19→29.72. [Q1 2026 Results (period ended Mar 31 2026, reported Apr 29-3; src alamosgold.com]
  // ⟳ Q2-2026 refresh (Sep 2026): roy 0.030→0.011 (effective rate materially below prior assumption), G&A 40→44, D&A 265→200, netCash 421→437, px 29.72→34.92. Hedge fully eliminated for 2026 (8%→0%) — repurchased/retired last 35koz H2'26 tranche at $1,821/oz; only 50koz remains, maturing H1'27. Island Gold Phase 3+ Shaft on track for Q1'27 commissioning. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src sec.gov 6-K]
  { ticker: "AGI",  name: "Alamos Gold",            etfs: ["GDXJ"],           commodity: "pm",
    type: "gold_miner",
    auProd: 535, opCostAu: 1225, royaltyRate: 0.011,
    gaM: 44, exploM: 97, daM: 200, taxRate: 0.34, capex: 990, shares: 420, price: 34.92, netDebtM: -437, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash $637M, $200M drawn/$550M undrawn credit (net cash ~$437M); FY gold guide 510-560koz; TCC $1,175-1,275; AISC $1,775-1,875; capex $945-1,035M; 2026 hedges fully retired, 0% hedged"} },
  // BTG: 2026 guidance: Fekola 435k + Masbate 180k + Otjikoto 80k + Goose 200k = 895 koz
  //      Mali/Philippines/Namibia/Canada → high effective royalty 10.8% + 56% effective tax
  //      Ag ~1.5 Moz by-product (Masbate); opCostAg: 0 (absorbed in gold cost structure)
  // BTG: 2026 guidance: Fekola 435k + Masbate 180k + Otjikoto 80k + Goose 200k = 895 koz
  // BTG: B2Gold; 2026E: Fekola (Mali) ~380K + Masbate (PHL) ~155K + Goose/Back River (CAN) ramp ~165K
  //      = ~700K oz (DOWN from 895K — Otjikoto divested to AngloGold Sept 2024; Fekola grade decline)
  //      Mali/Philippines/Canada → high effective royalty 10.8% + 56% effective tax
  //      opCostAu ~$1,000/oz GROSS; Masbate Ag by-product credit absorbed in margin
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): auProd 700→895, opCostAu 1000→1218, netDebtM 400→41, price 5.4→3.89. [Q1 2026 Results (period ended Mar 31, 2026; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): roy 0.108→0.134 (price-linked sliding-scale royalties biting at $3,767-4,009 realized), G&A 88→71, D&A 403→565 (Goose commercial production raised depreciable base), capex 396→700 (H1 run-rate tracking well above stale FY guidance), px 3.89→5.30. Hedge book shrunk sharply: gold prepay now 100% complete/unwound; remaining collars only ~12% of FY26 (down from 31%), floor $2,450/ceiling $3,294 (narrower band, both moved). Fekola guidance cut on Mali permit delay; Goose guidance narrowed on Q2 crushing-circuit fire. [Q2 2026 (period ended Jun 30 2026), reported Aug 6 2026; src sec.gov 6-K]
  { ticker: "BTG",  name: "B2Gold",                 etfs: ["GDXJ"],           commodity: "pm",
    type: "gold_miner",
    auProd: 870, opCostAu: 1218, royaltyRate: 0.134,
    gaM: 71, exploM: 73, daM: 565, taxRate: 0.56, capex: 700, shares: 1340, price: 5.30, netDebtM: 169, hedge:{pct:12, floor:2450, ceil:3294, note:"Q2'26: cash $287M, total debt ~$456M (net debt ~$170M); FY gold 820-920koz; cash costs $1,155-1,280; AISC $2,370-2,550; gold prepay fully unwound, remaining collars ~12% of FY26 (final settlement Jan 2027)"} },
  // EGO: Lamaque 192.5k + Kışladağ 117.5k + Efemçukuru 75k + Olympias 75k + Skouries 80k = 540 koz
  //      opCostAu ~$1,200/oz GROSS (before ~$363/oz Cu/Pb/Zn/Ag by-product credits at Olympias/Skouries)
  //      Royalty 7% blended; 40% tax (Greece 22% + Turkey 20%)
  //      capex $850M (Skouries largely complete by 2026; down from $940M peak construction)
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): opCostAu 1200→1320, capex 850→940, shares 203→262, price 22.5→28.02, netDebtM 450→601, taxRate 0.4→0.45, daM 290→275, gaM 45→43. [Q1 2026 results (period ended Mar 31 2026, reported Apr 30 2; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 43→48, D&A 275→217, capex 940→1110 (Skouries construction capital revised up to ~$335M from $175-185M + incremental McIlvenna Bay capital not in original guidance), px 28.02→42.86. Hedge fully expired (6%→0%) — 2023-vintage gold collars matured through Dec 2025, not active in 2026 (only FX opex hedges remain, unrelated to gold price). Skouries 97% complete, first ore July 2026, commercial production targeted Q4'26. [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src sec.gov 6-K]
  { ticker: "EGO",  name: "Eldorado Gold",          etfs: ["GDXJ"],           commodity: "pm",
    type: "gold_miner",
    auProd: 540, opCostAu: 1320, royaltyRate: 0.070,
    gaM: 48, exploM: 80, daM: 217, taxRate: 0.45, capex: 1110, shares: 262, price: 42.86, netDebtM: 1195, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash $555M, debt $1.75B (net debt ~$1.2B); FY gold 495-600koz (incl McIlvenna initial); cash costs $1,220-1,420 ex growth; Skouries 97% complete, commercial production Q4'26; gold-price hedges expired, only FX opex hedges remain"} },
  // AG: Gatos acquisition Jan 2025 added ~6 Moz Ag/yr; 2026: 13.0–14.4 Moz Ag + 116–129 koz Au
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): agProd 13.7→15.05, auProd 122→131.5, capex 225→331, netDebtM 200→-687, price 17.5→16.45. [Q2 2026 Production Results & Updated FY2026 Guidance (releas; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): exploM 25→43, px 16.45→20.16. ⚠ First Majestic shifted to consolidated AgEq-basis cost reporting (blended Ag:Au at 75:1) — opCostAg/opCostAu/gaM/royaltyRate no longer have a direct source in company disclosures; kept as-is pending a derivation via AgEq-oz allocation. Production/capex/AISC confirmed at existing midpoints. [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src sec.gov 6-K]
  { ticker: "AG",   name: "First Majestic Silver",  etfs: ["GDXJ","SIL","SILJ"], commodity: "pm",
    type: "silver_miner",
    agProd: 15.05, opCostAg: 11, auProd: 131.5, opCostAu: 1100, royaltyRate: 0.065,
    gaM: 30, exploM: 43, daM: 200, taxRate: 0.30, capex: 331, shares: 493, price: 20.16, netDebtM: -762, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash $1,093M, total debt ~$331M (net cash ~$762M); Ag guide 14.6-15.5Moz, Au 128-135koz confirmed; AISC $27.69-28.77/AgEq (raised, reconfirmed); no material hedges; Jerritt Canyon restart ~$75M in capex"} },
  // CDE: Coeur Mining; Rochester NV (primary Ag) + Palmarejo MX + Wharf SD + Kensington AK
  //      2026 guidance: 18.2–21.3 Moz Ag (mid 19.75) + 290 koz Au; US royalties ~2.5%
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): auProd 290→747.5 (guidance mid post-New Gold), agProd 19.75→20.3, shares 642→1034.5, netDebtM 450→-82, capex 160→480, daM 350→750 (PPA step-up, not 1300), opCostAu→1350 / opCostAg→19 (Rainy River + Rochester blend), fixedRevM 150 (New Afton Cu ~57 Mlbs net), taxRate 0.22→0.33, gaM 60→95, exploM 40→125, price 27.15→15.24. [Q1 2026 results (period ended Mar 31 2026, reported May 2026; src coeur.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex(Ag) 19→20, opex(Au) 1350→1790 (blended CAS across 7 mines now includes Rainy River $2,700-3,000 and New Afton $1,300-1,600, which weren't in the mix at $1,350), tax 0.33→0.36, px 15.24→20.00. Production/G&A/exploM/D&A/capex/net debt/hedge all confirmed within threshold. Coeur discloses CAS only, no company-wide AISC exists to compare. New Afton Cu fixedRevM prorated for 9 months of 2026 ownership — flag for full run-rate in FY2027. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 8-K]
  { ticker: "CDE",  name: "Coeur Mining",           etfs: ["GDXJ","SIL","SILJ"], commodity: "pm",
    type: "silver_miner",
    agProd: 20.3, opCostAg: 20, auProd: 690, opCostAu: 1790, royaltyRate: 0.025,
    fixedRevM: 270,
    gaM: 95, exploM: 125, daM: 1150, taxRate: 0.36, capex: 560, shares: 1034.5, price: 20.00, netDebtM: -347, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net cash $347M (cash $1.05B − debt $705M); FY Au 630-750koz, Ag 18.68-21.93Moz, Cu 40-50Mlb; inaugural dividend + $121M buyback launched; confirmed unhedged"} },
  // HL: US operations; Pb/Zn by-product credits not modeled — costs conservatively stated
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): agProd 14→15.8, auProd 150→140, capex 190→267, netDebtM 700→-325, shares 670→680, price 22.6→15.08. [Q1 2026 results (period ended Mar 31 2026, reported May 5 ; src businesswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): exploM 30→55, D&A 300→141 (real — Casa Berardi divestiture shrank asset base), capex 267→215, px 15.08→19.5. Hedge NOT unhedged: put options floor 6.767Moz (~43% of guided production) at $50/oz strike, no cap. ⚠ MAJOR: Hecla sold Casa Berardi (primary gold mine) to Orezone Mar 25 2026 for up to $601.7M — gold is now PURELY a Greens Creek by-product, no standalone gold-mine cash cost exists; auProd/opCostAu figures coincidentally still land in the new guidance range but the underlying composition changed completely, worth a structural review. [Q2 2026 (period ended Jun 30 2026), reported Aug 4 2026; src sec.gov 10-Q]
  { ticker: "HL",   name: "Hecla Mining",           etfs: ["GDXJ","SIL","SILJ"], commodity: "pm",
    type: "silver_miner",
    agProd: 15.6, opCostAg: 8, auProd: 53, opCostAu: 1200, royaltyRate: 0.025,
    gaM: 60, exploM: 55, daM: 141, taxRate: 0.22, capex: 215, shares: 680, price: 19.5, netDebtM: -476, hedge:{pct:43, floor:50, ceil:9999999, note:"Q2'26: cash $483M, essentially debt-free (net cash ~$476M); FY Ag 15.1-16.1Moz; Casa Berardi sold Mar 2026, gold now pure Greens Creek by-product; put floor $50/oz on ~43% of silver, no cap; Senior Notes fully redeemed"} },
  // EXK: Endeavour Silver; Guanaceví + Bolañitos + El Cubo MX + Terronera (2026 ramp)
  //      2026 guidance: 46–48 koz Au (mid 47) + 7.5 Moz Ag; Mexico 6% royalty
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): agProd 7.5→8.6, capex 60→158, exploM 10→26, shares 258→296, price 12.5→8.08. [Q1 2026 results (period ended Mar 31 2026), 6-K filed May ; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 12.5→23 (actual realized cash cost 84% above guidance on royalty/duty inflation from higher silver prices), exploM 26→23, D&A 80→93, capex 158→181, px 8.08→10.24. Hedge fully settled/expired (7%→0%, final liability paid Jul 2 2026) — 100% spot from H2'26. Debt stack restructured: new $350M convertible notes (conv. price $12.46, ~28M-share dilution overhang) replaced the repaid Terronera project facility; net debt figure similar but structurally different. ⚠ MAJOR: modeled portfolio (Guanaceví+Bolañitos+El Cubo+Terronera) is stale — Bolañitos sold Jan 2026, El Cubo sold 2021; current portfolio is Guanaceví+Terronera+Kolpa (Peru, acquired May 2025, ~35% of Q2 silver, NOT modeled at all) — recommend rebuilding mine-level assumptions. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src globenewswire.com]
  { ticker: "EXK",  name: "Endeavour Silver",       etfs: ["GDXJ","SIL","SILJ"], commodity: "pm",
    type: "silver_miner",
    agProd: 8.6, opCostAg: 23, auProd: 47, opCostAu: 1300, royaltyRate: 0.060,
    gaM: 12, exploM: 23, daM: 93, taxRate: 0.30, capex: 181, shares: 296, price: 10.24, netDebtM: 5, hedge:{pct:0, floor:0, ceil:0, note:"Zero collar ounces outstanding at Jun 30 2026, final $2.3M liability paid Jul 2 2026 — fully unhedged, 100% spot from H2'26. AISC $27-28 guide vs actual H1 realized $36.96 (Terronera sustaining capex + higher cash costs)."} },
  // ── SIL / SILJ ───────────────────────────────────────────────────────────
  // SVM: China; base metals by-products not modeled; low royalties ~2%
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): agProd 6→6.95, auProd 20→9.75, capex 40→312, shares 170→221, netDebtM -200→-292, price 11→9.62. [Fiscal 2026 annual results (yr ended Mar 31 2026) + Fiscal; src silvercorpmetals.com]
  // \u27f3 FQ1 FY2027 refresh (Sep 2026): capex 312\u2192210 (old figure confirmed overstated \u2014 FY27 guidance is China ~$141M + El Domo Ecuador ~$69M), px 9.62\u219212.60. Ag/Au production confirmed at guidance midpoints. \u26a0 opCostAg NOT updated to the disclosed net-of-byproduct figure ($1.33) since base-metal credits (large, district-dependent) aren't captured elsewhere in this model \u2014 applying it would understate costs inconsistently with the model's "base metal by-products not modeled" convention; left at gross-cost estimate pending reconciliation. [Fiscal Q1 2027 (period ended Jun 30 2026), reported Aug 10 2026; src silvercorpmetals.com]
  { ticker: "SVM",  name: "Silvercorp Metals",      etfs: ["SIL","SILJ"],    commodity: "pm",
    type: "silver_miner",
    agProd: 6.95, opCostAg: 5, auProd: 9.75, opCostAu: 900, royaltyRate: 0.020,
    gaM: 15, exploM: 10, daM: 80, taxRate: 0.25, capex: 210, shares: 221, price: 12.60, netDebtM: -292, hedge:{pct:0, floor:0, ceil:0, note:"Sells silver at spot \u2014 no metal hedges. Confirmed unhedged, no forward sales/FX hedging Q1 FY27; derivatives on books = convertible notes only. AISC $18.38/oz Ag consolidated (up 36% YoY)."} },
  // USAS: Galena complex Idaho; high-cost; US royalties ~2.5%
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): agProd 3→3.4, opCostAg 22→24, exploM 5→17.5, capex 25→105, shares 274→330, price 1.5→4.06, netDebtM 50→-72. [Q1 2026 results (period ended Mar 31 2026, reported May 14 2; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): D&A 40→27, sh 330→338, netCash 80→34 (growth capex + SAF Group facility drawdown), px 4.06→5.05. Hedge fully eliminated: remaining Sprott silver delivery obligation (592koz) settled May 2026 via shares, Royal Gold obligation settled June 2026 via gold+shares — now 0% hedged, fully spot exposed. [Q2 2026 (period ended Jun 30 2026), reported Aug 14 2026; src sec.gov 6-K]
  { ticker: "USAS", name: "Americas Gold & Silver", etfs: ["SIL","SILJ"],    commodity: "pm",
    type: "silver_miner",
    agProd: 3.4, opCostAg: 24, auProd: 25, opCostAu: 1400, royaltyRate: 0.025,
    gaM: 15, exploM: 17.5, daM: 27, taxRate: 0.21, capex: 105, shares: 338, price: 5.05, netDebtM: -34, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net cash ~$34M; FY Ag 3.2-3.6 Moz reaffirmed, AISC $30-35 (running above range YTD at $36.92); CapEx $90-120M; all delivery obligations settled, fully unhedged H2'26"} },
  // GLGDF: GoGold Resources (TSX:GGD); silver + gold producer in Mexico
  //        Parral Tailings (Chihuahua): ~820K oz Ag + ~12 koz Au + ~400t Cu + ~600t Zn/yr heap leach
  //        Q1 FY2026 (Oct-Dec 2025): record revenue $31.1M; Parral FCF $18.1M; cash cost $21.45/AgEq oz
  //        opCostAg/opCostAu calibrated from Q1 actuals: total cash cost ~$39M/yr; 820K oz Ag + 12K oz Au
  //        fixedRevM:10 = Cu/Zn by-product net revenue ~$10M/yr (annualized Q1 actuals)
  //        Los Ricos South (Jalisco): $227M capex; FS NPV $862M at spot; awaiting final env. permit (Feb 2026 PR)
  //        Detailed design 55% done; underground contractor selected; long-lead orders being placed
  //        "Shovel ready" → quick construction start once permit issued; first production ~2028
  //        Net cash $245M (Dec 31 2025 confirmed); zero debt; 433.4M shares (Feb/Jan 2026 PRs)
  //        capex:20 = Parral sustaining ~$5M + LRS pre-construction engineering/long-leads ~$15M
  //        MGMT: Langille; proven team; 20% insider ownership; thesis = LRS NAV, not Parral FCF alone
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM -245→-262, price 2.17→2.15. [Q2 FY2026 results, quarter ended Mar 31 2026 (GoGold FYE S; src newsfilecorp.com]
  // ⟳ FQ3-2026 refresh (Sep 2026): ag 0.82→0.94 (5-yr quarterly high), au 12→11.3, fixedRevM (Cu/Zn by-product) 10→5 (rough estimate, low confidence), px 2.15→2.95. CONFIRMED: SEMARNAT granted final LRS permits June 8 2026, board approved construction same day, ~24-month build to first pour, fully funded ($284M cash vs $227M initial capex). opCostAg/opCostAu split, G&A, exploM, D&A, capex not disclosed below consolidated level in press releases this pass — kept as-is. [Fiscal Q3 2026 (period ended Jun 30 2026), reported Aug 13 2026; src newsfilecorp.com]
  { ticker: "GLGDF",name: "GoGold Resources",       etfs: ["SIL","SILJ"],    commodity: "pm",
    type: "silver_miner",
    agProd: 0.94, opCostAg: 30, auProd: 11.3, opCostAu: 1100, royaltyRate: 0.065,
    fixedRevM: 5, fixedCostM: 0,
    gaM: 7, exploM: 6, daM: 5, taxRate: 0.30, capex: 20, shares: 433, price: 2.95, netDebtM: -284, hedge:{pct:0, floor:0, ceil:0, note:"Q3'26 (ended Jun 30): cash $284M, debt-free; record OCF; Parral SEO prod; Los Ricos South permit CONFIRMED issued + construction decision approved Jun 8 2026, ~24-month build to first pour, fully funded; unhedged"} },
  // ISVLF: Mexico Zacualpan; ~1 Moz Ag/yr (Plomosas suspended); opCost ~$24/oz from Q1'26 opex run-rate (was $20; ~$25 AISC est.)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM -5→-49, shares 325→349.5, price 0.29→0.19. [Q1 2026 financial results (quarter ended Mar 31, 2026; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 3→5.4, exploM 2→5.4 (inflation, union wage increases, Zacualpan/Plomosas exploration), capex 8→2.8, netCash 49→52, px 0.19→0.21. ⚠ All source figures are CAD, not USD (approximate conversions used); D&A could not be reconciled against the $15M assumption from disclosed figures, kept as-is. Plomosas remains suspended since Mar 20 2026 (toll ore only, no restart date); Capire mill restart "under reassessment," resource table still references 2016 estimate. [Q2 2026 (period ended Jun 30 2026), reported Aug 20 2026; src impactsilver.com]
  { ticker: "ISVLF",name: "Impact Silver",          etfs: ["SILJ"],          commodity: "pm",
    type: "silver_miner",
    agProd: 1, opCostAg: 24, auProd: 0, opCostAu: 0, royaltyRate: 0.060,
    gaM: 5.4, exploM: 5.4, daM: 15, taxRate: 0.30, capex: 2.8, shares: 349.5, price: 0.21, netDebtM: -52, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash C$52.2M, no LT debt; Zacualpan production +47% YoY; explicitly confirmed no hedging/derivative policy; Plomosas suspended, unhedged pure silver leverage"} },
  // ASM: BC Canada + Mexico; blended ~4% royalty
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): agProd 1.5→1.1, auProd 5→6, opCostAg 14→17, gaM 5→12, shares 156→170, price 2.5→5.69, netDebtM 10→-121. [Q1 2026 results (period ended Mar 31 2026), 6-K filed/PR'd; src sec.gov]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 17→20, G&A 12→10.6, exploM 3→5.5, capex 12→23 (La Preciosa longhole sub-level cave transition, 500 tpd target H2'26), sh 170→175, px 5.69→7.47. AISC guide raised to $25-27/AgEq oz (development-ore dilution). D&A low-confidence source this pass, kept as-is. [Q2 2026 (period ended Jun 30 2026), reported Aug 12 2026; src avino.com]
  { ticker: "ASM",  name: "Avino Silver & Gold",    etfs: ["SILJ"],          commodity: "pm",
    type: "silver_miner",
    agProd: 1.1, opCostAg: 20, auProd: 6, opCostAu: 1200, royaltyRate: 0.040,
    gaM: 10.6, exploM: 5.5, daM: 20, taxRate: 0.25, capex: 23, shares: 175, price: 7.47, netDebtM: -145, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash $144M, debt-free (excl. leases); FY AgEq guide 2.4-2.7Moz; cash cost $19-21 / AISC $25-27 per AgEq oz (up on La Preciosa development-ore dilution); La Preciosa not yet commercial, transitioning to longhole sub-level caving; no hedges"} },
  // ── INTERMEDIATE GOLD MINERS (added to screen sub-15x at $5000 Au / $80 Ag) ──
  // FSM: Fortuna Mining; Séguéla CIV + Lindero ARG + Caylloma PER; sold San Jose + Yaramoko 2025
  //      2026E: 271–301 koz ongoing ops (mid ~286 koz Au); Caylloma ~0.9 Moz Ag + ~19 koz Au
  //      Séguéla: 160-170 koz Au (AISC $1,630-1,730); Lindero: 92-102 koz Au (AISC $1,520-1,655)
  //      Caylloma: 0.8-1.0 Moz Ag (AISC $31-36/oz AgEq); capex $260M total; net cash $381.5M (yr-end 2025)
  //      royalty: ~6.5% blended (CIV 5%, ARG 5%, PER 8.5% silver royalty Mexico-style); opCostAu ~$850 = cash cost
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM -380→-493, price 10.9→8.03, opCostAu 825→775, shares 306→305. [Q2 2026 production report (Jul 9 2026) + Q1 2026 results /; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): au 266→293 (Séguéla+Lindero mid), opex 775→880 (Lindero's higher cost pulls blend up), G&A 30→40, D&A 250→180, capex 260→295, sh 305→296, px 8.03→12.41. exploM genuinely ambiguous across sources this pass — kept unchanged. Diamba Sud feasibility delivered Jun 2026 (60% IRR, $1B NPV5% at $3,500/oz), H2'26 investment decision pending. [Q2 2026 (period ended Jun 30 2026), reported Aug 5-6 2026; src globenewswire.com]
  { ticker: "FSM",  name: "Fortuna Mining",          etfs: ["GDXJ"],          commodity: "pm",
    type: "silver_miner",
    agProd: 0.9, opCostAg: 14, auProd: 293, opCostAu: 880, royaltyRate: 0.065,
    gaM: 40, exploM: 30, daM: 180, taxRate: 0.35, capex: 295, shares: 296, price: 12.41, netDebtM: -435, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net cash $435M, liquidity $757M; GEO prod on track; AISC ran hot Q2 (Séguéla $1,765, Lindero $2,265), guided to ease H2; unhedged; Séguéla $109M expansion + Diamba Sud FID pending targets >500koz/yr by mid-2028"} },
  // IAG: IAMGOLD; Côté Gold ON (70%) + Essakane BFA (85%) + Westwood ON (100%)
  //      2026E: 720–820 koz attr. (mid ~770 koz); cash cost incl. royalties $1,425–1,575/oz; capex $500M total
  //      Royalty at $5000 Au ~$440/oz = 8.8%; opCostAu excl. royalties ~$1,175/oz; net debt ~$344M yr-end 2025
  //      Note: Burkina Faso security risk for Essakane (85% of FCF potential); Q4 2025 term loan fully repaid
  //      NCIB approved for up to 57M shares (~9.9% float); 591.1M shares outstanding Dec 31 2025
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): shares 591→578, netDebtM 344→105, price 15.85→14.2. [Q1 2026 Results (period ended Mar 31 2026, reported May 6 20; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): exploM 25→54 (FY26 budget ~$54M, Côté growth drilling), sh 578→571, px 14.2→19.29. Hedge is puts-only (no calls sold, unlimited upside above floor) — corrected to floor+uncapped ceiling; outstanding balance down to ~8.6% (66.5koz of 770koz) as monthly tranches expire through 2026 from original 200koz. Burkina Faso security risk ongoing (no operational disruption at Essakane, but company building supply-chain buffers). Côté M&I resources +12% to 20.3Moz. [Q2 2026 (period ended Jun 30 2026), reported Aug 6 2026; src newsfilecorp.com]
  { ticker: "IAG",  name: "IAMGOLD",                 etfs: ["GDXJ"],          commodity: "pm",
    type: "gold_miner",
    auProd: 770, opCostAu: 1175, royaltyRate: 0.088,
    gaM: 85, exploM: 54, daM: 500, taxRate: 0.30, capex: 500, shares: 571, price: 19.29, netDebtM: -52, hedge:{pct:8.6, floor:3100, ceil:9999999, note:"Q2'26: net cash $52M (ex leases); FY attr Au 720-820koz on track; AISC incl royalties $2,000-2,150 at $4,000 gold assumption; ~8.6% protected by puts (floor $3,100, no cap), declining as monthly tranches expire; strong buybacks (48% of 57M-share NCIB done)"} },
  // MUX: McEwen Inc (NYSE/TSX: MUX); Fox Complex ON + Gold Bar NV + Tartan Mine ON (acq Jan 2026)
  //      San José ARG 49% is EQUITY-ACCOUNTED → revenues/costs do NOT flow through consolidated P&L
  //      McEwen Copper 46.4% (Los Azules) is EQUITY-ACCOUNTED → also excluded from this FCF model
  //      100%-owned 2026E production: Gold Bar NV ~43K + Fox Complex ON ~35K + Tartan ~5K = ~85K GEOs
  //      Fox Complex: transitioning Froome → Stock mine (commercial prod expected mid-2026, lower royalty)
  //      Stock mine targets 60K oz/yr by 2027; step-change in Fox margin (vs Froome's high royalty)
  //      2025 guidance revised to 112–123K GEOs consolidated (incl. 49% San José); actuals report Mar 12 2026
  //      Cash cost 100% assets 2025: $2,028–$2,128/oz; AISC: $2,356–$2,456/oz
  //      2026E improvement: Stock mine lower royalty + Gold Bar extensions; ~$1,900-2,100 AISC
  //      opCostAu:1750 = direct cash before royalties; royaltyRate:0.07 = blended Fox+GoldBar+Tartan
  //      gaM:18 = corporate G&A ~$12M + residual McEwen Copper costs pre-FS capitalization
  //      daM:35 = realistic PP&E depreciation for Fox+Gold Bar+Tartan (NOT $150 — was major model error)
  //      Q3 2025: cash $51.2M, debt $130M convertible notes; net debt ~$80M
  //      capex:85 = Fox Complex Stock development + sustaining + Gold Bar sustaining + El Gallo Phase 1 engineering
  //      San José 49% equity income (NOT in model): ~$20-30M/yr at current prices; hidden earnings driver
  //      McEwen Copper Los Azules: 46.4% stake; implied $456M value ($8.43/MUX share); not in FCF model
  //      Shares: 54.5M (54,106,415 at Q3 2025 + Tartan arrangement shares + lender shares)
  //      Q4/year-end 2025 earnings call: March 12, 2026 at 3PM EDT (today)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): auProd 85→58, exploM 15→22, shares 55→59.7, price 27→17.23, netDebtM 80→74. [Q1 2026 results (period ended Mar 31 2026), reported May 7; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): au 58→53 (Gold Bar 30-33koz + Fox 20-23koz, 100%-owned only, guidance revised), opex 1750→2394 (⚠ McEwen's cash cost definition includes royalty costs, unlike this model's before-royalty convention — true figure somewhat lower but not separately disclosed), G&A 18→35 (⚠ driven largely by $10.3M H1 one-time acquisition/professional fees, may not fully recur), exploM 22→25.7, D&A 35→30, capex 85→80, sh 59.7→74.5 (was basic, corrected to diluted incl. convertible-note dilution), px 17.23→19.15. Fox Stock Mine on time/budget, mining begins Q4'26, commercial production 2027. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 10-Q]
  { ticker: "MUX",  name: "McEwen Inc",              etfs: ["GDXJ"],          commodity: "pm",
    type: "gold_miner",
    auProd: 53, opCostAu: 2394, royaltyRate: 0.070,
    gaM: 35, exploM: 25.7, daM: 30, taxRate: 0.28, capex: 80, shares: 74.5, price: 19.15, netDebtM: 51, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash $79M, debt principal $130M (net debt ~$51M); consolidated GEO guide 109-120koz incl. San José 49% (equity-accounted, not in this model); Fox Stock Mine on track for 2027 production; confirmed unhedged per 10-Q"} },
  // NESRF: Northern Star Resources (ASX:NST; OTC:NESRF); Kalgoorlie+Yandal WA + Pogo AK
  //        De Grey Mining acquisition (all-scrip ~A$5B) closed May 2025 → adds Hemi project + ~25% dilution
  //        Shares: 1,431M post-De Grey (model previously used 1,075M = pre-acquisition, major error)
  //        FY26 revised guidance (Jan 2026): 1,600-1,700 koz (down from 1,700-1,850; Dec qtr disruptions)
  //        FY26 AISC revised: A$2,600-2,800/oz; sustaining capex ~A$750M = A$450/oz
  //        opCostAu:1200 = direct cash (AISC A$2,700 minus A$450 sustaining, A$180 royalties, ~A$135 G&A+explo = A$1,935/oz × 0.63)
  //        H1 FY26 (Jul-Dec 2025): revenue A$3.41B (+19%); underlying NPAT A$760M (+49%); EBITDA A$1.9B (34%)
  //        D&A: H1 FY26 EBITDA A$1.9B - EBIT A$1.1B = A$800M × 2 annualized = A$1.4B ≈ US$900M → daM:900
  //        FY26 TOTAL capex: sustaining A$750M + growth A$2,315-2,425M = ~A$3,100M ≈ US$1,950M → capex:1950
  //        Growth capex breakdown: KCGM Mill Expansion (A$1.65-1.69B total; 86% complete Jan 2026) +
  //          Hemi Development (FID now FY27; first gold FY30; A$61M spend in FY26) + Yandal growth A$340-360M
  //        KCGM expansion: capacity 13Mtpa → 27Mtpa; KCGM production 520-550 koz FY26 → 750-800 koz FY27
  //        Net cash: A$293M at Dec 31 2025 = US$185M; total liquidity A$2.7B (A$1.5B undrawn facilities)
  //        H1 FY26 interim dividend: A$0.25/sh fully franked (A$358M), payable March 26 2026
  //        exploM:140 = A$225M FY26 exploration × 0.63 (all expensed; some may be capitalized → conservative)
  //        NESRF OTC is illiquid; recommend sourcing on ASX:NST if possible
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): auProd 1650→1543, netDebtM -185→-879, shares 1431→1429, price 18→14.2, opCostAu 1200→1355, capex 1950→2170, daM 900→980, exploM 140→158. [June 2026 quarter preliminary production update (ASX, 2 Ju; src announcements.asx.com.au]
  // ⟳ FY2026/FY27-guide refresh (Sep 2026): au 1543→1575 (FY27 guide mid), opCostAu 1355→1460 (A$2,150 actual × updated 0.68 FX, vs model's stale 0.63-0.66), G&A 90→100, D&A 980→1070, capex 2170→1865 (FY27 guide A$2.55-2.94B, down from FY26's elevated KCGM/Hemi spend), px 14.2→17.64. ⚠ MAJOR: netDebt swung from net cash -$879M to net DEBT +$333M (KCGM/Hemi capex + buybacks/dividends outpaced cash generation). ⚠ Hedge book is NOT a single strike — it's a forward-sale ladder (787,500oz total, ~24-26% of ~2yrs forward production) averaging A$3,397/oz across Dec'26-Jun'28 tranches at different prices (A$3,292-3,603); encoded here as a single average swap price. FY27 AISC guide raised sharply to A$3,050-3,450. KCGM Stage 1 tie-in Sep 2026; Hemi FID targeted late FY27. [FY26 annual results + FY27 guidance, ASX release Aug 20 2026; src nsrltd.com]
  { ticker: "NESRF",name: "Northern Star (ASX:NST)", etfs: ["GDX"],           commodity: "pm",
    type: "gold_miner",
    auProd: 1575, opCostAu: 1460, royaltyRate: 0.036,
    gaM: 100, exploM: 158, daM: 1070, taxRate: 0.30, capex: 1865, shares: 1429, price: 17.64, netDebtM: 333, hedge:{pct:25, floor:2310, ceil:2310, note:"FY26 (ended Jun 30): cash A$1.24B, borrowings A$1.40B, now net debt A$490M; FY27 guide 1.50-1.65Moz, AISC A$3,050-3,450 (raised sharply); KCGM Stage 1 tie-in Sep'26; forward-sale ladder ~25% of ~2yrs production, avg A$3,397/oz"} },
];

const COPPER_COMPANIES = [
  // ── COPX — Senior / Pure-Play Copper ─────────────────────────────────────
  // NOTE: cuProd in MILLIONS of lbs (Mlbs). FCX=4,250Mlbs≈1.93Mt; SCCO=2,100Mlbs≈954kt.
  // c1Cost = $/lb cash operating cost NET of gold/silver/moly by-product credits (fixed, price-insensitive)
  // royaltyRate = effective rate applied to COPPER revenue only (not total; by-products excluded)

  // FCX: Grasberg (Indonesia) + Americas; Au/Mo by-products credit ~$0.40-0.50/lb → net C1 $1.55
  //      capex includes Grasberg block cave sustaining + Americas brownfield; 2026 guidance 4.1-4.3B lbs
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 4250→3100, c1Cost 1.55→1.9, capex 3500→4300, daM 2800→2100, netDebtM 7000→5306, shares 1445→1443, price 68.08→62.42. [Q2 2026 results (8-K/press release, period ended Jun 30 20; src sec.gov]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 450→594, exploM 100→182, px 62.42→72.47. Production/c1Cost/D&A/capex/net debt confirmed unchanged. Grasberg Block Cave: post mud-rush remediation complete, "safe and sustainable ramp-up" at 69,000 t/d exit rate (still below pre-incident ~114,500 t/d); $699M insurance settlement gain recognized H1'26. [Q2 2026 (period ended Jun 30 2026), reported Jul 23 2026; src sec.gov 8-K]
  { ticker: "FCX",   name: "Freeport-McMoRan",    etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 3100, c1Cost: 1.9, royaltyRate: 0.030,
    gaM: 594, exploM: 182, daM: 2100, taxRate: 0.33, capex: 4300, shares: 1443, price: 72.47, netDebtM: 2100, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net debt $2.1B (ex PTFI project debt); FY Cu sales ~3.1 Blb unchanged; cash $4.1B; Grasberg ramping back up post mud-rush remediation; unhedged spot copper"} },

  // SCCO: Peru (Toquepala, Cuajone) + Mexico (Buenavista, Cananea); ultra-low-cost
  //       2026E ~950kt = 2,100 Mlbs; C1 net of Mo/Ag ~$0.90/lb; Peru royalty system ~5% of revenue equiv.
  //       D&A $1,200M (large mine base); capex $1,200M (Buenavista expansion + Peru sustaining)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 2100→2022, c1Cost 0.9→0.05 (H1'26 actual net-of-byproducts ~−$0.03/lb; by-product boom), capex 1200→1700, netDebtM 5000→2330, shares 773→834.3, price 115→188.01. [Q2 2026 results (three & six months ended June 30, 2026), ; src minichart.com.sg]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 180→142, exploM 40→51, D&A 1200→903, px 188.01→201.61. Production/c1Cost/royalty/capex/net debt confirmed within threshold. c1Cost $0.05/lb reconfirmed genuine (not stale) — Ag +118%/Mo +43% by-product credits totaling ~$1.1B H1. Tia Maria confirmed 42% complete, $1.8B total cost via dedicated $1.25B bond. [Q2 2026 (period ended Jun 30 2026), reported Jul 21-31 2026; src sec.gov 10-Q]
  { ticker: "SCCO",  name: "Southern Copper",     etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 2022, c1Cost: 0.05, royaltyRate: 0.050,
    gaM: 142, exploM: 51, daM: 903, taxRate: 0.33, capex: 1700, shares: 834.3, price: 201.61, netDebtM: 1295, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: FY Cu expected 917kt (~2,022 Mlb); Tia Maria 42% complete ($1.8B total cost); unhedged LME/COMEX; strong by-product credits (Ag +118%/Mo +43% YoY)"} },

  // LUNMF: Candelaria + Caserones (Chile) + Chapada (Brazil) + Josemaria (development)
  //        2026E ~330kt = 730 Mlbs; C1 ~$1.80/lb blended; Josemaria capex in sustaining+growth
  //        D&A $600M; capex $600M (includes Josemaria early works + mine sustaining)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 730→711, c1Cost 1.8→2, capex 600→995, shares 740→856, netDebtM 1500→-249, price 14→26.04. [Q1 2026 Results & MD&A (period ended Mar 31 2026, reported; src lundinmining.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 80→63, exploM 30→53 (FY26 guide $53M), D&A 600→538, capex 995→1030 (Chapada/Saúva ball mill add), px 26.04→25.64. ⚠ Hedge status ambiguous — MD&A mentions "commodity option contracts" (collar, maturing 2026) alongside FX options, but doesn't specify if these are copper or input-cost hedges; left at 0% pending Note 17 verification. Vicuña/Josemaria: RIGI PEELP status granted, San Juan agreement secured (3% gross-revenue royalty cap), Stage 1 sanctioning targeted end-2026, Stage 1 capex $7.1B (100% basis). [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src lundinmining.com]
  { ticker: "LUNMF", name: "Lundin Mining",       etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 711, c1Cost: 2, royaltyRate: 0.025,
    gaM: 63, exploM: 53, daM: 538, taxRate: 0.30, capex: 1030, shares: 856, price: 25.64, netDebtM: -79, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net cash $79M; FY Cu 310-335kt on track; C1 $1.90-2.10; FCF strong; copper price hedge status unclear (see comment) — treated as unhedged pending verification"} },

  // ANTOY: Los Pelambres (60%) + Centinela (100%) + Antucoya (100%) + Zaldívar (50%)
  //        2026E ~680kt = 1,460 Mlbs; C1 net of Mo/Au credits ~$1.85/lb; Chilean royalty ~4%
  //        D&A $1,300M; capex $2,200M (Centinela 2nd concentrator expansion — $4B+ project)
  //        ANTOY OTC = 1 ordinary ANTO share; ~985M shares; LSE ~£36 (Jul'26) ≈ $47–51 USD
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): c1Cost 1.85→1.25, netDebtM -1000→2750, capex 2200→3400, price 20→51, cuProd 1460→1488. [Q2 2026 Production Report; src antofagasta.co.uk]
  // ⟳ H1-2026 refresh (Sep 2026): G&A 100→116, exploM 40→47. Production/c1Cost/capex/net debt/shares/hedge all confirmed unchanged. D&A NOT updated — H1 actual annualizes to ~1467 but is distorted by a depreciation-deferred-into-inventory timing effect, not a true run-rate signal; kept at 1300. Royalty rate mapping flagged: Chile's progressive 8-26%+1% ad-valorem structure doesn't cleanly reduce to a flat %, effective impact rose to 11.5% of pre-tax profit (from 8.4%). Centinela 2nd Concentrator on track for 2027 completion. [H1 2026 (period ended Jun 30 2026), reported Aug 13 2026; src antofagasta.co.uk]
  { ticker: "ANTOY", name: "Antofagasta",         etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 1411, c1Cost: 1.25, royaltyRate: 0.040,
    gaM: 116, exploM: 47, daM: 1300, taxRate: 0.32, capex: 3400, shares: 985, price: 51, netDebtM: 3966, hedge:{pct:0, floor:0, ceil:0, note:"H1'26: net debt $3.97B; FY Cu guide 625-655kt (~1,411 Mlb) unchanged; net C1 $1.15-1.35/lb unchanged; capex $3.4B unchanged (excl. separate $0.9B Zaldívar water pipeline); confirmed no Cu price hedges"} },

  // KGHPF: KGHM Polska — deep underground Poland + Sierra Gorda 55% Chile; ~315-340kt = 700Mlbs
  //        High-cost underground; C1 net of Ag by-product (~30Moz/yr) ~$2.80/lb
  //        Ajax mine (BC) sold 2024; capex reduced to $750M; shares ~200M on WSE
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 700→1610 (2026 budget ~737kt attrib ≈1,624 Mlbs), c1Cost 2.8→1.9, capex 750→1150, netDebtM 3000→1350, price 25→80. [KGHM Group Q1 2026 results (period ended 31 Mar 2026; src kghm.com]
  // ⟳ H1-2026 refresh (Sep 2026): c1 1.9→2.11 (matches H1 actual), px 80→93 (WSE-derived; OTC KGHPF quote unreliable/illiquid). ⚠ netDebtM and exact hedge strikes could not be confirmed from primary filing this pass (financial-statement notes not text-extractable) — left unchanged pending direct verification; net debt/EBITDA held at 0.4x per mgmt is consistent with existing figure. Hedge structure confirmed as "seagull options" (purchased puts + sold calls) — H1 mark-to-market reduced revenue by ~$254M as spot copper (~$6.04/lb) ran far above the $5.42 ceiling, capping upside materially. [H1 2026 (period ended Jun 30 2026), reported Aug 19 2026; src kghm.com]
  { ticker: "KGHPF", name: "KGHM Polska",         etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 1610, c1Cost: 2.11, royaltyRate: 0.040,
    gaM: 200, exploM: 30, daM: 600, taxRate: 0.25, capex: 1150, shares: 200, price: 93, netDebtM: 1200, hedge:{pct:13, floor:4.46, ceil:5.42, note:"H1'26: payable Cu 351kt (+2%); C1 $2.11/lb; net debt/EBITDA held at 0.4x; seagull-option hedges capping significant upside vs spot ~$6.04/lb; ~13% Cu hedged"} },

  // IVPAF: Ivanhoe Mines — Kamoa-Kakula 39.6% (DRC) + Platreef Phase 1 + Kipushi Zn
  //        2026E KK 100% guidance 837-926 Mlbs; attrib 39.6% = ~768 Mlbs (mid 881Mlbs × 39.6%)
  //        C1 $2.35/lb (gross; higher than prior net-of-credits; Phase 3 ramp costs)
  //        Capex $1,250M (KK Phase 3 sustaining + Platreef Phase 2 + Kipushi sustaining)
  //        DRC royalty 3.5%; taxRate 38%; D&A $600M (larger attributable asset base)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 768→271, c1Cost 2.35→2.8, shares 1385→1429, price 17→7.53. [Q1 2026 Financial Results (released May 6, 2026) + Q2 2026; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 100→70, capex 1250→1675 (old figure was KK-only; total now incl. Platreef $350-380M + Kipushi $60M), netDebt 1000→1474 (KK Phase 3/smelter capex outspend — IVN's own reported pro-rata net debt metric), px 7.53→8.18. Platreef Shaft #3 commissioned Jun 2026, commercial production now targeted Q4'26 (de-risking milestone). Kipushi record zinc output 70,177t, FY26 guide 240-290kt (separate zinc hedges, unrelated to copper). [Q2 2026 (period ended Jun 30 2026), reported Jul 29-30 2026; src ivanhoemines.com]
  { ticker: "IVPAF", name: "Ivanhoe Mines",       etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 271, c1Cost: 2.8, royaltyRate: 0.035,
    gaM: 70, exploM: 130, daM: 600, taxRate: 0.38, capex: 1675, shares: 1429, price: 8.18, netDebtM: 1474, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash $635M; Kamoa-Kakula Cu guidance tightened 290-310kt (100% basis); H2 ramp expected; unhedged LME copper; sulphuric acid credits strong; Platreef Shaft #3 commissioned, production targeted Q4'26"} },

  // HBM: Constancia (Peru) primary + Manitoba (Cu/Zn) + CopperWorld AZ (development)
  //      2026E Cu 242-304 Mlbs (mid ~273 Mlbs); Constancia driving bulk of production
  //      capex $350M (CopperWorld Phase 1 partially deferred; Constancia sustaining ~$200M)
  //      C1 ~$1.20/lb net of Zn/Mo credits (mid-cycle; was briefly negative on by-product spike); Peru royalty ~2%; taxRate 28%
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 261→444, netDebtM 600→6, price 28.33→22.63, c1Cost 1.5→-0.2, capex 350→575. [Q1 2026 results (period ended Mar 31 2026, released May 1 ; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 60→108.6 (non-cash share-based comp revaluation from higher share price), exploM 25→70.8 (Snow Lake drill program — old figure may have mapped to capitalized-exploration capex sub-line rather than P&L expense), D&A 300→377, capex 575→765 (CopperWorld growth capital + capitalized exploration), px 22.63→27.02. Hedge confirmed essentially unchanged (blended floor/ceiling recompute lands almost exactly on prior values) — now split as forward sales + zero-cost collar, BC/Copper Mountain only (~7% of total Cu production). CopperWorld DFS 95% complete, sanctioning decision on track late 2026; Mitsubishi JV $420M funding received Jan 2026. [Q2 2026 (period ended Jun 30 2026), reported Jul 28-29 2026; src hudbayminerals.com]
  { ticker: "HBM",   name: "Hudbay Minerals",     etfs: ["COPX","COPJ"], commodity: "copper",
    type: "copper_miner",
    cuProd: 274, c1Cost: -0.35, royaltyRate: 0.020,
    gaM: 108.6, exploM: 70.8, daM: 377, taxRate: 0.28, capex: 765, shares: 444, price: 27.02, netDebtM: -80, hedge:{pct:7, floor:5.85, ceil:6.25, note:"Q2'26: net cash $80.5M; FY Cu 110-138kt reaffirmed; cash cost $(0.45)-$(0.25)/lb; strong gold by-product; ~7% Cu hedged (forward sales + zero-cost collar, BC only, Jul'26-Apr'27)"} },

  // ── COPJ — Junior / Developer Copper ─────────────────────────────────────
  // ERO: Vale do Curaçá (Brazil) + Tucumã (commissioned 2025) → 2026E ~160 Mlbs (mid of 148-171 guidance)
  //      C1 ~$2.25/lb blended (Tucumã higher-cost during ramp; VdC mature low-cost)
  //      D&A $220M (Tucumã $800M+ capex amortizing); sustaining capex ~$130M
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 77→104, price 34.18→24.13, netDebtM 500→491, capex 130→298. [Ero Copper Q1 2026 Operating & Financial Results (period e; src globenewswire.com]
  // \u27f3 Q2-2026 refresh (Sep 2026): px 24.13\u219234.82. Production/c1Cost/royalty/capex/net debt confirmed within threshold. G&A/exploM/D&A could not be cleanly re-derived to annualized figures from disclosed segment data this pass \u2014 kept as-is pending direct MD&A access. Tucum\u00e3 declared commercial production Jul 2025, throughput +27% QoQ; new technical report/reserve update planned "this year," not yet published. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 6-K]
  { ticker: "ERO",   name: "Ero Copper",           etfs: ["COPJ"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 160, c1Cost: 2.25, royaltyRate: 0.020,
    gaM: 30, exploM: 15, daM: 220, taxRate: 0.34, capex: 298, shares: 104, price: 34.82, netDebtM: 453, hedge:{pct:0, floor:0, ceil:0, note:"Sells copper at spot \u2014 confirmed no copper price hedges for 2026 (2023 collar expired). Only hedges are BRL FX collars (~70% of opex+capex, floor 5.54) and gold byproduct hedges (2026 strikes unconfirmed this pass) \u2014 neither locks copper price"} },

  // TGB: Gibraltar 75% (BC, ~110 Mlbs) + Florence Copper SX-EW (AZ, ~50 Mlbs ramp 2026) = ~160 Mlbs
  //      Blended C1: Gibraltar ~$2.20/lb + Florence ~$1.11/lb → blended ~$1.85/lb
  //      Florence capex largely sunk; sustaining capex ~$80M; D&A includes Florence amortization
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 160→145, c1Cost 1.85→2.3, shares 302→366, netDebtM 400→426, price 8.88→6.84. [Q2 2026 production update (Jul 14, 2026) + Q1 2026 financi; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): company legally renamed Trekor Metals Ltd (Jun 25 2026, tickers unchanged). c1 2.3→2.75 (blended, Florence still elevated at $4.72/lb during ramp), G&A 25→17, exploM 5→3, D&A 100→150, sh 366→374, px 6.84→8.62. ⚠ capex not disclosed as single FY figure but H1 run-rate implies well above $80M guide (Gibraltar sustaining ~$96M annualized + Florence wellfield ~$106M annualized) — updated to a conservative ~$150M pending MD&A verification. Hedge coverage dropped sharply (54%→~18%): Q3'26 two-tier collars floor $4.75/ceiling $7.50-8.50, Q4'26+ shifts to put-only floor $4.75 with NO cap (uncapped upside) — encoded here as the Q3 collar, most representative single band. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 6-K]
  { ticker: "TGB",   name: "Taseko Mines",         etfs: ["COPJ"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 145, c1Cost: 2.75, royaltyRate: 0.025,
    gaM: 17, exploM: 3, daM: 150, taxRate: 0.27, capex: 150, shares: 374, price: 8.62, netDebtM: 579, hedge:{pct:18, floor:4.75, ceil:8.00, note:"Q2'26: Gibraltar 30.3 Mlb C1 $2.41; Florence ramp 5.2 Mlb, wellfield expansion for H2; net debt ~$580M; hedge coverage down to ~18%, shifting to uncapped puts (floor $4.75, no ceiling) from Q4'26"} },

  // IE: Ivanhoe Electric; Santa Cruz AZ copper deposit — exploration/pre-dev
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 105→158, price 17.19→8.65, netDebtM -100→-255, gaM 25→40, exploM 40→90. [Q1 2026 10-Q (period ended Mar 31, 2026; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 40→36, netCash 250→220, px 8.65→10.03. EXIM LOI increased $825M→up to $1.1B via Preliminary Project Letter (Aug 24 2026, preliminary due diligence complete) — still NOT a binding commitment, final Board vote not expected until spring 2027. Permitting still an ongoing workstream, no new approvals this pass; PFS update (incorporating a newly-contracted Robbins TBM, commissioning targeted Jul 2027) expected to complete Sep 2026 — imminent catalyst. Typhoon subsidiary signed a definitive Chile exploration collaboration with SQM (Jan 2026, 2,002 km², SQM funds ≥$9M over 3 yrs). No new offtake agreement. [Q2 2026 (period ended Jun 30 2026), reported Aug 7 2026; src sec.gov 10-Q]
  { ticker: "IE",    name: "Ivanhoe Electric",     etfs: ["COPJ"],   commodity: "copper",
    type: "copper_developer",
    cuProd: 0, c1Cost: 0, royaltyRate: 0,
    gaM: 36, exploM: 90, daM: 5, taxRate: 0.21, capex: 80, shares: 158, price: 10.03, netDebtM: -220, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash $257M; undrawn $200M Santa Cruz bridge; pre-production developer; EXIM LOI raised to up to $1.1B (not yet binding, Board vote spring 2027); PFS update expected Sep 2026"} },

  // SLSSF: Solaris Resources; Warintza Cu-Mo porphyry (Ecuador) — development stage
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 129→167, netDebtM -30→-13, exploM 20→4, price 14.7→7.63. [Q1 2026 interim results (period ended March 31, 2026) — 6-; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 15→12.1, netCash 50→54, px 7.63→8.25. ⚠ GOING CONCERN qualification in filing tied to Royal Gold Tranche 3 ($50M, pending security-filing perfection) — Tranche 1 ($100M) closed May'25, Tranche 2 ($50M) closed Apr'26 on EIA technical approval; RGLD terms: 20oz gold/Mlb Cu recovered (20% of spot until 90koz delivered, then 60%) + 0.30% NSR rising to 0.60% cap. EIA received technical approval Apr 9 2026 (key de-risk); FPIC indigenous consultation + Mining Exploitation Agreements remain, targeting fully permitted end of 2026. PFS (Nov 2025): maiden reserve, $4.6B NPV; Feasibility Study in progress (Ausenco/Knight Piésold/AMC), expected H2'26. Jan 2026: major district expansion discovery, anomalies sampling up to 8% Cu. [Q2 2026 (period ended Jun 30 2026), reported Aug 2026; src stocktitan.net / SEC 6-K]
  { ticker: "SLSSF", name: "Solaris Resources",    etfs: ["COPJ"],   commodity: "copper",
    type: "copper_developer",
    cuProd: 0, c1Cost: 0, royaltyRate: 0,
    gaM: 12.1, exploM: 4, daM: 2, taxRate: 0.25, capex: 30, shares: 167, price: 8.25, netDebtM: -54, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash $54M; Warintza developer; Royal Gold funding package (Tranche 3 pending, going-concern flag); EIA technical approval received, fully permitted targeted end of 2026; FS due H2'26"} },


  // ⚠ CORRECTION: project is Valeriano Copper-Gold porphyry, Region III Atacama, CHILE — not "Cosa Cu-Mo (Turkey)" as previously described. Real OTC ticker is ATXRF, not ATXDF (kept ticker key as-is to avoid breaking references; company also uplisted TSXV→TSX as "ATX" Apr 27 2026). No BHP stake found; top holders are Agnico Eagle and Pierre Lassonde. Leadership churn: CEO left Feb 2026, CFO left Aug 2026, both interim.
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 12→8, exploM 5→53.5 (>10x — fully-funded Phase VI multi-rig drill campaign, 28,436m, strong intercepts incl. 887m@1.06% CuEq), capex 2→0.5, px 1.64→1.77. DIA environmental permit submitted Apr 2026 (signals ~$140M future investment, 2028+); next resource update not until late 2027; NSR trimmed 2.5%→2.3%; C$78.7M raised via warrant/option exercises funding spend; fully-diluted shares now 420.6M (basic 376M unchanged). [Q2 2026 (period ended Jun 30 2026), reported Aug 13 2026; src atexresources.com]
  { ticker: "ATXDF", name: "Atex Resources",       etfs: ["COPJ"],   commodity: "copper",
    type: "copper_developer",
    cuProd: 0, c1Cost: 0, royaltyRate: 0,
    gaM: 8, exploM: 53.5, daM: 1, taxRate: 0.20, capex: 0.5, shares: 376, price: 1.77, netDebtM: -99, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash C$137.8M working capital (~US$99M), essentially debt-free; pre-production copper-gold developer (Valeriano, Chile); aggressive drill campaign fully funded"} },
];

const URANIUM_COMPANIES = [
  // CCJ: McArthur River 70% + Cigar Lake 50% + Inkai 60%; own production ~23 Mlbs
  //      Total LT contract deliveries ~34 Mlbs; ~11 Mlbs purchased on spot/short-term ~$68/lb
  //      Blended uOpCost: (23×$27 + 11×$68) / 34 = ~$36/lb
  //      fixedRevM = 49% Westinghouse nuclear services net contribution
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): uProd 34→30.5, netDebtM 300→-100, shares 394→437, price 118.4→87.69. [Q1 2026 results (period ended Mar 31 2026), reported May 4; src businesswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 36→50 (blended produced+purchased cash+non-cash cost, H1 actual), roy 0.020→0.07 (implied from disclosed $ royalties/segment revenue, well above old assumption), G&A 80→252 (FY26 "direct administration" guidance), exploM 20→32.5 (FY26 guidance; a NEW separate R&D line of $50-55M is also now guided and not yet folded into any field — flag for modeler), D&A 250→278, netCash 100→116, px 87.69→96.26. ⚠ Hedge floor/ceiling ($55/$70) remain unverified model assumptions — Cameco does not disclose exact contract price levels; a separate FX hedge exists ($1.4B for 2026 at avg 1.37 USDCAD, unrelated to uranium price). Cameco+Orano closed TEPCO's Cigar Lake stake purchase Jul 2026, raising ownership 50%→57.4% (FY26 production guidance unchanged for now). Westinghouse fixedRevM/fixedCostM not reconciled to new $370-430M adj. EBITDA guidance (49% share) — format mismatch, left unchanged. [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src cameco.com / SEC 6-K]
  { ticker: "CCJ",   name: "Cameco",               etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 30.5, uOpCost: 50, royaltyRate: 0.07,
    fixedRevM: 600, fixedCostM: 400,
    gaM: 252, exploM: 32.5, daM: 278, taxRate: 0.25, capex: 500, shares: 437, price: 96.26, netDebtM: -116, hedge:{pct:100, floor:55, ceil:70, note:"Q2'26: cash $1.1B, debt $1.0B (net cash ~$116M); own U prod 19.5-21.5 Mlb unchanged; sales 29-32 Mlb under LT contracts; Cigar Lake ownership raised to 57.4% (TEPCO stake purchase); floor/ceiling unverified — not company-disclosed"} },

  // UEC: Texas ISR operations (Palangana, Burke Hollow) + Wyoming Reno Creek
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 263→494.87, netDebtM -100→-488, uOpCost 20→33. [Fiscal Q3 2026 results (quarter ended Apr 30, 2026; src prnewswire.com]
  // ⟳ FQ3-2026 refresh (Sep 2026): opex 33→47 (cash cost, ramp-up quarter — Burke Hollow only began production Apr 8 2026, per-unit costs still distorted by fixed-cost absorption over tiny volume), G&A 20→33.4, exploM 10→20.89, D&A 30→7 (real, early-stage small asset base), capex 50→90 (ambiguous definition — total mineral property spend incl. development/exploration/extraction-readiness, annualized), px 15.25→13.62. uProd kept at forward guidance basis (3 Mlbs) rather than the distorted single-quarter ramp-up annualization. [Fiscal Q3 2026 (period ended Apr 30 2026), reported Jun 9 2026; src sec.gov 10-Q]
  { ticker: "UEC",   name: "Uranium Energy Corp",  etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 3, uOpCost: 47, royaltyRate: 0.025,
    gaM: 33.4, exploM: 20.89, daM: 7, taxRate: 0.21, capex: 90, shares: 494.87, price: 13.62, netDebtM: -488, hedge:{pct:0, floor:0, ceil:0, note:"FQ3'26: cash $488M no debt, $794M total liquid assets; ISR production ramping (Burke Hollow began production Apr 2026); 100% unhedged; inventory held"} },

  // UUUU: White Mesa mill UT + Pinyon Plain AZ; also growing rare earth processing
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 94→250, price 21.32→11.32, netDebtM -100→-910. [Q1-2026 results (period ended Mar 31 2026, reported May 6 ; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 28→23, G&A 15→59, exploM 8→34, D&A 20→6, capex 30→48, px 11.32→14.22. netDebtM corrected from working-capital basis (-900) to TRUE net debt (~-270: cash+securities $961.6M less $700M convert principal) — old figure overstated net cash by including non-debt current assets. ⚠ Hedge book was NOT supported by the filing — no price floor/ceiling collar exists; corrected to actual structure: 6 long-term utility contracts, volume-based delivery (remainder-2026 base 240k lbs of ~1.5-2.0Mlb guide, scaling to 890k lbs/yr in 2027-28), wtd-avg realized $67.27/lb on LT contract sales. VAC acquisition (~$1.9B) and ASM acquisition (expected close end Aug 2026) advancing; REE segment still pre-revenue, Phase 1 heavy-REE circuit ($104M, mostly grant/loan funded) under construction. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 10-Q]
  { ticker: "UUUU",  name: "Energy Fuels",         etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 2, uOpCost: 23, royaltyRate: 0.020,
    gaM: 59, exploM: 34, daM: 6, taxRate: 0.21, capex: 48, shares: 250, price: 14.22, netDebtM: -270, hedge:{pct:14, floor:67.27, ceil:67.27, note:"Q2'26: net cash ~$270M (cash+securities $961.6M less $700M convert); finished U 1.7 Mlb H1 (guide 1.5-2.5); ~12-16% under LT utility volume contracts (not a price collar), wtd-avg $67.27/lb; rare earths pre-revenue, advancing"} },

  // NXE: Arrow deposit (Athabasca Basin SK) — potential ~30 Mlbs/yr when in production
  //       FID approaching; will be world's largest primary uranium mine
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 370→661, netDebtM -200→-222. [Q1 2026 MD&A & financials, period ended Mar 31 2026, filed; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): sh 661→709 (diluted incl. 2023 debentures), px 12.78→9.93 (-22%, real decline). Rook I: earthworks/shaft/mill pads/diffuser road underway, airstrip targeted year-end 2026, shaft development starts 2027, first production ~2030; C$2.2B capex reaffirmed on-budget, "heavy spending doesn't start until Feb/Mar 2027." ⚠ NexGen plans to raise ~$1B over 9 months via utility prepayments/debt/equity — active financing/dilution risk not yet reflected; in talks with BHP (no deal signed). G&A/exploM/capex not pinned to hard numbers this pass, kept as-is. Investor Day held today (Sep 1 2026), content not yet propagated to sources — recheck within 24-48h. [Q2 2026 (period ended Jun 30 2026), reported Aug 4 2026; src stocktitan.net]
  { ticker: "NXE",   name: "NexGen Energy",        etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_developer",
    uProd: 0, uOpCost: 0, royaltyRate: 0,
    gaM: 20, exploM: 15, daM: 5, taxRate: 0.27, capex: 100, shares: 709, price: 9.93, netDebtM: -358, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash C$756M + STI C$214M; Rook I construction underway since Jun 2026; pre-production, first production ~2030; convert debentures; ~$1B financing plan pending (utility prepayments/debt/equity)"} },

  // DNN: Wheeler River Phoenix in-situ + Athabasca Basin portfolio
  //       Pre-production; also holds ~10% McClean Lake mill processing
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 940→904, netDebtM -100→60, price 4.18→2.94. [Q1 2026 results (quarter ended Mar 31, 2026), reported May; src denisonmines.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 10→25 (CAD), exploM 8→20 (CAD), capex 20→250 (CAD, rough mid-construction estimate — post-FID Phoenix capital raised to C$600M total, Jan 2026, no single-year guidance disclosed), px 2.94→3.67. ⚠ netDebt sign flip: was net cash -300, now roughly breakeven/slight net debt (+25 CAD) after $345M convertible notes (Aug 2025) — cash C$465M vs C$490M settlement value of converts. Phoenix: FID declared Q1'26, all major permits in hand (incl. federal EA Feb 2026), >20% of site civil work complete, concrete pours for process plant on track Aug 2026, updated post-FID NPV8% C$1.57B/IRR 73%. Physical uranium sales program continues funding build (950k lbs + 145.9k lbs concentrate held, committed forward sales 600k lbs Q3'26-Q2'27). [Q2 2026 (period ended Jun 30 2026), reported Aug 12 2026; src sec.gov 6-K]
  { ticker: "DNN",   name: "Denison Mines",        etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_developer",
    uProd: 0, uOpCost: 0, royaltyRate: 0,
    gaM: 25, exploM: 20, daM: 5, taxRate: 0.27, capex: 250, shares: 905, price: 3.67, netDebtM: 25, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash C$465M; Phoenix ISR construction underway (FID declared, permits complete); physical U sales program funding build; pre-production"} },

  // URPTF: Small Canadian uranium company (TSX:U)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): price 20.31→2.93, shares 30→146.48, netDebtM 100→-124. [Uranium Royalty Corp — Q3 FY2026 interim results (period e; src stocktitan.net]
  // ⚠ MAJOR TRANSFORMATION — needs a full rebuild, not a parameter patch: company completed a ~$1.14B "Sweetwater" combination (closed Jul 27 2026) adding trona/land royalties in WY/UT/CO, redomiciled to Delaware, uplisted to Nasdaq as UROY (legacy OTC:URPTF no longer applicable). Swung from a small debt-free uranium-royalty microcap to a larger, debt-laden diversified royalty company: $688.8M Sweetwater Senior Secured Notes + $40M revolver draw ≈$729M gross debt (exact net figure undisclosed this pass — full financial statements were 403-blocked). uProd/uOpCost/royaltyRate no longer describe the combined entity's structure. Applied only the hard, verified facts (shares, price) below; recommend a structural rebuild once Q1 FY2027 (Jul 31 2026) financials are filed.
  // ⟳ FY2026 refresh (Sep 2026): sh 146.48→381 (post-Sweetwater share issuance, 223.25M new shares), px 2.93→4.14. netDebtM, uProd, uOpCost, royaltyRate left unchanged pending structural rebuild — see comment above. [FY2026 10-K (period ended Apr 30 2026) + Sweetwater closing, reported Jul 27-28 2026; src prnewswire.com / SEC 10-K]
  { ticker: "URPTF", name: "Uranium Royalties",    etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 1, uOpCost: 18, royaltyRate: 0.025,
    gaM: 5, exploM: 3, daM: 15, taxRate: 0.27, capex: 20, shares: 381, price: 4.14, netDebtM: -250, hedge:{pct:0, floor:0, ceil:0, note:"Post-Sweetwater combination (closed Jul 27 2026): now a diversified royalty co (uranium + trona/land) on Nasdaq as UROY, no longer a small debt-free uranium-only microcap; ~$729M gross debt added — model needs structural rebuild, not a patch"} },

  // PDN: Paladin Energy; Langer Heinrich Namibia (ramping) + Fission Uranium acquired Jan 2026
  //      2026E ~6.5 Mlbs (Langer Heinrich ramp midpoint; Fission PLS still pre-production)
  //      uOpCost $46/lb (midpoint of $44-48/lb 2026 guidance; elevated during ramp)
  //      Namibia 3% royalty; 28% tax; D&A $80M; capex $80M sustaining + Fission G&A
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): uProd 6.5→5.35, capex 80→32, netDebtM 200→-233. [Q4/FY2026 Quarterly Activities Report (period ending 30 Ju; src globenewswire.com]
  // ⟳ FY2026/FY27-guide refresh (Sep 2026): uProd 5.0→5.35 (FY27 guide midpoint), sh 234→449 (+92% — Fission Uranium acquisition dilution + Sept 2025 A$300M placement + A$20M SPP for PLS funding), px 9.40→7.72. uOpCost/royaltyRate/G&A/exploM/D&A/hedge could not be confirmed from primary sources this pass (site blocked/PDF timeouts) — kept as-is; FY26 realized price $70.0/lb on 4.35Mlb sold does match the existing hedge ceiling. PLS materially advanced: CNSC sufficiency status, binding term sheet with Birch Narrows Dene Nation, new "Atlas" high-grade discovery, construction-license hearing targeted end-CY2027, first production targeted 2031. [FY2026 annual report + FY27 guidance, reported Jul 22 / Aug 25-26 2026; src globenewswire.com]
  { ticker: "PDN",   name: "Paladin Energy",       etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 5.35, uOpCost: 46, royaltyRate: 0.030,
    gaM: 20, exploM: 8, daM: 80, taxRate: 0.28, capex: 32, shares: 449, price: 7.72, netDebtM: -230, hedge:{pct:20, floor:55, ceil:70, note:"FY26 (ended Jun): LHM 4.82Mlb; cost $43.3/lb; net cash $233M; realized price $70.0/lb on 4.35Mlb sold; PLS materially advanced (Atlas discovery, Birch Narrows term sheet), first production targeted 2031"} },

  // DYL: Deep Yellow; Tumas Namibia approaching FID + Mulga Rock WA
  //       ~10 Mlbs/yr potential; pre-production developer
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 538→976, price 1.86→0.93, netDebtM -50→-117, capex 20→30. [March 2026 Quarterly Activities & Cashflow Report (Appendi; src deepyellow.com.au]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 10→5.5, exploM 5→8.5, px 0.93→1.01. capex/netDebtM reconcile to roughly unchanged once AUD/USD conversion is applied consistently, left as-is. Tumas FID has NOT yet occurred — targeted Q4'26, subject to market conditions (DFS needs ~$100-110/lb vs spot ~$82.50-91.50). Fully permitted (Mining License + environmental approvals secured, not a gating item). Bulk earthworks 100% complete (ahead of schedule); detailed engineering 79-81% complete; A$34M civil/concrete contracts awarded Jul 2026; Water Supply Agreement (NamWater) + Power Supply Agreement (NamPower, 220kV, 30%+ solar) executed; Oponona Investments took a 5% local-ownership stake (interest-free loan repayable from future dividends). No binding offtake — company deliberately retaining market exposure. No capital raise ("not undertaking a capital raising at this time" per Apr 2026), though full Tumas package will likely need debt/equity/partner before FID. Separately acquired ERA's 50% Cooper Creek JV interest (Alligator River, NT) — portfolio expansion, not Tumas capex. [June 2026 quarterly (period ended Jun 30 2026), reported Jul 28 2026 + Aug 26 2026 update; src deepyellow.com.au]
  { ticker: "DYL",   name: "Deep Yellow",          etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_developer",
    uProd: 0, uOpCost: 0, royaltyRate: 0,
    gaM: 5.5, exploM: 8.5, daM: 3, taxRate: 0.28, capex: 30, shares: 976, price: 1.01, netDebtM: -103 },
];

const LITHIUM_COMPANIES = [
  // ALB: Atacama brine (Chile) + Greenbushes 49% (AUS) + Kings Mountain NC (development)
  //      liOpCost $8,500/t (recent trend $9-10k/t; $8.5k reflects partial Kemerton idling benefit)
  //      fixedRevM = bromine + catalyst businesses (not lithium-price sensitive)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM 5000→792, capex 800→575, price 178.67→115.66, shares 117→118. [Q1 2026 results — period ended Mar 31 2026, reported May 6; src albemarle.com]
  // ⟳ Q2-2026 refresh (Sep 2026): fixedRevM(Specialties) 1800→1500 (Ketjen 51% stake sold Mar 2 2026 — structural shrink, not organic decline; fixedCostM confirmed unchanged), D&A 600→670, sh 118→136 (mandatory convertible preferred now dilutive given returned profitability), netDebt 270→245, px 115.66→135.78. Production/capex/hedge confirmed unchanged. liOpCost/royaltyRate/gaM/exploM not disclosed this quarter, kept as-is. Kings Mountain NC still in construction/restart, not yet commercial scale ($150M DOE grant + $90M DOD award, only $28.3M received cumulatively). [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 10-Q]
  { ticker: "ALB",   name: "Albemarle",            etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 230, liOpCost: 8500, royaltyRate: 0.040,
    fixedRevM: 1500, fixedCostM: 1200,
    gaM: 250, exploM: 50, daM: 670, taxRate: 0.25, capex: 500, shares: 136, price: 135.78, netDebtM: 245, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: net debt ~$0.25B (cash $1.63B, debt $1.88B); Energy Storage vol 225-235 kt LCE guide reaffirmed despite Jun 2026 Greenbushes CGP3 fire (offset by Wodgina); capex ~$500M unchanged; ~40% salts volume on LT index-linked contracts, effectively unhedged on price"} },

  // SQM: Atacama brine (world's lowest-cost); CORFO royalties ~10% of lithium revenue
  //      2026E: ~260 kt LCE (up from prior 200kt; Atacama expansion completed)
  //      fixedRevM = iodine + potassium + specialty plant nutrition
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): price 76.3→69.38, shares 275→285.64, netDebtM 1000→1341. [Q1 2026 results (period ended Mar 31, 2026); src stockanalysis.com]
  // ⟳ Q2-2026 refresh (Sep 2026): fixedRevM(other businesses) 1500→2508/fixedCostM 800→1558 (net contribution ~$950M annualized vs ~$700M old, Iodine/SPN/Potassium/Ind.Chem all strong), G&A 100→206, D&A 300→438, capex 400→1000 (new $3.0B/2026-28 guidance implies ~$1.0B/yr avg vs old $400M), px 69.38→67.06, netDebt 1341→1840 (total debt less cash basis — an alternate ~$864M figure exists if including other current financial assets, definition-dependent). ⚠ liOpCost NOT updated — a derived $8,980/t estimate exists but is a segment-allocation approximation inflated by the CORFO levy already embedded in COGS, which would double-count against the separately-modeled royaltyRate; left unchanged pending a true disclosed cash-cost figure. royaltyRate also flagged: CORFO is a sliding scale that rises with realized price, likely well above the flat 10% modeled at Novandino's record ~$21.8/kg realized price. Codelco JV (Novandino) performing better than expected; Salar Futuro environmental docs submitted Jul 2026. [Q2 2026 (period ended Jun 30 2026), reported Aug 19 2026; src sec.gov 6-K]
  { ticker: "SQM",   name: "SQM",                  etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 285, liOpCost: 5000, royaltyRate: 0.100,
    fixedRevM: 2508, fixedCostM: 1558,
    gaM: 206, exploM: 20, daM: 438, taxRate: 0.30, capex: 1000, shares: 285.64, price: 67.06, netDebtM: 1840, hedge:{pct:0, floor:0, ceil:0, note:"~80% of 2026 lithium VOLUME committed under contract, pricing index-linked/market-referenced, not fixed. Confirmed unchanged: 'realized prices remain mainly linked to the pricing indexes' — effectively unhedged on price"} },

  // SGML: Sigma Lithium; Grota do Cirilo Brazil Phase 1
  //       2026E: 220-270 kt conc × 0.136 t LCE/t conc = ~30-37 kt LCE (mid ~33.5 kt)
  //       ⚠ Sells spodumene concentrate (not battery-grade LCE); realized $/t LCE-equiv < slider
  //       C1 ~$420/t conc = $2,650/t LCE equiv; opex corrected down from prior $4,500/t
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM -100→130, shares 135→111.4, price 14.41→9.65, liProd 33.5→32.6. [Q1 2026 MD&A / financial statements (three months ended Ma; src sec.gov]
  // \u27f3 Q2-2026 refresh (Sep 2026): roy 0.015\u21920.035 (CFEM 2%+LRC private 1%+landowner 1%, combined, much higher than modeled), G&A 20\u219215.5, exploM 8\u21922 (company capitalizes most exploration rather than expensing \u2014 convention mismatch, not a real activity decline), D&A 80\u219225 (will rise materially once the new $139.7M mining fleet, added via finance lease H1'26, depreciates), capex 80\u21929 (cash basis; the $139.7M fleet addition was a non-cash finance lease, not captured here), netDebt 119\u2192125, px 9.65\u219212.26. \u26a0 liOpCost NOT updated \u2014 a low-confidence LCE-equiv conversion (~$4,880/t) exists but the conc:LCE ratio assumption is unverified; left unchanged pending manual reconciliation. Operations were FULLY SUSPENDED ~Jul 17-Aug 21 2026 (5 weeks, Minas Gerais TAC environmental dispute over legacy 2013-22 issues) \u2014 TAC signed, operations resumed Aug 21 2026; FY guidance (240kt/12mo) reaffirmed despite the gap. Phase 2 (\u2192580kt) and Phase 3 (\u2192830kt) expansions each slipped one quarter. [Q2 2026 (period ended Jun 30 2026), reported Aug 14 2026 + Aug 21 2026 update; src sec.gov 6-K]
  { ticker: "SGML",  name: "Sigma Lithium",        etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 33, liOpCost: 2200, royaltyRate: 0.035,
    gaM: 15.5, exploM: 2, daM: 25, taxRate: 0.34, capex: 9, shares: 111.4, price: 12.26, netDebtM: 125, hedge:{pct:0, floor:0, ceil:0, note:"2026 offtakes (incl. $96M/70.5kt + $50M/40kt-yr prepayments) lock VOLUME, not price \u2014 settlement indexed to LME lithium hydroxide CIF benchmark + premium. Realized $2,089/t SC5 (+17% QoQ); operations resumed Aug 21 2026 post 5-week suspension"} },

  // SLI: Standard Lithium; SWA Arkansas DLE project; Equinor JV; pilot → FID pending
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 175→244, price 4.67→2.17, netDebtM -50→-141. [Q1 2026 results (period ended Mar 31, 2026; src standardlithium.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 15→10.4, px 2.17→2.49. ⚠ exploM/capex are structurally no longer valid as modeled — SWA project spend moved into the 55%-owned Smackover Lithium equity-method JV (parent now reports "investment loss" and "capital contributions to JV" instead), not comparable to old direct-expense lines; left unchanged pending a structural rebuild. FID has NOT happened yet, still targeting later 2026; first production now guided 2029 (slipped from 2028). DOE issued a Finding of No Significant Impact May 2026 (cleared last major federal permitting hurdle for $225M DOE grant); Arkansas Oil & Gas Commission already approved unitization, a 2.5% lithium royalty rate, and final integration. Equinor JV unchanged (55%/45%); EPCC/EPCM contracts awarded to Wood Group/S&B Engineers/Hatch in Q2. Offtake: binding take-or-pay deals with Trafigura (8,000 t/yr, Mar 2026) and LG Energy Solution (8,000 t/yr, Aug 31 2026) now cover ~90% of the 80% target for the 22,500 t/yr initial phase. >$1B ECA debt interest ongoing, tied to closing before FID. [Q2 2026 (period ended Jun 30 2026), reported Aug 10 2026; src sec.gov 6-K]
  { ticker: "SLI",   name: "Standard Lithium",     etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_developer",
    liProd: 0, liOpCost: 0, royaltyRate: 0,
    gaM: 10.4, exploM: 8, daM: 2, taxRate: 0.21, capex: 15, shares: 244, price: 2.49, netDebtM: -141 },

  // PILBF: Pilbara Minerals; Pilgangoora WA ~750 kdmt spodumene → ~125 kt LCE
  //        Low-cost hard rock; opex ~$420/dmt spodumene → ~$2.7k/t LCE basis
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): liProd 125→141, shares 1500→3220, price 3.66→2.8, netDebtM -500→-520. [Q3 FY2026 Quarterly Activities Report — quarter ended 31 M; src stockanalysis.com]
  // ⟳ FY2026/FY27-guide refresh (Sep 2026): liProd 141→170 (FY27 guide 1,030-1,100kt SC6 vs FY26 actual 879.5kt, same conversion ratio applied), roy 0.025→0.034 (effective, up from A$41.3M to A$65.4M royalties paid), capex 300→424 (FY27 guide A$620-685M incl. A$175M P2000 pre-FID spend — ~2x FY26 actual), netCash 1500→871 (new US$600M 6.875% Senior Notes due 2031 issued), px 2.8→4.0. liOpCost NOT updated — new A$575-625/t FOB guidance doesn't cleanly reconcile to the model's $/t LCE-equiv basis, left as-is pending re-derivation. Hedge confirmed consistent: Canmax + one other offtake, floor ~$1,000/t SC6 (≈$8,000/t LCE at the ~8:1 ratio), no ceiling, ~18-20% combined. Expansion is P2000 (~2Mtpa, feasibility due Dec'26 quarter), not P1000; Ngungaju second plant restarted Jul 2026; company renamed PLS Group Limited (Nov 2025, tickers unchanged). [FY2026 annual results (year ended Jun 30 2026), reported Aug 24 2026; src pls.com.au]
  { ticker: "PILBF", name: "Pilbara Minerals",     etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 170, liOpCost: 2700, royaltyRate: 0.034,
    gaM: 60, exploM: 20, daM: 300, taxRate: 0.30, capex: 424, shares: 3220, price: 4.0, netDebtM: -871, hedge:{pct:18, floor:8000, ceil:9999999, note:"FY26: record prod 879.5kt SC6; cash A$2.29B, net cash ~A$1.34B after new US$600M notes; FY27 guide 1.03-1.1Mt; ~18-20% floor offtake (Canmax + 1 other), no ceiling"} },

  // LINRF: Liontown Resources; Kathleen Valley WA commissioned 2024; ~400 ktpa spodumene → ~67 kt LCE
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM 300→-40, liOpCost 3600→3900, shares 1210→3180. [March 2026 Quarterly Activities and Cashflow Report — peri; src liontown.com]
  // ⟳ FY2026/FY27-guide refresh (Sep 2026): liProd 67→71 (FY27 guide midpoint 415kdmt), opex 3900→4545 (underground transition cost inflation), capex 150→248 (FY27 guide A$320-370M), px 1.82→0.86, netCash 300→137 (LGES note conversion + capex ramp). G&A/exploM/D&A not located in accessible sources this pass, kept as-is. 2.8Mtpa expansion FID targeted end-Sep'26 quarter, steady-state ~500ktpa by end-FY27. [FY2026 annual results (year ended Jun 30 2026), reported Jul-Aug 2026; src liontown.com]
  { ticker: "LINRF", name: "Liontown Resources",   etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 71, liOpCost: 4545, royaltyRate: 0.025,
    gaM: 30, exploM: 10, daM: 100, taxRate: 0.30, capex: 248, shares: 3180, price: 0.86, netDebtM: -137, hedge:{pct:0, floor:0, ceil:0, note:"FY26 (ended Jun): cash A$561M, net cash ~A$190M after LGES note conversion; concentrate 392kdmt actual; FY27 guide 390-440kdmt, unit cost A$1,050-1,250/dmt; floating/market-referenced offtakes, no fixed-price hedges; 2.8Mtpa expansion FID targeted end-Sep'26"} },

  // IGODF: IGO Limited; 49% TLEA JV → 25% Greenbushes attributable
  //        2026E: Greenbushes ~1.5 Mtpa spodumene conc × 0.165 t LCE/t conc × 25% = ~62 kt LCE
  //        (prior 150kt was 100% basis — error; correct attributable is ~62kt)
  //        Ultra-low cost Greenbushes; also Cosmos Ni mothballed; opex ~$2,500/t LCE
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): liProd 62→58, liOpCost 2500→1600, netDebtM -200→-216, shares 353→756, price 8.93→4.58. [March 2026 Quarterly Activities Report (Q3 FY2026, period ; src igo.com.au]
  // ⚠ Ticker note: IGO's actual OTC ADR ticker is IPGDF, not IGODF (kept as-is to avoid breaking references).
  // ⟳ FY2026 refresh (Sep 2026): liProd 58→55, opex 1600→1895 (est.), roy 0.025→0.05 (WA statutory ad valorem royalty is 5%, not 2.5% — corrected), G&A 50→42, capex 200→78 (Nova divested, Kwinana/Greenbushes capex normalizing post-CGP3), netCash 250→277, px 4.58→5.92. ⚠ Nova divestment (to Global Lithium Resources, A$7M) is SIGNED but NOT YET COMPLETE — targeted Nov 30 2026, do not model as completed. Cosmos Ni remains on care & maintenance since Jun 2024, no restart announced. D&A not confirmed this pass, kept as-is. [FY2026 annual results (year ended Jun 30 2026), reported Aug 27 2026; src igo.com.au]
  { ticker: "IGODF", name: "IGO Limited",          etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 55, liOpCost: 1895, royaltyRate: 0.05,
    gaM: 42, exploM: 20, daM: 200, taxRate: 0.30, capex: 78, shares: 756, price: 5.92, netDebtM: -277, hedge:{pct:0, floor:0, ceil:0, note:"FY26 (ended Jun 30): net cash A$386.5M (+18% YoY); Greenbushes spodumene strong, market-referenced pricing (spot ~$2,286/t); Nova divestment signed but NOT complete (targeted Nov 30 2026); Cosmos Ni still on care & maintenance"} },

  // ⚠ CORRECTION: company is formerly Sayona Mining Ltd (merged with Piedmont Lithium 2025 to form Elevra); NAL = North American Lithium, QUÉBEC CANADA (not "Northern Australia" as before). Now a PRODUCER, not a developer — type left as "lithium_developer" to avoid restructuring, but NAL is operationally ramping/optimizing, not idle. Shares (19.3M) confirmed correct — trades as ADS at a 10:1 ratio (194M ordinary shares ÷ 10), not a data error.
  // ⟳ FY2026 refresh (Sep 2026): liProd 24→27 (FY26 actual 197,967dmt concentrate ≈27kt LCE-equiv at ~7.3x conc:LCE ratio; FY27 guide 198-210kt conc), liOpCost 7000→6227 (FY26 avg unit cost $853/dmt FOB, converted), exploM 8→1 (relinquished dozens of non-core WA/Québec claims, down from $20.4M in FY25), netDebt -58.7→-185, px 54.54→60.31. [FY2026 annual results (year ended Jun 30 2026), reported Aug 28 2026; src sec.gov 6-K]
  { ticker: "ELVR",  name: "Elevra Lithium",       etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_developer",
    liProd: 27, liOpCost: 6227, royaltyRate: 0,
    gaM: 5, exploM: 1, daM: 1, taxRate: 0.21, capex: 24, shares: 19.3, price: 60.31, netDebtM: -185, hedge:{pct:0, floor:0, ceil:0, note:"Sells NAL spodumene at spot/market-referenced SC6 prices \u2014 no fixed-price or collar hedges. Legacy lagged-price contract fully wound down Jun'26 qtr (realized $919/dmt SC6); priced ~spot from Q1 FY27 onward"} },

  // LAR: Lithium Argentina AG (formerly LAAC; redomiciled Switzerland Jan 2025; NYSE: LAR)
  //      44.8% economic interest in Caucharí-Olaroz brine, Jujuy Argentina (Ganfeng 46.7% operator; JEMSE 8.5%)
  //      2025A: 34,100 t LCE produced (high-end of guidance); Q4 at 97% nameplate (40K tpa)
  //      2026E: ~37K t LCE 100% basis × 44.8% = ~16.6K t attributable → liProd:17
  //      Cash opex below $6,000/t LCE targeted (Q4 2025 achieved); $5,800 used for 2026E model
  //      royaltyRate 3% = Argentine provincial mining fees; Argentina IIGG income tax = 35%
  //      JV-level debt ($166M at 100% basis) at Exar Capital entity; corporate debt ~$20M
  //      Growth: Stage 2 expansion (Cauchari + DLE demo plant → eventual 85K tpa); PPG project with Ganfeng (150K LCE)
  //      Key risks: Argentina country risk (FX, BCRA capital controls), Ganfeng controls operations, lithium price
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): liOpCost 5800→5400, netDebtM 80→28, shares 162→164, gaM 25→20. [Q1 2026 results (three months ended March 31, 2026) — Form; src sec.gov]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 5600→5897, exploM 3→3.9, D&A 55→60, sh 164→174 (fully diluted), px 2.50→7.00 (real, dramatic appreciation), netDebt 28→69.5 (LAR's proportionate share of Exar's third-party net debt, up despite Exar paying down $114M in Q2). Stage 2 modular DLE (10,000 tpa LCE) received RIGI approval May 2026, scoping study due end Q3'26. PPG project: new JV framework with Ganfeng finalized at 67%/33% split (Ganfeng/LAR — different from the 44.8%/46.7% Cauchari-Olaroz structure), Scoping Study NPV8% $8.1B/IRR 33% at $18,000/t LCE, RIGI application submitted Q1'26, approval expected by end of 2026. [Q2 2026 (period ended Jun 30 2026), reported Aug 11 2026; src sec.gov 6-K]
  { ticker: "LAR",   name: "Lithium Argentina",    etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 17, liOpCost: 5897, royaltyRate: 0.03,
    gaM: 20, exploM: 3.9, daM: 60, taxRate: 0.35, capex: 30, shares: 174, price: 7.00, netDebtM: 69.5, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: Cauchari-Olaroz ~95% capacity; FY guide 35-40kt (100%) reaffirmed; realized price $19,563/t (+16% QoQ), C1 cost $5,897/t; 100% market-based offtake to Ganfeng/Bangchak, no fixed price"} },

  // LAC: Lithium Americas Corp (NYSE: LAC; TSX: LAC)
  //      Thacker Pass Phase 1, Humboldt County Nevada — largest-known US lithium deposit (1.3B tonne resource)
  //      Phase 1: 40K tpa battery-grade Li2CO3; Phase 1 construction underway; mechanical completion late 2027
  //      JV: LAC 62% / GM 38%; funded by: GM $430M + Orion $250M + DOE loan $2.26B + LAC equity
  //      2026E: Peak construction ($1.3-1.6B total JV capex); LAC's share ~$900M; engineering 93% complete
  //      Zero production until late 2027; no revenue; cash burn = G&A + LAC's share of construction
  //      ~237M shares; price ~$4.64; DOE loan draws building net debt (project-secured, non-recourse at JV level)
  //      Type: lithium_developer; shown at liProd:0 until 2028 ramp-up
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): price 4.64→2.91, netDebtM 1200→-145. [Q1 2026 results (period ended Mar 31 2026, released May 14; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 35→52, capex 900→1450 (FY26 Phase 1 guide, 61% of total $2.93B project spent cumulative), sh 237→363 (+53%, plus 72.55M more registered for resale on new convertible debentures — further dilution overhang), netDebt 0→-150 (ambiguous between book-value -291 and cash-advanced-basis -70 for the DOE loan; used midpoint). Construction: mechanical completion still late 2027; detailed engineering >95%, procurement >80%, >1,600 on-site workers. DOE ATVM loan $2.23B facility, $1.209B cumulative drawn. New Aug 2026 Yorkville convertible debentures ($150M closed, up to $175M). All BLM permitting/litigation challenges resolved/dismissed (9th Circuit rejected NEPA challenge Feb 2025). No new offtake beyond existing GM JV. [Q2 2026 (period ended Jun 30 2026), reported Aug 13 2026; src sec.gov 10-Q]
  { ticker: "LAC",   name: "Lithium Americas",     etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_developer",
    liProd: 0, liOpCost: 0, royaltyRate: 0,
    gaM: 52, exploM: 5, daM: 5, taxRate: 0.21, capex: 1450, shares: 363, price: 2.97, netDebtM: -150, hedge:{pct:0, floor:0, ceil:0, note:"Q2'26: cash+restricted $1.28B; DOE loan $1.209B cumulative drawn (of $2.23B facility); Thacker Pass construction advancing, mechanical completion late 2027; pre-production; permitting/litigation resolved"} },

  // PMETF: PMET Resources Inc (TSX: PMET; OTCQX: PMETF; ASX: PMT) — formerly Patriot Battery Metals
  //        Shaakichiuwaanaan (Corvette) Property, James Bay Quebec — largest lithium pegmatite in the Americas
  //        CV5: 109.2 Mt @ 1.42% Li2O (Inferred); multiple other pegmatite clusters (CV13 etc.) still being drilled
  //        Feasibility Study filed Nov 2025 (CV5 lithium-only); all-weather access road + camp built (Albemarle-funded)
  //        Albemarle owns ~4.9% fully diluted from C$109M 2023 investment; MOU with ALB concluded May 2024
  //        Received significant downstream partner interest post-ALB MOU expiry
  //        ~189M shares; price ~$1.20 USD; cash-rich from Albemarle placement (~$50M remaining)
  //        Key risks: pre-FID, remote location (James Bay accessible by winter road / Eeyou Istchee territory)
  //                   permitting (IAAC assessment underway), lithium price cycle
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): price 1.2→3.08, netDebtM -50→-124, shares 189→190. [Q ended Mar 31, 2026 balance sheet + Feb 19, 2026 C$138M f; src pmet.ca]
  // ⟳ FQ1 FY2027 refresh (Sep 2026): px 3.08→3.51. G&A/exploM/capex not disclosed at line-item level this pass, kept as-is. ESIA submitted to federal (IAAC) + Quebec provincial regulators Apr 1 2026, IAAC deemed complete, public consultation closed May 28 2026 — no confirmed next procedural step yet. VW/PowerCo added a further C$11.9M equity tranche (holds ~9.9%, 10-yr/100kt-yr offtake). New MOU with Mitsui/MWCC for on-site refining evaluation; >97% caesium extraction milestone with Koch. Non-binding EDC + KfW IPEX-Bank letters of support; Société Générale MLA letter of interest contingent on updated FS targeted Q4'26. 45,000m 2026 drill campaign feeding an updated resource estimate/economic study, also Q4'26. No FID/construction decision yet. [Fiscal Q1 2027 (period ended Jun 30 2026), reported ~Aug 14 2026; src pmet.ca / SEDAR+]
  { ticker: "PMETF", name: "PMET Resources",       etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_developer",
    liProd: 0, liOpCost: 0, royaltyRate: 0,
    gaM: 10, exploM: 15, daM: 2, taxRate: 0.26, capex: 20, shares: 190, price: 3.51, netDebtM: -130, hedge:{pct:0, floor:0, ceil:0, note:"FY26 (Mar 31): cash C$176M; pre-production Corvette/Shaakichiuwaanaan; ESIA submitted, public consultation closed May 2026; VW/PowerCo offtake + equity partner; strong liquidity"} },

  // LITOF: Frontier Lithium Inc (TSXV: FL; OTC: LITOF)
  //        PAK Lithium Project, 175km north of Red Lake, NW Ontario — highest-grade spodumene in North America
  //        PAK deposit: 9.3 Mt @ 2.06% Li2O; Spark deposit: 19 Mt @ 1.59% Li2O (both on "Electric Avenue")
  //        PFS stage; PEA NPV8% US$975M at ~23K tpa LiOH hydroxide production
  //        All-in opex ~$4,083/t LiOH (hydroxide, not carbonate); among lowest-cost projected producers
  //        Province of Jujuy Ontario permitting under "One Project, One Process" framework (Jan 2026 update)
  //        Indigenous process agreements advancing; Strategic interest from Korean/Japanese auto OEMs (2025 roadshow)
  //        ~200M shares; price ~$0.46 USD (CAD$0.64); modest cash, pre-CAPEX
  //        Key risks: remote location (winter road only; requires all-weather road for development), pre-FID,
  //                   no financing confirmed, lithium market depression
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 200→250, price 0.46→0.3. [FY2026 year-end (period ended Mar 31, 2026) financial stat; src mailchi.mp]
  // ⟳ FQ1 FY2027 refresh (Sep 2026): sh 250→257, netCash 15→17.5. ⚠ MAJOR catalysts since last update: Mine and Mill FEASIBILITY STUDY completed (upgrade from PFS) — after-tax NPV $932M/IRR 17.9%, 31-yr mine life; PAK named to Canada's G7 Critical Minerals Production Alliance and selected as the FIRST project under the federal "Permitting Coordination for Clean Growth" initiative (meaningful de-risking); non-binding MOUs with Panasonic Energy (Mar 2026) and Hanwha Korea (offtake + strategic investment + project financing); C$15M bought deal closed Apr 2026; JV is Frontier 92.5%/Mitsubishi 7.5%. G&A/exploM/capex not disclosed at line-item level this pass, kept as-is. [Fiscal Q1 2027 (period ended Jun 30 2026), reported Aug 26 2026; src newswire.ca]
  { ticker: "LITOF", name: "Frontier Lithium",     etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_developer",
    liProd: 0, liOpCost: 0, royaltyRate: 0,
    gaM: 5, exploM: 8, daM: 1, taxRate: 0.26, capex: 10, shares: 257, price: 0.3, netDebtM: -17.5, hedge:{pct:0, floor:0, ceil:0, note:"Pre-production developer (PAK project); Feasibility Study complete (NPV $932M/IRR 17.9%); Panasonic + Hanwha MOUs; net cash position"} },
];
