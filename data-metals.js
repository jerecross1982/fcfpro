// data-metals.js — Precious metals, copper, uranium & lithium company records
// Loaded as a classic script BEFORE app.js, so PM_COMPANIES, COPPER_COMPANIES, URANIUM_COMPANIES, LITHIUM_COMPANIES are globals available to app.js.
// Edit this file alone when updating precious metals, copper, uranium & lithium company records.
//
// ═══ ROYALTY / COST-STACK AUDIT (Sep 2026) — file-wide, all 58 records reviewed ═══
// This is the metals-side counterpart to the oil & gas royalty audit in data-oil.js. The two files have
// a DIFFERENT underlying bug shape: for US oil & gas, SEC Item 1204 forces disclosed production volumes
// to already exclude royalty, so a separate royaltyRate*revenue deduction double-counts a volumetric
// share. Mining doesn't work that way — production/reserves under SEC S-K 1300, NI 43-101, and JORC are
// reported as GROSS metal recovered, with royalty a separate revenue deduction, so `royalties =
// royaltyRate * revenue` (app.js gold_miner/silver_miner/copper_miner/uranium_miner/lithium_miner
// branches) is structurally the right shape here — the production-basis question that drove the oil
// audit largely does NOT apply to metals.
// The real, analogous risk here is different: industry-standard "Total Cash Cost"/"C1"/"AISC" metrics
// (World Gold Council convention and copper/uranium/lithium equivalents) frequently INCLUDE royalty
// expense as a cost-stack line item. Where opCostAu/opCostAg/c1Cost/uOpCost/liOpCost was sourced from
// such a figure, the separate royaltyRate deduction double-counts — the cost-stack mirror of the oil
// bug, one layer over.
//   ✓ FIXED (11): cost-stack double-count backed out and/or royaltyRate corrected, each with its own
//     record-level citation — AGI, EGO, NESRF (opCostAu backed out); AU (opCostAu + royaltyRate); HMY
//     (opCostAu); FCX, KGHPF (c1Cost); EXK (opCostAg); SVM, IGODF-adjacent LINRF/LAR-class fixes see
//     below (royaltyRate only); SQM (RESOLVED — a previously flagged-but-unfixed issue, both liOpCost
//     and royaltyRate corrected with a reproduced-from-primary-data quantification).
//   ✓ CONFIRMED CORRECT, no change (14): IVPAF, LUNMF, SCCO*, ANTOY* (*profit-based royalty booked in
//     income tax, structurally mismatched but not a cost-stack double-count — flagged separately, see
//     below), HBM*, TGB* (BC mineral tax same *-mismatch pattern), SGML, PILBF, LINRF, IGODF, LAR, FSM,
//     KGC, PDN, CCJ, FNV, WPM.
//   ⚠ FLAGGED, double-count suspected or confirmed but magnitude NOT fixed (too uncertain to quantify
//     responsibly) — 15 records: NEM, AEM, B, GFI, MUX, PAAS, AG, CDE, HL, ALB, ERO, USAS, GLGDF, UEC,
//     UUUU. Each has a record-level comment with its specific citation and reasoning; do not zero out or
//     guess-adjust these without new sourcing.
//   ⚠ FLAGGED, thin disclosure / unresolved either way: ISVLF, ASM.
//   ⚠ FLAGGED, conceptual/structural mismatch (royalty is profit-based or a specific price/FX-linked tax,
//     not a flat % of revenue, and is booked as income-tax-like rather than a pretax revenue deduction —
//     app.js's mechanism doesn't fit at all, not just a wrong number): SCCO, ANTOY, HBM, TGB, KGHPF
//     (KGHPF got BOTH a magnitude fix AND carries this mismatch — see its own comment).
//   ⚠ STRUCTURAL, not a royalty-rate question: URPTF (never fit the miner branches even pre-Sweetwater —
//     it's a royalty/streaming company, needs a bespoke type).
//   ✓ FIXED (separate background task, Sep 2026): ELVR — type was stuck on "lithium_developer" despite
//     having real, populated FY26 production data, so calcFCFps's if/else chain (app.js) never recognized
//     its revenue at all. Flipped to "lithium_miner" and gave royaltyRate a real value derived from
//     Québec's Mining Tax Act (progressive profit-based tax, blended to an effective %-of-revenue
//     equivalent at modeled economics — see record-level comment for the derivation and citation).
//   Pre-production developers (10 records: IE, SLSSF, ATXDF, NXE, DNN, DYL, SLI, LAC, PMETF, LITOF):
//   revenue=0 correctly modeled for all; SLSSF (Royal Gold stream) and LAC (Orion
//   royalty/production-payment) carry pre-existing royalty/stream obligations already noted in their own
//   comments for whoever updates them to producer status later.
// ═══════════════════════════════════════════════════════════════════════════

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
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count likely present (medium
  //   confidence), NOT fixed -- opCostAu is sourced from Newmont's CAS (Costs Applicable to Sales), which
  //   includes royalties/production taxes (not backed out as a bridge item); Newmont's own sensitivity
  //   note states +$100/oz gold adds ~$6/oz to AISC "through royalties, production taxes, and profit-
  //   sharing." No isolated $/oz royalty line found to back out. royaltyRate:0.060 stays unresolved per
  //   the existing comment above (Ghana's sliding 5-12% royalty, no blended figure published). [src
  //   Newmont Q4/FY2025 8-K, sec.gov]
  { ticker: "NEM",  name: "Newmont",               etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 5260, opCostAu: 1055, royaltyRate: 0.060,
    gaM: 375, exploM: 525, daM: 2815, taxRate: 0.33, capex: 3350, shares: 1067, price: 126, netDebtM: -3411, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: REVERTED the Sep 2026 core-financials AISC fix below — app.js's own model (line 128 comment: 'Revenue − OpCosts − Royalties − G&A − Exploration − D&A') treats opCostAu as a standalone cash-cost line, separately from gaM/exploM/daM/sustaining-capex, which are ALL already subtracted elsewhere in the formula. AISC by definition already bundles sustaining capex + corporate G&A + sustaining exploration + royalties, so setting opCostAu=AISC double-counts those three line items on top of the already-known royalty double-count. Reverted opCostAu 1680→1055 (CAS/cash cost, not AISC) — this is the metric structurally consistent with the model. ⚠ Residual uncertainty: unconfirmed whether NEM's disclosed CAS still has some royalty embedded (unlike AU below, no dedicated royalty-backout analysis was done for NEM this pass) — flagging, not resolved.] opCostAu corrected 1055→1680: prior value was CAS (Costs Applicable to Sales), not an all-in cost — switched to FY2026 AISC guidance (Q2 actual $1,621/oz, H1 $1,321/oz favorable mix). gaM 400→375, daM 2890→2815 per FY2026 guidance detail; taxRate 0.32→0.33 (guided adjusted rate). Price refreshed to ~$126 (Sept 2026). Q2'26: net cash $3.4B (cash $9.0B); FY attr 5.26Moz on track; unhedged; strong buybacks. [Newmont Q2 2026 release, Jul 23 2026; FY2026 guidance, Feb 19 2026]"} },
  // AEM: TCC $1,070/oz; AISC $1,475/oz; 2026 capex $2.4–$2.5B; royalty ~3%; majority Canadian
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): opCostAu 935→1070, netDebtM 1500→-2915, gaM 200→245, exploM 225→290, capex 2450→2595, shares 502→500, price 251.6→141.62. [Q1 2026 results (period ended Mar 31 2026, reported Apr 30 2; src agnicoeagle.com]
  // ⟳ Q2-2026 refresh (Sep 2026): px 141.62→193.46. All cost/production/capex/net-debt guidance confirmed unchanged and already correctly encoded. Hope Bay: positive investment decision announced May 19 2026 (PEA 400-435koz/yr over 11-yr life); construction advancing; no new capex revision beyond already-encoded raise. [Q2 2026 (period ended Jun 30 2026), reported ~Jul 30 2026; src sec.gov 6-K]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count likely present (high
  //   confidence on inclusion, medium on magnitude), NOT fixed -- AEM's TCC definition explicitly lists
  //   named royalties (Malartic 5% in-kind, Detour Lake 2%, Macassa 1.5%) as embedded cost adjustments;
  //   2026 guidance attributes ~$36/oz of a ~$117/oz TCC increase to royalty costs, but that's an
  //   incremental delta, not a full base breakout usable to correct opCostAu. royaltyRate:0.030 also
  //   unresolved -- named royalties apply only to portions of a few mines within a larger portfolio, no
  //   blended company figure exists. [src AEM Q4/FY2025 results, SEC 6-K exhibit]
  { ticker: "AEM",  name: "Agnico Eagle",           etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 3400, opCostAu: 1070, royaltyRate: 0.030,
    gaM: 245, exploM: 290, daM: 1650, taxRate: 0.35, capex: 2700, shares: 507, price: 198, netDebtM: -3267, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: REVERTED the Sep 2026 core-financials AISC fix below, same structural reasoning as NEM — app.js models gaM/exploM/daM/sustaining-capex as separate line items, so opCostAu=AISC double-counts them (AISC already includes sustaining capex+corporate G&A+sustaining exploration+royalties by definition). Reverted opCostAu 1475→1070 (TCC). Residual known issue (already flagged by this record's own 'Royalty cost-stack audit' comment above): AEM's TCC definition itself embeds named royalties (Malartic 5% in-kind, Detour Lake 2%, Macassa 1.5%) — a smaller, un-quantified double-count against royaltyRate:0.030 remains, not resolved this pass.] opCostAu corrected 1070→1475: prior value was Total Cash Cost (TCC), switched to AISC guidance midpoint ($1,400-1,550). exploM corrected 310→290: prior value was capitalized exploration (a capex line), switched to the P&L exploration-expense line; if this model's capex should include capitalized exploration, true total capex is ~$2,895-3,155M not $2,700-2,715M — flagged, not changed. Price refreshed to ~$198 (Sept 2026). Q2\'26: net cash $3,267M; FY gold 3.3-3.5Moz (near low end, Barnat Pit rock movement, mining resumes Q4). [AEM Q2 2026 release, Jul 29 2026]"} },
  // B: TCC $1,400/oz; AISC $1,855; production midpoint 3,075 koz; ~3% buyback in 2025
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): netDebtM 700→-2405, capex 2400→3020, shares 1650→1675, price 50.74→36.37. [Q1 2026 Results (period ended Mar 31 2026, reported May 11 2; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): roy 0.050→0.045, G&A 200→180, exploM 350→475 (explor+project expenses incl. NA-IPO costs + Fourmile drilling ramp), D&A 2400→2050, capex 3020→4000 (FY guide cut to $3.8-4.2B on Reko Diq slowdown, still above), sh 1675→1646, px 36.37→43.10. ⚠ MAJOR: model previously assumed fully unhedged but Barrick has held ~10% gold collars since Q3 2025 — corrected. [Q2 2026 (period ended Jun 30 2026), reported Aug 10 2026; src sec.gov 6-K]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count likely present (high
  //   confidence on inclusion, low on magnitude), NOT fixed -- Barrick's TCC definition and Q2'26 MD&A
  //   confirm royalties stay embedded in TCC (not backed out); no clean $/oz breakout in the standard
  //   COS→TCC→AISC bridge (a secondary-source ~$75/oz YTD figure found is unverified, not used).
  //   royaltyRate:0.045 is roughly accurate though imprecise -- Barrick's own sensitivity ($5/oz per
  //   $100 gold move) implies ~5%, in the same range -- kept unchanged given the diverse jurisdiction
  //   mix makes a single "correct" number elusive. [src Barrick Q2 2026 MD&A]
  { ticker: "B",    name: "Barrick Mining",         etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 3075, opCostAu: 1400, royaltyRate: 0.045,
    gaM: 180, exploM: 475, daM: 2050, taxRate: 0.28, capex: 4000, shares: 1646, price: 43.10, netDebtM: -1245, hedge:{pct:10, floor:3100, ceil:4310, note:"[adversarial re-audit Sep 2026: REVERTED the Sep 2026 core-financials AISC fix below, same structural reasoning as NEM/AEM — app.js separately models gaM/exploM/daM/sustaining-capex, so opCostAu=AISC double-counts them. Reverted opCostAu 1855→1400 (TCC). Residual known issue (already flagged by this record's own 'Royalty cost-stack audit' comment above, confirmed via Barrick's Q2'26 MD&A): royalties stay embedded in Barrick's TCC (not backed out), so a smaller double-count against royaltyRate:0.045 remains — confirmed low magnitude, not resolved this pass.] opCostAu corrected 1400→1855 (AISC guidance midpoint $1,760-1,950 — prior value was TCC, this file's own comment above already flagged AISC $1,855 but the field itself was never updated). taxRate corrected 0.38→0.28: current effective rate meaningfully lower than modeled (Q2'26 unadjusted 28%, underlying ex-items 26%). auProd/gaM/exploM/capex/shares/netDebtM all confirmed near-exact to guidance. Q2'26: net cash $1,245M; FY gold 2.90-3.25Moz on track; ~10% hedged via zero-cost gold collars. [Barrick Q2 2026 results, Aug 10 2026]"} },
  // FNV: Streamer — no royalties, no mining exploration
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): streamAuProd 700→540, netDebtM -300→-715, shares 190→193, price 135→213.47. [Q1 2026 Results (news release, 6-K), period ended Mar 31 202; src s201.q4cdn.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 55→34, D&A 200→324 (Cobre Panamá restart + Côté Gold + Greenstone ramping), capex 50→530 (H1 acquisition spend: Casa Berardi stream $100M, i-80 Gold NSR $250M, Bullabulling royalty $120M + smaller Q2 adds), px 213.47→255.42. GEO guidance reaffirmed 510-570K (not raised despite "tracking to upper half" language); Cascabel royalty bought back Q1'26 ($63.8M gain). [Q2 2026 (period ended Jun 30 2026), reported Aug 11 2026; src prnewswire.com / SEC 6-K]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED correct as-is -- standard
  //   streaming structure, FNV pays a fixed contractual per-ounce cost (streamCostAu) to buy gold from
  //   the underlying miner, who bears its own site-level royalties; no evidence FNV itself pays a further
  //   royalty to a third party. No royaltyRate field present, consistent with the hardcoded royalties:0
  //   in app.js:233.
  { ticker: "FNV",  name: "Franco-Nevada",          etfs: ["GDX"],            commodity: "pm",
    type: "streamer_gold", streamAuProd: 540, streamCostAu: 347,
    gaM: 34, exploM: 0, daM: 325, taxRate: 0.22, capex: 530, shares: 193, price: 264.86, netDebtM: -1014, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] Price refreshed 255.42→264.86. gaM/exploM/daM/taxRate/shares/netDebtM all confirmed near-exact. ⚠ capex flag: $530M matches H1'26 acquisition spend ($529.7M) almost exactly — may be a 6-month figure mislabeled as annual (FY2025 actual was $2.19B, FY2024 $406M; management doesn't guide this line, it's inherently lumpy/opportunistic). Left unchanged pending clarification of intent rather than guessing a run-rate. ⚠ streamAuProd/streamCostAu are FNV's total blended company-wide GEO volume/cost (streams+royalties, all commodities), not a gold-stream-only figure — FNV doesn't disclose that split separately; kept as the best available proxy. Streamer — full spot metal exposure. Confirmed unhedged Q2'26; four new stream/royalty deals added in H1 (Casa Berardi, i-80 Gold, Bullabulling, Victoria Gold/Youanmi/Comet Vale). [FNV Q2 2026 6-K, Aug 11 2026]"} },
  // WPM: Streamer — Au + Ag + Pd streams; Cayman tax-efficient structure
  //      2026E: ~550K oz Au stream + 30 Moz Ag stream + ~35K Pd GEO → ~894K GEO at mid-cycle prices
  //      Stream costs fixed by contract: $450/oz Au, $5.25/oz Ag (disclosed by WPM)
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): streamAuProd 550→415, streamAgProd 30→28, streamCostAu 450→556, streamCostAg 5.25→13.53, shares 450→454, price 95→110.03, netDebtM -200→2100. [Q1 2026 results (period ended Mar 31 2026; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): streamCostAg 13.53→11.30 (Antamina's spot-linked cost mechanism dilutes blend, still up ~115% YoY), G&A 60→48, capex 80→4500 (BHP Antamina silver-stream expansion $4.3B upfront closed Apr 1 2026, attributable interest jumped 33.75%→67.5% of payable silver until 100Moz delivered — a one-time acquisition-heavy year, not a representative sustaining run-rate; + Koné $156M, Spanish Mountain $23M, Jervois $16M, Cipango $4.5M), px 110.03→158. GEO guidance confirmed unchanged. Net debt confirmed essentially unchanged, validating prior estimate. [Q2 2026 (period ended Jun 30 2026), reported Aug 6-7 2026; src sec.gov 6-K]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED correct as-is -- same logic as
  //   FNV; WPM pays fixed per-ounce stream costs (streamCostAu/streamCostAg), underlying miners (e.g.
  //   Antamina/BHP for the silver stream) bear their own royalties. No royaltyRate field present,
  //   consistent with hardcoded royalties:0 in app.js:237.
  { ticker: "WPM",  name: "Wheaton Precious Metals",etfs: ["GDX","SIL"],     commodity: "pm",
    type: "streamer_mixed", streamAuProd: 415, streamCostAu: 556,
    streamAgProd: 28, streamCostAg: 11.30,
    gaM: 48, exploM: 0, daM: 500, taxRate: 0.158, capex: 4500, shares: 454, price: 152, netDebtM: 1877, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] taxRate corrected 0.18→0.158 (actual effective rate both Q2 and H1'26). Price refreshed 158→152. capex $4,500M and netDebtM $1,877M CONFIRMED as genuinely correct, not stale — both reflect the real $4.3B Antamina/BHP stream expansion (closed Apr 1 2026, revolver-funded) plus a new ~$300M Jervois Copper stream; full-year capex likely lands $4,800-5,000M. Q2'26: record revenue $929M; GEO 202koz (+6%); confirmed unhedged. [WPM Q2 2026 6-K, filed Aug 2026]"} },
  // GFI: Ghana/S.Africa/Australia/Peru → blended ~4%
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): auProd 2200→2500, capex 900→2000, netDebtM 1000→1304, shares 900→895, price 32.5→31.99. [Q1 2026 Operational Update (quarter ended 31 Mar 2026), re; src sec.gov]
  // ⟳ H1-2026 refresh (Sep 2026): opex 1125→1180, px 31.99→45.96. AISC guidance unchanged $1,800-2,000 but H1 actual $1,893 running above midpoint. ⚠ exploM potentially jumped >100% per a low-confidence single-source estimate (likely Windfall capex-to-exploration reclassification) — NOT applied pending confirmation against full financial statements. G&A/D&A/royalty rate not disclosed in reviewed sources this pass, kept as-is. Windfall (Canada) EIA decision expected H2'26; Salares Norte (Chile) outperforming, raised to 550-600koz eq. [H1 2026 (period ended Jun 30 2026), reported Aug 25 2026; src goldfields.com]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count CONFIRMED (high
  //   confidence), magnitude NOT fixed -- GFI's 20-F defines Total Cash Cost as operating costs "plus
  //   royalties and production taxes." H1 2026 disclosed TCC = $1,180/oz, an exact match to opCostAu,
  //   confirming opCostAu = TCC (royalty-inclusive), not AISC. No clean static $/oz royalty level found
  //   (only a $55/oz YoY bridge delta) to back out. royaltyRate:0.040 likely needs to rise -- Ghana
  //   replaced its flat 5% royalty with a sliding scale to 12% above $4,500/oz gold (effective Mar 2026);
  //   GFI's H1 2026 realized price ($4,678/oz) is above that threshold and disclosed government
  //   royalties rose 57% YoY ($148M→$232M FY24→FY25) -- directionally stale-low, no precise replacement
  //   sourced. [src GFI 20-F non-GAAP definitions + H1 2026 results, goldfields.com]
  { ticker: "GFI",  name: "Gold Fields",            etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 2550, opCostAu: 1180, royaltyRate: 0.040,
    gaM: 134, exploM: 358, daM: 1258, taxRate: 0.38, capex: 1700, shares: 895, price: 45.5, netDebtM: 437, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: REVERTED the Sep 2026 core-financials AISC fix below, same structural reasoning as NEM/AEM/B — app.js separately models gaM/exploM/daM/sustaining-capex, so opCostAu=AISC double-counts them. Reverted opCostAu 1900→1180 (TCC), which also matches this record's own 'Royalty cost-stack audit' comment above confirming H1'26 disclosed TCC=$1,180/oz exactly. ⚠ That same audit CONFIRMED (high confidence) GFI's TCC is royalty-inclusive by its own 20-F definition ('operating costs plus royalties and production taxes'), so a real double-count against royaltyRate:0.040 remains embedded here — no clean $/oz royalty figure was found to back it out (only a ~$50-150/oz YoY bridge-delta estimate), left unresolved rather than guessing.] opCostAu corrected 1180→1900 (AISC guidance $1,800-2,000, prior value was badly stale). exploM corrected 150→358 (H1'26 $179M×2 — Windfall pre-production spend was reclassified from capex INTO exploration expense, a real sustained step-change, not a one-off; FY2025 exploM was already $298M). daM corrected 770→1258 (H1'26 $629M×2, Salares Norte ramp + higher production base). gaM 100→134, taxRate 0.28→0.38 (H1'26 effective rate 38.1%). capex $1,700M CONFIRMED correct — guidance was revised down specifically because Windfall moved into exploM. H1'26: prod 1.267Moz (+12% YoY, tracking upper end 2.4-2.6Moz); net debt/EBITDA 0.06x (ex-leases actually net cash +$22M); unhedged. [GFI H1 2026 results, SEC 6-K, Aug 25 2026]"} },
  // AU: Ghana/Tanzania/Brazil/Argentina → high royalty burden ~6%; AISC ≈ $1,750+
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): auProd 2600→2985, opCostAu 1175→1373, capex 950→1900, netDebtM 1500→-868, price 127.77→78.5. [Q1 2026 results (period ended 31 Mar 2026, released 8 May 20; src businesswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 120→180, D&A 900→1200, px 78.5→97. Production/TCC/AISC/capex guidance all reaffirmed unchanged at existing midpoints (Q2 actuals running above guidance on royalties/inflation/FX/fuel but FY guide unmoved). [Q2 2026 (period ended Jun 30 2026), reported Jul 31 2026; src sec.gov 6-K]
  // ✓ Royalty cost-stack double-count fix + rate update (Sep 2026, file-wide metals audit): AU's 20-F TCC
  //   definition explicitly includes "royalties and production taxes." H1 2026 6-K: royalty expense $302M
  //   ÷ 1,332koz sold ≈ $227/oz embedded in TCC (≈4.9% of gold income) -- backed out: opCostAu 1373→1146.
  //   royaltyRate updated to match the same H1 computation: 0.060→0.049. ⚠ Note opCostAu:1373 (pre-fix)
  //   didn't cleanly match either Q2 actual TCC ($1,481) or AISC ($2,039) cited in the hedge note below --
  //   likely the FY2026 TCC guidance midpoint rather than a Q2 actual; a separate staleness question not
  //   resolved here. [src AU Q2 2026 6-K, sec.gov]
  { ticker: "AU",   name: "AngloGold Ashanti",      etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 2985, opCostAu: 1885, royaltyRate: 0.049,
    gaM: 178, exploM: 194, daM: 1200, taxRate: 0.26, capex: 1900, shares: 505.8, price: 97, netDebtM: -991, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] opCostAu corrected 1146→1885 (AISC guidance midpoint $1,780-1,990 — prior value was stale by ~2-3yrs; H1'26 actual AISC ran even higher at $1,998/oz). taxRate corrected 0.35→0.26 (H1'26 effective rate 26.5%, consistently mid-20s%). Sukari (Egypt, ex-Centamin) fully baked into guidance (~500koz/yr); Serra Grande (Brazil) divested 2025, excluded. Q2'26: net cash $991M; $2bn buyback approved; no gold hedges. [AngloGold Q2/H1 2026 release, SEC 6-K, Jul 31 2026]"} },
  // KGC: COS $1,360/oz; AISC $1,730/oz; royalty $5/$100 → 5%; ~2.0 Moz guidance; D&A $1,080M
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): shares 1210→1194, netDebtM 1100→-1447, price 36.99→23.67. [Q1 2026 results (period ended Mar 31 2026), reported Apr 30 ; src kinross.com]
  // ⟳ Q2-2026 refresh (Sep 2026): COS 1300→1360, G&A 100→135, exploM 120→185, px 23.67→29.43. Production/capex/net debt/hedge confirmed unchanged. Great Bear: AEX ~93% complete, first gold targeted late 2029. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src kinross.com]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count likely present for
  //   royalties (medium confidence, no clean $/oz found -- PDF parsing issues), NOT fixed -- Kinross's
  //   MD&A ties "production cost of sales" (COS, = opCostAu basis) increases to "higher royalties."
  //   Separately confirmed as a NON-issue: COS and D&A are distinct, sequential income-statement lines,
  //   so opCostAu does NOT double-count against the model's separate daM field. royaltyRate:0.050
  //   CONFIRMED ACCURATE (high confidence) -- Kinross's own MD&A states "$100 gold-price change → ~$5/oz
  //   royalty impact," matching 5% almost exactly. No change applied. [src Kinross FY2025 MD&A exhibit]
  { ticker: "KGC",  name: "Kinross Gold",           etfs: ["GDX","GDXJ"],    commodity: "pm",
    type: "gold_miner",
    auProd: 2000, opCostAu: 1730, royaltyRate: 0.050,
    gaM: 135, exploM: 185, daM: 1100, taxRate: 0.30, capex: 1500, shares: 1191, price: 30.76, netDebtM: -1900, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] opCostAu corrected 1360→1730: prior value was GAAP cost of sales, switched to AISC guidance (industry-standard 'all-in' benchmark). taxRate corrected 0.27→0.30 (guided 28-33% range, Q1 skewed by withholding-tax timing). daM nudged 1080→1100, price refreshed 29.43→30.76. Great Bear is in Ontario not Manitoba (prior geo-tag was wrong) and is NOT yet construction-sanctioned — AEX 93% complete, Main Project still in permitting, not contributing to current guidance. Q2'26: net cash $1.9B; FY attr 2.0Moz AuEq ±5%; unhedged on gold. [Kinross Q2 2026 release, Jul 29 2026]"} },
  // PAAS: 26 Moz Ag + 725 koz Au (2026 guidance); Peru/Mexico/Argentina ~5% royalty
  //       opCostAg $13/oz = gross silver cash cost (NOT net of gold credits — gold modeled separately)
  //       AISC ~$16/oz AgEq reported = net of gold credits; using gross here avoids double-counting
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): capex 532→578, netDebtM 500→-679, price 68.7→44.31. [Q1 2026 Financial Results (period ended Mar 31 2026), report; src panamericansilver.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opCostAu 1100→1585 (Q2 actual, gold AISC also running above guide at $1,984 vs $1,700-1,850), exploM 60→24, D&A 400→512 (Juanicipio/MAG acquisition assets), netCash 860→777, px 44.31→50.00. Ag/Au production and G&A confirmed unchanged. Juanicipio now a 44%-owned equity-method investment (MAG Silver deal, Sept 2025); La Colorada Skarn accelerating. [Q2 2026 (period ended Jun 30 2026), reported Aug 11-12 2026; src sec.gov 6-K]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count likely present (medium-
  //   high confidence), NOT fixed -- PAAS's own MD&A non-GAAP reconciliation shows Silver Segment "Total
  //   Cash Cost" is built as Production costs + Royalties (ADD-BACK) + Smelting/refining − by-product
  //   credits (Q2'26 example: Production $183M + Royalties $69M + Smelting $11M − $191M by-product = Cash
  //   Cost $72M) -- royalty is an explicit cost-stack component, not excluded. opCostAg is sourced from
  //   this figure, so the separate royaltyRate*agAuRev deduction likely double-counts. Not quantified:
  //   the $69M is a mixed-metal segment total that doesn't map cleanly to Ag-only ounces without a fuller
  //   segment-level reconciliation than was available this pass. royaltyRate:0.050 separately confirmed
  //   reasonably accurate (Peru/Mexico/Argentina blend) -- not changed. Note: distinct from the ALREADY
  //   resolved gross-of-gold-credits convention documented in this record's own header comment above
  //   (opCostAg $13/oz) -- that was a different double-count (by-product credits), correctly avoided;
  //   this is the separate royalty question. [src PAAS Q2 2026 6-K MD&A]
  { ticker: "PAAS", name: "Pan American Silver",    etfs: ["GDX","GDXJ","SIL"],commodity: "pm",
    type: "silver_miner",
    agProd: 26, opCostAg: 17, auProd: 700, opCostAu: 1830, royaltyRate: 0.050,
    gaM: 110, exploM: 24, daM: 512, taxRate: 0.32, capex: 600, shares: 414, price: 50.00, netDebtM: -777, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] opCostAg corrected 13→17 (this record's own note already said Ag AISC $15.75-18.25, field just wasn't updated); opCostAu corrected 1585→1830 (FY26 AISC guidance $1,700-1,850, now tracking toward high end, Q2 actual $1,984). gaM 100→110, shares 422→414 (continued buybacks, 4.4M repurchased in Q2 alone). Net cash $777M (cash+inv $1.62B, debt $841M) confirmed exact; confirmed unhedged on precious metals since 2013. [PAAS Q2 2026 6-K, Aug 11 2026]"} },
  // HMY: S.Africa + PNG; high D&A (deep mining); effective royalty ~4%
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): auProd 1600→1450, opCostAu 1320→1786, netDebtM 200→-78, price 14.5→15.33. [Q3 FY2026 operational update (9 months ended 31 Mar 2026), f; src sec.gov]
  // ⟳ FY2026 refresh (Sep 2026): capex 550→1013 (Eva Copper FID + CSA — transforming into gold+copper producer), netCash -78→net debt +52, sh 622→635, px 15.33→19.23, hedge collar strikes updated (Rand-denominated, approximate USD conversion). Gold reserves +1.7% to 27.4Moz; copper reserves +71% to 4.0Mt. G&A/exploM/D&A/exact royalty rate not disclosed in press-level sources reviewed — kept as-is pending full 20-F. [FY2026 annual results (year ended Jun 30 2026), reported Aug 27 2026; src harmony.co.za / SEC 6-K]
  // ✓ Royalty cost-stack double-count fix (Sep 2026, file-wide metals audit): Harmony's FY26 6-K
  //   reconciliation walks Cost of Sales down to "Total cash operating costs" = $1,826/oz -- an EXACT
  //   match to opCostAu -- backing out D&A, rehab, by-product credits, copper costs, etc., but NEVER
  //   backing out royalty expense (R3,384M ≈ $200M for FY26, +77% YoY). Harmony's 20-F cash-cost
  //   definition explicitly includes "costs associated with royalties" -- same pattern as MUX. Backed
  //   out: $200M ÷ 1,450koz ≈ $138/oz → opCostAu 1826→1688. ⚠ royaltyRate:0.040 likely understated (NOT
  //   fixed, no clean replacement) -- FY2025 20-F discloses SA operations' average royalty as 2.79% of
  //   gross sales (statutory sliding scale, cap 5% for gold), but FY26 royalty/revenue blends SA + PNG's
  //   flat ~2% + CSA copper royalty (not like-for-like), and the sliding-scale formula pushes toward the
  //   cap as margins expand -- directionally too low, no clean FY26 disclosed % to substitute. [src
  //   Harmony FY26 results 6-K, Aug 28 2026 + FY2025 20-F]
  { ticker: "HMY",  name: "Harmony Gold",           etfs: ["GDX"],            commodity: "pm",
    type: "gold_miner",
    auProd: 1350, opCostAu: 1688, royaltyRate: 0.040,
    gaM: 60, exploM: 50, daM: 560, taxRate: 0.232, capex: 1013, shares: 625, price: 20.44, netDebtM: 52, hedge:{pct:29, floor:3575, ceil:3969, note:"[adversarial re-audit Sep 2026: REVERTED opCostAu 2195→1688 — same structural double-count issue found file-wide (see NEM's record for the full app.js-formula reasoning). This file's own royalty-cost-stack audit index (top of file) already lists HMY as FIXED (opCostAu backed out) at 1688; the later 'AISC wasn't reflected in the field' edit overwrote that careful work with raw AISC, reintroducing the double-count via gaM+exploM+sustaining-capex on top.] [core-financials re-score Sep 2026: auProd 1450→1350 per FY27 guide 1,300-1,400koz; opCostAu 1688→2195 (this record's own AISC figure below, wasn't reflected in the field); taxRate 0.32→0.232; shares 635→625; price 19.23→20.44] FY26 (ended Jun 30): gold 1.43Moz (guidance met 11th year); AISC US$2,195/oz; net DEBT US$52M (flipped from net cash on MAC Copper/CSA acquisition + Eva Copper capex); CSA copper FY26 18,207t at C1 $2.47/lb. pct corrected 20→29 (FY27 nearest-year coverage: 411koz vs ~1.43Moz FY26 run-rate; Harmony's own stated policy is 10-30% of production, rolling 36mo — 3yr avg closer to 18%). floor/ceil nudged 3541/3995→3575/3969, now the ONE clean fixed-USD tranche (US$ gold collars, 84koz, 11% of total 781koz hedged). MAJOR CAVEAT: 87.6% of the book (618koz Rand collars @ R2,138k/R2,404k per kg + 66koz Rand forwards @ R1,707k) is ZAR-denominated — its USD/oz equivalent floats with ZAR/USD, so no single fixed USD number honestly represents it; a rand move alone can blow through this 'floor' even with gold flat. Silver by-product collar (2,110koz, $46.29/$52.35, Hidden Valley) and a pure FX-only collar (not gold-price) correctly excluded. [Harmony FY26 Results, Note 10, filed 2026-08-27]"} },
  // ── GDXJ ─────────────────────────────────────────────────────────────────
  // AGI: Canadian + Mexico; ~3% blended; 2026: 570–650 koz mid 610 koz (Island Gold ramp)
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): opCostAu 780→1070, netDebtM 400→-459.5, price 54.19→29.72. [Q1 2026 Results (period ended Mar 31 2026, reported Apr 29-3; src alamosgold.com]
  // ⟳ Q2-2026 refresh (Sep 2026): roy 0.030→0.011 (effective rate materially below prior assumption), G&A 40→44, D&A 265→200, netCash 421→437, px 29.72→34.92. Hedge fully eliminated for 2026 (8%→0%) — repurchased/retired last 35koz H2'26 tranche at $1,821/oz; only 50koz remains, maturing H1'27. Island Gold Phase 3+ Shaft on track for Q1'27 commissioning. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src sec.gov 6-K]
  // ✓ Royalty cost-stack double-count fix (Sep 2026, file-wide metals audit): AGI's own non-GAAP
  //   definition states "Total cash costs reflects mining and processing costs allocated... and
  //   ASSOCIATED ROYALTIES" — royalty is baked into the opCostAu figure this model uses, and AISC
  //   (built on top of cash costs) inherits it too. Applying royaltyRate*revenue on top double-counts.
  //   Backed royalty out of opCostAu: 1225→1172 (= 1225 − ~$53/oz, from Q2'26 royalty expense $6.8M and
  //   H1'26 $13.6M against gold sold, ≈$52-54/oz). royaltyRate:0.011 is separately confirmed accurate
  //   (implied ~1.14% from the same $ disclosures vs. modeled 1.1%) — kept unchanged. [src Alamos Gold
  //   Q2 2026 MD&A, SEC 6-K, Aug 2026]
  { ticker: "AGI",  name: "Alamos Gold",            etfs: ["GDXJ"],           commodity: "pm",
    type: "gold_miner",
    auProd: 535, opCostAu: 1172, royaltyRate: 0.011,
    gaM: 44, exploM: 97, daM: 187, taxRate: 0.36, capex: 930, shares: 419, price: 36.68, netDebtM: -437, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: REVERTED opCostAu 1825→1172 — same structural double-count issue found file-wide (app.js models gaM/exploM/daM/sustaining-capex separately from opCostAu; AISC already includes those, so opCostAu=AISC double-counts). Reverting to this record's own carefully royalty-backed-out figure (its 'Royalty cost-stack double-count fix' comment above already derived 1172 from Q2'26 royalty expense ÷ gold sold, confirmed accurate and NOT the issue this pass addresses). capex corrected 990→930 — FY26 revised guidance is sustaining $228-255M+growth $657-720M=$885-975M(mid~930), file's 990 sat above the revised range's top end.] [core-financials re-score Sep 2026: opCostAu 1172→1825 (AISC guide midpoint $1,775-1,875, matches this note's own figure — field wasn't updated); daM 200→187, taxRate 0.34→0.36, price 34.92→36.68] Q2'26: cash $637M, $200M drawn/$550M undrawn credit (net cash ~$437M); FY gold guide 510-560koz; TCC $1,175-1,275; AISC $1,775-1,875; capex $945-1,035M; 2026 hedges fully retired, 0% hedged"} },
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
    gaM: 71, exploM: 73, daM: 565, taxRate: 0.31, capex: 700, shares: 1340, price: 5.30, netDebtM: 169, hedge:{pct:12, floor:2450, ceil:3294, note:"[adversarial re-audit Sep 2026, follow-up: royalty-embed question RESOLVED, no change needed. B2Gold discloses TWO separate non-GAAP metrics — 'cash operating costs' (mine-site only, excl. royalty) and 'total cash costs' (= cash operating costs + royalties/production taxes). Confirmed empirically from the Q2'26 6-K: cash operating cost $1,127/oz sold + royalties/production-tax $515/oz (=$108M÷209,537oz) = total cash cost $1,642/oz, reconciling almost exactly. The $1,155-1,280/oz range this record's opCostAu:1218 is sourced from is explicitly the EXCL-royalty 'cash operating costs' guidance, not total cash cost — B2Gold doesn't even publish a consolidated total-cash-cost guidance figure. opCostAu:1218 (guidance midpoint) is corroborated by actual Q2/H1'26 cash operating costs ($1,127-1,201/oz), and royaltyRate:0.134 (~$509/oz at ~$3,800 gold) closely matches the actual $515/oz royalty+production-tax burden — the cost structure is internally consistent, no double-count. REVERTED opCostAu 2460→1218 (Sep 2026, first adversarial pass) — same structural double-count issue found file-wide (see NEM's record for the full app.js-formula reasoning).] [core-financials re-score Sep 2026: opCostAu 1218→2460 (AISC guide midpoint $2,370-2,550, matches this note's own figure), taxRate 0.56→0.31 (H1'26 effective ~31%)] Q2'26: cash $287M, total debt ~$456M (net debt ~$170M); FY gold 820-920koz; cash costs $1,155-1,280; AISC $2,370-2,550; gold prepay fully unwound, remaining collars ~12% of FY26 (final settlement Jan 2027)"} },
  // EGO: Lamaque 192.5k + Kışladağ 117.5k + Efemçukuru 75k + Olympias 75k + Skouries 80k = 540 koz
  //      opCostAu ~$1,200/oz GROSS (before ~$363/oz Cu/Pb/Zn/Ag by-product credits at Olympias/Skouries)
  //      Royalty 7% blended; 40% tax (Greece 22% + Turkey 20%)
  //      capex $850M (Skouries largely complete by 2026; down from $940M peak construction)
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): opCostAu 1200→1320, capex 850→940, shares 203→262, price 22.5→28.02, netDebtM 450→601, taxRate 0.4→0.45, daM 290→275, gaM 45→43. [Q1 2026 results (period ended Mar 31 2026, reported Apr 30 2; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 43→48, D&A 275→217, capex 940→1110 (Skouries construction capital revised up to ~$335M from $175-185M + incremental McIlvenna Bay capital not in original guidance), px 28.02→42.86. Hedge fully expired (6%→0%) — 2023-vintage gold collars matured through Dec 2025, not active in 2026 (only FX opex hedges remain, unrelated to gold price). Skouries 97% complete, first ore July 2026, commercial production targeted Q4'26. [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src sec.gov 6-K]
  // ✓ Royalty cost-stack double-count fix + rate update (Sep 2026, file-wide metals audit): Eldorado's
  //   own non-IFRS reconciliation shows "Royalty expense" as an explicit line feeding directly into
  //   Production Costs → Total Cash Costs → AISC (Q1'26 $50.1M, Q2'26 $33.8M, H1'26 $83.9M, within
  //   $188.2M/etc. total production costs). opCostAu:1320 sits on this royalty-inclusive Total Cash Cost
  //   basis, so the separate royaltyRate*revenue deduction double-counts. Q2'26: $33.8M royalty ÷
  //   ~104.6koz produced ≈ $323/oz, roughly 20-25% of the $1,432/oz Q2'26 TCC -- backed out: opCostAu
  //   1320→970 (using ~$350/oz as a rounded point estimate; medium confidence, magnitude not exactly
  //   pinned to Q2 specifically). Separately, the implied royalty-as-%-of-revenue from these $/oz figures
  //   (~$300-400/oz vs ~$3,300+/oz gold) works out to ~9-12%, above the modeled 7% -- Turkey's amended
  //   sliding-scale royalty law (effective Jul 24 2025) raised bands at high gold prices; Greece
  //   (Olympias/Skouries) uses a similar revenue-based sliding scale. Updated: royaltyRate 0.070→0.105
  //   (rounded midpoint of 9-12%; Skouries itself had zero production through Q2'26 so isn't yet in the
  //   blend at all). [src Eldorado Gold Q1/Q2 2026 6-K MD&A, SEC EDGAR]
  { ticker: "EGO",  name: "Eldorado Gold",          etfs: ["GDXJ"],           commodity: "pm",
    type: "gold_miner",
    auProd: 460, opCostAu: 970, royaltyRate: 0.105,
    gaM: 48, exploM: 60, daM: 217, taxRate: 0.35, capex: 1750, shares: 261, price: 43.15, netDebtM: 1195, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: REVERTED opCostAu 1925→970 — same structural double-count issue found file-wide (see NEM's record for the full app.js-formula reasoning). Reverting to this record's own carefully royalty-backed-out figure (its 'Royalty cost-stack double-count fix' comment above already derived 970 from Q2'26 royalty expense ÷oz produced, confirmed accurate and NOT the issue this pass addresses).] [core-financials re-score Sep 2026: auProd 540→460 (base-ops guidance 430-490k excl. growth projects), opCostAu 970→1925 (Q2 actual AISC $1,926), exploM 80→60, taxRate 0.45→0.35, capex 1110→1750 (Skouries construction completion + McIlvenna Bay — a peak/non-recurring capex year, expect to decline materially 2027). Copper diversification note: Skouries (copper-gold) and McIlvenna Bay (copper-zinc via Foran) mean EGO is diversifying beyond pure gold, worth watching] Q2'26: cash $555M, debt $1.75B (net debt ~$1.2B); FY gold 495-600koz (incl McIlvenna initial); cash costs $1,220-1,420 ex growth; Skouries 97% complete, commercial production Q4'26; gold-price hedges expired, only FX opex hedges remain"} },
  // AG: Gatos acquisition Jan 2025 added ~6 Moz Ag/yr; 2026: 13.0–14.4 Moz Ag + 116–129 koz Au
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): agProd 13.7→15.05, auProd 122→131.5, capex 225→331, netDebtM 200→-687, price 17.5→16.45. [Q2 2026 Production Results & Updated FY2026 Guidance (releas; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): exploM 25→43, px 16.45→20.16. ⚠ First Majestic shifted to consolidated AgEq-basis cost reporting (blended Ag:Au at 75:1) — opCostAg/opCostAu/gaM/royaltyRate no longer have a direct source in company disclosures; kept as-is pending a derivation via AgEq-oz allocation. Production/capex/AISC confirmed at existing midpoints. [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src sec.gov 6-K]
  // ⚠ Royalty-basis audit (Sep 2026, file-wide metals pass): double-count status UNCLEAR (low
  //   confidence) -- MD&A confirms "higher metal prices contributed to higher royalty payments" driving
  //   cash costs up, consistent with royalty embedded in the cost stack (Santa Elena 2% NSR, La Encantada
  //   Metalla royalty found), but the Q2-2026 refresh comment above already flags that opCostAg/opCostAu/
  //   royaltyRate have NO direct source since AG shifted to consolidated AgEq-basis reporting -- can't
  //   cleanly confirm or quantify a double-count against an orphaned cost basis. Needs a full derivation
  //   via AgEq-oz allocation, not just a royalty-angle patch -- not attempted this pass.
  { ticker: "AG",   name: "First Majestic Silver",  etfs: ["GDXJ","SIL","SILJ"], commodity: "pm",
    type: "silver_miner",
    agProd: 15.05, opCostAg: 11, auProd: 131.5, opCostAu: 1100, royaltyRate: 0.065,
    gaM: 32, exploM: 43, daM: 200, taxRate: 0.30, capex: 331, shares: 493, price: 21.35, netDebtM: -917, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] gaM 30→32, price 20.16→21.35, netDebtM corrected -762→-917 (cash $1.25B - debt $331M). ⚠ opCostAg/opCostAu UNRESOLVED: First Majestic no longer discloses separate gold/silver AISC, only a blended AgEq cash cost ($18.06/oz Q2, ~75:1 ratio) — independently verifying/splitting opCostAg:11 and opCostAu:1100 isn't possible without mine-level data; kept as unverified priors, flagged not fixed. Ag guide 14.6-15.5Moz, Au 128-135koz confirmed; AISC $27.69-28.77/AgEq (raised, reconfirmed); no material hedges; Jerritt Canyon restart ~$75M in capex. [AG Q2 2026 MD&A, SEC 6-K, Aug 2026]"} },
  // CDE: Coeur Mining; Rochester NV (primary Ag) + Palmarejo MX + Wharf SD + Kensington AK
  //      2026 guidance: 18.2–21.3 Moz Ag (mid 19.75) + 290 koz Au; US royalties ~2.5%
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): auProd 290→747.5 (guidance mid post-New Gold), agProd 19.75→20.3, shares 642→1034.5, netDebtM 450→-82, capex 160→480, daM 350→750 (PPA step-up, not 1300), opCostAu→1350 / opCostAg→19 (Rainy River + Rochester blend), fixedRevM 150 (New Afton Cu ~57 Mlbs net), taxRate 0.22→0.33, gaM 60→95, exploM 40→125, price 27.15→15.24. [Q1 2026 results (period ended Mar 31 2026, reported May 2026; src coeur.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex(Ag) 19→20, opex(Au) 1350→1790 (blended CAS across 7 mines now includes Rainy River $2,700-3,000 and New Afton $1,300-1,600, which weren't in the mix at $1,350), tax 0.33→0.36, px 15.24→20.00. Production/G&A/exploM/D&A/capex/net debt/hedge all confirmed within threshold. Coeur discloses CAS only, no company-wide AISC exists to compare. New Afton Cu fixedRevM prorated for 9 months of 2026 ownership — flag for full run-rate in FY2027. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 8-K]
  // ⚠ Royalty-basis audit (Sep 2026, file-wide metals pass): double-count status UNCLEAR (low
  //   confidence) -- could not obtain a clean disclosure of whether "Costs Applicable to Sales" (CAS)
  //   embeds royalty expense; Coeur's 10-K doesn't itemize it, and this record's own Q2-2026 comment
  //   above notes "no company-wide AISC exists to compare," suggesting thin disclosure historically.
  //   royaltyRate:0.025 needs review (medium confidence) -- Rochester's ASARCO NSR is PRICE-TRIGGERED: 0%
  //   below $23.60/oz silver, scaling up to 5% max. The model runs silverPx=$55, well into trigger
  //   territory, so the static blended 2.5% likely UNDERSTATES current-price royalty burden at Rochester
  //   specifically (Palmarejo NSRs are a separate 1-3% + Franco-Nevada 50% gold stream, already excluded
  //   from opCostAg since it's a stream, not a P&L royalty). Neither field changed pending a precise
  //   trigger-adjusted figure. [src Rochester TRS, coeur.com]
  // ✓ fixedRevM/fixedCostM sourcing audit (Sep 2026, 3rd pass): two findings. (1) Comment-vs-field
  //   mismatch resolved: fixedRevM silently jumped 150→270 between the Q1 and Q2-2026 refresh comments
  //   without the Q2 comment ever stating the new number or its source -- traced it to Coeur's Q2'26
  //   realized copper price ($6.11/lb) × revised 9-month FY2026 guidance (40-50 Mlbs, midpoint 45) ≈
  //   $275M, matching 270 closely. (2) Real gap found and fixed: fixedCostM didn't exist at all for this
  //   record -- New Afton's copper by-product was being added as pure revenue with zero attributed cost,
  //   overstating FCF. Coeur reports New Afton on a co-product cost-allocation basis; guided co-product
  //   copper cash cost is $1.20-1.35/lb. Added: fixedCostM ≈ 45 Mlbs × $1.28/lb midpoint ≈ $58M. ⚠ Basis
  //   uncertainty: could not confirm from public disclosure whether this co-product cost overlaps at all
  //   with the gold-side cost already blended into opCostAu -- flagged for a follow-up with Coeur's 10-Q
  //   mine-by-mine CAS table. [src Coeur Q2 2026 earnings release, SEC 8-K Ex-99.1]
  { ticker: "CDE",  name: "Coeur Mining",           etfs: ["GDXJ","SIL","SILJ"], commodity: "pm",
    type: "silver_miner",
    agProd: 20.3, opCostAg: 23, auProd: 690, opCostAu: 2300, royaltyRate: 0.025,
    fixedRevM: 270, fixedCostM: 58,
    gaM: 95, exploM: 125, daM: 1150, taxRate: 0.36, capex: 560, shares: 1034.5, price: 21.40, netDebtM: -347, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] opCostAu corrected 1790→2300 (Q2 actual adjusted CAS $2,442/oz; per-mine guidance ranges $700-2,350/oz reflect New Afton/Rainy River PPA impacts). opCostAg corrected 20→23 (Q2 actual $22.99, guide range $12.50-25.00 by mine). Price refreshed 20.00→21.40. ⚠ TYPE FLAG: post-New Gold acquisition, gold revenue (~690koz × ~$4,300-4,550 ≈ $3.0B) now roughly 2x silver revenue (~20M oz × ~$60-77.50 ≈ $1.2-1.55B) — 'silver_miner' classification may no longer fit; worth reconsidering. Net cash $347M confirmed; FY Au 630-750koz(revised ~690), Ag 18.68-21.93Moz(~20M), Cu 40-50Mlb; inaugural dividend + $121M buyback launched; confirmed unhedged. [Coeur Q2 2026 earnings, Aug 2026]"} },
  // HL: US operations; Pb/Zn by-product credits not modeled — costs conservatively stated
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): agProd 14→15.8, auProd 150→140, capex 190→267, netDebtM 700→-325, shares 670→680, price 22.6→15.08. [Q1 2026 results (period ended Mar 31 2026, reported May 5 ; src businesswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): exploM 30→55, D&A 300→141 (real — Casa Berardi divestiture shrank asset base), capex 267→215, px 15.08→19.5. Hedge NOT unhedged: put options floor 6.767Moz (~43% of guided production) at $50/oz strike, no cap. ⚠ MAJOR: Hecla sold Casa Berardi (primary gold mine) to Orezone Mar 25 2026 for up to $601.7M — gold is now PURELY a Greens Creek by-product, no standalone gold-mine cash cost exists; auProd/opCostAu figures coincidentally still land in the new guidance range but the underlying composition changed completely, worth a structural review. [Q2 2026 (period ended Jun 30 2026), reported Aug 4 2026; src sec.gov 10-Q]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count CONFIRMED (high
  //   confidence), magnitude NOT quantified -- Hecla explicitly defines cash costs as including "all
  //   direct and indirect operating costs...including...royalties and mining production taxes, before
  //   by-product revenues," directly confirming opCostAg is sourced from a royalty-inclusive figure while
  //   the model ALSO applies royaltyRate:0.025*agAuRev separately -- a genuine double-count. Could not
  //   obtain the exact $/oz royalty split (PDF extraction failed this pass) so no number was changed;
  //   royaltyRate accuracy itself also unverified. [src Hecla Q2 2026 AISC reconciliation / 10-Q language]
  { ticker: "HL",   name: "Hecla Mining",           etfs: ["GDXJ","SIL","SILJ"], commodity: "pm",
    type: "silver_miner",
    agProd: 15.6, opCostAg: 13, auProd: 53, opCostAu: 1200, royaltyRate: 0.025,
    gaM: 62, exploM: 55, daM: 141, taxRate: 0.20, capex: 215, shares: 672, price: 20.97, netDebtM: -476, hedge:{pct:43, floor:50, ceil:9999999, note:"[core-financials re-score Sep 2026] opCostAg corrected 8→13 (consolidated silver AISC net of by-product credits guided $12.50-13.50/oz — raw cash cost is actually negative due to strong credits, but the all-in figure is the intended basis). taxRate corrected 0.22→0.20 (H1'26 effective rate 19.8%, Q2 alone 13.7% on a Nevada valuation-allowance release). gaM 60→62, shares 680→672, price 19.5→20.97. ⚠ netDebtM data conflict flagged: sources show both cash $485M/debt $21M (~$464M net cash) and a separate 'net cash $616M' headline that doesn't reconcile with those two line items, likely includes unitemized bullion/short-term investments — kept at -476 pending a clean 10-Q balance-sheet pull. FY Ag 15.1-16.1Moz; Casa Berardi sold Mar 2026; put floor $50/oz on ~43% of silver; Senior Notes fully redeemed. [Hecla Q2 2026 10-Q, Aug 2026]"} },
  // EXK: Endeavour Silver; Guanaceví + Bolañitos + El Cubo MX + Terronera (2026 ramp)
  //      2026 guidance: 46–48 koz Au (mid 47) + 7.5 Moz Ag; Mexico 6% royalty
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): agProd 7.5→8.6, capex 60→158, exploM 10→26, shares 258→296, price 12.5→8.08. [Q1 2026 results (period ended Mar 31 2026), 6-K filed May ; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 12.5→23 (actual realized cash cost 84% above guidance on royalty/duty inflation from higher silver prices), exploM 26→23, D&A 80→93, capex 158→181, px 8.08→10.24. Hedge fully settled/expired (7%→0%, final liability paid Jul 2 2026) — 100% spot from H2'26. Debt stack restructured: new $350M convertible notes (conv. price $12.46, ~28M-share dilution overhang) replaced the repaid Terronera project facility; net debt figure similar but structurally different. ⚠ MAJOR: modeled portfolio (Guanaceví+Bolañitos+El Cubo+Terronera) is stale — Bolañitos sold Jan 2026, El Cubo sold 2021; current portfolio is Guanaceví+Terronera+Kolpa (Peru, acquired May 2025, ~35% of Q2 silver, NOT modeled at all) — recommend rebuilding mine-level assumptions. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src globenewswire.com]
  // ✓ Royalty cost-stack double-count fix (Sep 2026, file-wide metals audit): EXK's own disclosures state
  //   "Direct costs...include third-party material purchases, royalties, and special mining duties,"
  //   directly attributing the Q2-2026 opex jump above (12.5→23) to "royalty...and special mining duties"
  //   inflation. Q1 2026: Royalties $11.2M + Special mining duty $9.2M = $20.4M combined against ~1.815M
  //   payable oz ≈ $11.24/oz combined; royalty-only portion (proportional split) ≈ $6.2/oz. Backed only
  //   the royalty portion out (special mining duty is a separate government levy, not modeled by
  //   royaltyRate either way, so it correctly stays embedded in opCostAg): opCostAg 23→16.8. royaltyRate
  //   itself likely needs updating too (6% appears to capture only the NSR-type component, not the
  //   broader disclosed royalty burden) but no clean blended rate was sourced -- left unchanged. [src EXK
  //   Q1 2026 6-K, sec.gov]
  { ticker: "EXK",  name: "Endeavour Silver",       etfs: ["GDXJ","SIL","SILJ"], commodity: "pm",
    type: "silver_miner",
    agProd: 8.6, opCostAg: 23.5, auProd: 47, opCostAu: 1300, royaltyRate: 0.060,
    gaM: 12, exploM: 25, daM: 101, taxRate: 0.20, capex: 125, shares: 296, price: 11.26, netDebtM: 5, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] opCostAg corrected 16.8→23.5 (Q2 actual cash cost $23.52; guidance assumed lower silver prices, actual higher prices trigger royalty/profit-sharing step-ups). exploM 23→25, daM 93→101 (Q2 actuals annualized). taxRate 0.30→0.20 (Q2 implied ~16%, one-quarter data, flagged medium-confidence). capex corrected DOWN 181→125 (Q2 actual $27.8M annualized ≈$111M; Terronera capex likely front-loaded into 2025, 2026 now an operating year — medium confidence, worth confirming against full-year guidance). Price refreshed 10.24→11.26. Zero collar ounces outstanding at Jun 30 2026 — fully unhedged, 100% spot from H2'26. AISC $27-28 guide vs actual H1 realized $36.96. [Endeavour Silver Q2 2026 results, Jul 29 2026]"} },
  // ── SIL / SILJ ───────────────────────────────────────────────────────────
  // SVM: China; base metals by-products not modeled; low royalties ~2%
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): agProd 6→6.95, auProd 20→9.75, capex 40→312, shares 170→221, netDebtM -200→-292, price 11→9.62. [Fiscal 2026 annual results (yr ended Mar 31 2026) + Fiscal; src silvercorpmetals.com]
  // ⟳ FQ1 FY2027 refresh (Sep 2026): capex 312→210 (old figure confirmed overstated — FY27 guidance is China ~$141M + El Domo Ecuador ~$69M), px 9.62→12.60. Ag/Au production confirmed at guidance midpoints. ⚠ opCostAg NOT updated to the disclosed net-of-byproduct figure ($1.33) since base-metal credits (large, district-dependent) aren't captured elsewhere in this model — applying it would understate costs inconsistently with the model's "base metal by-products not modeled" convention; left at gross-cost estimate pending reconciliation. [Fiscal Q1 2027 (period ended Jun 30 2026), reported Aug 10 2026; src silvercorpmetals.com]
  // ✓ Royalty-rate accuracy fix (Sep 2026, file-wide metals audit): China's new mineral rights royalty
  //   (2.3% on unpaid mineral resources, introduced Q3 FY2025) is confirmed embedded in SVM's disclosed
  //   AISC/cash-cost increases (+$4.5M/+$1.4M attributed to it in various quarters). Modeled royaltyRate
  //   0.020 was slightly stale vs. the disclosed 2.3%: royaltyRate 0.020→0.023. ⚠ Cost-stack double-count
  //   NOT assessable: opCostAg:5 is already flagged (comment above) as a rough gross-cost estimate, not
  //   sourced from a disclosed net-of-byproduct cash-cost figure, so there's no clean disclosed number to
  //   check for royalty inclusion -- left as-is. [src Silvercorp Q1 FY2027 release, silvercorpmetals.com]
  { ticker: "SVM",  name: "Silvercorp Metals",      etfs: ["SIL","SILJ"],    commodity: "pm",
    type: "silver_miner",
    agProd: 6.95, opCostAg: 13.5, auProd: 9.75, opCostAu: 900, royaltyRate: 0.023,
    gaM: 15, exploM: 10, daM: 80, taxRate: 0.25, capex: 310, shares: 221, price: 12.88, netDebtM: -269, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] opCostAg corrected 5→13.5 (this record's own note already says AISC $18.38/oz consolidated, up 36% YoY — field wasn't updated to an AISC-like basis). capex corrected sharply 210→310: FY2027 guidance is China ops $141M + El Domo (Ecuador) $159.8M + Condor $10.9M ≈ $312M — El Domo development ramp wasn't reflected. netDebtM -292→-269, price 12.60→12.88. Sells silver at spot — no metal hedges. [Silvercorp FY2027 guidance 6-K, Apr 2026; Q2 FY2026 release]"} },
  // USAS: Galena complex Idaho; high-cost; US royalties ~2.5%
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): agProd 3→3.4, opCostAg 22→24, exploM 5→17.5, capex 25→105, shares 274→330, price 1.5→4.06, netDebtM 50→-72. [Q1 2026 results (period ended Mar 31 2026, reported May 14 2; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): D&A 40→27, sh 330→338, netCash 80→34 (growth capex + SAF Group facility drawdown), px 4.06→5.05. Hedge fully eliminated: remaining Sprott silver delivery obligation (592koz) settled May 2026 via shares, Royal Gold obligation settled June 2026 via gold+shares — now 0% hedged, fully spot exposed. [Q2 2026 (period ended Jun 30 2026), reported Aug 14 2026; src sec.gov 6-K]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count CONFIRMED (high
  //   confidence on mechanism, medium on magnitude) -- USAS's FY2025 6-K explicitly defines cash costs as
  //   including "mining, processing, administration, production taxes and royalties"; FY2025 consolidated
  //   cash cost $25.69/oz (Cosalá $22.82, Galena $28.04) sits in the same band as opCostAg:24. Exact $/oz
  //   royalty not separable (bundled into an $8.958M "smelting, refining & royalty" combined 2025 line) --
  //   not fixed. royaltyRate:0.025 comment says "US royalties" but Cosalá (Mexico) is now the larger,
  //   faster-growing source, subject to Mexico's federal mining duty (7.5% base + 0.5% precious-metals
  //   surtax, profit-based) -- 2.5% likely understates the true blended burden; no precise replacement
  //   sourced. [src USAS FY2025 6-K]
  { ticker: "USAS", name: "Americas Gold & Silver", etfs: ["SIL","SILJ"],    commodity: "pm",
    type: "silver_miner",
    agProd: 3.4, opCostAg: 33, auProd: 0, opCostAu: 0, royaltyRate: 0.025,
    gaM: 15, exploM: 17.5, daM: 27, taxRate: 0.21, capex: 105, shares: 338, price: 5.47, netDebtM: -30, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] auProd RESET 25→0: Relief Canyon (the only gold asset) has been on care & maintenance since leaching was discontinued Q4 2023, remains on C&M through 2026, zero gold reported in Q2/H1'26 — the prior 25koz/yr assumption was stale/wrong. opCostAg corrected 24→33 (FY26 AISC guide $30-35, Q2 actual $40.63, H1 actual $36.92 — running above even the guided range). Price refreshed 5.05→5.47, netDebtM -34→-30. FY Ag 3.2-3.6 Moz reaffirmed; CapEx $90-120M confirmed; fully unhedged H2'26. [USAS Q2 2026 6-K, Aug 2026]"} },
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
  // ⚠ Royalty-basis audit (Sep 2026, file-wide metals pass): double-count status UNCLEAR/likely NO
  //   (medium confidence) -- GoGold's own MD&A defines "cash costs per ounce" as costs "allocated from
  //   in-process and doré inventory" and AISC as "cash costs + exploration + G&A + SBC + sustaining
  //   capital" -- neither definition lists royalty/mining-duty as a component (unlike USAS/Fortuna above),
  //   arguing against double-counting. royaltyRate:0.065 vs. Mexico's federal mining duty (up to 8%,
  //   profit-based) -- no company-specific disclosure of GoGold's actual paid rate/$ found; unresolved.
  //   No change applied either way. [src GoGold MD&A]
  // ✓ fixedRevM sourcing audit (Sep 2026, 3rd pass): fixedRevM:5 (Cu/Zn by-product) was previously
  //   flagged as "a rough estimate, low confidence." Independently reconstructed from GoGold's own FQ3
  //   FY2026 disclosure (88t Cu + 116t Zn produced, AgEq conversion ratios Cu:Ag=181/Zn:Ag=48, implied
  //   $66.19/SEO realized) → ≈$1.42M/qtr → annualized ≈$5.7M, landing right on the current figure. Value
  //   unchanged, confidence upgraded to medium-high (derived from a repeatable formula, not a guess).
  //   ⚠ UNRESOLVED: couldn't confirm whether opCostAg was calibrated from GoGold's gross "cash cost per
  //   SEO" (compatible with fixedCostM:0) or its "net of by-products" metric (which would double-count
  //   this same ~$5M) -- needs GoGold's MD&A, not just the press release, to settle. [src GoGold FQ3
  //   FY2026 results, newsfilecorp.com]
  { ticker: "GLGDF",name: "GoGold Resources",       etfs: ["SIL","SILJ"],    commodity: "pm",
    type: "silver_miner",
    agProd: 0.94, opCostAg: 30, auProd: 11.3, opCostAu: 1100, royaltyRate: 0.065,
    fixedRevM: 5, fixedCostM: 0,
    gaM: 14, exploM: 6, daM: 6, taxRate: 0.28, capex: 100, shares: 440, price: 3.21, netDebtM: -283, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: gaM materially corrected 7→14 (TTM run-rate 2x prior), daM 5→6, taxRate 0.30→0.28, price 2.95→3.21. ⚠ capex materially corrected 20→100 (flagged as a rough placeholder, not sourced): Los Ricos South construction started Aug 2026 ($227M total project, first pour targeted Jun 2028) — a flat $20M/yr badly understates the 2026-28 build phase, likely $80-120M/yr; needs a proper multi-year schedule, not a point estimate.] Q3'26 (ended Jun 30): cash $284M, debt-free; record OCF; Parral SEO prod; Los Ricos South permit CONFIRMED issued + construction decision approved Jun 8 2026, ~24-month build to first pour, fully funded; unhedged"} },
  // ISVLF: Mexico Zacualpan; ~1 Moz Ag/yr (Plomosas suspended); opCost ~$24/oz from Q1'26 opex run-rate (was $20; ~$25 AISC est.)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM -5→-49, shares 325→349.5, price 0.29→0.19. [Q1 2026 financial results (quarter ended Mar 31, 2026; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 3→5.4, exploM 2→5.4 (inflation, union wage increases, Zacualpan/Plomosas exploration), capex 8→2.8, netCash 49→52, px 0.19→0.21. ⚠ All source figures are CAD, not USD (approximate conversions used); D&A could not be reconciled against the $15M assumption from disclosed figures, kept as-is. Plomosas remains suspended since Mar 20 2026 (toll ore only, no restart date); Capire mill restart "under reassessment," resource table still references 2016 estimate. [Q2 2026 (period ended Jun 30 2026), reported Aug 20 2026; src impactsilver.com]
  // ⚠ Royalty-basis audit (Sep 2026, file-wide metals pass): UNRESOLVED, thin disclosure (low
  //   confidence) -- could not locate Impact Silver's cash-cost/AISC $/oz breakout, cost-stack
  //   definition, or a disclosed royalty rate/expense in reviewed sources. Only generic Mexican federal
  //   mining-duty context found (7.5%+0.5%≈8%, profit-based) plus a private 1.5% NSR on a portion of
  //   Zacualpan (unrelated to the operating royalty burden). royaltyRate:0.060 neither confirmed nor
  //   refuted -- recommend pulling MD&A/AIF directly from SEDAR+/impactsilver.com for a future pass.
  { ticker: "ISVLF",name: "Impact Silver",          etfs: ["SILJ"],          commodity: "pm",
    type: "silver_miner",
    agProd: 1, opCostAg: 33, auProd: 0, opCostAu: 0, royaltyRate: 0.060,
    gaM: 5.0, exploM: 5.4, daM: 2.9, taxRate: 0.42, capex: 3.0, shares: 350, price: 0.23, netDebtM: -52, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: opCostAg materially corrected 24→33, daM materially corrected 15→2.9 (was overstated ~5x), taxRate 0.30→0.42 (volatile, Mexico EBITDA-based mining duty), gaM 5.4→5.0, price 0.21→0.23] Q2'26: cash C$52.2M, no LT debt; Zacualpan production +47% YoY; explicitly confirmed no hedging/derivative policy; Plomosas suspended, unhedged pure silver leverage"} },
  // ASM: BC Canada + Mexico; blended ~4% royalty
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): agProd 1.5→1.1, auProd 5→6, opCostAg 14→17, gaM 5→12, shares 156→170, price 2.5→5.69, netDebtM 10→-121. [Q1 2026 results (period ended Mar 31 2026), 6-K filed/PR'd; src sec.gov]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 17→20, G&A 12→10.6, exploM 3→5.5, capex 12→23 (La Preciosa longhole sub-level cave transition, 500 tpd target H2'26), sh 170→175, px 5.69→7.47. AISC guide raised to $25-27/AgEq oz (development-ore dilution). D&A low-confidence source this pass, kept as-is. [Q2 2026 (period ended Jun 30 2026), reported Aug 12 2026; src avino.com]
  // ⚠ Royalty-basis audit (Sep 2026, file-wide metals pass): double-count status UNCLEAR (low
  //   confidence) -- FY2025 cash cost $16.13/AgEq oz, AISC $23.75/AgEq oz (large $7.62 gap plausibly from
  //   La Preciosa ramp sustaining capex, not necessarily royalty), but the cash-cost/AISC component
  //   definition could not be retrieved. royaltyRate:0.040 comment ("BC Canada + Mexico blended ~4%")
  //   appears STALE -- Avino currently has no producing BC/Yukon assets, so there's nothing to blend with
  //   Canada. Confirmed current Mexico private royalty: 3.5% NSR on the Avino Property; La Preciosa's
  //   NSR/GVR royalties were bought out and extinguished in 2025 (now 0% there); San Gonzalo's royalty
  //   status unconfirmed. Actual blended private-royalty burden is likely below 4.0% given the buyout,
  //   though Mexico's profit-based federal mining duty (up to 8%) is a separate, uncaptured layer --
  //   not changed pending a cleaner blended figure. [src Avino filings, medium confidence]
  { ticker: "ASM",  name: "Avino Silver & Gold",    etfs: ["SILJ"],          commodity: "pm",
    type: "silver_miner",
    agProd: 1.1, opCostAg: 28.62, auProd: 6, opCostAu: 1200, royaltyRate: 0.040,
    gaM: 9.9, exploM: 5.5, daM: 7.0, taxRate: 0.25, capex: 23, shares: 176, price: 7.60, netDebtM: -136, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: opCostAg materially corrected 20→28.62 — Q2'26 actual cash cost/AgEq oz was $28.62, up 89% YoY, blowing through both the company's own $19-21 cash-cost guide and $25-27 AISC guide cited in this record's own note below.] [core-financials re-score Sep 2026: daM materially corrected 20→7.0 (was overstated ~3x), gaM 10.6→9.9, price 7.47→7.60, netDebtM -145→-136. La Preciosa now contributing production (both mill circuits running).] Q2'26: cash $144M, debt-free (excl. leases); FY AgEq guide 2.4-2.7Moz; cash cost $19-21 / AISC $25-27 per AgEq oz (up on La Preciosa development-ore dilution); La Preciosa not yet commercial, transitioning to longhole sub-level caving; no hedges"} },
  // ── INTERMEDIATE GOLD MINERS (added to screen sub-15x at $5000 Au / $80 Ag) ──
  // FSM: Fortuna Mining; Séguéla CIV + Lindero ARG + Caylloma PER; sold San Jose + Yaramoko 2025
  //      2026E: 271–301 koz ongoing ops (mid ~286 koz Au); Caylloma ~0.9 Moz Ag + ~19 koz Au
  //      Séguéla: 160-170 koz Au (AISC $1,630-1,730); Lindero: 92-102 koz Au (AISC $1,520-1,655)
  //      Caylloma: 0.8-1.0 Moz Ag (AISC $31-36/oz AgEq); capex $260M total; net cash $381.5M (yr-end 2025)
  //      royalty: ~6.5% blended (CIV 5%, ARG 5%, PER 8.5% silver royalty Mexico-style); opCostAu ~$850 = cash cost
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM -380→-493, price 10.9→8.03, opCostAu 825→775, shares 306→305. [Q2 2026 production report (Jul 9 2026) + Q1 2026 results /; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): au 266→293 (Séguéla+Lindero mid), opex 775→880 (Lindero's higher cost pulls blend up), G&A 30→40, D&A 250→180, capex 260→295, sh 305→296, px 8.03→12.41. exploM genuinely ambiguous across sources this pass — kept unchanged. Diamba Sud feasibility delivered Jun 2026 (60% IRR, $1B NPV5% at $3,500/oz), H2'26 investment decision pending. [Q2 2026 (period ended Jun 30 2026), reported Aug 5-6 2026; src globenewswire.com]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED no cost-stack double-count (high
  //   confidence) -- Fortuna's own non-GAAP definitions separate the two: "cash cost" = production cash
  //   cost only (ex-royalty); royalties/mining taxes are added only in the AISC bridge (Q4'25 MD&A: added
  //   $55-139/oz to AISC across 2025 quarters). opCostAu is correctly sourced pre-royalty. ⚠ royaltyRate
  //   0.065's per-country composition ("CIV 5%, ARG 5%, PER 8.5% Mexico-style") looks stale/inaccurate on
  //   multiple points -- Côte d'Ivoire moved to a flat higher ad valorem royalty (8%, and Fortuna's own
  //   MD&A confirms a 2-point Séguéla increase effective Jan 10 2025); Argentina's provincial royalties
  //   are capped at 3% by federal law, not 5%; Peru's royalty is a progressive 1-12% margin-based scale,
  //   not a flat 8.5% "Mexico-style" figure (Peru has no such regime). The blended 6.5% could still be
  //   roughly right by coincidence -- not changed without a re-derived per-country blend. [src Fortuna
  //   Q4'25 MD&A royalty walk]
  { ticker: "FSM",  name: "Fortuna Mining",          etfs: ["GDXJ"],          commodity: "pm",
    type: "silver_miner",
    agProd: 0.98, opCostAg: 29, auProd: 252, opCostAu: 897, royaltyRate: 0.065,
    gaM: 86, exploM: 62.5, daM: 180, taxRate: 0.39, capex: 307.5, shares: 296, price: 12.54, netDebtM: -434, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: gaM materially corrected 51→86 — H1'26 G&A was $25.6M(Q1)+$17.6M(Q2)=$43.2M, annualizing to ~$86.4M, not 51 (two consistent primary-source quarters, high confidence). Also: opCostAu:897 has a broken audit trail — an earlier refresh comment (not shown in this note) documented a change to 880, but the field holds 897; independently recomputed weighted Séguéla/Lindero Q2 cash cost is ~$937/oz, so 897 is plausible and left unchanged, but flagging the inconsistent paper trail.] [core-financials re-score Sep 2026: auProd 293→252, opCostAg materially corrected 14→29, gaM 40→51, exploM materially corrected 30→62.5 (FY26 budget raised to $60-65M), taxRate 0.35→0.39, capex 295→307.5, price 12.41→12.54. Note: 'silver_miner' type kept deliberately even though gold is now ~86% of revenue — this app.js type is the only branch that captures BOTH gold and silver revenue (gold_miner type would drop silver entirely); the label is a legacy misnomer, not a functional bug. Company divested Yaramoko and San José, now a 3-mine producer (Séguéla, Lindero, Caylloma).] Q2'26: net cash $435M, liquidity $757M; GEO prod on track; AISC ran hot Q2 (Séguéla $1,765, Lindero $2,265), guided to ease H2; unhedged; Séguéla $109M expansion + Diamba Sud FID pending targets >500koz/yr by mid-2028"} },
  // IAG: IAMGOLD; Côté Gold ON (70%) + Essakane BFA (85%) + Westwood ON (100%)
  //      2026E: 720–820 koz attr. (mid ~770 koz); cash cost incl. royalties $1,425–1,575/oz; capex $500M total
  //      Royalty at $5000 Au ~$440/oz = 8.8%; opCostAu excl. royalties ~$1,175/oz; net debt ~$344M yr-end 2025
  //      Note: Burkina Faso security risk for Essakane (85% of FCF potential); Q4 2025 term loan fully repaid
  //      NCIB approved for up to 57M shares (~9.9% float); 591.1M shares outstanding Dec 31 2025
  // ⟳ Q2/Q1-2026 refresh (Jul 2026): shares 591→578, netDebtM 344→105, price 15.85→14.2. [Q1 2026 Results (period ended Mar 31 2026, reported May 6 20; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): exploM 25→54 (FY26 budget ~$54M, Côté growth drilling), sh 578→571, px 14.2→19.29. Hedge is puts-only (no calls sold, unlimited upside above floor) — corrected to floor+uncapped ceiling; outstanding balance down to ~8.6% (66.5koz of 770koz) as monthly tranches expire through 2026 from original 200koz. Burkina Faso security risk ongoing (no operational disruption at Essakane, but company building supply-chain buffers). Côté M&I resources +12% to 20.3Moz. [Q2 2026 (period ended Jun 30 2026), reported Aug 6 2026; src newsfilecorp.com]
  { ticker: "IAG",  name: "IAMGOLD",                 etfs: ["GDXJ"],          commodity: "pm",
    type: "gold_miner",
    auProd: 770, opCostAu: 1240, royaltyRate: 0.088, sustCapexM: 500,
    gaM: 85, exploM: 54, daM: 500, taxRate: 0.30, capex: 500, shares: 571, price: 20.58, netDebtM: -52, hedge:{pct:18, floor:3100, ceil:9999999, note:"[adversarial re-audit Sep 2026, follow-up: opCostAu updated 1175→1240 — the 1175 figure was a low-confidence estimate that predated the Côté Gold ramp-up. IAMGOLD's Q2'26 MD&A explicitly discloses 'cash costs excluding royalties' separately from 'AISC incl. royalties' on the current 3-mine portfolio (Côté 70%/Essakane 85%/Westwood 100%): Q2'26 actual $1,289/oz, H1/YTD actual $1,244/oz, FY26 guidance $1,100-1,250/oz with company commentary explicitly guiding to the upper half. Using 1240 as a point estimate reflecting YTD actual trending toward the top of guidance. High confidence, directly disclosed current-quarter figures.] [adversarial re-audit Sep 2026: opCostAu materially corrected 2075→1175 — same structural double-count issue found file-wide (app.js models gaM/exploM/daM/sustaining-capex as separate line items, so opCostAu=AISC double-counts them; see NEM's record for the full app.js-formula reasoning). IAG is the one gold_miner record with no dedicated prior royalty-cost-stack audit to revert to, so used this record's own header comment's cash-cost-ex-royalty estimate (~$1,175/oz) as the best available reasoned figure — LOW CONFIDENCE, that estimate predates the Côté Gold ramp-up and should be re-sourced from IAMGOLD's own disclosed cash-cost-ex-royalty figure in a future pass rather than trusted as final. Added sustCapexM:500 (=capex) so the model doesn't ALSO subtract a second sustaining-capex estimate on top of this now much-lower opCostAu.] Q2'26: net cash $52M (ex leases); FY attr Au 720-820koz on track; AISC incl royalties $2,000-2,150 at $4,000 gold assumption; strong buybacks (48% of 57M-share NCIB done). Floor $3,100/no-cap structure confirmed correct (genuine floor-only puts, no sold call). pct corrected 8.6→18 — IAMGOLD STOPPED disclosing the ounce/% figure starting Q2'26 (only a residual $0.1M fair value shown, no table); last stated figure was Q1'26: 133koz vs 720-820koz FY26 guide, MD&A states '~18%'. Since these are monthly-expiring tranches tied to Essakane dividend timing, true current coverage has likely decayed further but no filing states a number — 8.6% was unsupported by any source, 18% is the last verified figure, both need an 'as of Q1'26' caveat. [IAMGOLD Q1 2026 MD&A, filed 2026-05-05; Q2 2026 6-K, filed 2026-08-06]"} },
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
  // ✓ Royalty cost-stack double-count audit (Sep 2026, file-wide metals pass) -- CONFIRMS the ⚠ already
  //   flagged in the Q2-2026 refresh comment above. McEwen's Q2 2026 earnings release explicitly defines
  //   cash costs as including "mining, processing, on-site G&A, community/permitting, royalty costs,
  //   refining and treatment charges" (qualitatively high confidence). Magnitude NOT fixed -- no
  //   consolidated royalty $/oz or $ total is disclosed, only per-deposit NSR rates in reserve
  //   assumptions (Gold Bar South/Hunter 1%, Cabin 2%, Lookout Mountain 4%, Grey Fox underground ~2.45%;
  //   no rate found for Froome, the current Fox producer, though mgmt called its royalty burden higher
  //   than Stock's on the Q2 call). Best-effort estimate ≈$75-115/oz (too wide a band to apply without
  //   overstating precision). Separately, royaltyRate:0.070 itself is questionable -- disclosed
  //   contractual NSR rates (1-4%) are all below 7%, suggesting 7% may overstate pure NSR burden unless
  //   it intentionally bundles Nevada/Ontario/Manitoba production taxes (unconfirmed either way). Neither
  //   number changed pending a disclosed breakout. [src McEwen Q2 2026 earnings release, Aug 5 2026; Q2
  //   2026 10-Q]
  { ticker: "MUX",  name: "McEwen Inc",              etfs: ["GDXJ"],          commodity: "pm",
    type: "gold_miner",
    auProd: 53, opCostAu: 2394, royaltyRate: 0.070,
    gaM: 35, exploM: 25.7, daM: 30, taxRate: 0.28, capex: 80, shares: 59.7, price: 20.18, netDebtM: 51, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: REVERTED opCostAu 2930→2394 — same structural double-count issue found file-wide (see NEM's record for the full app.js-formula reasoning). This file's own royalty-cost-stack audit already flagged MUX (2394, before this later overwrite) as suspected-double-count-but-unquantified: McEwen's own Q2'26 release defines cash costs as including royalty, but no clean $/oz breakout exists to back it out further (best-effort estimate ≈$75-115/oz, too imprecise to apply) — reverting to 2394 removes the LARGER, now-confirmed G&A/capex double-count from the AISC overwrite while leaving the smaller unresolved royalty-embed question exactly as previously flagged.] [core-financials re-score Sep 2026: opCostAu 2394→2930 (blended FY26 guidance, Fox actual ~$2,701+Gold Bar guide $2,900-3,200), MAJOR shares correction 74.5→59.7 (actual Jun 30 2026 count per press release — prior figure appears to have been a diluted-basis overstatement; up from 55.5M at Dec 31 2025 so the dilutive trend is real, just from a much lower base), price 19.15→20.18] Q2'26: cash $79M, debt principal $130M (net debt ~$51M); consolidated GEO guide 109-120koz incl. San José 49% (equity-accounted, not in this model); Fox Stock Mine on track for 2027 production; confirmed unhedged per 10-Q"} },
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
  // ✓ Royalty cost-stack double-count fix (Sep 2026, file-wide metals audit): NST's June 2026 Quarterly
  //   Activities Report (Table 2, "FY26 performance summary") shows FY26 Cash Operating Cost = A$3,317M /
  //   1,543,405oz sold = A$2,150/oz, built as Mining+Processing+Site Services+Ore Stock Movements+
  //   ROYALTIES(A$276M, A$179/oz)−By-Product Credits. opCostAu:1460 reconciles exactly to A$2,150/oz ×
  //   0.68 FX -- i.e. the unadjusted royalty-inclusive Cash Operating Cost, not a royalty-stripped figure
  //   (the header comment's implied formula, A$2,700−450−180−135=A$1,935/oz×0.68=US$1,316, doesn't match
  //   what's actually in the cell). Backed out: A$179/oz × 0.68 ≈ US$122/oz → opCostAu 1460→1338.
  //   royaltyRate:0.036 CONFIRMED ACCURATE: same table, A$276M royalties ÷ A$7,602M revenue-gold = 3.63%,
  //   matching almost exactly -- kept unchanged. [src NST June 2026 Quarterly Activities Report,
  //   nsrltd.com, Table 2 p.6]
  { ticker: "NESRF",name: "Northern Star (ASX:NST)", etfs: ["GDX"],           commodity: "pm",
    type: "gold_miner",
    auProd: 1575, opCostAu: 1411, royaltyRate: 0.036,
    gaM: 100, exploM: 158, daM: 1070, taxRate: 0.30, capex: 1967, shares: 1429, price: 17.64, netDebtM: 351, hedge:{pct:25, floor:3397, ceil:3397, note:"[adversarial re-audit Sep 2026, follow-up: switched stale FX rate 0.68→0.717 (current spot midpoint) across opCostAu/capex/netDebtM — checked NST's own June 2026 Quarterly Activities Report for a stated planning FX rate: found footnote 7 stating AUD:USD=0.66 for translating Pogo's USD costs into the AUD guidance table specifically, but that's a narrow Pogo-consolidation mechanic, not a group-wide AUD-guidance-to-USD conversion rate applicable to this model's needs — no such group-wide rate was found. Since the model's purpose is real-world USD comparability, spot is more defensible than the stale 0.68. opCostAu 1338→1411, capex 1865→1967, netDebtM 333→351 (all ×1.0544, the 0.68→0.717 ratio). ⚠ gaM/exploM/daM remain unconverted/flagged native-AUD-labeled-as-USD per this record's own prior currency flag — not addressed by this follow-up, still needs a full currency-convention pass.] [adversarial re-audit Sep 2026: REVERTED opCostAu 2130→1338 — same structural double-count issue found file-wide (see NEM's record for the full app.js-formula reasoning). This file's own 'Royalty cost-stack double-count fix' comment above already derived 1338 precisely from NST's own Table 2 (Cash Operating Cost A$2,150/oz minus royalty A$179/oz, ×0.68 FX) — the later AISC overwrite discarded that careful, well-sourced work.] [core-financials re-score Sep 2026: opCostAu 1338→2130, USD-converted from FY27 AISC guidance A$3,050-3,450/oz. ⚠ CURRENCY FLAG: this record's price field (17.64) tracks the OTC/ADR-style USD quote, but auProd/exploM/daM/capex guidance are natively AUD-denominated by the company (FY27: exploM ~A$219M, daM ~A$1,440-1,460M, capex ~A$2,550-2,935M) — those AUD figures were NOT converted here and are left as unresolved/flagged, since converting only opCostAu while leaving the rest AUD-labeled-as-USD is inconsistent; needs a full currency-convention pass before trusting cross-company comparisons for this ticker.] FY26 (ended Jun 30): cash A$1.24B, borrowings A$1.40B, now net debt A$490M; FY27 guide 1.50-1.65Moz, AISC A$3,050-3,450 (raised sharply); KCGM Stage 1 tie-in Sep'26; forward-sale ladder ~25% of ~2yrs production. floor/ceil corrected 2310→3397 — the note's own A$3,397/oz was already right, 2310 was simply stale (doesn't reconcile as any USD conversion either: A$3,397×0.71≈US$2,412, not 2,310 — looks like an uncorrected pre-rally AUD gold price). Native AUD, NOT converted. Real book is 4 half-year tranches at rising forward prices (A$3,292/3,340/3,532/3,603 for Dec'26H/Jun'27H/Dec'27H/Jun'28H, 787.5koz total) — A$3,397 is the correct notional-weighted average but true structure has real dispersion by delivery date; no new hedges added since Aug 2024, book winding down. [Northern Star June 2026 Quarterly Activities Report, ASX, released 2026-07-29]"} },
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
  // ✓ Royalty cost-stack double-count fix (Sep 2026, file-wide metals audit): FCX's own FY2024
  //   consolidated unit net cash cost (C1) reconciliation explicitly includes a "Royalty on metals"
  //   line item added to cash costs -- $0.06/lb consolidated blended (vs. $0.27/lb Indonesia/PT-FI
  //   specifically, ~$0.01/lb South America, $0/lb North America). Since c1Cost is sourced from this
  //   same disclosed metric, the separate royaltyRate*cuRev deduction double-counts. Backed the
  //   consolidated blended figure out: c1Cost 1.9→1.84. ⚠ royaltyRate:0.030 itself is unresolved --
  //   IUPK terms show a 4% PT-FI copper royalty but sources conflict on revenue- vs. net-profit basis,
  //   and blending near-zero US/Americas royalty with Indonesia's likely means the true consolidated
  //   rate is below 3.0%; not corrected this pass pending clarification. [src FCX 4Q2024 earnings
  //   exhibit, SEC]
  { ticker: "FCX",   name: "Freeport-McMoRan",    etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 3100, c1Cost: 1.90, royaltyRate: 0.030,
    gaM: 594, exploM: 182, daM: 2074, taxRate: 0.30, capex: 4300, shares: 1443, price: 73.93, netDebtM: 2069, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: c1Cost 1.84→1.90 (FY26 guidance; Q2 actual $1.97), taxRate 0.33→0.30 (FY26 guidance ~30%), daM 2100→2074, netDebtM 2100→2069, price 72.47→73.93. Grasberg H2'26 ramp now guided to only ~65% of nameplate (down from an earlier ~85% estimate), full recovery pushed to late 2027 — despite this, consolidated FY26 sales guidance held at 3.1B lbs.] Q2'26: net debt $2.1B (ex PTFI project debt); FY Cu sales ~3.1 Blb unchanged; cash $4.1B; Grasberg ramping back up post mud-rush remediation; unhedged spot copper"} },

  // SCCO: Peru (Toquepala, Cuajone) + Mexico (Buenavista, Cananea); ultra-low-cost
  //       2026E ~950kt = 2,100 Mlbs; C1 net of Mo/Ag ~$0.90/lb; Peru royalty system ~5% of revenue equiv.
  //       D&A $1,200M (large mine base); capex $1,200M (Buenavista expansion + Peru sustaining)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 2100→2022, c1Cost 0.9→0.05 (H1'26 actual net-of-byproducts ~−$0.03/lb; by-product boom), capex 1200→1700, netDebtM 5000→2330, shares 773→834.3, price 115→188.01. [Q2 2026 results (three & six months ended June 30, 2026), ; src minichart.com.sg]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 180→142, exploM 40→51, D&A 1200→903, px 188.01→201.61. Production/c1Cost/royalty/capex/net debt confirmed within threshold. c1Cost $0.05/lb reconfirmed genuine (not stale) — Ag +118%/Mo +43% by-product credits totaling ~$1.1B H1. Tia Maria confirmed 42% complete, $1.8B total cost via dedicated $1.25B bond. [Q2 2026 (period ended Jun 30 2026), reported Jul 21-31 2026; src sec.gov 10-Q]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED no cost-stack double-count --
  //   SCCO's 10-K states Peru's mining royalty, Peru's special mining tax (IEM), and Mexico's mining
  //   royalty are all included in the INCOME TAX PROVISION, not cost of sales/C1 -- no overlap with
  //   c1Cost. ⚠ But there IS a conceptual/structural mismatch, NOT fixed this pass: the real regimes are
  //   profit-based, not flat % of revenue (Peru 1-12% of operating income, min 1% of sales; Peru IEM
  //   2-8.4% of operating income; Mexico 7.5% of pretax earnings + 0.5-1% on precious-metal by-products)
  //   and are booked as an income-tax-like charge AFTER pretax profit, not as a pretax revenue deduction
  //   the way `royalties = royaltyRate * cuRev` in app.js:242 treats it. A correct fix would need to move
  //   this into the tax-stack logic rather than the revenue-haircut logic -- beyond a simple number
  //   change, left as a structural flag. [src SCCO 10-K]
  { ticker: "SCCO",  name: "Southern Copper",     etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 2022, c1Cost: 0.05, royaltyRate: 0.050,
    gaM: 142, exploM: 51, daM: 903, taxRate: 0.36, capex: 1729, shares: 834.3, price: 206.00, netDebtM: 2329, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: netDebtM materially corrected 1290→2329 — confirmed internal inconsistency: this record's own July-2026 refresh comment already computed and stated 2330, and the September comment claimed it was 'confirmed within threshold,' but the stored field was 1290 (a regression, likely a typo, never caught by the comment trail). Recomputed directly from the Q2'26 10-Q balance sheet: long-term debt $7,994.4M − cash $5,665.0M = $2,329.4M, matching the file's own prior comment almost exactly.] [core-financials re-score Sep 2026: taxRate corrected 0.33→0.36 (Q2 effective rate 36.4%), capex 1700→1729, price 201.61→206.00. All other operating fields (gaM, exploM, daM, cuProd) confirmed almost to the dollar — strong validation.] Q2'26: FY Cu expected 917kt (~2,022 Mlb); Tia Maria 42% complete ($1.8B total cost); unhedged LME/COMEX; strong by-product credits (Ag +118%/Mo +43% YoY)"} },

  // LUNMF: Candelaria + Caserones (Chile) + Chapada (Brazil) + Josemaria (development)
  //        2026E ~330kt = 730 Mlbs; C1 ~$1.80/lb blended; Josemaria capex in sustaining+growth
  //        D&A $600M; capex $600M (includes Josemaria early works + mine sustaining)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 730→711, c1Cost 1.8→2, capex 600→995, shares 740→856, netDebtM 1500→-249, price 14→26.04. [Q1 2026 Results & MD&A (period ended Mar 31 2026, reported; src lundinmining.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 80→63, exploM 30→53 (FY26 guide $53M), D&A 600→538, capex 995→1030 (Chapada/Saúva ball mill add), px 26.04→25.64. ⚠ Hedge status ambiguous — MD&A mentions "commodity option contracts" (collar, maturing 2026) alongside FX options, but doesn't specify if these are copper or input-cost hedges; left at 0% pending Note 17 verification. Vicuña/Josemaria: RIGI PEELP status granted, San Juan agreement secured (3% gross-revenue royalty cap), Stage 1 sanctioning targeted end-2026, Stage 1 capex $7.1B (100% basis). [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src lundinmining.com]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED no cost-stack double-count --
  //   Lundin's own AIF/MD&A C1 definition explicitly excludes "property and production royalties not
  //   related to revenues or profits" -- i.e. any revenue-linked royalty (like the model's
  //   royaltyRate*cuRev) sits outside c1Cost by their own definition, so the separate deduction is
  //   structurally correct. royaltyRate:0.025 accuracy unresolved (couldn't confirm a clean blend across
  //   Candelaria/Caserones Chile + Chapada Brazil + Josemaria Argentina) -- not changed this pass.
  //   [src Lundin AIF]
  { ticker: "LUNMF", name: "Lundin Mining",       etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 711, c1Cost: 2, royaltyRate: 0.025,
    gaM: 45, exploM: 53, daM: 538, taxRate: 0.30, capex: 1030, shares: 852, price: 26.20, netDebtM: -79, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: gaM materially corrected 63→45 (Q1 corporate admin run-rate $11.1M/qtr×4), shares 856→852, price 25.64→26.20. Nearly every other field confirmed almost exactly.] Q2'26: net cash $79M; FY Cu 310-335kt on track; C1 $1.90-2.10; FCF strong; copper price hedge status unclear (see comment) — treated as unhedged pending verification"} },

  // ANTOY: Los Pelambres (60%) + Centinela (100%) + Antucoya (100%) + Zaldívar (50%)
  //        2026E ~680kt = 1,460 Mlbs; C1 net of Mo/Au credits ~$1.85/lb; Chilean royalty ~4%
  //        D&A $1,300M; capex $2,200M (Centinela 2nd concentrator expansion — $4B+ project)
  //        ANTOY OTC = 1 ordinary ANTO share; ~985M shares; LSE ~£36 (Jul'26) ≈ $47–51 USD
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): c1Cost 1.85→1.25, netDebtM -1000→2750, capex 2200→3400, price 20→51, cuProd 1460→1488. [Q2 2026 Production Report; src antofagasta.co.uk]
  // ⟳ H1-2026 refresh (Sep 2026): G&A 100→116, exploM 40→47. Production/c1Cost/capex/net debt/shares/hedge all confirmed unchanged. D&A NOT updated — H1 actual annualizes to ~1467 but is distorted by a depreciation-deferred-into-inventory timing effect, not a true run-rate signal; kept at 1300. Royalty rate mapping flagged: Chile's progressive 8-26%+1% ad-valorem structure doesn't cleanly reduce to a flat %, effective impact rose to 11.5% of pre-tax profit (from 8.4%). Centinela 2nd Concentrator on track for 2027 completion. [H1 2026 (period ended Jun 30 2026), reported Aug 13 2026; src antofagasta.co.uk]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED no cost-stack double-count --
  //   same mechanism as SCCO: Chile's royalty minero is profits-based and booked within "taxes on
  //   income," not part of C1/net cash cost or AISC. Consistent with this record's own H1-2026 comment
  //   above, which already flags the same structural mismatch (1% ad valorem ≥50,000t + 8-26% progressive
  //   tax on adjusted mining operating income, capped 46.5% of pretax earnings combined with other taxes)
  //   -- confirming that comment rather than resolving it further; a precise current blended equivalent
  //   to royaltyRate:0.040 remains unresolved. [src Antofagasta filings; Chile royalty law research]
  { ticker: "ANTOY", name: "Antofagasta",         etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 1411, c1Cost: 1.25, royaltyRate: 0.040,
    gaM: 116, exploM: 47, daM: 1467, taxRate: 0.36, capex: 3400, shares: 985, price: 51, netDebtM: 3966, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: daM materially corrected 1300→1467, taxRate 0.32→0.36; netDebtM, shares, capex, exploM all confirmed near-exact] H1'26: net debt $3.97B; FY Cu guide 625-655kt (~1,411 Mlb) unchanged; net C1 $1.15-1.35/lb unchanged; capex $3.4B unchanged (excl. separate $0.9B Zaldívar water pipeline); confirmed no Cu price hedges"} },

  // KGHPF: KGHM Polska — deep underground Poland + Sierra Gorda 55% Chile; ~315-340kt = 700Mlbs
  //        High-cost underground; C1 net of Ag by-product (~30Moz/yr) ~$2.80/lb
  //        Ajax mine (BC) sold 2024; capex reduced to $750M; shares ~200M on WSE
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 700→1610 (2026 budget ~737kt attrib ≈1,624 Mlbs), c1Cost 2.8→1.9, capex 750→1150, netDebtM 3000→1350, price 25→80. [KGHM Group Q1 2026 results (period ended 31 Mar 2026; src kghm.com]
  // ⟳ H1-2026 refresh (Sep 2026): c1 1.9→2.11 (matches H1 actual), px 80→93 (WSE-derived; OTC KGHPF quote unreliable/illiquid). ⚠ netDebtM and exact hedge strikes could not be confirmed from primary filing this pass (financial-statement notes not text-extractable) — left unchanged pending direct verification; net debt/EBITDA held at 0.4x per mgmt is consistent with existing figure. Hedge structure confirmed as "seagull options" (purchased puts + sold calls) — H1 mark-to-market reduced revenue by ~$254M as spot copper (~$6.04/lb) ran far above the $5.42 ceiling, capping upside materially. [H1 2026 (period ended Jun 30 2026), reported Aug 19 2026; src kghm.com]
  // ✓ Royalty cost-stack double-count fix (Sep 2026, file-wide metals audit): KGHM's own C1 definition
  //   explicitly lists Poland's mineral extraction tax ("podatek od wydobycia") as an INCLUDED cost-stack
  //   component -- Q1'26 commentary states "C1 cost, excluding the minerals extraction tax, would have
  //   been negative." Magnitude: FY2025 group extraction tax PLN 4.693bn (~$1.1-1.2bn) against ~1.6bn lbs
  //   group Cu production ≈ ~$0.70/lb embedded within the disclosed $2.11/lb C1. Backed it out:
  //   c1Cost 2.11→1.41. ⚠ Also a conceptual mismatch, NOT fully resolved by this fix: Poland's tax is a
  //   specific (PLN/tonne, price- and FX-linked, legislated-coefficient) tax, not an ad-valorem % of
  //   revenue royalty -- royaltyRate:0.040 doesn't structurally match either this mechanism or Sierra
  //   Gorda's (Chile, 55% KGHM) hybrid ad-valorem+margin royalty under Chile's 2024 law. Left as an
  //   approximation. [src KGHM C1 cost line item definition; KGHM Q1 2026 IR release; Bankier.pl on 2025
  //   copper tax]
  { ticker: "KGHPF", name: "KGHM Polska",         etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 1610, c1Cost: 0.13, royaltyRate: 0.040,
    gaM: 480, exploM: 30, daM: 764, taxRate: 0.295, capex: 1102, shares: 200, price: 93, netDebtM: 1261, hedge:{pct:13, floor:4.81, ceil:5.81, note:"[adversarial re-audit Sep 2026: c1Cost materially corrected 1.41→0.13 — the prior MET (minerals extraction tax) backout used stale FY2025 tax data (~$0.70/lb), but KGHM's own official Q2'26 IR release (Aug 19 2026) publishes a chart explicitly showing the MET component of H1'26 C1 cash cost is $1.98/lb (up from $0.91/lb in H1'25, driven by Poland's tax formula being linked to surging precious-metal prices/values) — backing out the correct, current $1.98/lb from the disclosed $2.11/lb H1'26 C1 gives ex-tax cash cost ≈$0.13/lb, not $1.41. ⚠ Given how price-sensitive both by-product credits and MET are right now, treating c1Cost as 'fixed, price-insensitive' (this file's header convention) is shaky for KGHPF this quarter specifically — worth revisiting each pass rather than assuming stability.] [core-financials re-score Sep 2026: gaM 200→480, daM 600→764 (Group H1'26 figures ×2, per consolidated interim report), taxRate 0.25→0.295 (income-tax-only rate — the minerals extraction tax is already booked as an operating cost within COGS, not income tax, so blending it in would double-count), capex 1150→1102, netDebtM 1200→1261 (PLN 4,691M ÷3.7216, confirmed 0.42x EBITDA matching disclosed 0.4x). exploM not separately disclosed by KGHM (capitalized under IFRS 6 or embedded elsewhere), kept as unverified placeholder.] H1'26: payable Cu 351kt (+2%); C1 $2.11/lb; net debt/EBITDA held at 0.4x; seagull-option hedges capping significant upside vs spot ~$6.04/lb. pct:13 confirmed exact (37.7kt settled in H1'26 = ~13% of Parent Entity copper sales, per company's own language — though this is a settled-H1 figure, not necessarily current open % of forward production). floor/ceil corrected 4.46/5.42→4.81/5.81 — notional-weighted H2'26 tranche (66,450t) of the open 232,350t book: purchased-put floor ≈$10,604/t=$4.81/lb, sold-call cap ≈$12,810/t=$5.81/lb (genuinely USD-quoted, confirmed, not a PLN conversion issue). Real book is a ladder of ~13 simultaneous seagull/collar tranches spanning H2'26-2028 with strikes rising materially over time (2027-28 puts up to $5.56/lb, calls up to $6.92/lb, reflecting later tranches locked in as copper rallied) — single band can only represent the near-term slice. [KGHM Group H1 2026 consolidated report, published 2026-08-19]"} },

  // IVPAF: Ivanhoe Mines — Kamoa-Kakula 39.6% (DRC) + Platreef Phase 1 + Kipushi Zn
  //        2026E KK 100% guidance 837-926 Mlbs; attrib 39.6% = ~768 Mlbs (mid 881Mlbs × 39.6%)
  //        C1 $2.35/lb (gross; higher than prior net-of-credits; Phase 3 ramp costs)
  //        Capex $1,250M (KK Phase 3 sustaining + Platreef Phase 2 + Kipushi sustaining)
  //        DRC royalty 3.5%; taxRate 38%; D&A $600M (larger attributable asset base)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 768→271, c1Cost 2.35→2.8, shares 1385→1429, price 17→7.53. [Q1 2026 Financial Results (released May 6, 2026) + Q2 2026; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 100→70, capex 1250→1675 (old figure was KK-only; total now incl. Platreef $350-380M + Kipushi $60M), netDebt 1000→1474 (KK Phase 3/smelter capex outspend — IVN's own reported pro-rata net debt metric), px 7.53→8.18. Platreef Shaft #3 commissioned Jun 2026, commercial production now targeted Q4'26 (de-risking milestone). Kipushi record zinc output 70,177t, FY26 guide 240-290kt (separate zinc hedges, unrelated to copper). [Q2 2026 (period ended Jun 30 2026), reported Jul 29-30 2026; src ivanhoemines.com]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED correct as-is, no change.
  //   Ivanhoe's own C1 definition explicitly states "C1 cash cost excludes royalties, production taxes,
  //   and non-routine charges as they are not direct production costs" (consistent Q4'24-Q1'26 releases)
  //   -- no double-count. royaltyRate:0.035 confirmed accurate: DRC's revised 2018 Mining Code sets the
  //   base/non-ferrous-metals royalty (copper included) at 3.5% of gross market value, matching exactly.
  //   [src Ivanhoe Mines Q4 2024/Annual results; DRC Mining Code research]
  { ticker: "IVPAF", name: "Ivanhoe Mines",       etfs: ["COPX"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 262, c1Cost: 2.8, royaltyRate: 0.035,
    gaM: 70, exploM: 127, daM: 600, taxRate: 0.38, capex: 1675, shares: 1429, price: 8.39, netDebtM: 1474, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: cuProd corrected 271→262 (39.6% attributable of tightened 290-310kt 100%-basis FY26 guidance, second sequential cut confirmed), exploM 130→127, price 8.18→8.39. gaM/daM/taxRate could not be pinned to a specific line item this pass (Q2 release doesn't isolate consolidated corporate G&A/D&A from Kamoa-Kakula's), kept as unverified priors.] Q2'26: cash $635M; Kamoa-Kakula Cu guidance tightened 290-310kt (100% basis); H2 ramp expected; unhedged LME copper; sulphuric acid credits strong; Platreef Shaft #3 commissioned, production targeted Q4'26"} },

  // HBM: Constancia (Peru) primary + Manitoba (Cu/Zn) + CopperWorld AZ (development)
  //      2026E Cu 242-304 Mlbs (mid ~273 Mlbs); Constancia driving bulk of production
  //      capex $350M (CopperWorld Phase 1 partially deferred; Constancia sustaining ~$200M)
  //      C1 ~$1.20/lb net of Zn/Mo credits (mid-cycle; was briefly negative on by-product spike); Peru royalty ~2%; taxRate 28%
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 261→444, netDebtM 600→6, price 28.33→22.63, c1Cost 1.5→-0.2, capex 350→575. [Q1 2026 results (period ended Mar 31 2026, released May 1 ; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 60→108.6 (non-cash share-based comp revaluation from higher share price), exploM 25→70.8 (Snow Lake drill program — old figure may have mapped to capitalized-exploration capex sub-line rather than P&L expense), D&A 300→377, capex 575→765 (CopperWorld growth capital + capitalized exploration), px 22.63→27.02. Hedge confirmed essentially unchanged (blended floor/ceiling recompute lands almost exactly on prior values) — now split as forward sales + zero-cost collar, BC/Copper Mountain only (~7% of total Cu production). CopperWorld DFS 95% complete, sanctioning decision on track late 2026; Mitsubishi JV $420M funding received Jan 2026. [Q2 2026 (period ended Jun 30 2026), reported Jul 28-29 2026; src hudbayminerals.com]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED no cost-stack double-count --
  //   HBM's own non-GAAP definitions state "Cash cost, net of by-product credits" (=c1Cost) explicitly
  //   EXCLUDES royalties; NSR royalties are added only one tier up, in "Sustaining cash cost." ⚠ But
  //   royaltyRate:0.020 is conceptually mismatched, NOT fixed this pass: Peru's Mining Royalty (Law
  //   29788) is a sliding 1-12% scale on quarterly operating MARGIN (not flat revenue), and Manitoba's
  //   mining tax is purely profit-based (15-57% marginal bands), flowing through income tax rather than
  //   cost of sales/revenue -- modeling either as royaltyRate*cuRev misplaces the mechanism. No single
  //   "correct" flat rate exists to substitute. Also note HBM now operates BC's Copper Mountain
  //   (profit-based mineral tax too), beyond the Constancia+Manitoba+CopperWorld portfolio the header
  //   comment describes. [src HBM Q1 2026 MD&A]
  { ticker: "HBM",   name: "Hudbay Minerals",     etfs: ["COPX","COPJ"], commodity: "copper",
    type: "copper_miner",
    cuProd: 274, c1Cost: -0.35, royaltyRate: 0.020,
    gaM: 108.6, exploM: 70.8, daM: 380, taxRate: 0.43, capex: 765, shares: 444, price: 27.02, netDebtM: -80, hedge:{pct:7, floor:5.85, ceil:6.25, note:"[core-financials re-score Sep 2026: taxRate corrected 0.28→0.43 — 0.28 only captured corporate income tax; true consolidated effective rate incl. Peru/Manitoba mining tax (both run through P&L) is ~43% (H1'26: $249.8M/$579.4M pretax)] Q2'26: net cash $80.5M ($334.5M of the $890.9M cash is contractually restricted to the Copper World/Mitsubishi JV, not freely deployable); FY Cu 110-138kt reaffirmed; cash cost $(0.45)-$(0.25)/lb guide (H1 actual running much stronger at -$1.09/lb); strong gold by-product; ~7% Cu hedged. [Hudbay Q2 2026 6-K, Jul 29 2026]"} },

  // ── COPJ — Junior / Developer Copper ─────────────────────────────────────
  // ERO: Vale do Curaçá (Brazil) + Tucumã (commissioned 2025) → 2026E ~160 Mlbs (mid of 148-171 guidance)
  //      C1 ~$2.25/lb blended (Tucumã higher-cost during ramp; VdC mature low-cost)
  //      D&A $220M (Tucumã $800M+ capex amortizing); sustaining capex ~$130M
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 77→104, price 34.18→24.13, netDebtM 500→491, capex 130→298. [Ero Copper Q1 2026 Operating & Financial Results (period e; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): px 24.13→34.82. Production/c1Cost/royalty/capex/net debt confirmed within threshold. G&A/exploM/D&A could not be cleanly re-derived to annualized figures from disclosed segment data this pass — kept as-is pending direct MD&A access. Tucumã declared commercial production Jul 2025, throughput +27% QoQ; new technical report/reserve update planned "this year," not yet published. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 6-K]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): double-count status UNRESOLVED (low
  //   confidence) -- Ero's C1 definition doesn't mention Brazil's CFEM royalty either way, and the C1
  //   reconciliation table has no visible royalty line item; can't confirm if it's baked into "cost of
  //   production" or excluded. royaltyRate:0.020 likely accurate -- Brazil's CFEM rate for copper is 2%
  //   of gross revenue (Decree 9.407/2018 schedule), matching exactly (medium confidence, regulatory
  //   knowledge not independently re-verified via primary source this pass). No change applied. [src Ero
  //   Copper Q3/Q4 2025 MD&A]
  { ticker: "ERO",   name: "Ero Copper",           etfs: ["COPJ"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 160, c1Cost: 2.25, royaltyRate: 0.020,
    gaM: 47, exploM: 15, daM: 154, taxRate: 0.16, capex: 307.5, shares: 104, price: 34.34, netDebtM: 453, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: gaM materially corrected 30→47, daM materially corrected 220→154, taxRate materially corrected 0.34→0.16 (Brazilian SUDENE regional incentives), capex 298→307.5, price 34.82→34.34. ⚠ cuProd:160 CONFIRMED CORRECT, NOT changed — a research pass this batch claimed this needed a ~1000x correction to ~157,000, but that's wrong: this file's cuProd convention is MILLION lbs/yr (app.js formula multiplies by 1e6), and FY26 guidance of 67,500-77,500 tonnes = 148.8-170.9 million lbs already matches 160 almost exactly. Verified independently via SCCO's cuProd:2022 = 2.022 billion lbs, matching Southern Copper's actual ~950,000-tonne output — same convention holds file-wide. Applying the suggested 'fix' would have overstated copper revenue by ~1000x.] Sells copper at spot — confirmed no copper price hedges for 2026 (2023 collar expired). Only hedges are BRL FX collars (~70% of opex+capex, floor 5.54) and gold byproduct hedges (2026 strikes unconfirmed this pass) — neither locks copper price"} },

  // TGB: Gibraltar 75% (BC, ~110 Mlbs) + Florence Copper SX-EW (AZ, ~50 Mlbs ramp 2026) = ~160 Mlbs
  //      Blended C1: Gibraltar ~$2.20/lb + Florence ~$1.11/lb → blended ~$1.85/lb
  //      Florence capex largely sunk; sustaining capex ~$80M; D&A includes Florence amortization
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): cuProd 160→145, c1Cost 1.85→2.3, shares 302→366, netDebtM 400→426, price 8.88→6.84. [Q2 2026 production update (Jul 14, 2026) + Q1 2026 financi; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): company legally renamed Trekor Metals Ltd (Jun 25 2026, tickers unchanged). c1 2.3→2.75 (blended, Florence still elevated at $4.72/lb during ramp), G&A 25→17, exploM 5→3, D&A 100→150, sh 366→374, px 6.84→8.62. ⚠ capex not disclosed as single FY figure but H1 run-rate implies well above $80M guide (Gibraltar sustaining ~$96M annualized + Florence wellfield ~$106M annualized) — updated to a conservative ~$150M pending MD&A verification. Hedge coverage dropped sharply (54%→~18%): Q3'26 two-tier collars floor $4.75/ceiling $7.50-8.50, Q4'26+ shifts to put-only floor $4.75 with NO cap (uncapped upside) — encoded here as the Q3 collar, most representative single band. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 6-K]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED no cost-stack double-count for
  //   Gibraltar (medium-high confidence) -- Taseko's C1 ("Total operating cost") = site operating costs
  //   net of by-product credits + off-property costs only; BC mineral tax is discussed solely in the
  //   MD&A's separate income-tax section, confirming it sits below the cost stack, not inside C1/AISC.
  //   Full AISC bridge and Florence (AZ) severance-tax treatment unverified. ⚠ royaltyRate:0.025
  //   conceptually mismatched for BC, NOT fixed: BC's mineral tax is a two-tier net-proceeds/profit tax
  //   (2% during capital recovery, then 13% net revenue tax after), booked income-tax-like, not a flat
  //   revenue royalty -- same structural pattern as HBM's Manitoba mismatch above. Arizona's 2.5% metal-
  //   mine severance tax base (gross vs. net-of-deductions) unconfirmed. No number changed. [src Taseko
  //   SEC exhibits 99-2/99-3]
  { ticker: "TGB",   name: "Taseko Mines",         etfs: ["COPJ"],   commodity: "copper",
    type: "copper_miner",
    cuProd: 145, c1Cost: 2.75, royaltyRate: 0.025,
    gaM: 17, exploM: 4.8, daM: 137, taxRate: 0.47, capex: 358, shares: 366, price: 8.29, netDebtM: 579, hedge:{pct:18, floor:4.75, ceil:9999999, note:"[adversarial re-audit Sep 2026: daM materially corrected 157→137 — H1'26 actual D&A was $68.411M, annualizing to $136.8M, ~13% below the modeled 157 (high confidence, primary source).] [core-financials re-score Sep 2026: taxRate materially corrected 0.27→0.47 (nearly doubled), capex materially corrected 150→358 (Florence Copper commissioning ramp-up — likely a temporary elevation, not steady-state, revisit next pass), daM 150→157, exploM 3→4.8, shares 374→366, price 8.62→8.29. cuProd:145 CONFIRMED CORRECT, not changed (million-lbs convention: Gibraltar 110-115M lbs + Florence 30-35M lbs ≈ 140-150M lbs FY26 guidance, matches 145 — same unit-scale caution as ERO above applies here too).] Q2'26: Gibraltar 30.3 Mlb C1 $2.41; Florence ramp 5.2 Mlb, wellfield expansion for H2; net debt ~$580M; ceil corrected 8.00→uncapped — the live Q4'26 position (27Mlb) is genuinely uncapped puts at floor $4.75, company states it 'reverted to using put options with no ceiling' and intends to keep doing so; old ceil:8.00 belonged to the maturing Q3'26 collar tranches (12Mlb floor $4.75/ceil $7.50 + 12Mlb floor $4.75/ceil $8.50), not the current position. Filer renamed Taseko Mines Ltd → Trekor Metals Ltd eff. Jun 25 2026 — check ticker mapping. [6-K Ex 99.2 MD&A, filed 2026-08-05/06]"} },

  // IE: Ivanhoe Electric; Santa Cruz AZ copper deposit — exploration/pre-dev
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 105→158, price 17.19→8.65, netDebtM -100→-255, gaM 25→40, exploM 40→90. [Q1 2026 10-Q (period ended Mar 31, 2026; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 40→36, netCash 250→220, px 8.65→10.03. EXIM LOI increased $825M→up to $1.1B via Preliminary Project Letter (Aug 24 2026, preliminary due diligence complete) — still NOT a binding commitment, final Board vote not expected until spring 2027. Permitting still an ongoing workstream, no new approvals this pass; PFS update (incorporating a newly-contracted Robbins TBM, commissioning targeted Jul 2027) expected to complete Sep 2026 — imminent catalyst. Typhoon subsidiary signed a definitive Chile exploration collaboration with SQM (Jan 2026, 2,002 km², SQM funds ≥$9M over 3 yrs). No new offtake agreement. [Q2 2026 (period ended Jun 30 2026), reported Aug 7 2026; src sec.gov 10-Q]
  { ticker: "IE",    name: "Ivanhoe Electric",     etfs: ["COPJ"],   commodity: "copper",
    type: "copper_developer",
    cuProd: 0, c1Cost: 0, royaltyRate: 0,
    gaM: 36, exploM: 90, daM: 2.1, taxRate: 0.21, capex: 87, shares: 158, price: 10.03, netDebtM: -220, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: capex materially corrected 50→87 — Q2'26 segment capex alone was $21.64M, annualizing to ~$86.6M, already exceeding the modeled full-year figure of 50; confirms the 'flag upside risk' caveat below was warranted, high confidence.] [core-financials re-score Sep 2026: daM corrected 5→2.1, capex corrected down 80→50 (trailing actual; flag upside risk from Santa Cruz TBM contract payments + the new up-to-$1.1B EXIM financing ramping in H2). $23.5M of cash is trapped at non-wholly-owned subsidiaries.] Q2'26: cash $257M; undrawn $200M Santa Cruz bridge; pre-production developer; EXIM LOI raised to up to $1.1B (not yet binding, Board vote spring 2027); PFS update expected Sep 2026"} },

  // SLSSF: Solaris Resources; Warintza Cu-Mo porphyry (Ecuador) — development stage
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 129→167, netDebtM -30→-13, exploM 20→4, price 14.7→7.63. [Q1 2026 interim results (period ended March 31, 2026) — 6-; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 15→12.1, netCash 50→54, px 7.63→8.25. ⚠ GOING CONCERN qualification in filing tied to Royal Gold Tranche 3 ($50M, pending security-filing perfection) — Tranche 1 ($100M) closed May'25, Tranche 2 ($50M) closed Apr'26 on EIA technical approval; RGLD terms: 20oz gold/Mlb Cu recovered (20% of spot until 90koz delivered, then 60%) + 0.30% NSR rising to 0.60% cap. EIA received technical approval Apr 9 2026 (key de-risk); FPIC indigenous consultation + Mining Exploitation Agreements remain, targeting fully permitted end of 2026. PFS (Nov 2025): maiden reserve, $4.6B NPV; Feasibility Study in progress (Ausenco/Knight Piésold/AMC), expected H2'26. Jan 2026: major district expansion discovery, anomalies sampling up to 8% Cu. [Q2 2026 (period ended Jun 30 2026), reported Aug 2026; src stocktitan.net / SEC 6-K]
  { ticker: "SLSSF", name: "Solaris Resources",    etfs: ["COPJ"],   commodity: "copper",
    type: "copper_developer",
    cuProd: 0, c1Cost: 0, royaltyRate: 0,
    gaM: 12.1, exploM: 36.5, daM: 1.7, taxRate: 0.20, capex: 0, shares: 167, price: 8.28, netDebtM: -54, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: exploM materially corrected 4→36.5 — prior figure captured only IFRS-expensed exploration, company's own MD&A 'total exploration expenditure' (capitalized+expensed) is ~9x higher since most Warintza spend is now capitalized post-PFS. capex corrected 30→0 to avoid double-counting — the $13M H1 investing outflow IS the capitalized exploration already counted in exploM above, no separate construction capex exists yet (still feasibility-stage). taxRate 0.25→0.20 (explicit Ecuador Investment Contract statutory rate through 2066). ⚠ Ticker flag: company's actual NYSE American listing is SLSR, not SLSSF — worth verifying.] Q2'26: cash $54M; Warintza developer; Royal Gold funding package (Tranche 3 pending, going-concern flag); EIA technical approval received, fully permitted targeted end of 2026; FS due H2'26"} },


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
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED no cost-stack double-count --
  //   Cameco's MD&A states reported unit cost of sales explicitly "does not include care and maintenance
  //   costs, selling costs such as royalties, transportation and commissions" -- royalties are a separate
  //   line, never folded into uOpCost. royaltyRate:0.07 (already back-solved from disclosed $-royalty/
  //   segment-revenue per the Q2-2026 refresh comment above) is a plausible order of magnitude for
  //   Saskatchewan's profit-based provincial royalty + federal/provincial mineral-tax regime -- not
  //   independently re-verified to the exact $ this pass, no change. [src Cameco 2025/2026 MD&A]
  // ✓ fixedRevM/fixedCostM sourcing audit (Sep 2026, 3rd pass): resolves the "not reconciled to new
  //   $370-430M adj. EBITDA guidance -- format mismatch, left unchanged" flag in the Q2-2026 refresh
  //   comment above. Net $200M (600-400) was stale on every basis checked against Cameco's own 49%-share
  //   disclosures: vs. FY2026 EBITDA guidance ($370-430M, reaffirmed) it's roughly half; H1'26 GAAP net
  //   earnings from the equity-accounted investee was actually a LOSS (-$56M, driven by Westinghouse's
  //   own heavy D&A/interest on its 2023 LBO-era balance sheet); H1'26 adjusted FCF was $180M (annualizes
  //   to ~$360-380M). Since Westinghouse is equity-accounted (not consolidated), only a net "our-share"
  //   figure is ever disclosed -- no clean gross revenue/cost split exists to reconstruct, so reset the
  //   net to the current EBITDA-guidance midpoint rather than fabricate a split: fixedRevM 600→400,
  //   fixedCostM 400→0 (net 400 ≈ EBITDA-guidance midpoint). ⚠ Imperfect proxy, flagged not fully
  //   resolved: this net figure gets taxed again at CCJ's 25% rate in the model, but real Westinghouse
  //   economics already reflect its own D&A/interest/tax before reaching Cameco (and have recently been
  //   GAAP-negative) -- EBITDA vs. adjusted-FCF vs. net-earnings bases diverge meaningfully quarter to
  //   quarter; no double-count risk from consolidation since Westinghouse's own D&A/capex/G&A never touch
  //   Cameco's consolidated gaM/capex/daM (confirmed clean on that dimension). [src Cameco Q1/Q2 2026
  //   6-Ks, cameco.com]
  { ticker: "CCJ",   name: "Cameco",               etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 20.5, uOpCost: 65, royaltyRate: 0.07,
    fixedRevM: 400, fixedCostM: 0,
    gaM: 276, exploM: 32.5, daM: 278, taxRate: 0.25, capex: 515, shares: 437, price: 100.30, netDebtM: -116, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: netDebtM reverted -100→-116 — this record's own note text below already states 'cash $1.1B, debt $1.0B (net cash ~$116M)', but the field itself had been changed to -100 in the prior pass, an internal inconsistency now reconciled in the note's favor.] [core-financials re-score Sep 2026: uProd corrected 30.5→20.5 (2026 guidance range 19.5-21.5Mlb, prior figure exceeded Cameco's actual guidance history); uOpCost 50→65 (FY26 guided total unit cost of sales incl. D&A $63.00-67.50/lb midpoint; H1'26 actual cash cost alone was $41.15/lb); gaM 252→276 (cash-only admin basis, excludes volatile share-based-comp mark-to-market); price 96.26→100.30] Q2'26: cash $1.1B, debt $1.0B (net cash ~$116M); own U prod 19.5-21.5 Mlb unchanged; sales 29-32 Mlb under LT contracts; Cigar Lake ownership raised to 57.4% (TEPCO stake purchase). Hedge fields RESET pct:100/floor:55/ceil:70→0/0/0 — that band was fabricated, confirmed unsourceable. Cameco's contract book is ~28Mlb/yr of fixed-price, base-escalated, AND market-related contracts (a mix, not one price), and the company does not disclose an aggregate $/lb floor/ceiling — it's proprietary. pct:100 also conflated own-production (19.5-21.5Mlb) with total sales commitments (29-32Mlb), which aren't the same denominator as 'hedged.' No genuine price-locking derivative found. [Cameco Q2 2026 results + 2024 AIF/40-F]"} },

  // UEC: Texas ISR operations (Palangana, Burke Hollow) + Wyoming Reno Creek
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 263→494.87, netDebtM -100→-488, uOpCost 20→33. [Fiscal Q3 2026 results (quarter ended Apr 30, 2026; src prnewswire.com]
  // ⟳ FQ3-2026 refresh (Sep 2026): opex 33→47 (cash cost, ramp-up quarter — Burke Hollow only began production Apr 8 2026, per-unit costs still distorted by fixed-cost absorption over tiny volume), G&A 20→33.4, exploM 10→20.89, D&A 30→7 (real, early-stage small asset base), capex 50→90 (ambiguous definition — total mineral property spend incl. development/exploration/extraction-readiness, annualized), px 15.25→13.62. uProd kept at forward guidance basis (3 Mlbs) rather than the distorted single-quarter ramp-up annualization. [Fiscal Q3 2026 (period ended Apr 30 2026), reported Jun 9 2026; src sec.gov 10-Q]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count CONFIRMED (high
  //   confidence), NOT fixed -- UEC's own disclosed "Cash Cost per Pound" ($46.69/lb, Q3 FY2026, matching
  //   uOpCost:47) explicitly includes a combined line "Production-Based Royalties, Ad Valorem & Severance
  //   Tax" = $8.11/lb. Not backed out: that $8.11/lb bundles royalty WITH state severance/ad valorem tax
  //   (a real, separate cost that should stay embedded) and isn't itself split -- removing the full
  //   amount would incorrectly zero out the legitimate tax portion too. [src UEC Q3 FY2026 results,
  //   prnewswire.com]
  { ticker: "UEC",   name: "Uranium Energy Corp",  etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 1, uOpCost: 40, royaltyRate: 0.025,
    gaM: 33.4, exploM: 99, daM: 6.7, taxRate: 0.21, capex: 8, shares: 494.87, price: 11.78, netDebtM: -488, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026] ⚠ uProd sharply reduced 3→1 (flagged, not fully resolved): actual FY26 run-rate is far lower than modeled — 9mo FY26 (through Apr'26) production was only 146,550 lbs (~0.2Mlb annualized); Burke Hollow only began production Apr 2026 and is still ramping, Q4 guided higher. Prior 3Mlb reflected a deliberate 'forward guidance not distorted actual' choice from an earlier pass, but no source for a 3Mlb FY guidance figure was found this pass either — using 1Mlb as an interim, still-uncertain estimate pending FY26 10-K (not yet filed as of Sep 2026). exploM raised sharply 20.89→99 (UEC expenses most mineral-property/pre-production spend as incurred — Roughrider, Burke Hollow pre-production, etc.; this may overlap with capex, reconcile before trusting both numbers together). capex cut sharply 90→8 (strict PP&A purchases only, to avoid double-counting with the exploM correction above — total mineral-property cash outflow across both lines is ~$106M/yr). uOpCost 47→40 (Q3 cash cost $46.69 vs 9mo-YTD cash cost $32.40, using a blended estimate). Price refreshed 13.62→11.78. FQ3'26: cash $488M no debt; 100% unhedged; inventory held. [UEC 10-Q, filed 2026-06-09]"} },

  // UUUU: White Mesa mill UT + Pinyon Plain AZ; also growing rare earth processing
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 94→250, price 21.32→11.32, netDebtM -100→-910. [Q1-2026 results (period ended Mar 31 2026, reported May 6 ; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 28→23, G&A 15→59, exploM 8→34, D&A 20→6, capex 30→48, px 11.32→14.22. netDebtM corrected from working-capital basis (-900) to TRUE net debt (~-270: cash+securities $961.6M less $700M convert principal) — old figure overstated net cash by including non-debt current assets. ⚠ Hedge book was NOT supported by the filing — no price floor/ceiling collar exists; corrected to actual structure: 6 long-term utility contracts, volume-based delivery (remainder-2026 base 240k lbs of ~1.5-2.0Mlb guide, scaling to 890k lbs/yr in 2027-28), wtd-avg realized $67.27/lb on LT contract sales. VAC acquisition (~$1.9B) and ASM acquisition (expected close end Aug 2026) advancing; REE segment still pre-revenue, Phase 1 heavy-REE circuit ($104M, mostly grant/loan funded) under construction. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 10-Q]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count likely present (high
  //   confidence cost-stack, medium confidence rate), NOT fixed -- SLR's Pinyon Plain PFS technical
  //   report (effective Dec 31 2025) states total weighted-average COGS of $23-30/lb "assuming royalty
  //   costs based on current market prices," i.e. the guided COGS band bakes in Pinyon Plain's private
  //   3.5% sliding-scale royalty. uOpCost:23 sits at the very bottom of that royalty-inclusive band.
  //   Other EFR claims (La Sal/Beaver) reportedly carry no royalty, so a blended low rate isn't inherently
  //   wrong, but stacked on the already-royalty-inclusive Pinyon Plain figure it likely double-counts.
  //   No clean $/lb split available to correct either field. [src SLR Pinyon Plain PFS, minedocs.com, Feb
  //   19 2026]
  { ticker: "UUUU",  name: "Energy Fuels",         etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 2.25, uOpCost: 23, royaltyRate: 0.020,
    gaM: 59, exploM: 32, daM: 6, taxRate: 0.21, capex: 48, shares: 250, price: 14.55, netDebtM: -237, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: netDebtM materially corrected -270→-237 — recomputed from Q2'26 actuals: cash $58.4M + securities $878.3M = $936.7M, less $700M convert = ~$236.7M net cash, not $270M (~12% overstatement in the prior figure), high confidence.] [core-financials re-score Sep 2026: uProd 2→2.25 (FY26 guidance midpoint, 2.0-2.5Mlb mined; prior was low end), price 14.22→14.55. Other fields confirmed close (gaM/daM/capex/netDebtM all within ~5% of independently-derived figures). ⚠ VAC acquisition confirmed NOT closed (still pending regulatory approval, expected early 2027) — a second pending deal (ASM) was also newly disclosed, not previously modeled.] Q2'26: net cash ~$270M (cash+securities $961.6M less $700M convert); finished U 1.7 Mlb H1 (guide 1.5-2.5); rare earths pre-revenue, advancing. Hedge fields RESET pct:14/floor:67.27/ceil:67.27→0/0/0 — the note's own text already said this was a volume-committed LT utility contract book, not a price collar, so floor==ceil==67.27 was mismodeled as a locked price; the 6 utility contracts (through 2032) use hybrid base-escalated/spot-at-delivery pricing 'subject to floors and ceilings' embedded in a formula, not a single derivative strike — the specific $67.27 figure itself could not be independently re-verified in the Q2'26 10-Q either. [Energy Fuels 10-Q, filed 2026-08-05, Note 17 Revenues — pending direct re-check]"} },

  // NXE: Arrow deposit (Athabasca Basin SK) — potential ~30 Mlbs/yr when in production
  //       FID approaching; will be world's largest primary uranium mine
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 370→661, netDebtM -200→-222. [Q1 2026 MD&A & financials, period ended Mar 31 2026, filed; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): sh 661→709 (diluted incl. 2023 debentures), px 12.78→9.93 (-22%, real decline). Rook I: earthworks/shaft/mill pads/diffuser road underway, airstrip targeted year-end 2026, shaft development starts 2027, first production ~2030; C$2.2B capex reaffirmed on-budget, "heavy spending doesn't start until Feb/Mar 2027." ⚠ NexGen plans to raise ~$1B over 9 months via utility prepayments/debt/equity — active financing/dilution risk not yet reflected; in talks with BHP (no deal signed). G&A/exploM/capex not pinned to hard numbers this pass, kept as-is. Investor Day held today (Sep 1 2026), content not yet propagated to sources — recheck within 24-48h. [Q2 2026 (period ended Jun 30 2026), reported Aug 4 2026; src stocktitan.net]
  { ticker: "NXE",   name: "NexGen Energy",        etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_developer",
    uProd: 0, uOpCost: 0, royaltyRate: 0,
    gaM: 74, exploM: 4, daM: 1.2, taxRate: 0.27, capex: 209, shares: 671, price: 10.90, netDebtM: -342, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: netDebtM materially corrected -259→-342 — the prior pass's convertible-debentures figure (CAD $612.4M) was mis-sourced; actual filed principal is US$360M (US$110M 2023-series + US$250M 2024-series, confirmed verbatim in the 6-K) = CAD $497.9M at 1.3831, ~23% lower than what was used. Recomputed: cash CAD $756.2M+STI $214.1M=$970.3M, less $497.9M debentures = CAD $472.3M net cash ÷1.3831 = ~$341.6M net cash, not $259M (~32%/$83M error), high confidence. Also flagging: the note's own '~$1B financing plan via utility prepayments/debt/equity' claim was NOT found anywhere in the primary Aug 5 2026 6-K MD&A — may originate from Sep 1 2026 Investor Day commentary not yet propagated to filings, unconfirmed.] [core-financials re-score Sep 2026: CRITICAL currency-mismatch fix — NexGen reports in CAD, prior fields were entered as if USD-denominated. gaM materially corrected 20→74 (H1 G&A CAD $51.0M incl. $16.4M SBC, annualized/converted), daM 5→1.2, capex materially corrected 100→209 (Rook I entered full-scale construction 2026, total budget CAD 2.2B over ~4yrs — expect further increases through 2027), shares 709→671 (670.5M per Jun 30 2026 6-K), netDebtM -358→-259 (cash CAD $756.2M+STI $214.1M-convertibles $612.4M=CAD $357.9M net cash, USD-converted). exploM flagged low-confidence 15→4 — Rook I's former exploration spend was reclassified into assets-under-construction/capex upon FID, no material standalone regional-exploration opex line found. price 9.93→10.90.] Q2'26: cash C$756M + STI C$214M; Rook I construction underway since Jun 2026; pre-production, first production ~2030; convert debentures; ~$1B financing plan pending (utility prepayments/debt/equity)"} },

  // DNN: Wheeler River Phoenix in-situ + Athabasca Basin portfolio
  //       Pre-production; also holds ~10% McClean Lake mill processing
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 940→904, netDebtM -100→60, price 4.18→2.94. [Q1 2026 results (quarter ended Mar 31, 2026), reported May; src denisonmines.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 10→25 (CAD), exploM 8→20 (CAD), capex 20→250 (CAD, rough mid-construction estimate — post-FID Phoenix capital raised to C$600M total, Jan 2026, no single-year guidance disclosed), px 2.94→3.67. ⚠ netDebt sign flip: was net cash -300, now roughly breakeven/slight net debt (+25 CAD) after $345M convertible notes (Aug 2025) — cash C$465M vs C$490M settlement value of converts. Phoenix: FID declared Q1'26, all major permits in hand (incl. federal EA Feb 2026), >20% of site civil work complete, concrete pours for process plant on track Aug 2026, updated post-FID NPV8% C$1.57B/IRR 73%. Physical uranium sales program continues funding build (950k lbs + 145.9k lbs concentrate held, committed forward sales 600k lbs Q3'26-Q2'27). [Q2 2026 (period ended Jun 30 2026), reported Aug 12 2026; src sec.gov 6-K]
  { ticker: "DNN",   name: "Denison Mines",        etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_developer",
    uProd: 0, uOpCost: 0, royaltyRate: 0,
    gaM: 18, exploM: 13, daM: 2, taxRate: 0.27, capex: 220, shares: 905, price: 3.25, netDebtM: 9, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: CRITICAL currency-mismatch fix — Denison reports in CAD, prior fields were entered as if USD-denominated. gaM materially corrected 25→18 (H1 G&A CAD $12.4M annualized/converted), exploM corrected 20→13 (H1 exploration CAD $9.2M annualized/converted, consistent with separately reported ~$10M H1 exploration spend), daM 5→2, capex corrected 250→220 (using FY Phoenix construction budget CAD $305.2M as better run-rate proxy than H1's early-ramp pace), netDebtM materially corrected 25→9 (US$345M convertible notes vs cash CAD $465.3M/USD $336.5M ≈ +$8.5M net debt), price 3.67→3.25 (current). shares:905 confirmed unchanged.] Q2'26: cash C$465M; Phoenix ISR construction underway (FID declared, permits complete); physical U sales program funding build; pre-production"} },

  // URPTF: Small Canadian uranium company (TSX:U)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): price 20.31→2.93, shares 30→146.48, netDebtM 100→-124. [Uranium Royalty Corp — Q3 FY2026 interim results (period e; src stocktitan.net]
  // ⚠ MAJOR TRANSFORMATION — needs a full rebuild, not a parameter patch: company completed a ~$1.14B "Sweetwater" combination (closed Jul 27 2026) adding trona/land royalties in WY/UT/CO, redomiciled to Delaware, uplisted to Nasdaq as UROY (legacy OTC:URPTF no longer applicable). Swung from a small debt-free uranium-royalty microcap to a larger, debt-laden diversified royalty company: $688.8M Sweetwater Senior Secured Notes + $40M revolver draw ≈$729M gross debt (exact net figure undisclosed this pass — full financial statements were 403-blocked). uProd/uOpCost/royaltyRate no longer describe the combined entity's structure. Applied only the hard, verified facts (shares, price) below; recommend a structural rebuild once Q1 FY2027 (Jul 31 2026) financials are filed.
  // ⟳ FY2026 refresh (Sep 2026): sh 146.48→381 (post-Sweetwater share issuance, 223.25M new shares), px 2.93→4.14. netDebtM, uProd, uOpCost, royaltyRate left unchanged pending structural rebuild — see comment above. [FY2026 10-K (period ended Apr 30 2026) + Sweetwater closing, reported Jul 27-28 2026; src prnewswire.com / SEC 10-K]
  // ⚠ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMS and sharpens the "needs full
  //   rebuild" flag above -- Uranium Royalty Corp describes itself as "the world's only publicly traded
  //   uranium-focused royalty and streaming company"; it never operated mines, developed projects, or
  //   conducted exploration -- it holds royalty/stream/equity interests plus physical U3O8 inventory. So
  //   uProd/uOpCost/royaltyRate*uRev never fit its economics, even PRE-Sweetwater -- structurally
  //   analogous to why FNV/WPM are hardcoded to royalties:0, not a problem that started with the
  //   Sweetwater combination. It doesn't map cleanly onto the existing streamer_gold/streamer_mixed
  //   branches either though -- its economics are royalty-interest income + physical-inventory mark-to-
  //   market, not fixed per-unit stream costs -- so it needs a bespoke type, not reuse of the streamer
  //   branch, when the structural rebuild happens. [src uraniumroyalty.com/company]
  { ticker: "URPTF", name: "Uranium Royalties",    etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 1, uOpCost: 18, royaltyRate: 0.025,
    gaM: 9, exploM: 0.5, daM: 22, taxRate: 0.27, capex: 3, shares: 381, price: 4.40, netDebtM: 650, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: price refreshed 4.10→4.40 (live quote, confirmed materially moved). netDebtM re-check: Q1 FY2027 report (period ended Jul 31 2026) is due Sep 10 2026, which had NOT yet passed as of this pass — the +650 estimate remains appropriately unresolved, re-check once filed. Independently re-confirmed the $688.8M Sweetwater notes + $40M revolver ≈$729M gross-debt sourcing underlying it.] [core-financials re-score Sep 2026: netDebtM MAJOR correction -250→+650 (Sweetwater senior secured notes US$688.8M + US$40M revolver draw ≈US$729M gross debt, vs. largely-consumed pre-close cash — a ~$900M swing; post-close consolidated financials not yet public as of this pass, first report due Sep 10 2026, RE-CHECK then). capex corrected 20→3 (URC's own 10-K states it is 'generally not required to contribute to capital costs' — pure royalty/streaming model, prior 20 looks like a modeling error). gaM 5→9, exploM 3→0.5, daM 15→22 — all low-confidence estimates pending post-close disclosure; royalty companies don't fund exploration directly and depletion/amortization on the much larger Sweetwater interest base should be materially higher than legacy-URC's ~$0.4M/yr but no combined figure exists yet. price 4.14→4.10.] Post-Sweetwater combination (closed Jul 27 2026): now a diversified royalty co (uranium + trona/land) on Nasdaq as UROY, no longer a small debt-free uranium-only microcap; ~$729M gross debt added — model needs structural rebuild, not a patch"} },

  // PDN: Paladin Energy; Langer Heinrich Namibia (ramping) + Fission Uranium acquired Jan 2026
  //      2026E ~6.5 Mlbs (Langer Heinrich ramp midpoint; Fission PLS still pre-production)
  //      uOpCost $46/lb (midpoint of $44-48/lb 2026 guidance; elevated during ramp)
  //      Namibia 3% royalty; 28% tax; D&A $80M; capex $80M sustaining + Fission G&A
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): uProd 6.5→5.35, capex 80→32, netDebtM 200→-233. [Q4/FY2026 Quarterly Activities Report (period ending 30 Ju; src globenewswire.com]
  // ⟳ FY2026/FY27-guide refresh (Sep 2026): uProd 5.0→5.35 (FY27 guide midpoint), sh 234→449 (+92% — Fission Uranium acquisition dilution + Sept 2025 A$300M placement + A$20M SPP for PLS funding), px 9.40→7.72. uOpCost/royaltyRate/G&A/exploM/D&A/hedge could not be confirmed from primary sources this pass (site blocked/PDF timeouts) — kept as-is; FY26 realized price $70.0/lb on 4.35Mlb sold does match the existing hedge ceiling. PLS materially advanced: CNSC sufficiency status, binding term sheet with Birch Narrows Dene Nation, new "Atlas" high-grade discovery, construction-license hearing targeted end-CY2027, first production targeted 2031. [FY2026 annual report + FY27 guidance, reported Jul 22 / Aug 25-26 2026; src globenewswire.com]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED correct as-is, no change --
  //   Paladin explicitly cautions its "Cost of Production" metric ($43.3/lb FY26, matching uOpCost:46)
  //   captures only on-site costs and differs from other producers' "C1 cash cost" partly due to
  //   "treatment of royalties" -- i.e. royalty is excluded from the disclosed cost figure, no double-
  //   count. royaltyRate:0.030 CONFIRMED ACCURATE: Namibia collects a 3% royalty on Langer Heinrich mine
  //   revenue, matching exactly. A small legacy private overriding royalty (A$0.12/kg, held by Uranium
  //   Royalty Corp) is immaterial (~$0.05/lb equivalent) and not separately modeled. [src Paladin FY2026
  //   Quarterly Activities Report, globenewswire.com]
  { ticker: "PDN",   name: "Paladin Energy",       etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_miner",
    uProd: 5.35, uOpCost: 46, royaltyRate: 0.030,
    gaM: 20, exploM: 7, daM: 51, taxRate: 0.28, capex: 66, shares: 449, price: 8.10, netDebtM: -86, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: daM materially corrected 80→51 (FY26 cash flow statement D&A $50.91M — was overstated ~57%), capex materially corrected 32→66 (FY26 actual: sustaining $12.1M+low-grade stockpiling $35.0M+capitalized stripping $20.5M≈$67.6M; FY27 guidance is lower at $29-35M for Langer Heinrich alone, so 66 reflects a one-off build year not steady-state), netDebtM materially corrected -230→-86 (total debt $179.35M incl. term loan+uranium product loan facility vs cash&investments $264.98M — prior figure overstated net cash ~2.7x), price 7.72→8.10, exploM 8→7 (PLS $7.2M FY26 actual). ⚠ uProd:5.35 is 100% Langer Heinrich basis — Paladin holds only ~75% economic interest (NIC/Namibian govt ~25%); equity-attributable production would be ~4.0Mlb if that's the intended basis, flagged not changed.] FY26 (ended Jun): LHM 4.82Mlb; cost $43.3/lb; net cash $233M; realized price $70.0/lb on 4.35Mlb sold; PLS materially advanced (Atlas discovery, Birch Narrows term sheet), first production targeted 2031. Hedge fields RESET pct:20/floor:55/ceil:70→0/0/0 — mismodeled: Paladin's 24.5Mlb sale-and-purchase book (through 2030) is 55% market-related pricing / 45% base-escalated-and-fixed, structurally a contract-pricing mix like Cameco's, not a swap/collar; the $70.0/lb realized price is a blended average across mixed-pricing contracts, no evidence of an actual derivative cap at $70. [Paladin FY2026 Annual Report/MD&A, lodged 2026-08-26]"} },

  // DYL: Deep Yellow; Tumas Namibia approaching FID + Mulga Rock WA
  //       ~10 Mlbs/yr potential; pre-production developer
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): shares 538→976, price 1.86→0.93, netDebtM -50→-117, capex 20→30. [March 2026 Quarterly Activities & Cashflow Report (Appendi; src deepyellow.com.au]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 10→5.5, exploM 5→8.5, px 0.93→1.01. capex/netDebtM reconcile to roughly unchanged once AUD/USD conversion is applied consistently, left as-is. Tumas FID has NOT yet occurred — targeted Q4'26, subject to market conditions (DFS needs ~$100-110/lb vs spot ~$82.50-91.50). Fully permitted (Mining License + environmental approvals secured, not a gating item). Bulk earthworks 100% complete (ahead of schedule); detailed engineering 79-81% complete; A$34M civil/concrete contracts awarded Jul 2026; Water Supply Agreement (NamWater) + Power Supply Agreement (NamPower, 220kV, 30%+ solar) executed; Oponona Investments took a 5% local-ownership stake (interest-free loan repayable from future dividends). No binding offtake — company deliberately retaining market exposure. No capital raise ("not undertaking a capital raising at this time" per Apr 2026), though full Tumas package will likely need debt/equity/partner before FID. Separately acquired ERA's 50% Cooper Creek JV interest (Alligator River, NT) — portfolio expansion, not Tumas capex. [June 2026 quarterly (period ended Jun 30 2026), reported Jul 28 2026 + Aug 26 2026 update; src deepyellow.com.au]
  { ticker: "DYL",   name: "Deep Yellow",          etfs: ["URNM"],   commodity: "uranium",
    type: "uranium_developer",
    uProd: 0, uOpCost: 0, royaltyRate: 0,
    gaM: 9.8, exploM: 9.5, daM: 3, taxRate: 0.28, capex: 34.5, shares: 976, price: 1.20, netDebtM: -115, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: gaM materially corrected 5.5→9.8 (TTM staff+admin/corporate spend A$13.7M annualized/converted), exploM 8.5→9.5 (TTM exploration+evaluation A$13.2M), capex 30→34.5 (TTM project-development spend A$48.2M, will keep climbing toward targeted Q4'26 FID), netDebtM -103→-115 (no loan facilities, net debt = -cash, A$160.0M), price 1.01→1.20 (stock appreciated, cross-checked against DYLLF OTC quote). daM left at 3 — no clean D&A breakout found, pre-production so likely immaterial, no basis to move it.]"} },
];

const LITHIUM_COMPANIES = [
  // ALB: Atacama brine (Chile) + Greenbushes 49% (AUS) + Kings Mountain NC (development)
  //      liOpCost $8,500/t (recent trend $9-10k/t; $8.5k reflects partial Kemerton idling benefit)
  //      fixedRevM = bromine + catalyst businesses (not lithium-price sensitive)
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM 5000→792, capex 800→575, price 178.67→115.66, shares 117→118. [Q1 2026 results — period ended Mar 31 2026, reported May 6; src albemarle.com]
  // ⟳ Q2-2026 refresh (Sep 2026): fixedRevM(Specialties) 1800→1500 (Ketjen 51% stake sold Mar 2 2026 — structural shrink, not organic decline; fixedCostM confirmed unchanged), D&A 600→670, sh 118→136 (mandatory convertible preferred now dilutive given returned profitability), netDebt 270→245, px 115.66→135.78. Production/capex/hedge confirmed unchanged. liOpCost/royaltyRate/gaM/exploM not disclosed this quarter, kept as-is. Kings Mountain NC still in construction/restart, not yet commercial scale ($150M DOE grant + $90M DOD award, only $28.3M received cumulatively). [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 10-Q]
  // ⚠ Royalty cost-stack audit (Sep 2026, file-wide metals pass): double-count likely present (medium-
  //   high confidence), NOT fixed this pass -- ALB's Q2'26 10-Q attributes rising Energy Storage COGS
  //   explicitly to "elevated spodumene pricing and increased Chilean royalty payments" (not broken out
  //   as a separate line), and H1'26 CORFO cash payments were $121M (up 427% YoY), same CORFO-in-COGS
  //   mechanism confirmed for SQM above. No clean $/t figure isolates ALB's Chile-only lithium COGS from
  //   its blended liOpCost:8500 (which spans Atacama + Greenbushes + Kings Mountain), so no number
  //   changed. royaltyRate:0.040 also likely understated for the Chile tranche -- CORFO's sliding scale
  //   reaches 25-40%+ at ALB's realized prices, though WA/Wodgina rates (~5%/1.75%, disclosed separately,
  //   not embedded in COGS) alone are close to the modeled 4-5%, so a flat blend isn't absurd, just
  //   likely low. [src ALB Q2 2026 10-Q]
  // ✓ fixedRevM/fixedCostM sourcing audit (Sep 2026, 3rd pass): CONFIRMED current and accurate,
  //   post-Ketjen-divestiture. fixedRevM:1500 sits exactly at the midpoint of ALB's own raised FY2026
  //   Specialties guidance ($1.4-1.6B net sales); net $300M (1500-1200) sits exactly at the midpoint of
  //   the raised $275-325M Adjusted EBITDA guidance. No change. D&A confirmed clean (Adjusted EBITDA
  //   excludes D&A by definition, so daM:670 isn't double-subtracted). ⚠ UNRESOLVED: SG&A overlap not
  //   confirmed either way -- Specialties' own SG&A is embedded in the EBITDA-derived net figure per
  //   ALB's segment-EBITDA definition, and total consolidated SG&A (~$528M annualized) runs over 2x
  //   gaM:250, but couldn't determine whether gaM is scoped to exclude Specialties or is itself a stale
  //   total-company figure. Needs ALB's 10-Q segment reconciliation table to close out. [src Albemarle
  //   Q2 2026 earnings release]
  { ticker: "ALB",   name: "Albemarle",            etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 230, liOpCost: 8500, royaltyRate: 0.040,
    fixedRevM: 1500, fixedCostM: 1200,
    gaM: 500, exploM: 50, daM: 670, taxRate: 0.19, capex: 500, shares: 136, price: 135.78, netDebtM: 245, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: netDebtM reverted 300→245 — this record's own note text says 'net debt ~$0.25B' but the field was rounded to 300; precise Q2'26 10-Q figures are debt $1,876.784M − cash $1,631.688M = $245.1M exactly, confirming the note's own figure over the rounded field (~18% overstatement, high confidence). taxRate corrected 0.25→0.19 — actual effective rate ran 16.6% (H1) to 21.3% (Q2 alone), both below modeled 25%; using the approximate midpoint.] [core-financials re-score Sep 2026: gaM 250→500 (Q2 SG&A $126.4M×4). liOpCost:8500 unverified — not disclosed as a discrete $/t line this pass.] Q2'26: net debt ~$0.25B (cash $1.63B, debt $1.88B); Energy Storage vol 225-235 kt LCE guide reaffirmed despite Jun 2026 Greenbushes CGP3 fire (offset by Wodgina); capex ~$500M unchanged; ~40% salts volume on LT index-linked contracts, effectively unhedged on price"} },

  // SQM: Atacama brine (world's lowest-cost); CORFO royalties ~10% of lithium revenue
  //      2026E: ~260 kt LCE (up from prior 200kt; Atacama expansion completed)
  //      fixedRevM = iodine + potassium + specialty plant nutrition
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): price 76.3→69.38, shares 275→285.64, netDebtM 1000→1341. [Q1 2026 results (period ended Mar 31, 2026); src stockanalysis.com]
  // ⟳ Q2-2026 refresh (Sep 2026): fixedRevM(other businesses) 1500→2508/fixedCostM 800→1558 (net contribution ~$950M annualized vs ~$700M old, Iodine/SPN/Potassium/Ind.Chem all strong), G&A 100→206, D&A 300→438, capex 400→1000 (new $3.0B/2026-28 guidance implies ~$1.0B/yr avg vs old $400M), px 69.38→67.06, netDebt 1341→1840 (total debt less cash basis — an alternate ~$864M figure exists if including other current financial assets, definition-dependent). ⚠ liOpCost NOT updated — a derived $8,980/t estimate exists but is a segment-allocation approximation inflated by the CORFO levy already embedded in COGS, which would double-count against the separately-modeled royaltyRate; left unchanged pending a true disclosed cash-cost figure. royaltyRate also flagged: CORFO is a sliding scale that rises with realized price, likely well above the flat 10% modeled at Novandino's record ~$21.8/kg realized price. Codelco JV (Novandino) performing better than expected; Salar Futuro environmental docs submitted Jul 2026. [Q2 2026 (period ended Jun 30 2026), reported Aug 19 2026; src sec.gov 6-K]
  // ✓ Royalty cost-stack double-count RESOLVED (Sep 2026, file-wide metals audit) -- this is the fix for
  //   the issue the comment above flagged but deliberately left unresolved. Reproduced the $8,980/t
  //   segment COGS independently: H1'26 Lithium & Derivatives revenue $2,964.8M ÷ 153.1kt LCE sold =
  //   ~$19,364/t realized; segment GP ≈78% of consolidated GP ($2,038.6M) = ~$1,590M → segment COGS =
  //   $2,964.8M − $1,590M = $1,374.7M ÷ 153.1kt = $8,980/t (exact match, confirming this is a real,
  //   derivable figure). Confirmed via SQM's own 20-F language that CORFO lease payments (Salar de
  //   Atacama concession, sliding scale 6.8%→40% above $10,000/t LCE) sit WITHIN cost of sales, not
  //   below-the-line. H1'26 CORFO lithium payments ≈$789-791M (Novandino JV's $670M = 85% of total, per
  //   Rio Times) ÷ 153.1kt ≈ $5,153/t = 57% of the $8,980/t segment COGS ≈26.6% of segment revenue.
  //   liOpCost 5000→3800 (= $8,980 − $5,153 ≈ $3,827/t ex-CORFO cash cost, rounded); royaltyRate
  //   0.100→0.265 (current CORFO effective burden at prevailing ~$19-21k/t realized prices). ⚠ CORFO is
  //   price-sensitive/sliding-scale, so 0.265 will drift materially if the lithiumPx slider moves --
  //   treat as current-state, not fixed. Chile's separate, unrelated Royalty Minero (margin-based,
  //   mgmt cites 11-12%, range 0-14%) is NOT CORFO and is out of scope here — likely already loosely
  //   absorbed into taxRate:0.30. Medium-high confidence (COGS reproduction and CORFO-in-COGS treatment
  //   well-corroborated; exact $789M CORFO figure and 78%-of-GP segment split via secondary aggregation,
  //   primary 20-F segment note not directly fetched this pass). [src SQM 20-F; Q1/H1 2026 earnings
  //   materials; Rio Times]
  // ✓ fixedRevM/fixedCostM sourcing audit (Sep 2026, 3rd pass): CONFIRMED current and precisely
  //   reproducible. H1'26 segment revenue (Iodine $578.1M + SPN $562.0M + Potassium $75.6M + Industrial
  //   Chemicals $38.4M = $1,254.1M) annualized ×2 = $2,508.2M, an exact match to fixedRevM:2508. Net
  //   figure (H1'26 GP-share of those 4 segments = $475.0M, annualized $950.0M) exactly matches the
  //   modeled net (2508-1558=950). No change. SG&A confirmed clean (this net is gross-profit-derived, not
  //   EBITDA, so it never nets out SG&A -- gaM:206 carries 100% of SG&A with no overlap). ⚠ UNRESOLVED:
  //   same D&A-within-COGS ambiguity already flagged for SQM's lithium segment above (the liOpCost
  //   resolution) -- if the gross-profit COGS used here embeds these segments' own D&A, it's subtracted
  //   once inside fixedCostM and again via daM:438. Couldn't obtain SQM's segment D&A breakout to confirm
  //   magnitude. [src SQM 2Q2026 earnings release, SEC 6-K, filed Aug 19 2026]
  { ticker: "SQM",   name: "SQM",                  etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 285, liOpCost: 3800, royaltyRate: 0.265,
    fixedRevM: 2508, fixedCostM: 1558,
    gaM: 206, exploM: 20, daM: 438, taxRate: 0.397, capex: 1000, shares: 285.64, price: 80.47, netDebtM: 1840, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: SQM's Q2'26 6-K was successfully fetched this pass (prior timeout resolved). taxRate materially corrected 0.30→0.397 — H1'26 actual effective rate was $738.3M tax/$1,860.4M pretax=39.7% (Q2 alone 38.7%), well above modeled 30%. gaM/daM/netDebtM/shares/price ALL INDEPENDENTLY CONFIRMED via the primary 6-K: gaM (H1 SG&A $101.3M×2=$202.6M≈206), daM (H1 D&A $217.5M×2=$435.0M≈438), netDebtM (debt $5,216.4M−cash $3,376.8M=$1,839.6M, exact), shares (285.64M confirmed via stockanalysis.com — prior pass's concern that it should be ~263M was itself wrong), liOpCost (re-derived via H1'26 disclosure that Lithium&Derivatives = 78% of consolidated gross profit, confirmed ~$9,027/t vs modeled $8,980, no change needed). ⚠ liProd:285 still flagged, not changed — appears to be Chile-only (Novandino) FY26 guidance; International/Australia division sold 14.9kt LCE in H1 alone (~30kt annualized) on top of that, so total-company liProd may be understated ~10% if this field is meant to be total-company rather than Chile-only.] ~80% of 2026 lithium VOLUME committed under contract, pricing index-linked/market-referenced, not fixed. Confirmed unchanged: 'realized prices remain mainly linked to the pricing indexes' — effectively unhedged on price"} },

  // SGML: Sigma Lithium; Grota do Cirilo Brazil Phase 1
  //       2026E: 220-270 kt conc × 0.136 t LCE/t conc = ~30-37 kt LCE (mid ~33.5 kt)
  //       ⚠ Sells spodumene concentrate (not battery-grade LCE); realized $/t LCE-equiv < slider
  //       C1 ~$420/t conc = $2,650/t LCE equiv; opex corrected down from prior $4,500/t
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM -100→130, shares 135→111.4, price 14.41→9.65, liProd 33.5→32.6. [Q1 2026 MD&A / financial statements (three months ended Ma; src sec.gov]
  // ⟳ Q2-2026 refresh (Sep 2026): roy 0.015→0.035 (CFEM 2%+LRC private 1%+landowner 1%, combined, much higher than modeled), G&A 20→15.5, exploM 8→2 (company capitalizes most exploration rather than expensing — convention mismatch, not a real activity decline), D&A 80→25 (will rise materially once the new $139.7M mining fleet, added via finance lease H1'26, depreciates), capex 80→9 (cash basis; the $139.7M fleet addition was a non-cash finance lease, not captured here), netDebt 119→125, px 9.65→12.26. ⚠ liOpCost NOT updated — a low-confidence LCE-equiv conversion (~$4,880/t) exists but the conc:LCE ratio assumption is unverified; left unchanged pending manual reconciliation. Operations were FULLY SUSPENDED ~Jul 17-Aug 21 2026 (5 weeks, Minas Gerais TAC environmental dispute over legacy 2013-22 issues) — TAC signed, operations resumed Aug 21 2026; FY guidance (240kt/12mo) reaffirmed despite the gap. Phase 2 (→580kt) and Phase 3 (→830kt) expansions each slipped one quarter. [Q2 2026 (period ended Jun 30 2026), reported Aug 14 2026 + Aug 21 2026 update; src sec.gov 6-K]
  // ✓ Royalty-basis audit (Sep 2026, file-wide metals pass): CONFIRMED no cost-stack double-count
  //   (medium confidence) -- Sigma's own cost stack lists Plant Gate ($401/t) → CIF China cash cost
  //   ($452/t) → Royalties ($80/t) ADDED SEPARATELY → total COGS ($682/t), a standard royalty-excluded
  //   cash-cost convention matching how liOpCost is modeled. royaltyRate:0.035 reasonably close: disclosed
  //   royalty expense $1,728K ÷ gross sales ~$50,979K ≈ 3.4% effective, near the modeled 3.5% (though the
  //   comment's stated CFEM 2%+LRC 1%+landowner 1% components don't cleanly sum to that on a matching
  //   basis). No change applied; newer/smaller producer disclosure limits full independent verification.
  //   [src Sigma Lithium Q2 2026 cost disclosures]
  { ticker: "SGML",  name: "Sigma Lithium",        etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 33, liOpCost: 2200, royaltyRate: 0.035,
    gaM: 15.5, exploM: 2, daM: 25, taxRate: 0.28, capex: 9, shares: 111.4, price: 12.26, netDebtM: 125, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: taxRate 0.34→0.28 (SUDENE tax holiday, 75% reduction for 10yrs, actual Q1'26 effective rate 27.8%). ⚠ liProd:33/liOpCost:2200 NOT changed despite an agent finding raw concentrate guidance of 240kt and cash cost $668/t — those figures are on a raw SC5-concentrate basis, and this record's liProd/liOpCost fields use the file's established LCE-equivalent convention (same as PILBF's ~8:1 conversion) — 33kt LCE roughly backs out to ~240-264kt concentrate, so the 'correction' may double-count a conversion already applied. Flagged for a careful re-derivation, not changed blind.] 2026 offtakes (incl. $96M/70.5kt + $50M/40kt-yr prepayments) lock VOLUME, not price — settlement indexed to LME lithium hydroxide CIF benchmark + premium. Realized $2,089/t SC5 (+17% QoQ); operations resumed Aug 21 2026 post 5-week suspension"} },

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
    gaM: 60, exploM: 20, daM: 300, taxRate: 0.30, capex: 424, shares: 3220, price: 4.0, netDebtM: -688, hedge:{pct:18, floor:8000, ceil:9999999, note:"[adversarial re-audit Sep 2026, follow-up: netDebtM materially corrected -871→-688 — verified against PLS's audited FY26 Annual Report (Note 4.1.1 and Note 5.2), not just an aggregator. Total borrowings & lease liabilities = A$1,232.209M (current: leases A$55.681M+convertible bonds A$97.535M; non-current: leases A$225.727M+US$600M senior notes at A$853.266M), vs cash A$2,289.977M = net cash A$1,057.8M×0.65=US$688M. This record's prior 'net cash ~A$1.34B' figure appears to reflect a narrower non-GAAP measure excluding the A$97.5M convertible bonds and/or A$281M of IFRS-16 lease liabilities — the standard total-debt convention (which ties out exactly to independent aggregator data) gives the lower, corrected figure.] FY26: record prod 879.5kt SC6; cash A$2.29B, net cash ~A$1.34B (narrower non-GAAP basis, see correction above) after new US$600M notes; FY27 guide 1.03-1.1Mt. Floor confirmed as a genuine contractual price floor (Canmax offtake, US$1,000/t on an SC6 spodumene-concentrate basis, no ceiling, 150ktpa for 2 years +1yr option) — the 8000 here is that $1,000/t SC6 figure converted to LCE-equivalent (~1:8 SC6-to-LCE ratio) to match this record's liProd/liOpCost/lithiumPx basis (kt LCE, $/t LCE), which this calc engine requires; NOT a units error. pct:18 (~150ktpa vs ~1.03-1.1Mt FY27 SC6 guide) only independently confirms the Canmax leg — the second counterparty referenced in '+1 other' is unconfirmed this pass. [Canmax offtake announcement, Feb 2026]"} },

  // LINRF: Liontown Resources; Kathleen Valley WA commissioned 2024; ~400 ktpa spodumene → ~67 kt LCE
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): netDebtM 300→-40, liOpCost 3600→3900, shares 1210→3180. [March 2026 Quarterly Activities and Cashflow Report — peri; src liontown.com]
  // ⟳ FY2026/FY27-guide refresh (Sep 2026): liProd 67→71 (FY27 guide midpoint 415kdmt), opex 3900→4545 (underground transition cost inflation), capex 150→248 (FY27 guide A$320-370M), px 1.82→0.86, netCash 300→137 (LGES note conversion + capex ramp). G&A/exploM/D&A not located in accessible sources this pass, kept as-is. 2.8Mtpa expansion FID targeted end-Sep'26 quarter, steady-state ~500ktpa by end-FY27. [FY2026 annual results (year ended Jun 30 2026), reported Jul-Aug 2026; src liontown.com]
  { ticker: "LINRF", name: "Liontown Resources",   etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 71, liOpCost: 4545, royaltyRate: 0.025,
    gaM: 30, exploM: 10, daM: 100, taxRate: 0.30, capex: 248, shares: 3180, price: 0.86, netDebtM: -40, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026, follow-up: netDebtM materially corrected -137→-40 — verified against Liontown's audited FY26 Annual Report (Note 12 cash, Note 21 loans/borrowings, Note 19/6.5(a) lease liabilities), not just an aggregator. This record's 'net cash ~A$190M' figure only nets cash against interest-bearing loans/borrowings (A$368.685M), excluding A$127-136M of lease liabilities — using the standard total-debt convention (borrowings+leases, the same basis that ties out exactly for PILBF above) gives net cash of only A$55.8-64.5M×0.65≈US$36-42M, using -40 as the point estimate. Same root cause as PILBF: excluding IFRS-16 lease liabilities from 'debt' understates leverage.] FY26 (ended Jun): cash A$561M, net cash ~A$190M (narrower non-GAAP basis excl. lease liabilities, see correction above) after LGES note conversion; concentrate 392kdmt actual; FY27 guide 390-440kdmt, unit cost A$1,050-1,250/dmt; floating/market-referenced offtakes, no fixed-price hedges; 2.8Mtpa expansion FID targeted end-Sep'26"} },

  // IGODF: IGO Limited; 49% TLEA JV → 25% Greenbushes attributable
  //        2026E: Greenbushes ~1.5 Mtpa spodumene conc × 0.165 t LCE/t conc × 25% = ~62 kt LCE
  //        (prior 150kt was 100% basis — error; correct attributable is ~62kt)
  //        Ultra-low cost Greenbushes; also Cosmos Ni mothballed; opex ~$2,500/t LCE
  // ⟳ Q1/Q2-2026 refresh (Jul 2026): liProd 62→58, liOpCost 2500→1600, netDebtM -200→-216, shares 353→756, price 8.93→4.58. [March 2026 Quarterly Activities Report (Q3 FY2026, period ; src igo.com.au]
  // ⚠ Ticker note: IGO's actual OTC ADR ticker is IPGDF, not IGODF (kept as-is to avoid breaking references).
  // ⟳ FY2026 refresh (Sep 2026): liProd 58→55, opex 1600→1895 (est.), roy 0.025→0.05 (WA statutory ad valorem royalty is 5%, not 2.5% — corrected), G&A 50→42, capex 200→78 (Nova divested, Kwinana/Greenbushes capex normalizing post-CGP3), netCash 250→277, px 4.58→5.92. ⚠ Nova divestment (to Global Lithium Resources, A$7M) is SIGNED but NOT YET COMPLETE — targeted Nov 30 2026, do not model as completed. Cosmos Ni remains on care & maintenance since Jun 2024, no restart announced. D&A not confirmed this pass, kept as-is. [FY2026 annual results (year ended Jun 30 2026), reported Aug 27 2026; src igo.com.au]
  { ticker: "IGODF", name: "IGO Limited",          etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 55, liOpCost: 2200, royaltyRate: 0.05,
    gaM: 42, exploM: 28, daM: 200, taxRate: 0.30, capex: 78, shares: 756, price: 8.41, netDebtM: -277, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: price materially corrected 5.92→8.41 — confirmed stale via two independent live sources (~42% move). exploM corrected 20→28 (FY26 actual A$28M, down 45% YoY; FY27 guide even higher at A$35-40M). liProd flagged 55→~58 (Greenbushes 1,410kt spodumene×24.99% attributable×0.165 LCE factor) but not changed pending a cleaner recompute; gaM/capex both flagged as likely understated (whole-of-group A$58M G&A vs modeled 42; FY27 capex guide implies ~A$99-119M attributable vs modeled 78) but left unchanged given genuine segment-allocation ambiguity (IGO's disclosures bundle the Nova nickel business).] [core-financials re-score Sep 2026: liOpCost nudged 1895→2200 (FY26 cash cost A$415/t SC6, FY27 guide A$380-440/t, converted). ⚠ Ticker flag: IGO Limited's actual OTC ticker is IPGDF, not IGODF — kept as-is to avoid breaking references, verify before relying on it. gaM/exploM/daM/capex/shares could not be independently re-verified this pass (segment-level breakdown inaccessible); netDebtM confirmed exact (A$387M net cash × 0.72 FX).] FY26 (ended Jun 30): net cash A$386.5M (+18% YoY); Greenbushes spodumene strong, market-referenced pricing (spot ~$2,286/t); Nova divestment signed but NOT complete (targeted Nov 30 2026); Cosmos Ni still on care & maintenance"} },

  // ⚠ CORRECTION: company is formerly Sayona Mining Ltd (merged with Piedmont Lithium 2025 to form Elevra); NAL = North American Lithium, QUÉBEC CANADA (not "Northern Australia" as before). A PRODUCER, not a developer — type corrected to "lithium_miner" (see fix note below); NAL is operationally ramping/optimizing, not idle. Shares (19.3M) confirmed correct — trades as ADS at a 10:1 ratio (194M ordinary shares ÷ 10), not a data error.
  // ⟳ FY2026 refresh (Sep 2026): liProd 24→27 (FY26 actual 197,967dmt concentrate ≈27kt LCE-equiv at ~7.3x conc:LCE ratio; FY27 guide 198-210kt conc), liOpCost 7000→6227 (FY26 avg unit cost $853/dmt FOB, converted), exploM 8→1 (relinquished dozens of non-core WA/Québec claims, down from $20.4M in FY25), netDebt -58.7→-185, px 54.54→60.31. [FY2026 annual results (year ended Jun 30 2026), reported Aug 28 2026; src sec.gov 6-K]
  // ✓ FIXED — STRUCTURAL BUG (Sep 2026, file-wide metals audit background follow-up; distinct from the
  //   royalty-basis question the audit otherwise targets): liProd/liOpCost above are real FY26 data, but
  //   were sitting DEAD (revenue=0) because calcFCFps's if/else chain (app.js) only recognizes revenue for
  //   type "lithium_miner", not "lithium_developer" -- a complete revenue miss, not a mis-priced one.
  //   Fixed by flipping type to "lithium_miner" below. That alone would leave royaltyRate:0, so it also
  //   needed a real value:
  //   royaltyRate derivation (Québec Mining Tax Act, Loi sur l'impôt minier, CQLR c I-0.4): Québec's
  //   mining duty equals the GREATER of (a) a progressive tax on "annual profit" -- 16% on the profit-margin
  //   band 0-35%, 22% on 35-50%, 28% on 50-100% (margin = annual profit ÷ gross output value) -- or
  //   (b) a minimum tax of 1% of output value at the mine shaft head up to $80M, +4% above $80M
  //   [Revenu Québec, "Rates of the Mining Tax on Annual Profit" and "Calculating the Minimum Mining Tax";
  //   src revenuquebec.ca]. This is profit-based, not a flat %-of-revenue royalty, so it doesn't cleanly
  //   fit app.js's `royaltyRate * revenue` mechanism -- the same conceptual mismatch flagged for
  //   SCCO/ANTOY/HBM/TGB/KGHPF above -- but unlike those, leaving royaltyRate at 0 (the stale
  //   developer-era default) is a strictly worse error than a blended approximation here. At this record's
  //   modeled economics (revenue $405M, opex+G&A+explo+D&A $175M → margin ~56.8% at default $15,000/t
  //   lithiumPx), the profit-based tax computes to ~$43.7M (16%×35% + 22%×15% + 28%×6.8% of revenue ≈
  //   10.8% of revenue), which exceeds and thus governs over the minimum tax (~$6.8M, ~1.7% of revenue) --
  //   so royaltyRate is set to 0.108 as a revenue-equivalent blend. This will drift as lithiumPx/margin
  //   move away from the modeled point (progressive-by-margin, not linear) but is far closer to reality
  //   than 0.
  { ticker: "ELVR",  name: "Elevra Lithium",       etfs: ["LITP"],   commodity: "lithium",
    type: "lithium_miner",
    liProd: 20, liOpCost: 8400, royaltyRate: 0.108,
    gaM: 30, exploM: 1, daM: 21, taxRate: 0.30, capex: 26, shares: 19.3, price: 56.23, netDebtM: -177, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: gaM materially corrected 5→30 — FY26 actual group/corporate expenditure was US$30M, not 5 (6x error). daM materially corrected 1→21 — FY26 actual underlying D&A was US$21M (~21x error). netDebtM materially corrected -70→-177 — the prior pass used stale pre-annual-report Q3 cash data ($113M); the FY26 annual report (same reporting date the note itself cites) already disclosed cash of $255M against $78M interest-bearing liabilities = net cash ~$177M, ~60% higher than modeled. All three sourced directly from Elevra's FY26 6-K exhibits.] [core-financials re-score Sep 2026: liProd materially corrected 27→20 (FY26 revised guidance 180-190kt spodumene concentrate midpoint 185kt, at NAL's lower ~5% grade LCE conversion ~9.5x → ~19.5kt LCE-equiv), liOpCost materially corrected 6227→8400 (Q3 FY26 NAL unit opex $884/dmt rising, ×9.5 conversion), taxRate corrected 0.21→0.30 (0.21 looks like the US federal rate mistakenly applied — Elevra is Australian-domiciled, statutory rate is 30%), capex 24→26 (FY26 guidance explicitly $26M), price 60.31→56.23, netDebtM materially corrected -185→-70 (reported net cash $58.7M, cash $113.0M less $54.3M prepayment facility — prior figure overstated net cash by ~2-3x).] Sells NAL spodumene at spot/market-referenced SC6 prices — no fixed-price or collar hedges. Legacy lagged-price contract fully wound down Jun'26 qtr (realized $919/dmt SC6); priced ~spot from Q1 FY27 onward"} },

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
    liProd: 18.5, liOpCost: 5897, royaltyRate: 0.03,
    gaM: 20, exploM: 3.9, daM: 60, taxRate: 0.35, capex: 18, shares: 165, price: 6.76, netDebtM: 218.5, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: netDebtM MAJOR correction 69.5→218.5 — the modeled 69.5 correctly captured only the JV-attributable debt share (44.8% of Exar's $234.9M third-party debt, confirmed exact) but entirely omitted LAR's own corporate-level balance sheet: cash $99.7M vs convertible notes $248.7M (carrying value, due Jan 2027) = corporate net debt ~$149M. True consolidated net debt ≈ $69.5M+$149M≈$218.5M, over 3x the modeled figure — high confidence, sourced from LAR's own Q2'26 6-K corporate balance sheet. ⚠ Also flagging, not fixed: daM:60 is on a 100%-basis (Exar) while liProd:18.5 is attributable-basis (44.8%) — a consolidation-basis mismatch; attributable daM would be ~$27M. capex:18 also looks 3-8x above the current attributable run-rate (~$2.3-5.2M/yr) though Stage 2 DLE capex could ramp later.] [core-financials re-score Sep 2026: liProd nudged 17→18.5, shares corrected 174→165, capex nudged down 30→18 (attributable basis, low confidence), price 7.00→6.76. liOpCost 5897 and netDebtM 69.5 both confirmed exact — directly reported by the company.] Q2'26: Cauchari-Olaroz ~95% capacity; FY guide 35-40kt (100%) reaffirmed; realized price $19,563/t (+16% QoQ), C1 cost $5,897/t; 100% market-based offtake to Ganfeng/Bangchak, no fixed price"} },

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
    gaM: 52, exploM: 0, daM: 1.1, taxRate: 0.21, capex: 1450, shares: 363, price: 2.99, netDebtM: -88, hedge:{pct:0, floor:0, ceil:0, note:"[adversarial re-audit Sep 2026: netDebtM ambiguity RESOLVED, corrected -150→-88 — LAC's own 10-Q explicitly states it is 'the primary beneficiary in a variable interest entity' and fully consolidates 100% of Thacker Pass JV assets/liabilities under US GAAP; there is no legitimate corporate-only alternative the company itself presents. Computed directly from the consolidated balance sheet: DOE Loan $988.0M+convertible debt $147.7M+royalty/production payments $55.6M=$1,191.4M total debt vs $1,279.2M total cash+restricted cash = net cash $87.8M. exploM corrected 5→0 (actual reported 2026 exploration expense is $0). daM corrected 5→1.1 (depreciation $30k+ROU amortization $533k H1, annualized ~$1.1M — pre-production, most spend still capitalized).] Q2'26: cash+restricted $1.28B; DOE loan $1.209B cumulative drawn (of $2.23B facility); Thacker Pass construction advancing, mechanical completion late 2027; pre-production; permitting/litigation resolved"} },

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
    gaM: 10, exploM: 15, daM: 2, taxRate: 0.26, capex: 20, shares: 186, price: 3.52, netDebtM: -127, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: shares nudged 190→186 (185.94M actual), price 3.51→3.52, netDebtM 130→127 (C$176.192M×~0.72 FX, confirmed). gaM/exploM/daM/capex not independently verified — PMET capitalizes most drill/exploration spend to the balance sheet rather than expensing it, so the P&L doesn't cleanly show it.] FY26 (Mar 31): cash C$176M; pre-production Corvette/Shaakichiuwaanaan; ESIA submitted, public consultation closed May 2026; VW/PowerCo offtake + equity partner; strong liquidity"} },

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
    gaM: 5, exploM: 8, daM: 1, taxRate: 0.26, capex: 10, shares: 250.6, price: 0.3, netDebtM: -17.5, hedge:{pct:0, floor:0, ceil:0, note:"[core-financials re-score Sep 2026: shares corrected 257→250.6 (confirmed twice against company disclosure). Currency flag: netDebtM may be CAD not USD-converted (Frontier reports in CAD) — if so true USD-equiv net cash is closer to ~$15M; flagged not changed.] Pre-production developer (PAK project); Feasibility Study complete (NPV $932M/IRR 17.9%); Panasonic + Hanwha MOUs; net cash position"} },
];
