// data-oil.js — Oil & Gas company records
// Loaded as a classic script BEFORE app.js, so OIL_COMPANIES are globals available to app.js.
// Edit this file alone when updating oil & gas company records.
//
// ═══ ROYALTY / PRODUCTION-BASIS AUDIT (Sep 2026) — file-wide, COMPLETE (all 49 records reviewed) ═══
// app.js's calcFCFps applies `royalties = royaltyRate * (oilRev+nglRev+gasRev)` on top of revenue
// computed from oilProd/nglProd/gasProd (app.js:265), implicitly assuming those volumes are GROSS
// (pre-royalty). Confirmed via SEC Reg S-K Item 1204 (17 CFR 229.1204) and primary filings that this
// assumption is WRONG for US-domiciled 10-K filers (their disclosed "net production" is legally
// required to already exclude royalty — i.e. net-of-royalty/NRI basis) but CORRECT for Canadian
// TSX/NI 51-101 filers (whose headline production is disclosed "before royalties"/gross).
//   ✓ FIXED (26): royaltyRate rebuilt as production/severance-tax-only, double-counted royalty removed
//     — see each record's own comment for exact sourcing and math. FANG, XOM, CVX, COP, DVN, EOG, SM,
//     EXE, CHRD, PR, MTDR, MGY, NOG, REI, AMPY, EPM, GPOR, CRK, REPX (all US SEC 10-K filers, Item 1204),
//     plus EQNR (Norway — not a tax-rate refinement but a category fix: Norway has no royalty mechanism
//     at all, so royaltyRate→0.00).
//   ✓ CONFIRMED CORRECT, no change needed (22): existing royaltyRate is properly applied against gross
//     (before-royalty) production under NI 51-101 or an equivalent regime, confirmed via each company's
//     own AIF/MD&A/10-Q — CNQ, CVE, BTE, AETUF, TRMLF, IPOOF, TPZEF (royalty-income company, N/A case),
//     STHRF, PRMRF, OBE, ATHOF, AAVVF, BNEFF, DALXF, RUBLF, LCXEF, OILSF, ROKRF, CDDRF, SPGYF, PEYUF,
//     KELTF, VET, HMENF, PARXF, CSTPF (Colombia ANH sliding-scale royalty + NI 51-101 gross disclosure),
//     UNTC (already NRI-basis from a prior pass), PED (royaltyRate already tax-only from a prior pass).
//   ⚠ UNRESOLVED, flagged not fixed (1): TNEYF — royaltyRate:0.02 is likely an unsourced blend across
//     three different regimes (NL has no royalty; a small German interest has a real ~5% royalty; the
//     remaining ~15% is presumably Alberta with a real Crown royalty) and can't be cleanly split without
//     a production breakdown that wasn't available this pass. See its record's comment for detail.
//   Confidence varies by record (see individual comments) — several of the "fixed" values rely on a
//   single quarter's disclosed tax-per-boe or tax-%-of-revenue figure rather than a multi-quarter
//   average, and a few (XOM, CVX) are US-segment-only proxies applied against global production. Also
//   separately flagged, NOT fixed here (different issue, same audit): VET's royaltyRate doesn't capture
//   Australia's PRRT (a profits tax, not a royalty) — a completeness gap, not a double-count.
// ═══════════════════════════════════════════════════════════════════════════

const OIL_COMPANIES = [
  // ── OIL — Senior / Mid-Cap ───────────────────────────────────────────────
  // XOM: Upstream ~2,200 Mbbls/day oil+NGL, ~9,000 MMcf/day gas; downstream/chemical as fixed
  // XOM: ExxonMobil; 2026E upstream: ~2,400K bbl/d oil + ~200K NGL + ~9,500 MMcf/d gas
  //      = ~4,183K boe/d (Pioneer fully consolidated; Guyana Phase 3 online)
  //      Downstream/chemicals captured in fixedRevM $16B / fixedCostM $14B (net $2B)
  //      Exploration $1.5B; capex $28B (2026E guidance top of range); D&A $15B
  // ⟳ Q1-2026 refresh (Jul 2026): oil 2400→3097, gas 9500→7779, sh 4400→4202, px 152→154.45, netDebt 20000→39300. [Q1 2026 (period ended Mar 31 2026), reported Apr 30 / May 1 2026; src investor.exxonmobil.com]
  // ⟳ Q2-2026 refresh (Sep 2026): gas 7779→6849, sh 4202→4112, px 154.45→164.53; netDebt $31.8B confirmed correct (prior note's "$42.4B" was gross debt, not net). ⚠ SG&A $10.3B/D&A $30.9B annualized runs are 2x current gaM/daM but not applied — 1H26 D&A distorted by ME-disruption impairments and SG&A basis vs downstream fixedCostM allocation is unclear; flagged for manual review, not overwritten. [Q2 2026 (period ended Jun 30 2026), reported Jul 31 2026 / 10-Q Aug 3 2026; src investor.exxonmobil.com]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): FY2025 10-K glossary confirms XOM's "net"
  //   reserves/production explicitly "exclude royalties and quantities due others" -- per SEC Item 1204,
  //   confirming the double-count. Replaced with the directly-measured production-tax rate: royaltyRate
  //   0.08→0.074 (= FY2025 10-K Table III US column, "taxes other than income" $2,101M consolidated +
  //   $6M equity cos = $2,107M ÷ total revenue from net production $28,562M). ⚠ US-only calc — ~57% of
  //   XOM's modeled oilProd/gasProd is international (non-US tax/PSC regimes not captured by a single
  //   field); same caveat already flagged for CVX/COP below. [src sec.gov 10-K, FY2025]
  // ✓ fixedRevM/fixedCostM sourcing audit (Sep 2026, 3rd pass): net downstream+chemical contribution was
  //   materially stale at $2,000M (16000-14000) -- FY2026 10-Q segment table shows Q1'26 net income
  //   ~$2.91B and Q2'26 ~$6.55B (H1'26 combined ~$9.46B), several multiples above the modeled full-year
  //   figure even allowing for 1H26 being unusually strong (Gulf Coast utilization/feedstock advantage,
  //   partly the ME-disruption effect already flagged in the Q2-2026 refresh comment above). Conservatively
  //   used the H1'26 SUM ($9,460M) as a full-year normalized estimate (deliberately not annualizing H1×2,
  //   to avoid extrapolating a possibly-elevated Q2) rather than the raw run-rate: fixedCostM 14000→6500
  //   (fixedRevM held at 16000, net 16000-6500=9500 ≈ $9.5B). ⚠ UNRESOLVED, not fixed: the existing
  //   SG&A-double-count concern remains open -- Exxon doesn't publish segment-level SG&A, so it's
  //   unverifiable whether downstream/chemical's allocated SG&A share is being subtracted once inside this
  //   net figure AND again via gaM:5000 (consolidated SG&A runs ~$10.3B annualized, ~2x gaM). [src XOM
  //   Q2 2026 10-Q, SEC EDGAR, filed Aug 3 2026; Q1 2026 results]
  { ticker:"XOM",   name:"ExxonMobil",           etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:3097, nglProd:200, nglRatio:0.35, gasProd:6849, opCostBoe:12, royaltyRate:0.074,
    fixedRevM:16000, fixedCostM:6500,
    gaM:5000, exploM:562, daM:28000, taxRate:0.267, capex:25994, shares:4112, price:164.53, netDebtM: 31800, hedge:{pct:0, note:"[adversarial re-audit Sep 2026: daM materially corrected 15000→28000 — this field was never touched by the prior re-score pass and sat at roughly half the correct run-rate. H1'26 actual D&A was $15,460M, annualizing to ~$30,900M; FY2025 actual full-year D&A was $25,993M; 28000 splits the difference between the two signals pending a cleaner full-year read.] [core-financials re-score Sep 2026: exploM 1500→562 (6mo 10-Q $281M×2), taxRate 0.35→0.267 (6mo effective rate 26.7%), capex 28000→25994 (6mo PP&E additions $12,997M×2)] Q2'26: net debt $31.8B (debt $42.4B - cash $10.6B); CapEx plan $27-29B reaffirmed; confirmed unhedged — commodity derivatives not designated as hedges, trivial notional positions"} },
  // CVE: Cenovus Energy (CVE.TO); major Canadian integrated; oil sands + downstream refining
  //      Oil sands (Foster Creek, Christina Lake, Tucker, Sunrise SAGD) + conventional + US ops
  //      Upstream: ~700K bbl/d oil + 50K NGL + 600 MMcf/d gas; AB oil sands royalty ~15% sliding scale
  //      Downstream: US refining (~600K bbl/d throughput); modeled as fixed net contribution
  //      D&A $4.5B (large integrated asset base); capex $4.5B; ~1,900M shares
  // ⟳ Q1-2026 refresh (Jul 2026): oil 700→790, ngl 50→33, gas 600→850, capex 4500→3700, sh 1900→1875, px 23→29, netDebt 6000→5830. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): ngl 35→30, gas 900→810, roy 0.15→0.125, sh 1875→1850, px 29→33.13. ⚠ capex/netDebtM fields appear to already be CAD-as-reported (not USD-converted) — left on that basis for internal consistency; verify convention. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src cenovus.com]
  // ✓ fixedRevM/fixedCostM sourcing audit (Sep 2026, 3rd pass): this pair (net $1,000M) was never touched
  //   by either 2026 refresh comment above -- an unaudited legacy placeholder. Cenovus's own downstream
  //   operating margin: Q1'26 $734M (incl. $457M inventory holding gain), Q2'26 $953M (incl. $152M
  //   holding gain) -- H1'26 combined $1,687M, already 1.7x the modeled FULL-YEAR net contribution on
  //   just half a year. Backing out the ~$609M of one-time inventory holding gains, "clean" H1'26 margin
  //   is ~$1,078M; doubled for a rough annualization ≈ $2,150M. fixedCostM 7000→5850 (fixedRevM held at
  //   8000, net 8000-5850=2150). [src Cenovus Q1/Q2 2026 results, globenewswire.com/cenovus.com]
  { ticker:"CVE",   name:"Cenovus Energy",         etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:820, nglProd:30, nglRatio:0.30, gasProd:810, opCostBoe:11.5, royaltyRate:0.125,
    fixedRevM:8000, fixedCostM:5850,
    gaM:1000, exploM:8, daM:5800, taxRate:0.23, capex:5150, shares:1850, price:33.13, netDebtM: 5400, hedge:{pct:0, note:"[core-financials re-score Sep 2026: exploM 100→8 (H1'26 Oil Sands segment exploration only $4M×2, scope may be narrower than total-company — flagged), daM 4500→5800 (H1'26 DD&A ~$2.9B×2, reflects larger post-MEG asset base)] Q2'26: net debt C$5.39B; record upstream 970.4 MBOE/d; capex guide unchanged C$5.0-5.3B; no crude derivative hedges disclosed; unhedged"} },
  // ⟳ Q1-2026 refresh (Jul 2026): oil 1000→1198, gas 2200→2527, capex 6500→4536, sh 1050→2086, px 43.77→42.62, netDebt 10000→11630. [Q1 2026 (period ended Mar 31 2026), reported May 7 2026; src boereport.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 18→11.84 (blended E&P+Oil Sands from primary MD&A, confirmed FX-consistent), G&A 600→458, D&A 7000→5478, sh 2086→2062, px 42.62→51.81. [Q2 2026 (period ended Jun 30 2026), reported Aug 6 2026; src cnrl.com]
  { ticker:"CNQ",   name:"Canadian Natural Res.", etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:1224, gasProd:2615, opCostBoe:11.84, royaltyRate:0.17,
    gaM:630, exploM:200, daM:7580, taxRate:0.23, capex:6572, shares:2062, price:51.81, netDebtM: 14526, hedge:{pct:0, note:"[adversarial re-audit Sep 2026: daM and gaM both moved the WRONG direction in the prior re-score (cut further from correct) — daM materially corrected 5478→7580 (consolidated DD&A: H1 actual $3,779M×2=$7,558M, confirmed via two independent methods incl. Q2-only×4); gaM materially corrected 458→630 (consolidated Administration: H1 $313M×2=$626M, also confirmed two ways). Both high confidence, direct from the 6-K consolidated statement of earnings.] [core-financials re-score Sep 2026: capex 4536→6572 (Q2 operating capex $1,643M×4, matches FY26 guide ~C$6.0B unchanged), netDebtM 10500→14526 (Q2 net debt explicitly stated C$14.526B — verify FX convention if model wants USD)] Q2'26: net debt C$14.53B (~US$10.5B); operating capex guide C$5.99B unchanged (total incl. Peace River bolt-on acquisition C$7.64B); ~1% of gas fixed-price swap only, essentially unhedged oil"} },
  // FANG: Diamondback Energy; Permian Basin (Midland+Delaware) major oil producer
  // ⚠ Deep-dive audit finding (Sep 2026): this record had NO Q1-2026 refresh comment of its own — a
  //   misplaced "EXE:" header + Q1 delta comment (belonging to Expand Energy, describing a small-oil/
  //   big-gas profile totally unlike Diamondback) was sitting here instead, apparently from a batch-1
  //   editing slip since FANG and EXE were adjacent in the same batch. Moved that comment to sit above
  //   EXE's own record where it belongs. FANG's current fields were independently re-verified fresh
  //   against Diamondback's actual Q2 2026 (period ended Jun 30 2026) results (globenewswire.com /
  //   sec.gov 8-K): oil 525 confirmed exact (525,176 bbl/d); capex 3900 confirmed (FY26 guidance);
  //   shares 281 confirmed exact (281.2M diluted wtd-avg); netDebtM 12300 confirmed exact ($12,304M).
  //   nglProd 250 is ~3% low vs. actual ~257.5 Mbbl/d (250×91/3=~22.75Mbbl total vs 23,436Mbbl actual;
  //   immaterial, left as-is).
  // ⟳ Follow-up research (Sep 2026), opex/royalty reconciled: Diamondback's Q2'26 10-Q gives an exact
  //   cost table — LOE $5.96 + GP&T $1.22 = $7.18/boe (opCostBoe 7→7.18); production/ad-valorem taxes
  //   $3.26/boe SEPARATELY, with no field of their own in this model. At Q2's realized $51.68/boe that's
  //   6.31% of revenue, which compounds with (not simply adds to) the royalty burden: blended rate =
  //   1-(1-0.20)×(1-0.0631) = 25.0% (royaltyRate 0.20→0.25). ⚠ Cash G&A ($0.52/boe) is still not
  //   captured by opCostBoe or royaltyRate under this two-field design — small, not fixed this pass.
  //   ⚠ Bigger open question, NOT resolved here: Diamondback's own disclosed production (which oilProd
  //   here matches almost exactly) is reported net-of-royalty (NRI basis) per their 10-Q, meaning
  //   applying royaltyRate on top of it could be double-counting the royalty deduction entirely —
  //   a much bigger, structural question than this pass's opex/tax fix, and one that likely applies
  //   file-wide (not FANG-specific), so deliberately NOT acted on here pending a dedicated review of
  //   how production is sourced across all 49 oil records. [src sec.gov 10-Q + earnings release, Aug 3 2026]
  // RESOLVED (Sep 2026): confirmed via SEC Reg S-K Item 1204 (17 CFR 229.1204) that "net production" in
  //   a US 10-K is legally required to already exclude royalty volumes -- this is the standard domestic
  //   SEC convention (also independently confirmed for XOM and CVX), not a FANG idiosyncrasy. Since
  //   oilProd/gasProd/nglProd here are net-of-royalty, the 20% pure-royalty component baked into the
  //   former blended royaltyRate:0.25 (see comment above: 1-(1-0.20)x(1-0.0631)) was a double deduction.
  //   The 6.31% production/ad-valorem-tax component is a real separate deduction on net revenue,
  //   independent of the royalty-basis question, so it alone remains: royaltyRate 0.25->0.063
  //   (= $3.26/boe production tax / $51.68/boe realized price, both from Diamondback's Q2'26 10-Q per
  //   the comment above). [src sec.gov Item 1204 + Diamondback Q2 2026 10-Q, Aug 3 2026] See the
  //   file-level note above OIL_COMPANIES for the ~26 other US-domiciled records still pending the same
  //   review -- this fix has NOT yet been applied to them.
  { ticker:"FANG",  name:"Diamondback Energy",     etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:525, nglProd:250, nglRatio:0.20, gasProd:1400, opCostBoe:7.18, royaltyRate:0.063,
    gaM:288, exploM:50, daM:5088, taxRate:0.21, capex:3900, shares:281, price:203.16, netDebtM:12300, hedge:{pct:60, oilPct:60, oilFloor:51.11, oilCeil:500, gasPct:60, gasFloor:2.87, gasCeil:6.36, note:"[adversarial re-audit Sep 2026: nglRatio materially corrected 0.35→0.20 (NGL $18.56/bbl ÷ WTI ~$92.85, this record was never touched by the core-financials re-score pass at all — confirmed by absence of a re-score tag). gaM materially corrected 200→288 — actual GAAP G&A is $72M/qtr×4=$288M; the modeled 200 was still using a pre-audit 'cash G&A ~$0.52/boe' convention this file's own comment had already flagged as unfixed, while every other re-scored ticker in this file (EOG/EXE/MTDR/MGY/CHRD) matches full GAAP G&A×4 almost exactly, confirming that's the intended methodology.] Q2'26: net debt $12.3B; oil floor refined 51→51.11 (volume-weighted WTI Cushing floor puts: 190k bbl/d@$52.57 Jul-Sep'26, 170k@$50.59 Oct-Dec'26, 90k@$50.00 Q1'27, 60k@$50.00 Q2'27, 20k@$50.00 Q3'27), floor-only/no cap confirmed. Gas $2.87/$6.36 confirmed exact (2-way collar 840k MMBtu/d Jul-Dec'26; FY27 collar 720k MMBtu/d $2.88/$6.37, essentially unchanged). Real oil book is a much larger multi-index ladder — separate Brent puts $52.50-55.00, Argus WTI Houston puts $50.00-50.83, a WTI-Brent export-ban basis put (spread option, not a price floor), plus Midland/Cushing roll-differential swaps — none captured here. oilPct/gasPct (60/60) not stated in the 10-Q, unverified against it. [10-Q Q2'26, Note 12]"} },
  // ⟳ Q2-2026 refresh (Sep 2026): oil 1200→1107, gas 5800→6348, G&A 800→1092, D&A 6000→10364, capex 14000→13000, sh 2800→2439, px 28→44, netDebt 12000→8693. [Q2 2026 (period ended Jun 30 2026), reported Jul 22 2026; src equinor.com / SEC 6-K]
  // ✓ Royalty-basis fix (Sep 2026, file-wide audit): royaltyRate here was a category error, not a
  //   double-count. Norway abolished production royalties in its petroleum tax reform -- government take
  //   is ordinary corporate tax (22%) + Special Petroleum Tax (71.8%, combined marginal ~78%, already
  //   approximated here via taxRate:0.50), not a landowner-style royalty. SDFI (State's Direct Financial
  //   Interest) is a separate co-ownership equity stake managed by Petoro, accounted independently of
  //   Equinor's own reported "equity production" -- it is not a deduction on Equinor's revenue either.
  //   royaltyRate 0.10→0.00 (no royalty mechanism exists to model here). Note taxRate:0.50 may itself
  //   still undershoot Norway's actual ~78% marginal take -- that's a separate taxRate question, not
  //   fixed in this pass. [src norskpetroleum.no/en/economy/petroleum-tax; Petoro accounting notes]
  { ticker:"EQNR", name:"Equinor",                 etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:1107, gasProd:6348, opCostBoe:6, royaltyRate:0.00,
    gaM:1092, exploM:756, daM:10364, taxRate:0.629, capex:13000, shares:2439, price:44, netDebtM:8693, hedge:{pct:0, note:"[core-financials re-score Sep 2026: exploM 200→756 (Q2 exploration expense $189M×4), taxRate 0.50→0.629 (Q2 effective rate 62.9%, consistent with Norway's high petroleum tax regime)] Q2'26: net interest-bearing debt $8.69B (net debt/cap employed 10.4% on further-adjusted basis); organic capex guide ~$13B/yr reaffirmed; confirmed unhedged — no oil/gas derivative hedging disclosed"} },
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 600→860, D&A 4000→4850, sh 560→529, px 130→148; oil/NGL/gas/capex/netDebt confirmed materially unchanged. [Q2 2026 (period ended Jun 30 2026), reported Aug 4 2026; src investors.eogresources.com]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, EOG's disclosed production
  //   is net-of-royalty; the prior 0.18 had no sourcing comment (undocumented). Replaced with the
  //   directly-disclosed tax rate: royaltyRate 0.18→0.066 (Q2'26 10-Q MD&A: "Taxes other than income...
  //   $431 million (6.6% of revenues from sales of crude oil and condensate, NGLs and natural gas)").
  //   ⚠ This bundles severance/production tax (the majority driver per EOG's own variance narrative) with
  //   minor ad valorem/property, payroll and franchise taxes — no further split available. [src sec.gov
  //   10-Q, Q2 2026 period ended Jun 30 2026]
  { ticker:"EOG",   name:"EOG Resources",             etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:548.8, nglProd:347, nglRatio:0.263, gasProd:3089, opCostBoe:8.91, royaltyRate:0.066,
    gaM:852, exploM:188, daM:5036, taxRate:0.22, capex:6500, shares:524.5, price:148, netDebtM:3019, hedge:{pct:0, note:"[adversarial re-audit Sep 2026: nglRatio materially corrected 0.35→0.263 — EOG explicitly discloses in its own Q2'26 release that NGL realized price = 26.3% of WTI, a direct company-stated figure, high confidence.] [core-financials re-score Sep 2026: exploM materially corrected 100→188 ($47M/qtr×4), daM 4850→5036, shares 529→524.5, other fields minor nudges to 10-Q exact figures] Q2'26: net debt ~$3.0B, cash $4.9B; oil essentially unhedged; minor NatGas swap/collar (~450+70 MMBtu/d, $3.71-$4.23) and NGL swaps (ethane/propane) covering small share of gas/NGL volumes"} },
  // EXE: Expand Energy (fmr Chesapeake); Haynesville+Marcellus; ~3,700 MMcf/day gas
  //      Primarily gas; NGLs ~40K bbl/d from Marcellus wet gas windows; ~3K bbl/d residual oil
  // ⟳ Q1-2026 refresh (Jul 2026): oil 3→15, ngl 40→72, gas 3700→6975, D&A 2000→2850, capex 1200→2850, sh 148→240, px 102→88.58, netDebt 2000→2805. [Q1 2026 (period ended Mar 31 2026), reported Apr 28 2026; src globenewswire.com] [relocated Sep 2026 — was misplaced above FANG's record in a batch-1 editing slip; see FANG's comment]
  // ⟳ Q2-2026 refresh (Sep 2026): oil 15→14, ngl 70→83, sh 240→238, px 88.58→99.81. ⚠ gas hedge book confirmed still ~66% for 2026 but structure is actually a mix of swaps + 3-way collars + 2-way collars (not a single collar); small new oil hedge appeared (0→nonzero notional). Exact strikes NOT reliably verifiable this pass (10-Q discloses notional/fair value only, no strikes; PDF slide extraction gave inconsistent numbers) — gasFloor/gasCeil left as prior best estimate pending manual verification against the investor deck. opCostBoe also not a single disclosed line item; kept as-is. [Q2 2026 (period ended Jun 30 2026), reported Jul 28 2026; src sec.gov 10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, EXE's disclosed production
  //   is net-of-royalty like FANG's (see FANG's record for the methodology), so the pure-royalty portion
  //   of royaltyRate double-counts. No prior comment documented what the old 0.15 represented, so its
  //   royalty-vs-tax composition is unconfirmed -- replaced with the directly-measured severance/ad-valorem
  //   tax rate instead: royaltyRate 0.15→0.033 (= $60M severance & ad valorem tax ÷ $1,830M gas/oil/NGL
  //   revenue, both Q2'26). Low rate is plausible: Appalachia (PA) has no % severance tax, only an impact
  //   fee; only the Haynesville (LA) share carries meaningful severance tax. [src sec.gov 10-Q, Q2 2026
  //   period ended Jun 30 2026]
  { ticker:"EXE",   name:"Expand Energy",         etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:14, nglProd:83, nglRatio:0.278, gasProd:6896, opCostBoe:7.07, royaltyRate:0.033,
    gaM:200, exploM:64, daM:2888, taxRate:0.22, capex:2850, shares:238, price:99.81, netDebtM: 3100, hedge:{pct:66, oilPct:0, oilFloor:0, oilCeil:0, gasPct:66, gasFloor:3.52, gasCeil:4.55, note:"[adversarial re-audit Sep 2026: nglRatio corrected 0.35→0.278 (NGL $25.82/bbl ÷ WTI $92.79 NYMEX avg, both stated in the 10-Q). opCostBoe corrected 7.60→7.07 (LOE $168M+GP&T $634M=$802M ÷113.4M boe, ~7.5% lower than modeled).] Q2'26: net debt $3.08B (~0.5x); prod ~7.48 Bcfe/d (92% gas); FY 7.4-7.6 Bcfe/d; capex $2.75-2.95B. gasPct 66%/41%(2027) confirmed exact via MD&A ('floor price on over 65% of projected gas volumes through YE2026'). gasFloor/gasCeil ($3.52/$4.55) remain GENUINELY UNVERIFIABLE — checked 10-Q Note 11, Item 3, and the investor deck; EXE discloses only notional volume + fair value by instrument (fixed swaps 827 Bcf, 2-way collars 644 Bcf, 3-way collars 651 Bcf, puts 30 Bcf, calls 37 Bcf, basis 582 Bcf — 2,771 Bcf total), never weighted-avg strikes. Company disclosure gap, not a research gap — treat as a rough placeholder, not a sourced figure. Small new oil 2-way collar confirmed (1MMbbl, +$9M FV) but exact strikes also undisclosed, oilPct:0/oilFloor:0 left as-is (immaterial volume). [10-Q Q2'26, filed Aug 2026, Note 11]"} },
  // CHRD: Chord Energy (Williston Basin); ~140K bbl/d oil + ~30K bbl/d NGL + 250 MMcf/day gas
  // ⟳ Q1-2026 refresh (Jul 2026): oil 140→161, ngl 30→50, gas 250→404, capex 1200→1400, sh 80→57, px 106→134, netDebt 800→1274. [Q1 2026 (period ended Mar 31 2026), reported May 5 2026 — 2026 outlook; src ir.chordenergy.com]
  // ⟳ Q2-2026 refresh (Sep 2026): ngl 50→53, px 134→150.41; oil/gas/capex/G&A/D&A/netDebt confirmed within threshold. ⚠ hedge book restructured into layered 3-way collars/2-way collars/swaps (oil floors $66.82-76.76, ceilings to $87.02; gas collar $3.82-4.33 + swaps @$3.93) — single floor/ceiling fields below are an approximation pending full verification (SEC EDGAR blocked direct fetch). [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src ir.chordenergy.com]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, CHRD's disclosed production
  //   is net-of-royalty like FANG's, so the pure-royalty portion of the old blended royaltyRate:0.18
  //   double-counted (no prior comment sourced what 0.18 represented). Replaced with the directly-measured
  //   production-tax rate: royaltyRate 0.18→0.084 (= $125.9M production taxes ÷ $1,494.3M oil/NGL/gas
  //   revenue, Q2'26; company itself states "8.4% of revenue" for Bakken/Williston severance+ad valorem).
  //   [src sec.gov 10-Q, Q2 2026 period ended Jun 30 2026]
  { ticker:"CHRD",  name:"Chord Energy",          etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:165.4, nglProd:53, nglRatio:0.10, gasProd:408, opCostBoe:12.69, royaltyRate:0.084,
    gaM:120, exploM:11, daM:1637, taxRate:0.236, capex:1400, shares:54.7, price:150.41, netDebtM: 888, hedge:{pct:35, oilPct:38, oilFloor:69.6, oilCeil:78.2, gasPct:31, gasFloor:3.90, gasCeil:4.05, note:"[adversarial re-audit Sep 2026: nglRatio materially corrected 0.30→0.10 — CHRD explicitly discloses NGL realized at '$9.25/bbl, ~10% of WTI' in its own earnings release, a direct company statement (prior modeled figure was 3x actual, the worst case found file-wide). opCostBoe materially corrected 10.28→12.69 — 10.28 is CHRD's disclosed LOE-only figure; the file's own methodology elsewhere sums LOE+GP&T (e.g. FANG's $5.96+$1.22=$7.18), and CHRD's own table separately discloses GP&T at $2.41/boe, giving true combined $12.69/boe (~23% higher than the LOE-only figure that was modeled).] [core-financials re-score Sep 2026: gaM 150→120, exploM 30→11, daM 1500→1637, taxRate 0.21→0.236, shares 57→54.7 (continued buybacks)] Q2'26: net debt $888M (cash $612M, debt $1.5B); FY oil mid 161 MBopd; capex $1.36-1.44B; leverage <0.5x. Verified against 10-Q Note 6: oilPct/gasPct 38%/31% confirmed for balance of 2026. Oil ceiling corrected 76.7→78.2 (volume-weighted CY2026: 3-way collar 4.278MM bbl sub-floor $56.56/floor $73.33/ceil $87.02 + 2-way collar 3.933MM bbl $67.49/$76.76 + swap 2.852MM bbl $66.82 — blends to floor ~$69.6/ceil ~$78.2). Gas corrected 3.87/4.18→3.90/4.05 (2-way collar 6.44MM MMBtu $3.82/$4.33 + swap 14.72MM MMBtu $3.93). SEVERE structural gap: the 3-way collar has a sub-floor ($56.56) below which protection disappears entirely — this model can't represent that, true downside is lower than the stated floor in a selloff. Active 2027/2028 ladder at different strikes (2027 sub-floor $49.65/floor $64.80/ceil $78.12; 2028 sub-floor $49.58/floor $65.00/ceil $78.26) also not reflected. [10-Q Q2'26, filed 2026-08-05, Note 6, incl. Aug 3 2026 subsequent-event additions]"} },
  // ── US INDEPENDENTS (high-FCF focus) ─────────────────────────────────────
  // PR: Permian Resources Corp; Delaware Basin (SE New Mexico + West Texas)
  //     2026E 415K boe/d: 189K oil + 102K NGL + 664 MMcf/d gas
  //     LOE $5.26/boe + GP&T $1.18/boe = $6.44 opex; cash G&A $0.80/boe (included in gaM)
  //     Royalty ~21% (federal Delaware Basin acreage); D&C cost $675/ft → D&A ~$2.5B
  //     G&A $121M + finance on ~$3B net debt at 6% = $180M → gaM $300M; taxRate 21%
  //     capex $1.85B; 846M diluted shares; net debt ~$3B (0.9x EBITDA); Co-CEOs Hickey+Walter
  // ⟳ Q1-2026 refresh (Jul 2026): oil 189→192.5, ngl 102→103, gas 664→703, opex 6.44→6.55, sh 846→828, px 13→20.98, netDebt 3000→3404. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src businesswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 300→188, D&A 2500→2027, px 20.98→23.80; gas hedge book expanded sharply (18%→~65% via new multi-hub swaps). [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src businesswire.com]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, PR's disclosed production
  //   is net-of-royalty like FANG's. The prior header comment above explicitly documented royaltyRate:0.21
  //   as pure "Royalty ~21% (federal Delaware Basin acreage)" kept separate from opCostBoe -- confirming
  //   this was the double-count case, not an already-blended figure. Replaced with the directly-measured
  //   production-tax rate: royaltyRate 0.21→0.077 (= $143.7M severance & ad valorem tax ÷ $1,858.0M oil
  //   & gas sales, Q2'26). [src sec.gov 10-Q, Q2 2026 period ended Jun 30 2026]
  { ticker:"PR",    name:"Permian Resources",      etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:198.1, nglProd:86.2, nglRatio:0.251, gasProd:552.9, opCostBoe:6.62, royaltyRate:0.077,
    gaM:192, exploM:39, daM:2001, taxRate:0.225, capex:1950, shares:838, price:23.80, netDebtM: 2890, hedge:{pct:50, oilPct:35, oilFloor:67.89, oilCeil:67.89, gasPct:65, gasFloor:3.41, gasCeil:3.41, note:"[adversarial re-audit Sep 2026: nglRatio corrected 0.35→0.251 (NGL $23.28/bbl ÷ WTI ~$92.85). gaM materially corrected 120→192 — the prior 're-score' actually moved gaM to a non-GAAP 'cash G&A $0.87/boe' basis inconsistent with every other re-scored ticker in this file (EOG/EXE/MTDR/MGY/CHRD all match full GAAP G&A×4); true GAAP G&A is $47.953M/qtr×4=$191.8M, reverting to that convention.] [core-financials re-score Sep 2026: gaM materially corrected 188→120 (cash G&A $0.87/boe basis was overstated by ~36%), exploM 30→39, daM 2027→2001, taxRate 0.21→0.225] Q2'26: net debt $2.89B (0.5x); oil confirmed ~35%, 100% NYMEX WTI swaps (no collars) — 70,000bbl/d H2'26 at $68.68(Jul-Sep)/$67.10(Oct-Dec), blends to $67.89. Gas 65%/$3.41 confirmed via 3-hub swaps (HH $3.83-4.24, Waha $1.80-3.57, HSC $3.95-4.24, blended H2'26 $3.29-3.59). 2027 oil hedge drops sharply to just 10,000 bbl/d at higher strikes ($71.29-74.25) — thin, differently-priced, not reflected. Gas blend masks Waha trading far below HH/HSC same-quarter (e.g. Jul-Sep'26: HH $3.83 vs Waha $1.80) — material if Permian basis widens. [10-Q Q2'26, Note 7]"} },

  // MTDR: Matador Resources; Delaware Basin + San Mateo Midstream JV
  //       2026E ~212K boe/d: 122K oil + 40K NGL + 540 MMcf/d gas
  //       LOE ~$4.50/boe + GP&T ~$2/boe = $6.50 opex; San Mateo midstream ~$360M EBITDA (fixedRevM)
  //       Royalty ~22% (Delaware federal acreage); D&A ~$1.8B
  //       G&A $60M + finance on ~$3.5B net debt at 6.5% = $228M → gaM $290M; taxRate 21%
  //       capex $1.35B (D&C $1.25B + midstream $100M); 125M shares; net debt ~$3.5B
  //       Unique: midstream moat through San Mateo JV adds meaningful FCF floor
  // ⟳ Q1-2026 refresh (Jul 2026): oil 122→124, opex 6.5→6.55, D&A 1800→1220, capex 1350→1500, sh 125→124, px 55→53.8, netDebt 3500→3439. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src businesswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 290→163, San Mateo fixedRevM 360→309 (Cardinal Midstream JV closed 7/31/26, not yet reflected), px 53.8→52.60. Core oil/gas collar strikes (52.75-66.36 / 3.50-6.70) confirmed unchanged via 10-Q Note 8; new added layers: sold call caps oil upside at $100 on ~equal volume, 2027 oil collar $55-76, Waha/HSC gas basis swaps — not folded into single floor/ceiling fields, see note. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 10-Q]
  // ⚠ Deep-dive audit fix (Sep 2026): removed nglProd entirely — this was a structural bug, not a
  //   stale number. Matador does NOT report NGL as a separate volume stream at all; their own filing
  //   language folds NGL economic value into the wellhead "natural gas" price/volume they disclose
  //   (oil + natural gas only, two streams). The nglProd:40 field was double-counting production
  //   already embedded in gasProd, overstating total company boe/d by ~21% (261k modeled vs 215.6k
  //   actual) and inflating FCF/share accordingly. This traces back to the original baseline entry
  //   (pre-dating this file's Q2'26 audit), whose own header comment — "122K oil + 40K NGL + 540
  //   MMcf/d gas" — doesn't even sum to its own stated 212K boe/d total, a sign the NGL split was
  //   fabricated rather than sourced. oil/gas updated to actual Q2'26 (126.1 Mbbl/d oil, 537.1 MMcf/d
  //   gas = 215.6k boe/d total, ties to the disclosed figure almost exactly). capex:1675 vs the Q1
  //   comment's documented ending value of 1500 remains unexplained by any later comment — flagging,
  //   not correcting, since I don't have a sourced replacement figure this pass. [Q2 2026 (period
  //   ended Jun 30 2026), 8-K Exhibit 99.1 filed Aug 5 2026; src sec.gov]
  // ⟳ Follow-up research (Sep 2026): capex 1675 CONFIRMED CORRECT — exact midpoint of Matador's own
  //   updated FY2026 guidance range ($1.625-1.725B) issued in the same Aug 5 2026 8-K, which already
  //   includes the Cardinal Midstream JV (closed Jul 31 2026). Not an undocumented error, just an
  //   undocumented (now documented) update. [src sec.gov 8-K Ex 99.1, Aug 5 2026]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, MTDR's disclosed production
  //   is net-of-royalty like FANG's. The header comment above explicitly documented royaltyRate:0.22 as
  //   pure "Royalty ~22% (Delaware federal acreage)" kept separate from opCostBoe -- confirming the
  //   double-count. Replaced with the directly-measured production-tax rate: royaltyRate 0.22→0.095
  //   (= $102.794M "taxes other than income" ÷ $1,087.584M oil & gas revenue excl. San Mateo midstream
  //   fixedRevM, Q2'26). [src sec.gov 10-Q, Q2 2026 period ended Jun 30 2026]
  // ✓/⚠ fixedRevM sourcing audit (Sep 2026, 3rd pass): fixedRevM:309 CONFIRMED accurate and well-sourced
  //   -- traces exactly to San Mateo's Q2'26 Adjusted EBITDA on a 100%/consolidated basis ($77.3M/qtr × 4
  //   = $309.2M); correctly does not yet include Cardinal Midstream (closed Jul 31 2026, ramping toward
  //   ~$110M incremental annualized EBITDA by 2028), consistent with the Q2-2026 refresh comment above.
  //   ⚠ NEW double-count risk found, NOT fixed this pass: gaM:163 is Matador's fully-consolidated G&A
  //   ($41.274M Q2'26 × 4 ≈ $165M, matches almost exactly) -- since Matador fully consolidates San Mateo,
  //   this already includes San Mateo's own segment G&A. But fixedRevM is EBITDA-basis (by definition
  //   already net of San Mateo's own G&A), so San Mateo's G&A is likely being subtracted twice: once
  //   inside the EBITDA-derived fixedRevM, again via the fully-consolidated gaM. Couldn't size the dollar
  //   impact -- Matador's segment footnote (E&P vs. Midstream G&A split) wasn't retrievable this pass.
  //   Needs a follow-up with direct 10-Q segment-table access before adjusting gaM or adding an offsetting
  //   fixedCostM. [src Matador Q2 2026 results + 10-Q, SEC EDGAR]
  { ticker:"MTDR",  name:"Matador Resources",      etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:126.1, gasProd:537.1, opCostBoe:6.55, royaltyRate:0.095,
    fixedRevM:309,
    gaM:165, exploM:25, daM:1260, taxRate:0.20, capex:1675, shares:124, price:58.98, netDebtM: 4129, hedge:{pct:44, oilPct:56, oilFloor:52.75, oilCeil:66.36, gasPct:29, gasFloor:3.5, gasCeil:6.7, note:"[core-financials re-score Sep 2026: daM 1220→1260, price materially corrected 52.60→58.98 (stock risen ~12%), netDebtM 4190→4129] Q2'26: net debt $4.19B exact; core WTI collar 52.75-66.36 (12.328MM bbl H2'26) + HH collar 3.50-6.70 (27.6MM MMBtu H2'26) CONFIRMED EXACT via 10-Q; 2027 oil collar 55.00-76.00 (3.65MM bbl) also exact. The '$100 sold call' is confirmed as a SEPARATE naked short call on a distinct 12.236MM bbl tranche (strike exactly $100.00) — NOT layered onto the collar; it caps upside above $100 on otherwise-unhedged barrels but has NO floor of its own, don't read it as extending the collar's protection. Also confirmed: Waha basis swap -$2.52 (27.6MM MMBtu H2'26) + HSC basis swap -$0.37 (135.4MM MMBtu, runs to Q3'29) + small Waha price swap -$0.53 (Jul'26 only). oilPct ~52%/gasPct ~27% remain company-undisclosed derived estimates (10-Q gives no %). [10-Q Q2'26, Note 8]"} },

  // MGY: Magnolia Oil & Gas; Eagle Ford + Austin Chalk, Karnes + Giddings South Texas
  //      2026E ~110K boe/d: 43K oil + 12K NGL + 330 MMcf/d gas (Austin Chalk very gas-heavy)
  //      Exceptional FCF model: LOE ~$4/boe + GP&T ~$2 = $6/boe; one of lowest-cost E&Ps in US
  //      Royalty ~21% (South Texas); minimal debt: $400M notes due 2032, $267M cash → net debt $133M
  //      G&A $30M + finance $8M = $38M; taxRate 21%; capex $460M; D&A ~$300M
  //      Disciplined: returns 60% FCF via buybacks + dividend; no overpriced acquisitions
  //      185M shares (declining rapidly via buybacks ~6% per year); price ~$28
  // ⟳ Q1-2026 refresh (Jul 2026): px 28→25.53, netDebt 133→104. [Q1 2026 10-Q (period ended Mar 31 2026, reported ~Apr 29 2026); src businesswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): ngl 12→30.9, gas 330→200 (⚠ large mix shift per primary 10-Q — may reflect a reporting reclassification rather than pure operational change, sanity-check), opex 6.00→6.79, G&A 38→83 (derived, medium confidence), D&A 300→466 (confirmed exact), px 25.53→26.85. WildFire Energy acquisition ($4.06B, signed 7/19/26, FTC-cleared) is NOT yet closed as of 9/1/26 — expected late Q3'26; not reflected in these figures. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src businesswire.com]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, MGY's disclosed production
  //   is net-of-royalty like FANG's. The header comment above explicitly documented royaltyRate:0.21 as
  //   pure "Royalty ~21% (South Texas)" kept separate from opCostBoe -- confirming the double-count.
  //   Replaced with the directly-measured production-tax rate: royaltyRate 0.21→0.048 (= $22.757M taxes
  //   other than income ÷ $478.811M oil+gas+NGL revenue, Q2'26). [src sec.gov 10-Q, Q2 2026 period ended
  //   Jun 30 2026]
  { ticker:"MGY",   name:"Magnolia Oil & Gas",     etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:41.9, nglProd:30.9, nglRatio:0.35, gasProd:200, opCostBoe:6.79, royaltyRate:0.048,
    gaM:117, exploM:0.85, daM:466, taxRate:0.21, capex:500, shares:185, price:26.85, netDebtM: 98, hedge:{pct:0, note:"[core-financials re-score Sep 2026: gaM materially corrected 83→117 ($29.2M/qtr×4), exploM materially corrected 10→0.85 (trivial for MGY), capex 460→500. ⚠ WildFire CONFIRMED STILL NOT CLOSED as of Sep 2026 (still 'expected late Q3'26' per Q2 release; no Item 2.01 8-K filed) — but the ~$2.65B cash consideration was ALREADY PRE-FUNDED in July via a 46.3M-share equity offering + $500M senior notes, so actual current shares outstanding (~237M) and cash position are already elevated even though the deal hasn't closed; this record intentionally stays on STANDALONE pre-financing figures (185M shares) rather than the awkward transitional state — re-verify once WildFire actually closes.] Q2'26: prod 106.1 Mboe/d (oil 41.9); FY growth raised to 6%; capex $440-480M; confirmed unhedged"} },

  // NOG: Northern Oil & Gas; non-operator across Williston + Permian + Marcellus/Utica + DJ Basin
  //      2026E 143.5K boe/d mid: 72K oil + 71.5K NGL+gas (gas 392 MMcf/d, NGL ~7K bbl/d)
  //      Non-operator model: LOE ~$8/boe + GP&T ~$2 = $10/boe; royalty blended ~22%
  //      G&A $80M + finance on ~$4B debt at 7.5% = $380M → gaM $380M
  //      capex $975M mid; D&A ~$1.0B; taxRate 21%; 63M shares; net debt ~$4B (recent Utica acquisition)
  //      Unique: non-operator business model reduces operational risk; acreage diversified across 95 operators
  // ⟳ Q1-2026 refresh (Jul 2026): G&A 380→275, D&A 1000→800, sh 63→106, px 35→22.05, netDebt 4000→2543. [Q1 2026 10-Q (period ended Mar 31 2026), reported late Apr 2026; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): gas 392→464.3, px 22.05→26.36; hedge strikes updated (oil 3-way collar now has a sub-floor added, floor 64.97→62.34, ceiling 69.99→71.44; gas floor 3.75→3.45, ceiling 4.57→4.89). ⚠ gaM:275 kept unchanged (not the ~$60M standalone G&A found this quarter) — reconciled that this field bundles G&A + financing/interest on NOG's ~$2.7B net debt per the model's original design comment ("G&A $80M + finance on ~$4B debt = $380M → gaM"); since net debt is ~flat this refresh, the combined figure shouldn't move much even though standalone G&A dropped. [Q2 2026 (period ended Jun 30 2026), reported Aug 6 2026; src sec.gov 8-K/10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): NOG is a non-operator buying working
  //   interests, so its "net" volumes still reflect NRI after the operator's royalty burden -- same Item
  //   1204 logic applies. The header comment above's "royalty blended ~22%" was kept separate from
  //   opCostBoe (LOE+GP&T), so it was pure royalty, not blended with tax despite the wording ("blended"
  //   there most likely refers to a blend across NOG's ~95 non-operated working interests/basins, not a
  //   royalty+tax blend). Replaced with the directly-measured production-tax rate: royaltyRate 0.22→0.068
  //   (= $45.699M production taxes ÷ $670.796M oil & gas sales, Q2'26). [src sec.gov 10-Q, Q2 2026 period
  //   ended Jun 30 2026]
  { ticker:"NOG",   name:"Northern Oil & Gas",     etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:72.5, nglProd:7, nglRatio:0.30, gasProd:464.3, opCostBoe:9.75, royaltyRate:0.068,
    gaM:100, exploM:0, daM:772, taxRate:0.24, capex:875, shares:106, price:26.36, netDebtM: 2677, hedge:{pct:62, oilPct:62, oilFloor:62.34, oilCeil:71.44, gasPct:61, gasFloor:3.46, gasCeil:4.97, note:"[core-financials re-score Sep 2026: gaM materially corrected 275→100 (GAAP G&A Q2 $24.5M×4; note NOG separately guides 'cash G&A ex-transaction costs' at ~$45M/yr, so 100 may still be high — flagged), exploM 10→0 (NOG is a non-operator, rarely bears exploration costs directly), daM 800→772, taxRate 0.21→0.24, netDebtM 2680→2677] Q2'26: prod record on gas (+18% QoQ); FY 143-148k reiterated; capex $850-900M unchanged; oil hedge is 3-way collar sub-floor $47.22/floor $62.34/ceiling $71.44 blended with plain swaps/collars, weighted-avg confirmed exact; gas ceiling corrected 4.89→4.97 (floor 3.46 confirmed). [10-Q Q2'26, filed 2026-08-07]"} },

  // ── CANADIAN PRODUCERS ── volumes adjusted for commodity price differentials vs model benchmarks:
  //    GAS — AECO producers (BTE, AETUF, TRMLF, IPOOF, STHRF, PRMRF, OBE, ATHOF, AAVVF, BNEFF, DALXF, RUBLF, LCXEF, OILSF, ROKRF, CDDRF, NUVSF, PEYUF, KELTF):
  //    gasProd set to 70% of actual volume (30% haircut vs Henry Hub; AECO typically ~60-70% of HH)
  //    GAS — TTF producers (TNEYF): gasProd set to 150% of actual volume (TTF typically ~150% of HH)
  //    OIL — WCS heavy oil producers: oilProd haircut vs WTI slider (~$13/bbl discount at $65 WTI = ~20%):
  //    STHRF, ATHOF, RUBLF: oilProd set to 80% of actual (pure WCS)
  //    BTE: oilProd set to 90% of actual (~50% WCS Peace River/Lloyd, ~50% WTI Eagle Ford)
  //    Light oil (IPOOF, OBE, BNEFF, LCXEF, ROKRF) and Montney condensate (AETUF, TRMLF, PRMRF, DALXF): no oilProd haircut
  // BTE: Baytex Energy; Alberta heavy oil (Peace River, Lloydminster) + Eagle Ford TX light oil
  //      2026E ~150-155K boe/d: ~80K bbl/d oil + ~25K NGL (Eagle Ford) + ~270 MMcf/d gas
  //      opCostBoe $17/boe (mid of $16-18 guidance; down from $20); AB royalty 17%
  // ⟳ Q1-2026 refresh (Jul 2026): oil 72→51, ngl 25→4, gas 189→35, opex 17→10, roy 0.17→0.15, G&A 80→64, explo 20→2, D&A 700→356, capex 700→450, sh 570→731, px 3.84→4.29, netDebt 1500→-426. [Q1 2026 (period ended Mar 31 2026), reported May 7 2026; src sec.gov]
  // ⟳ Q2-2026 refresh (Sep 2026): gas 47→49.5, px 4.29→4.37; confirmed ZERO outright WTI price hedges remain (only WTI-WCS/MSW basis-differential swaps, which don't fix outright price); one small new gas collar found (~5% of gas, $4.00-5.10). ⚠ Baytex divested its entire Eagle Ford TX segment in Q4 2025 (discontinued ops) — now Canada-only (Peace River/Lloydminster heavy oil + Viking/Duvernay light oil); header description is stale. [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src sec.gov 6-K]
  // ⟳ Deep-dive audit fix (Sep 2026): opex 14→10.0, capex 625→450, netDebt -566→-408, sh 731→721 — the Q2 refresh above never re-derived these off the primary MD&A and had picked up raw CAD figures (opCostBoe $13.86, capex guide C$625M, net cash C$566M, per the MD&A's own "amounts in Canadian dollars unless otherwise stated" disclosure) without the file's own C$1.00=US$0.72 conversion, while revenue is computed from USD WTI/HH sliders — a real currency-basis mismatch, not just a rounding gap. Shares tightened to the Q2 weighted-average (721M) vs period-end (708.9M). [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src sec.gov 6-K / MD&A]
  { ticker:"BTE",   name:"Baytex Energy",         etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:58, nglProd:4.5, nglRatio:0.40, gasProd:49.5, opCostBoe:10.0, royaltyRate:0.15,
    gaM:47.5, exploM:2, daM:356, taxRate:0.25, capex:450, shares:721, price:5.06, netDebtM: -408, hedge:{pct:0, gasPct:5, gasFloor:4.00, gasCeil:5.10, note:"[adversarial re-audit Sep 2026: gaM materially corrected 64→47.5 — this field was missed by the earlier 'deep-dive audit fix' that converted opCostBoe/capex/netDebtM from raw-CAD-mislabeled-USD, but left gaM at the raw CAD figure (Q2 G&A C$16.48M×4=C$65.9M, uncoverted); applying the same ×0.72 conversion used elsewhere in this record gives ~$47.5M. price refreshed 4.37→5.06 (live NYSE quote, ~16% stale).] Q2'26: net cash C$566M (~US$408M); zero outright WTI price hedges (only basis-differential swaps, WTI-WCS/MSW); small gas collar $4.00-5.10 on ~5% of gas; Eagle Ford TX segment divested Q4'25, now Canada-only. opCostBoe/capex/netDebtM converted from CAD-as-reported (was raw CAD mislabeled USD)."} },
  // AETUF: ARC Resources (ARX:TSX); Montney NE-BC; ~65 Mbbls/day oil+NGL + 1,750 MMcf/day gas
  // ⟳ Q1-2026 refresh (Jul 2026): oil 65→160, gas 1225→1057, capex 1500→1332, sh 550→566, px 18.54→23.06, netDebt 500→2088. [Q1 2026 (period ended Mar 31 2026), reported Apr 28 2026; src arcresources.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 200→147 (clean run-rate; actual reported G&A ~$250M inflated by one-time Shell-deal transaction costs/SBC acceleration — excluded), capex 1850→1341 (currency-basis correction: CAD guidance $1.8-1.9B unchanged, old value was raw CAD mislabeled USD), px 23.06→24.53. ⚠ Gas hedge floor/ceiling left unchanged — disclosed strikes are in CAD$/GJ and a clean Mcf/USD conversion didn't reconcile with prior values; needs manual verification. ARC is being acquired by Shell (approved, expected close Q3 2026) — standalone assumptions may become moot. [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src arcresources.com]
  { ticker:"AETUF", name:"ARC Resources",         etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:110, gasProd:1510, nglProd:50, nglRatio:0.35, opCostBoe:5.65, royaltyRate:0.12,
    gaM:147, exploM:80, daM:1200, taxRate:0.23, capex:1341, shares:566, price:24.53, netDebtM: 1900, hedge:{pct:22, oilPct:25, oilFloor:65.91, oilCeil:82.26, gasPct:25, gasFloor:2.71, gasCeil:4.04, note:"Q2'26: net debt C$2.63B (~US$1.9B); FY guide 405-420 kboe/d (oil+cond 105-115, gas 1.50-1.52 Bcf, NGL 48-52); capex C$1.8-1.9B guide reaffirmed; oil is a true 3-way collar $65.91-82.26 (27.5k bbl/d, ~25%) + a sold floor $55.00 not modeled; gas corrected 2.81/3.82→2.71/4.04, native CAD/GJ (300k GJ/d, ~25%), not USD/MMBtu — kept raw per convention. Shell's ~C$22B acquisition of ALL of ARC shareholder-approved Jul 14 2026, closing reported expected ~Sep 2 2026 — this may be ARC's last standalone-filer quarter, re-check ticker validity next pass. [ARC Q2 2026 Report, released 2026-07-30, Note 12]"} },
  // TRMLF: Tourmaline Oil (TOU:TSX); Canada's largest gas producer; ~50 Mbbls/day + 3,200 MMcf/day
  // ⟳ Q1-2026 refresh (Jul 2026): oil 50→48, gas 2240→2111, capex 1200→1836, sh 250→388, px 46→44.56, netDebt -100→1070. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src newswire.ca]
  // ⟳ Q2-2026 refresh (Sep 2026): oil(liquids) 70→113 (oil+condensate+NGL combined per primary MD&A — verify vs prior basis given size of jump), roy 0.08→0.107, D&A 1500→1182. Hedge book now includes a real oil swap (previously unmodeled) + multi-hub gas swaps/collars — encoded as blended single floor/ceiling. ⚠ opCostBoe shows a large apparent drop (9→~3.3 USD) but may be a unit/definition mismatch in the old value; left unchanged pending manual reconciliation. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src tourmalineoil.com]
  { ticker:"TRMLF", name:"Tourmaline Oil",         etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:113, gasProd:3000, opCostBoe:9, royaltyRate:0.107,
    gaM:150, exploM:80, daM:1182, taxRate:0.23, capex:1836, shares:388, price:44.56, netDebtM: 1085, hedge:{pct:30, oilPct:15, oilFloor:65.68, oilCeil:65.68, gasPct:35, gasFloor:4.13, gasCeil:4.25, note:"Q2'26: net debt C$1.51B; FY 620-640k boepd, exit 660k; oil swap 17,255 bbl/d @$65.68 confirmed exact. Gas ~35% hedged (1,014/2,886 mmcf/d) but genuinely un-bandable — 7 separate 2026 instruments across 4 benchmarks (NYMEX swaps $4.13-4.25 used here; intl JKM+TTF blended swap $11.44; NYMEX calls $8.29; JKM collar $8.00-13.00; TTF collar $9.33-18.92; Station 2 CAD swap C$2.73/MMBtu; C$3.66/MMBtu physical sales). Using only the HH-comparable NYMEX leg materially UNDERSTATES realized gas price since JKM/TTF-linked legs trade far above HH. [Tourmaline Q2 2026 MD&A, dated 2026-07-29, Note 3]"} },
    // IPOOF: InPlay Oil Corp (TSX:IPO; OTCQX:IPOOF); Alberta Cardium light oil junior
  //        6:1 share consolidation effective April 14, 2025; all per-share figures post-consolidation
  //        Pembina asset acquisition (from Obsidian Energy) closed April 7, 2025; ~C$165M;
  //          doubled production; transformed InPlay into a Cardium-focused mid-tier
  //        2026 budget (Feb 24, 2026): 18,600-19,200 boe/d mid 18,900; 60-62% light oil+NGLs
  //        Mix: ~61% oil+NGL; ~39% gas → oilProd ~9.5K + nglProd ~2.0K; gas 18,900×39%×6 = ~44 MMcf/d
  //        Capital: C$66-74M (mid C$70M) × 0.73 = US$51M → capex:51
  //        AFF guidance: C$122-129M (mid C$125M); FAFF: C$48-63M (mid C$55M)
  //        Dividend: C$0.09/share/month = C$1.08/yr; total C$30M/yr; yield ~7% at C$15.40 IPO:TSX
  //        Year-end 2026 net debt target: C$199-206M; FAFF-dividends=C$25M debt reduction in 2026
  //          → Year-end 2025 net debt ≈ C$224-231M (mid C$228M) × 0.73 = US$166M → netDebtM:166
  //          (model previously used US$114M/C$156M — significantly understated)
  //        gaM = G&A C$15M + interest on ~C$228M at ~8% = C$18M → C$33M × 0.73 = US$24M → gaM:24
  //        opCostBoe:13 USD = C$18/boe (LOE C$9-10 + transport C$2-3 + field admin C$5-6/boe)
  //        royaltyRate:0.13 = ~13% blended Pembina Cardium AB Crown + freehold
  //        D&A: ~C$107M/yr (acquisition D&A + reserve-based depletion) × 0.73 = US$78M → daM:78
  //        taxRate:0.15 (large Canadian tax pool from Pembina acquisition → minimal near-term cash tax)
  //        Shares: 27.8M post-consolidation (C$30M ÷ C$1.08/yr = 27.8M); IPOOF OTC illiquid vs TSX:IPO
  //        Price: C$15.43 IPO:TSX × 0.73 = US$11.27 → price:11.25
  //        WTI assumption in budget: US$63/bbl; FX: 0.73 CAD/USD; AECO: C$2.35/GJ
  //        Key risks: AECO gas price weakness (~40% gas by volume but gas often near-zero or negative netback);
  //          leverage 1.3-1.4x at budget prices; Cardium decline rate manageable at 22%/yr
  //        CEO Doug Bartole; strong execution track record; Pembina acquisition was highly accretive
  // ⟳ Q1-2026 refresh (Jul 2026): sh 27.8→28, px 11.25→11.29, netDebt 166→163. [Q1 2026 (period ended Mar 31 2026), reported May 8 2026; src boereport.com]
  // ⟳ Q2-2026 refresh (Sep 2026): oil 10.0→9.4, gas 45→42.3, roy 0.13→0.17, G&A 24→12, netDebt 230→216 (CAD-as-reported basis kept), px 11.29→12.15. Oil hedging cut sharply (company: "significantly less crude oil hedged going forward") and restructured into laddered 3-way collars; gas ~59% via swap+collar mix. ⚠ Aug 21 2026 $54.25M acquisition (+1,400 boe/d) is a subsequent event not yet reflected here. [Q2 2026 (period ended Jun 30 2026), reported Aug 13 2026; src newswire.ca]
  { ticker:"IPOOF", name:"InPlay Oil Corp.",       etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:9.4, nglProd:2.2, nglRatio:0.35, gasProd:42.3, opCostBoe:19.24, royaltyRate:0.17,
    gaM:12, exploM:2, daM:78, taxRate:0.15, capex:80, shares:27.7, price:12.15, netDebtM: 270, hedge:{pct:35, oilPct:18, oilFloor:57.5, oilCeil:72.15, gasPct:59, gasFloor:2.76, gasCeil:3.5, note:"[adversarial re-audit Sep 2026: applied opCostBoe 14→19.24 — the prior pass's own note already documented this exact fix, but it was never actually written to the field, which still held the old value 14. Confirmed correct via InPlay's own Q2'26 netback table.] [core-financials re-score Sep 2026: opCostBoe 14→19.24 (Q2'26 actual opex/boe, prior understated); netDebtM 216→270 reflecting Aug 21 2026 debt-funded acquisition, prior figure was pre-acquisition/stale; capex flagged — modeled 80 sits closer to total incl. M&A than the ~65 organic run-rate, left as-is pending clarification of which basis the model intends] Q2'26: net debt C$216M pre-acquisition, now ~C$270M post the Aug 21 2026 debt-funded acquisition; oil coverage ~18% confirmed via Q3'26 3-way collar (sold put $50.00 / floor $57.50 / ceiling $72.15, 1,750 bbl/d — sub-floor not modeled), stepping up through 2027; gas ~59% via AECO swap $3.00 + collar floor $2.45-ceiling $3.50, floor corrected 2.70→2.76 (true volume-weighted blend of the two legs). [InPlay Q2 2026 results, issued 2026-08-13]"} },
  // TPZEF: Topaz Energy (TPZ.TO); Canadian royalty + gas infrastructure company
  //        Royalty production ~95K boe/day equiv (gas-weighted; ~70% Tourmaline volumes)
  //        Infrastructure: ~$120M/yr fixed processing fees (price-insensitive)
  //        Royalty opex ~$3/boe (admin only — no lifting costs); ~170M shares
  // ⟳ Q1-2026 refresh (Jul 2026): oil 18→7.2, gas 460→70, G&A 25→6, capex 200→3, sh 170→155, px 22.65→22.77, netDebt 300→354, fixRev 120→67. [Q1 2026 (period ended Mar 31 2026), reported May 5 2026; src boereport.com]
  // ⟳ Q2-2026 refresh (Sep 2026): gas 70→102.3 (prior figure was stale even vs Q2'25), D&A 80→98 (Q4'25 depletion-policy change for royalty assets). Hedge book restructured into laddered swaps/collar across Q3'26-Q1'27+ tenors; oil swap ~$71.78, gas AECO swap blended ~$2.27 (GJ→Mcf conversion, approximate — flag for manual verification). [Q2 2026 (period ended Jun 30 2026), reported Jul 27 2026; src topazenergy.ca]
  // ✓ fixedRevM sourcing audit (Sep 2026, 3rd pass): fixedRevM was stale at 67 -- set in the Q1-2026
  //   refresh and never revisited in the Q2-2026 refresh despite Topaz's own Q2'26 release (reported
  //   Jul 27 2026) reaffirming FY2026 Infrastructure segment guidance of $93.0M unchanged. Applying the
  //   >80%-fixed-fee qualifier (per Topaz's own disclosure, ~20% is flow-through/variable): fixedRevM
  //   67→74 (0.80 × $93M). fixedCostM stays 0 -- defensible given the segment's disclosed ~92% operating
  //   margin (~$7.6M/yr of segment opex, immaterial at this model's scale). [src Topaz Q2 2026 results,
  //   boereport.com/investing.com]
  { ticker:"TPZEF", name:"Topaz Energy (Royalty)", etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:7.2, gasProd:102.3, opCostBoe:3, royaltyRate:0.00,
    fixedRevM:74, fixedCostM:0,
    gaM:8, exploM:0, daM:136, taxRate:0.24, capex:4.5, shares:155, price:32.5, netDebtM: 497, hedge:{pct:22, oilPct:23, oilFloor:71.78, oilCeil:71.78, gasPct:28, gasFloor:2.95, gasCeil:2.95, note:"[core-financials re-score Sep 2026: gaM 6→8, daM materially corrected 98→136 (asset base grown via acquisitions), capex 3→4.5, price materially corrected 22.77→32.5, netDebtM field now matches this note's own already-cited C$497M (debt-funded acquisitions). All CAD-native.] Q2'26: net debt C$497M; oil $71.78 swap confirmed but valid ONLY through Q4'26 — from Q1'27 becomes a 3-layer book ($70.00 swap + $58.80-80.00 collar + $81.30 call overlay), not modeled. Gas corrected: prior 2.27 was a wrong GJ→Mcf conversion attempt — actual is a Q3'26 AECO swap at C$2.95/GJ (native CAD/GJ, stepping to C$3.06 Q4'26, C$3.39 Q1'27), kept raw per convention, NOT USD/MMBtu; a separate smaller HH call overlay (15,000 MMBtu/d @$4.50 USD) also exists and isn't captured. Single-band model is a real oversimplification for a laddered, multi-instrument, multi-currency book — pct fields unverified from this filing pass. [Topaz Q2 2026 MD&A, filed 2026-07-27, Note 5]"} },

// STHRF: Strathcona Resources (SCR.TO); Canada's 4th largest oil producer; Cold Lake + Lloydminster
  //        thermal heavy oil (acq. Cenovus Lloyd assets 2023) + Tucker thermal; ~170K boe/day
  //        Heavy oil thermal: higher opex ~$22/boe; SK/AB blended royalty ~18%; high D&A on thermal
  // ⟳ Q1-2026 refresh (Jul 2026): oil 124→100, gas 63→2, capex 900→720, sh 270→214, px 22→29.69, netDebt 2500→1499. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src boereport.com]
  // ⟳ Q2-2026 refresh (Sep 2026): roy 0.18→0.21, G&A 150→79, D&A 800→412, px 29.69→35 (medium confidence, live quote unconfirmed). capex/netDebtM left on established CAD-as-reported basis (guidance CAD $1.0B unchanged; net debt CAD $1.93B ≈ flat) — kept consistent with prior convention. [Q2 2026 (period ended Jun 30 2026), reported ~Aug 6 2026; src prnewswire.com]
  { ticker:"STHRF", name:"Strathcona Resources",  etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:116.6, gasProd:2.4, opCostBoe:16.35, royaltyRate:0.214,
    gaM:105, exploM:0, daM:560, taxRate:0.23, capex:1000, shares:214, price:43.55, netDebtM: 1949, hedge:{pct:0, note:"[core-financials re-score Sep 2026: gasProd 2 confirmed correct (genuinely tiny — Montney gas business sold in 2025, remaining gas is incidental associated gas from heavy oil wells). daM materially corrected 412→560, gaM 79→105, exploM 40→0 (no P&L exploration line — Strathcona capitalizes E&D into PP&E, full-cost-style), royaltyRate confirmed 0.214 (up sharply from 13.1% a year ago on higher benchmark pricing), price materially corrected 35→43.55, netDebtM 1900→1949. All figures CAD-native.] Q2'26: net debt CAD $1.93B; prod 117k (99.7% liquids); FY 122-128 Mbbl/d guide reaffirmed; CapEx CAD $1.0B unchanged; FY26 assumes unhedged US$85 WTI; no active hedge program"} },

  // PRMRF: Paramount Resources (POU.TO); Kaybob Duvernay + Montney + Grande Prairie AB
  //        ~80K boe/day blended; 30K oil/condensate + 10K NGL + 300 MMcf/day gas
  // ⟳ Q1-2026 refresh (Jul 2026): oil 30→18.5, ngl 10→6.5, gas 210→105, roy 0.1→0.05, capex 400→756, sh 85→145, px 20→20.5, netDebt -200→-371. [Q1 2026 (period ended Mar 31 2026), reported May 12 2026 — increased F; src paramount.mediaroom.com]
  // ⟳ Q2-2026 refresh (Sep 2026): ngl 6→5.4, opex 12→6.24 (5th straight qtr of declines), roy 0.05→0.078, G&A 60→47, D&A 350→224, px 20.5→22.7; oil hedge expanded 22%→39% at higher swap $78.58 (2027 layer added at $72.21); gas remains unhedged on outright price (only basis swaps). [Q2 2026 (period ended Jun 30 2026), reported Aug 6 2026; src paramountres.com]
  { ticker:"PRMRF", name:"Paramount Resources",   etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:18, nglProd:5.4, nglRatio:0.45, gasProd:140, opCostBoe:6.24, royaltyRate:0.078,
    gaM:47, exploM:30, daM:224, taxRate:0.23, capex:756, shares:145, price:22.7, netDebtM: -238, hedge:{pct:15, oilPct:39, oilFloor:78.58, oilCeil:78.58, gasPct:0, gasFloor:0, gasCeil:0, note:"Q2'26: net cash C$329M; FY guide capex C$1.0-1.1B unchanged; oil confirmed exact — 7,000 bbl/d H2'26 WTI swap @ C$109.19 (~US$78.58) + 6,000 bbl/d 2027 @ C$100.34 (~US$72.21); gas unhedged on outright price — specifically a Citygate/Malin basis swap (sell Citygate less US$0.97/MMBtu, buy Malin, 10,000 MMBtu/d, Jul'26-Oct'28), no outright price protection. [Paramount Q2 2026 results, 2026-08-06]"} },
  // UNTC: Unit Corporation (OTCQX); Oklahoma Anadarko Basin conventional E&P + Contract Drilling segment
  //       ⚠ FCF model captures E&P segment ONLY; contract drilling (~12-13 rigs, ~$20-25M/yr EBITDA) not modeled
  //       Q3 2025: 2,200 bbl/d oil + 2,760 bbl/d NGL + 33,260 Mcf/d gas → ~10,500 boe/d
  //       Production on NRI basis (royalties already baked in → royaltyRate:0); NOL carryforwards → low cash tax
  //       LOE ~$10.5/boe; G&A ~$21M total (blended E&P + Corp); maintenance capex ~$20M; DD&A ~$2.5/boe
  //       Dividend: $1.25/qtr ($5.00/yr); 14-16% yield; ~9.8M shares; net cash ~$50M (no debt post-reorg)
  //       Gas hedges: 15,000 MMBtu/day at $4.69 (Apr-Dec 2025); 5,000 MMBtu/day at $4.22 for 2026
  //       Full-year 2024: net income $47.2M ($4.75/sh); Q1 2025: net income $17.9M ($1.80/sh, higher gas)
  // ⟳ Q1-2026 refresh (Jul 2026): ngl 2.76→2.64, D&A 9→10.5, sh 9.8→9.9, px 34.65→30.59, netDebt -50→-170. [Q1 2026 (period ended Mar 31 2026), filed with OTC Markets May 7 2026; src unitcorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 21→15.6, D&A 10.5→9.3 (confirmed annualized $M, not $/boe), capex 20→22 (FY26 guide $16.5-27.5M), netCash 170→190, px 30.59→32.30; hedge declining as contracts roll off (oil 56%→54%, gas 46%→41%, both dropping further in 2027). ⚠ Contract Drilling segment sold to Cactus Drilling 10/1/25 for $120M — UNTC is now pure-play E&P; header description is stale. [Q2 2026 (period ended Jun 30 2026), filed with OTC Markets Aug 6 2026; src unitcorp.com]
  { ticker:"UNTC",  name:"Unit Corporation",      etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:2.25, nglProd:2.55, nglRatio:0.25, gasProd:33.2, opCostBoe:11.4, royaltyRate:0.00,
    gaM:10.3, exploM:0, daM:9.3, taxRate:0.187, capex:12, shares:9.88, price:32.80, netDebtM: -190, hedge:{pct:34, oilPct:54, oilFloor:68.34, oilCeil:68.34, gasPct:41, gasFloor:4.15, gasCeil:4.15, note:"[core-financials re-score Sep 2026: ⚠ Unit deregistered from SEC in 2023, now reports via OTCQX Alternative Reporting Standard, not EDGAR. taxRate materially corrected 0.05→0.187 (the 5% figure was a one-time 2025 federal marginal-well tax credit that shrank to ~$0.1M in 2026; normal effective rate is back to ~18-19%). capex materially corrected 22→12 (H1 capex fell to $5.7M from $15.1M H1'25, net wells in progress down 1.57→0.6). gaM 15.6→10.3 (Q2-only run-rate post-UDC-sale headcount cuts, more representative than the elevated H1-annualized $15.65M). opCostBoe 10.5→11.4, price 32.30→32.80. Net cash position of $189.6M (~58% of market cap) independently confirmed genuine, not an error.] Q2'26: oil 2.25 kbbl/d, gas 33 MMcf/d; net cash $190M; hedges declining as contracts roll off (2027: oil ~39%, gas 0%); now pure-play E&P post Contract Drilling sale"} },

  // ── OILJ — Junior / Small-Cap ────────────────────────────────────────────
  // REI: Ring Energy (Permian Basin — NW Shelf + Central Basin Platform + NE Shelf)
  //      Lime Rock CBP acquisition closed March 2025; fully integrated; ~200 Boe/d non-op divested late 2025
  //      2026 guidance (March 4, 2026 release): 19,500-20,800 Boe/d mid 20,150; oil 12,500-13,400 mid 12,950
  //      Mix: 64% oil / 20% NGL / 16% gas → gasProd = 16% × 20,150 × 6 = 19.3 MMcf/d
  //      LOE guidance 2026: $10.15-$11.15/boe mid $10.65 + ~$0.5 transport = ~$11/boe → opCostBoe:11
  //      Year-end 2025 debt: $420M revolver ($585M borrowing base); liquidity $166M; leverage 2.2x EBITDA
  //      G&A ~$15M + interest ~$34M (8% × $420M) = gaM:49; NOL carryforwards → taxRate:0.05 effective
  //      2026 capex guidance midpoint $115M; ~23-32 wells; 78% horizontal
  //      FY2025: record AFCF $50.1M (+15% YoY); reduced debt $40M since Lime Rock close; 25 consec AFCF qtrs
  //      Q4 2025: adj net income $3.6M ($0.02/diluted); net loss $(12.8M) incl. $35.9M non-cash impairment
  //      Shares: 213M diluted ($12.8M loss ÷ $0.06/sh); CEO Paul McKinney; new CFO Sonu Johl (Raymond James)
  // ⟳ Q1-2026 refresh (Jul 2026): sh 213→254, px 1.5→1.24, netDebt 420→370. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A+interest combined 49→65 (G&A run-rate rose to ~$32M), D&A 150→80.5 (structurally lower post ceiling-test impairment that shrank the depletable base — a permanent change, not one-off noise), sh 254→238, px 1.24→1.22. 2H oil/gas guidance confirmed essentially unchanged (kept at guidance basis vs. a softer Q2 actual print). Hedge floor/ceiling confirmed via company-quoted blended averages; book is now a laddered mix of swaps+collars extending to 2030, not a single collar. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src globenewswire.com / SEC 10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, REI's disclosed production
  //   is net-of-royalty. royaltyRate:0.07 was already close to tax-only (undocumented origin, so this is
  //   a minor refinement not a structural fix): royaltyRate 0.07→0.069 (= $2.77/boe production tax +
  //   $1.21/boe ad valorem = $3.98/boe ÷ $57.55/boe realized, Q2'26). [src sec.gov 10-Q, Q2 2026 period
  //   ended Jun 30 2026]
  { ticker:"REI",   name:"Ring Energy",           etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:12.68, nglProd:4.08, nglRatio:0.35, gasProd:19.4, opCostBoe:10.12, royaltyRate:0.069,
    gaM:31, exploM:0, daM:83, taxRate:0.05, capex:168, shares:238, price:1.22, netDebtM: 359, hedge:{pct:70, oilPct:70, oilFloor:63.2, oilCeil:71.47, gasPct:62, gasFloor:3.78, gasCeil:4.4, note:"[hedge/covenant re-audit Sep 2026: verified against Ring's own Q2'26 earnings call transcript (fool.com, 2026-08-13) and credit agreement terms. oilPct:70 CONFIRMED CORRECT for Q3/Q4'26 (~1.7MMbbl hedged = ~70% of estimated oil sales, 30% unhedged) — matches this record's existing value exactly, no change needed. STRUCTURAL CONTEXT worth noting: this is covenant-driven, not a choice — the credit facility requires 50% of oil+gas production hedged for the trailing 24 months whenever leverage exceeds 1.25x OR borrowing base draw exceeds 50%; Ring is currently at ~2.0x leverage (well above the trigger), so the covenant is actively binding. McKinney's own words: the hedge position 'limited our participation in a portion of' the Q2 oil-price upside. ⚠ IMPORTANT FORWARD-LOOKING NOTE, not reflected in this single-point hedge field: coverage drops SHARPLY in 2027, not up — per the same transcript, H1'27 is ~60-61% EXPOSED (unhedged) and H2'27 is ~63-64% EXPOSED, meaning Ring is only ~36-40% hedged in 2027 (not 60-64% hedged, the opposite reading). Management explicitly expects to qualify for reduced hedging requirements by Q1'27 as leverage trends below the 1.25x covenant threshold — so the forced-hedge burden that caps 2026 upside is a near-term, not multi-year, constraint. Model this ticker's oilPct:70 as a 2026-only snapshot; a 2027 valuation should use something closer to 38% hedged, materially more WTI-upside exposure than the current single field implies. ⚠ SEPARATE STRUCTURAL GAP, not fixed (no dedicated field exists in this model for it): Q2'26 realized natural gas price ran −$8.14/Mcf versus NYMEX (Permian takeaway/processing constraints), expected to ease only gradually as Gulf Coast connector capacity comes online — app.js's gas revenue line applies only the hedge floor/ceiling to the NYMEX gasPx slider, with no basis-differential field (unlike nglRatio for NGLs), so this model currently overstates REI's gas revenue by roughly this differential on ~16% of its production mix. capex:168 CONFIRMED still accurate and already sits within FY26 guidance ($158-178M, confirmed via the same call) — this is genuine growth capital (longer laterals, co-development, saltwater disposal infrastructure) funding a multi-year transition, not maintenance capex; app.js's sustaining-capex proxy (min(capex,daM)) already caps the FCF deduction at daM:83 rather than the full 168, so the growth-vs-maintenance distinction is handled reasonably by the model's existing mechanism. 2027 capex guidance (not yet in scope for this record): $135-165M, ~10% below 2026. Balance sheet: $65M equity offering (already reflected in this record's Q1'26 share-count jump 213→254) cut leverage to ~1.7-2.0x and lifted liquidity to $226M, but was raised specifically to fund both debt paydown AND capex acceleration simultaneously — a real trade-off, not free deleveraging.] Q2'26: net debt $360M (leverage 2.02x); 2H oil 13-14 Mbbl/d guide unchanged; FY CapEx ~$168M; oilPct/gasPct 70%/62% confirmed exact (co. earnings call 2026-08-13). Oil floor nudged 62→63.2, ceiling 71.47 confirmed near-exact — recomputed from 10-Q H2'26 swap+collar table. Gas floor 3.78 confirmed exact; ceiling could not be cleanly reproduced (recomputes to ~4.18 for H2'26-only or ~4.65 if extended through Q2'27 collars) — 4.75 looks overstated, set to the midpoint 4.4 pending clarification. Real book layers NYMEX swaps + 2 separate basis-swap programs (Waha, El Paso Permian — differentials only) + collars across 15 quarters to Q1'30 at drifting strikes; single band is lossy. [10-Q Q2'26, filed 2026-08-05, Note 6]"} },
  // OBE: Obsidian Energy (OBE:TSX); Viking + Cardium Alberta; ~20 Mbbls/day + 55 MMcf/day
  // ⟳ Q1-2026 refresh (Jul 2026): oil 20→19.3, gas 39→35, capex 175→225, sh 90→66.8, px 7.85→9.9, netDebt 400→202. [Q1 2026 (period ended Mar 31 2026), reported early May 2026; src obsidianenergy.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 25→29, D&A 200→133, sh 66.8→68.9, px 9.9→12.13, oil hedge 50%→58%. Hedge book is actually a declining monthly ladder (oil hedges expire entirely by end-Sept'26, gas by Mar'27) rather than a flat annual %/collar — near-term (Jul-Aug) strikes kept close to prior values as the best single-point approximation. [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src sec.gov 6-K]
  { ticker:"OBE",   name:"Obsidian Energy",       etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:21.6, gasProd:50, opCostBoe:14.5, royaltyRate:0.13,
    gaM:21, exploM:8, daM:136, taxRate:0.236, capex:312, shares:68.9, price:12.13, netDebtM: 354, hedge:{pct:16, oilPct:16, oilFloor:81, oilCeil:85, gasPct:40, gasFloor:2.69, gasCeil:2.69, note:"[adversarial re-audit Sep 2026: capex materially corrected 230→312 — this record's own note already stated 'capex C$300-325M unchanged' but the field itself was never updated to match; using the guidance midpoint. Also flagging: live TSX:OBE quote runs C$14.85-16.51, a 20-35% gap above the modeled price:12.13 — not changed pending clarification of which quote basis (OTC vs TSX) this file intends.] [core-financials re-score Sep 2026: gaM corrected 29→21, daM 133→136, taxRate 0.23→0.236, netDebtM field now matches this note's own already-cited C$354M — Belly River confirmed debt-funded (credit facility), not equity, exactly as previously flagged. CAD-native.] Q2'26: net debt C$354M; prod 28.2k boe/d; FY 29-31k guide reaffirmed; capex C$300-325M unchanged. Oil corrected DOWN 58%→16% — confirmed decaying monthly ladder: coverage was ~63% in July but only 1,500 bbl/d swap @$82.46 + 1,350 bbl/d collar $80.00-87.42 remain outstanding by September (~16% of ~17.5k bbl/d oil production), and hits ZERO in Q4'26 — no contracts exist past September. Gas floor $2.69 confirmed exact for the near AECO swap tranche (native CAD/mcf, not USD), but a second, higher tranche (9,479 mcf/d @ C$2.95, Nov'26-Mar'27) starting after volume drops from 35,077 mcf/d isn't captured; gas hedging also ends entirely by Mar'27. [Obsidian Q2 2026 Results, Form 6-K, filed ~Aug 2026]"} },
  // AMPY: Amplify Energy; now Beta (offshore CA) + Bairoil CO2 flood (WY) only
  //        Divested East TX Dec 23 ($122M) + Oklahoma Dec 29 ($92.5M) in Q4 2025
  //        Proceeds eliminated ~$123M revolver debt; net cash ~$80M as of Dec 31 2025
  //        New revolver: $25M borrowing base, undrawn at close
  //        2026E: Beta ~5K boe/d (light oil) + Bairoil ~5K boe/d = ~10K boe/d total
  //        LOE ~$28/boe (offshore premium); G&A materially reduced post-divestiture
  //        Capex $40-50M; 40.3M shares; AMPY ~$4.50-5.50 USD
  // ⟳ Q1-2026 refresh (Jul 2026): oil 8→7.3, ngl 1→0, gas 6→0, opex 28→34, G&A 22→20, capex 45→55, sh 40.3→41.3, px 5→4.1, netDebt -80→-41.5. [Q1 2026 (period ended Mar 31 2026), reported May 11 2026; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): oil 7.3→6.8, opex 34→37.9, D&A 50→19.7 (was substantially overstated — confirmed via exact quarterly filing figure), capex 55→50, px 4.1→4.76. 2026 WTI swap $65.50 confirmed exact; added Brent swap tranche + 2027 collar layers (not folded into single floor/ceiling). [Q2 2026 (period ended Jun 30 2026), reported Aug 10 2026; src globenewswire.com / SEC 10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, AMPY's disclosed production
  //   is net-of-royalty (its own 10-Q glossary explicitly defines "Net Production" as royalty-net).
  //   royaltyRate:0.125 exactly matched Beta field's federal OCS royalty rate (12.5% effective May 1 2026)
  //   -- confirming it was pure royalty, not tax. Replaced with a company-wide tax-only proxy: royaltyRate
  //   0.125→0.06 (= "taxes other than income" $5.4M ÷ 1H2026 revenue $90.2M, not Beta-isolated -- medium
  //   confidence on this proxy). [src sec.gov 10-Q, Q2 2026 period ended Jun 30 2026]
  { ticker:"AMPY",  name:"Amplify Energy",        etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:6.8, nglProd:0, nglRatio:0.35, gasProd:0, opCostBoe:37.9, royaltyRate:0.06,
    gaM:28, exploM:0, daM:19.7, taxRate:0.05, capex:50, shares:41.3, price:4.76, netDebtM: -21, hedge:{pct:72, oilPct:72, oilFloor:66.69, oilCeil:66.69, gasPct:0, gasFloor:0, gasCeil:0, note:"[core-financials re-score Sep 2026: gaM materially corrected 20→28 (H1'26 $15.906M×2). opCostBoe confirmed near-exact ($37.86 all-in vs 37.9). taxRate not meaningful this period (H1 pretax loss), kept placeholder.] Q2'26: zero debt, cash $21.2M (net cash ~$21M); prod 6.8 Mbopd (100% oil); oilFloor/Ceil corrected 65.50→66.69 — 2026 book is swap-only (no collars), WTI 147,000 bbl/mo @$65.50 + Brent 10,000 bbl/mo @$84.25, volume-weighted to $66.69 (was using the WTI leg alone). 2027 is structurally different (not modeled): WTI swap 76,167bbl/mo@$64.02 + Brent swap 3,750@$75.00 + WTI collar 3,750bbl/mo $65.00-77.50 + Brent collar 30,000bbl/mo $74.00-83.35 — volume-weighted ≈ floor $67.03/ceiling $69.92, a genuine collar unlike 2026's pure-swap structure. ~70-75% hedged 2026 (oilPct 72 confirmed), ~55-65% 2027. [10-Q Q2'26, filed 2026-08-10, Note — Commodity Derivatives]"} },
  // EPM: Evolution Petroleum; non-op royalty/WI portfolio — Delhi CO2 (LA), Jonah (WY gas),
  //      Chaveroo (NM), SCOOP/STACK minerals, Williston; fiscal year ends June 30
  //      Aug 2025: closed $17M SCOOP/STACK minerals acquisition (funded $15M via revolver)
  //      Dec 31 2025: $54.5M drawn on credit facility, $3.8M cash → net debt ~$51M
  //      Management targeting 1x net debt/EBITDA; ~$80M annual EBITDA run-rate
  //      2026E ~7.5K boe/d (61% oil); capex ~$15M; ~33.8M diluted shares; EPM ~$7.50
  // ⟳ Q1-2026 refresh (Jul 2026): oil 4.6→2, ngl 0.9→1.1, gas 12→21.9, capex 15→8, sh 33.8→34.3, px 7.5→3.81, netDebt 51→53.9. [Fiscal Q3 2026 (period ended Mar 31 2026), reported May 12 2026; src globenewswire.com]
  // ⟳ FQ3-2026 refresh (Sep 2026): opex 18→21.49, G&A 17→9.9, D&A 30→21.2, capex 8→5, sh 34.3→35.9 (ATM issuance), px 3.81→3.69. Hedge book now confirmed layered swaps+2-way+3-way collars across CY26-27 — blended floor/ceiling land almost exactly on prior modeled values, left unchanged. FY26/Q4 results not yet released (fiscal year ends Jun 30; 10-K due ~Sep 2026) — using latest available FQ3'26. [Fiscal Q3 2026 (period ended Mar 31 2026), reported May 12 2026; src globenewswire.com / SEC 10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): EPM is a working-interest/royalty holder
  //   across all its assets (Delhi, Hamilton Dome, Jonah, Chaveroo, Williston, Barnett, TexMex) where net
  //   revenue interest is below working interest everywhere -- production is already royalty-net like
  //   FANG's, per Item 1204. No separate production-tax line exists (a 2008 10-K confirms taxes have
  //   historically been bundled into "lease operating expenses and production taxes," i.e. into
  //   opCostBoe:21.49 already) -- so nothing survives to keep in royaltyRate: 0.08→0.00. [src sec.gov
  //   10-Q, FQ3 2026 period ended Mar 31 2026]
  { ticker:"EPM",   name:"Evolution Petroleum",   etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:2, nglProd:1.1, nglRatio:0.35, gasProd:21.9, opCostBoe:21.49, royaltyRate:0.00,
    gaM:9.9, exploM:0, daM:21.2, taxRate:0.22, capex:5, shares:39.35, price:3.69, netDebtM: 50, hedge:{pct:55, oilPct:60, oilFloor:58.47, oilCeil:64.90, gasPct:71, gasFloor:3.585, gasCeil:4.135, note:"[adversarial re-audit Sep 2026: shares corrected 35.9→39.35 — EPM closed a $16M Midland Basin mineral & royalty acquisition Aug 20 2026, funded via a 3.7M-share public offering (@$3.25) plus cash/revolver, after this record's 'FQ3 basis, not yet released' note was written. netDebtM likely understated post-acquisition (revolver partly drawn) but the exact new balance wasn't confirmed this pass — flagged, not changed.] Q2/FY'26: net debt ~$54M; TTM prod ~7.1k boe/d; capex-light non-op + royalty model; hedge band is a simple avg of CY2026-ONLY tranches per 10-Q Note 7 (not CY26-27 blended as previously stated — CY27 strikes run materially higher, oil swap $65.12/collar ceiling $69.37); drops the 3-way collar sub-floor ($50.00 on 67k bbls) and instrument-type mix (swaps vs collars); oilPct/gasPct not disclosed in the 10-Q (no % of production given), unverified"} },

// ATHOF: Athabasca Oil (ATH:TSX); Leismer + Tucker SAGD thermal + Kaybob Duvernay
  //        2026E ~42.5K boe/d (40-45K mid); ~35K bbl/d thermal oil + 57 MMcf/d gas (Duvernay)
  //        AB thermal royalty ~10%; opex $22/boe (SAGD steam costs); D&A $150M; capex $150M
  // ⟳ Q1-2026 refresh (Jul 2026): oil 28→26.4, gas 40→4.6, capex 150→253, sh 450→481, px 6.46→7.66, netDebt 300→-43. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026. Next release ; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): gas 6.0→6.6, opex 18→9.8, G&A 25→17, D&A 150→96; oil hedge ceiling raised 73.09→77.32 (actual disclosed collar strike) on ~65-70% of H2 production (up from 60%). capex/netDebt kept on established CAD-as-reported basis (both match CAD headline figures exactly). [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src atha.com]
  { ticker:"ATHOF", name:"Athabasca Oil",         etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:31.2, gasProd:6.6, opCostBoe:9.8, royaltyRate:0.10,
    gaM:17, exploM:8, daM:96, taxRate:0.25, capex:420, shares:481, price:7.66, netDebtM: -62, hedge:{pct:45, oilPct:45, oilFloor:70, oilCeil:77.32, gasPct:0, gasFloor:0, gasCeil:0, note:"[core-financials re-score Sep 2026: oilProd corrected 37.0→31.2 (Thermal bitumen 27,173+Duvernay liquids 4,044 bbl/d, combined liquids basis); netDebtM corrected -83→-62 (net cash position shrank on accelerated Leismer/Corner capex + $70M YTD buybacks, consistent with the confirmed buyback program). gaM/daM/taxRate not independently reverified — company's release presents netback-style segment data without a consolidated G&A/DD&A/tax breakout this pass.] Q2'26: cash C$292M, face debt C$209M (net cash ~C$83M); FY guide 37-39 kboe/d (exit ~45k); capex C$420M unchanged; oilPct corrected 35→45 (company's own IR-deck figure: ~45% of H2'26 sales hedged; neither the old 35 nor the note's old '65-70%' matched any disclosed number). Floor/ceiling $70.00-77.32 confirmed exact but blends 3 legs: 10,000 bbl/d flat swap @$70.00 (no upside) + 13,850 bbl/d collar $70.00-77.32 + a purchased call restoring upside above $100 on the combined 23,850 bbl/d. Unhedged for 2027+ per company. [Athabasca Q2 2026 MD&A + IR deck, 2026-07-29/30]"} },
  // AAVVF: Advantage Energy (AAV:TSX); Glacier Montney; ~7 Mbbls/day NGL + 340 MMcf/day gas
  // AAVVF: Advantage Energy (AAV:TSX); Glacier Montney BC; Feb 2026 guidance 81-85K boe/d
  //        83K boe/d: 85% gas=423 MMcf/d; 11% oil/condensate=9.13K bbl/d; 4% NGL=3.32K bbl/d
  //        ⚠ Sells at AECO (~$0.75/Mcf below Henry Hub); adjust gas slider down ~$0.75 for realized price
  //        OpEx $5.55/boe + transport $4.20/boe = $9.75/boe; royalties 6-8% (7% mid)
  //        G&A $0.80/boe ($24M) + finance $1.25/boe ($38M) = $62M; $1.6B CAD tax pools → 0% cash tax
  //        Capex $295M CAD / 1.39 FX = ~$212M USD; 167M diluted shares
  // ⟳ Q1-2026 refresh (Jul 2026): px 7.66→7.7, netDebt 300→400. [Q1 2026 (period ended Mar 31 2026), reported Apr 30 2026; src boereport.com]
  // ⟳ Q2-2026 refresh (Sep 2026): ngl 7→3.46, roy 0.07→0.10 (guidance revised up to 9-11%), px 7.7→8.38; hedge book confirmed as ALL fixed-price swaps (no collars exist as previously modeled) — oil swap ~$65.49, gas blended AECO+Dawn ~$1.87. Gas volume held at guidance basis (Q2 print of 347.8 was depressed by a planned 21-day turnaround, not a run-rate change). ⚠ Aug 26 2026 Wembley disposition (C$316M gross, not yet closed, expected early Q4'26) would cut net debt to ~C$245M (~US$177M) and fund accelerated buybacks — not yet reflected. [Q2 2026 (period ended Jun 30 2026), reported Jul 30 2026; src advantageog.com]
  { ticker:"AAVVF", name:"Advantage Energy",      etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:7.5, nglProd:3.46, nglRatio:0.35, gasProd:347.8, opCostBoe:5.78, royaltyRate:0.10,
    gaM:62, exploM:0, daM:200, taxRate:0.00, capex:290, shares:168, price:8.38, netDebtM: 560, hedge:{pct:45, oilPct:43, oilFloor:65.49, oilCeil:65.49, gasPct:48, gasFloor:2.70, gasCeil:2.70, note:"[adversarial re-audit Sep 2026: capex corrected 352→290 — the prior pass annualized a front-loaded Q2 ($88.1M×4=352), but the company itself states H1 net capex of $212.3M represents 'over 70% of 2026 capital budget,' implying a true FY budget of ~$270-305M, not $352M; using the midpoint. ⚠ Also flagging (not fixed): oilProd:7.5 captures crude oil only — a ~1,692 bbl/d condensate stream (13% of total liquids, disclosed separately from both crude and NGLs in the Q2'26 report) is not captured anywhere in this record (neither oilProd nor nglProd), a real gap needing a field-structure decision rather than a guess.] [core-financials re-score Sep 2026: oilProd corrected 9→7.5, gasProd corrected 443→347.8 (both down ~15-21%), opCostBoe 5.5→5.78, capex materially corrected 215→352 (Q2 $88.1M×4 — may normalize down post-Wembley sale), netDebtM field now matches this note's own already-cited C$560.2M. Wembley disposition (C$316M cash, announced ~9 days after Q2 release) will cut net debt to ~C$245M and fund buybacks once closed — not yet reflected.] Q2'26: net debt C$560.2M; exit ~90k boe/d maintained through 2027; oilPct 43%/gasPct 48% confirmed exact (2H'26 co-disclosed). Oil $65.49 WTI USD/bbl confirmed as one real tranche (disclosed range $62.39-68.53 across the ladder, midpoint used). Gas corrected 1.87→2.70 — old figure matched NEITHER the swap price series nor the strip forecast; true gas swaps are CAD/mcf (NOT CAD/GJ, NOT USD), disclosed range $2.56-3.15 CAD/mcf, midpoint used. All-fixed-swaps confirmed (no collars). Wembley sale (C$316M cash, Montney assets) still not closed as of this pass, expected early Q4'26. [Advantage Q2 2026 results release 2026-07-30 + Aug 26 2026 investor deck slide 25]"} },
  // BNEFF: Bonterra Energy (BNE:TSX; OTC:BNEFF); Alberta multi-play oil & gas
  //        Core areas: Pembina/Cardium (legacy), Charlie Lake (BC/AB; high-growth), Montney (BC; delineation)
  //        Balance sheet refinanced Jan 2025: $135M subordinated HY notes + revolving credit facility
  //        Charlie Lake acquisition Dec 2025 (~C$15.7M): adds 760 boe/d + 21 CL drilling locations
  //        CEO: Patrick Oliver (since 2024; replaced co-founder George Fink)
  //        2026 budget (Dec 15, 2025): 16,200-16,400 boe/d (mid 16,300; +8% YoY)
  //        Mix: 6,650 oil + 1,575 NGL + 48,500 MCF/d gas = 50-52% oil+liquids
  //          ⚠ MODEL PREVIOUSLY HAD gasProd:17 — was 3x too low (actual is 48.5 MMcf/d)
  //        opCostBoe: C$16.92/boe actual 9M 2025 × 0.73 FX = US$12.35 → 12
  //          ⚠ MODEL PREVIOUSLY HAD opCostBoe:22 — was old Cardium-only figure; significantly overstated
  //        Royalties: ~16% blended (AB Crown Cardium ~14% + BC Charlie Lake ~18%)
  //        G&A+interest: ~C$8M G&A + C$180M debt @8% avg (HY notes 7.375% + revolver) = C$22M × 0.73 = US$16M
  //        Capex: C$75-80M (mid C$77.5M) × 0.73 = US$57M (2026 budget)
  //        Shares: ~36.6M basic (Dec 2025 guidance: "36,574,980 basic WAS")
  //          ⚠ MODEL PREVIOUSLY HAD shares:25 — very wrong (company ~37.8M at YE2024, NCIB reduced to ~36.6M)
  //          Jan 2025 private placement added HY bonds (not equity); share count never 25M
  //        Funds Flow 2026 guidance: C$107.5M mid; FAFF: C$21M (at US$63 WTI, AECO C$3.00/GJ)
  //        Price: BNE.TSX ~C$5.58 (Mar 12, 2026) × 0.73 = US$4.07; 52-wk range C$2.56-5.47
  //        Net Debt: Q3 2025 C$167.8M + Dec acquisition C$15.7M + Q4 capex ~C$24M - Q4 FFO ~C$28M
  //          → YE2025 ~C$180M × 0.73 = US$131M; target 1.3x EBITDA at YE2026 (~C$140M)
  //          ⚠ MODEL PREVIOUSLY HAD netDebtM:150 — overstated; actual is ~US$131M
  //        Charlie Lake success story: two most productive wells in Bonterra's history (30d IP 1,325 boe/d avg)
  //          with 3-mile laterals; Charlie Lake ~60% of 2026 capex; transforming growth profile
  //        AECO risk: 48.5 MMcf/d gas = 30% of boe volume but near-zero revenue at spot AECO (~$0.63/GJ Q3)
  //          Hedged: ~21% of gas at $1.75-$3.30/GJ for H1 2026; $3.10-$3.30/GJ for H2 2026
  // ⟳ Q1-2026 refresh (Jul 2026): px 4.07→4.16, netDebt 131→143. [Q1 2026 (period ended Mar 31 2026), reported May 14 2026; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): ngl 1.6→1.7, G&A 16→11.8, D&A 50→66.6, capex 88→63 (currency-corrected, CAD guide unchanged), px 4.16→4.49. Hedge coverage down (oil 45%→31%, gas 27%→23%); gas "hedges" are actually fixed-price physical AECO delivery contracts, not derivatives — blended price still lands near old floor once converted. Oil book is a fragmented multi-strike swap+collar mix, approximated as a single band. [Q2 2026 (period ended Jun 30 2026), reported Aug 11 2026; src bonterraenergy.com]
  { ticker:"BNEFF", name:"Bonterra Energy",       etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:6.84, nglProd:1.70, nglRatio:0.40, gasProd:49.75, opCostBoe:16.47, royaltyRate:0.16,
    gaM:16.4, exploM:2, daM:92.5, taxRate:0.25, capex:106, shares:37, price:4.49, netDebtM: 139, hedge:{pct:27, oilPct:31, oilFloor:63, oilCeil:69, gasPct:23, gasFloor:2.21, gasCeil:2.21, note:"[core-financials re-score Sep 2026: gaM materially corrected 11.8→16.4 (Q2 $4.1M×4), daM materially corrected 66.6→92.5 (trailing 12mo), capex materially corrected 63→106 (Q2 $26.5M×4, Charlie Lake acquisition ramp), opCostBoe 16→16.47. taxRate: Q2 showed a current tax RECOVERY not expense, kept placeholder.] Q2'26: adj net debt C$192.5M (~US$139); FY guide 16.6-16.8k (50-52% liquids) unchanged; oilPct/gasPct 31%/23% confirmed verbatim from company disclosure. Oil floor/ceiling corrected 65/80→63/69 (volume-weighted H2'26 WTI USD/bbl: 2,000 bbl/d are plain fixed swaps $60.00-64.20 with ZERO upside, only 750 bbl/d actually carries a ceiling above $80 — old 80 ceiling overstated upside for most of the book; separate thin CY2027 layer, 500 bbl/d, is 100% flat $75.00 swaps, not blended in). Gas corrected 1.75/1.75→2.21/2.21, native CAD/GJ AECO (NOT USD/Mcf) — confirmed still 100% non-derivative fixed-price physical delivery contracts (not fair-valued), true range $1.29-3.30 CAD/GJ across 6 tranches, volume-weighted to 2.21. [Bonterra Q2 2026 Report, Note 10, published 2026-08-11]"} },
  // TNEYF: Tenaz Energy (TNZ:TSX); Netherlands gas + Alberta; ~7 Mbbls/day + 70 MMcf/day
  //        ⚠ Sells Dutch gas at TTF (~150% of Henry Hub); gasProd set to 105 (70 × 1.5) to compensate
  // ⚠ Royalty-basis audit (Sep 2026, file-wide pass): FLAGGED, NOT fixed this pass -- royaltyRate:0.02's
  //   composition is unclear and likely a category mismatch, not a simple double-count. The Netherlands
  //   has no landowner-style royalty (fiscal take there is CIT + surface rent + a 40% EBN mandatory
  //   co-investment/profit-share, structurally unlike a royalty and not captured by royaltyRate OR
  //   taxRate:0.30 at all -- a real gap). The small German cross-border interest (N05-A) DOES carry a
  //   genuine ~5%-of-revenue-net-of-opex royalty. And the remaining ~15% non-TTF production is presumably
  //   Alberta (per this header), which would carry a real Crown royalty under the normal Canadian
  //   gross-production convention (see the file-level note above OIL_COMPANIES). So 0.02 is likely some
  //   unsourced blend across three different regimes, not cleanly separable without knowing the exact
  //   NL/Germany/Alberta production split -- which wasn't available this pass. Needs dedicated follow-up:
  //   (1) size the Alberta-only royalty correctly, (2) drop any Dutch-royalty assumption, (3) separately
  //   assess whether the EBN profit-share gap belongs in taxRate instead. [src norskpetroleum-style NL
  //   fiscal-regime research inconclusive on exact split; tenazenergy.com filings not fully reviewed]
  // ⟳ Q1-2026 refresh (Jul 2026): oil 7→1.3, gas 105→175, opex 16→23, roy 0.14→0.02, capex 75→216, sh 38→32.2, px 8→41.6, netDebt 100→280. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 20→4.7, D&A 80→149 (legitimate structural increase — 2025 TEN/GEMS acquisitions tripled production base), sh 32.2→34.6, px 41.6→48.4, netDebt 380→274 (prior value was raw CAD mistaken for USD). Oil hedge now floor-only (put, no cap) at $67.64, 34% of 2026. ⚠ Gas hedge is actually TTF-swap-dominated (~85% of gas at TTF pricing in EUR/MWh, not a Henry-Hub swap) — gasFloor/gasCeil left unchanged since they appear calibrated to the model's existing HH-equivalent volume-adjustment convention; needs manual review by whoever built that mechanism before changing. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src tenazenergy.com]
  { ticker:"ATUUF", name:"Tenaz Energy",          etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:1.3, nglProd:0.29, nglRatio:0.35, gasProd:93.1, opCostBoe:32.59, royaltyRate:0.02,
    gaM:4.7, exploM:8, daM:149, taxRate:0.30, capex:216, shares:33.2, price:48.4, netDebtM: 274, hedge:{pct:40, oilPct:34, oilFloor:67.64, oilCeil:500, gasPct:56, gasFloor:3.14, gasCeil:3.14, note:"[adversarial re-audit Sep 2026: TICKER FLAG RESOLVED — changed ticker field TNEYF→ATUUF. Confirmed via 6+ independent live sources (stockanalysis.com, Bloomberg, CNBC, Nasdaq, Google Finance, simplywall.st, OTC Markets) that TNEYF definitively resolves to Tamarack Valley Energy (TSX:TVE), a $4.7B oil-weighted Clearwater producer completely unrelated to this record. Tenaz Energy Corp's actual US OTC ticker is ATUUF (confirmed via Bloomberg ATUUF:US quote page and OTC Markets' own ATUUF news page, explicitly branded Tenaz Energy Corp). All underlying fundamentals in this record (Netherlands GEMS/TEN gas, Alberta royalty, TTF pricing) were always genuinely Tenaz's — only the ticker symbol was wrong.] Added nglProd:0.29 (previously unmodeled). opCostBoe materially corrected 23→32.59 (operating $30.67+transport $1.92/boe), shares 34.6→33.2 (active NCIB buybacks).] Q2'26: net debt C$378M (~US$274); prod 17.1k boe/d (gas heavy, ~85% TTF-priced); oil floor-only put @$67.64 confirmed (34% of 2026, WTI basis). Gas book split across two non-fungible hubs, both ~56% of 2026: AECO swap $3.14/Mcf (used here — same order of magnitude as the model's Henry Hub gasPx) and a SEPARATE TTF swap at €31.83/MWh (~$15.11/Mcf equiv.) not represented at all — modeling only the AECO leg materially UNDERSTATES realized gas revenue given TTF trades ~4-5x AECO. Source: Tenaz Q2 2026 results release, 2026-08-05."} },
  // DALXF: Spartan Delta (SDE.TO); Montney + Duvernay gas-weighted AB
  //        2026E ~51K boe/d (50-52K mid); ~15K bbl/d oil/condensate + 216 MMcf/d gas
  //        shares ~70M; opex $12/boe (low-cost Montney); D&A $200M; capex $180M; AB royalty ~12%
  // ⟳ Q1-2026 refresh (Jul 2026): oil 15→12, gas 151→121, opex 12→6, capex 180→360, sh 70→202.6, px 8.06→8.33, netDebt 200→185. [Q1 2026 (period ended Mar 31 2026), reported May 5 2026, with raised F; src boereport.com]
  // RUBLF: Rubellite Energy (RBY:TSX); Clearwater heavy oil Alberta
  //        2026E ~12,362 boe/d (12,325-12,400 mid); ~12K bbl/d oil + 2.2 MMcf/d gas
  // ⟳ Q1-2026 refresh (Jul 2026): oil 9.6→7.2, gas 1.5→17.5, G&A 10→12, capex 50→94, sh 85→93.8, px 2→3.12, netDebt 50→107. [Q1 2026 (period ended Mar 31 2026), reported May 11 2026; src boereport.com]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A 25→14.5, D&A 200→142 (both previously overstated), sh 202.6→205.1, px 8.33→9.04; hedge book confirmed as a laddered swap program (not a collar) — near-term oil swap ~$61.63 matches prior model almost exactly, gas swap converted from CA$/GJ (~$2.1, approximate — flag for verification). [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src spartandeltacorp.com]
  // ⟳ Follow-up research (Sep 2026): oil 121→178(gas)/12(oil) CONFIRMED CORRECT, not undocumented drift.
  //   These are Spartan Delta's own raised FY2026 AVERAGE production guidance (178 MMcf/d gas, 12.2
  //   Mbbl/d oil+condensate; guidance itself was just raised from 173 MMcf/d) issued in the same Jul 29
  //   2026 release as the Q2-2026 refresh above — not the Q2 quarterly actual (which ran gas 182.6
  //   MMcf/d, oil+condensate ~10.3 Mbbl/d that specific quarter). Model uses full-year guidance
  //   consistent with this file's general convention; documenting the source now since the prior
  //   comment never captured why oil/gas moved off the Q1 ending values. [src newswire.ca / boereport.com, Jul 29 2026]
  { ticker:"DALXF", name:"Spartan Delta",         etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:12, nglProd:12.2, nglRatio:0.25, gasProd:178, opCostBoe:8.2, royaltyRate:0.12,
    gaM:19.0, exploM:0.1, daM:200, taxRate:0.23, capex:550, shares:205.1, price:9.75, netDebtM: 300.4, hedge:{pct:50, oilPct:56, oilFloor:61.63, oilCeil:61.63, gasPct:41, gasFloor:2.1, gasCeil:2.1, note:"[adversarial re-audit Sep 2026: opCostBoe materially corrected 6→8.2 — 6 was 'Operating expenses' alone ($6.18-6.42/boe); adding Transportation ($1.92-1.94/boe, disclosed separately) per the file's dominant opex+transport convention gives ~$8.1-8.3/boe. Added nglProd:12.2/nglRatio:0.25 — resolved via Spartan Delta's own Q2'26 operating-highlights table: FY26 guidance is crude+condensate 12,200 AND a genuinely separate NGL 12,200 bbl/d stream (Q2 actual NGL was 12,087) that was previously unmodeled entirely; nglRatio derived from Q2 realized NGL $32.40/bbl ÷ blended crude/condensate ~$129.84/bbl. oilProd:12 kept (FY26 guidance basis, already reasonably close to Q2 crude+condensate actual of 10.3).] [core-financials re-score Sep 2026: gaM materially corrected 14.5→19.0, exploM materially corrected 8→0.1 (E&E expense essentially nil — capitalized not expensed), daM materially corrected 142→200, netDebtM 217→300.4 (Q2'26 balance sheet, ~US$ converted), price 9.04→9.75 (current CAD$13.61/USD$9.75; prior was stale OTC). ⚠ oilProd:12 flagged — Q2'26 actual crude-only production was 6.5 Mbbl/d, crude+condensate 10.3 Mbbl/d; the modeled 12 appears to be FY26 guidance rather than an actual, and a separate ~12.1 Mbbl/d NGL stream (reported apart from crude/condensate) is not captured anywhere in this record — left unchanged pending a clearer basis/NGL-field decision rather than guessing.] Q2'26: net debt C$300M (~US$217, now $300.4M current); FY guide capex C$525-575M unchanged; hedge book is a rolling swap ladder Q3'26-Q4'28 (not a collar) — no company-disclosed single %hedged figure, ~50% is a derived estimate. Values CONFIRMED — oilPct 56%/gasPct 41% match Q3'26 hedge volumes vs FY guidance almost exactly. But 61.63/2.1 are SILENT USD/Henry-Hub-style conversions of native CA$85.66-86.32/bbl WTI-diff swaps and CA$2.73/GJ AECO swaps (not raw USD WTI or USD/MMBtu Henry Hub as presented) — flagging per convention, not restating. [Spartan Delta Q2 2026 MD&A, dated 2026-07-29]"} },
  // ⟳ Q2-2026 refresh (Sep 2026): D&A 40→73 (confirmed via primary financial statements — much higher GAAP run-rate than previously modeled), px 3.12→3.30; hedge book confirmed as all fixed-price swaps (no collars), oil ~$67.45 vol-wtd matches prior almost exactly, gas coverage revised up to ~28% (one tranche partially unwound). [Q2 2026 (period ended Jun 30 2026), reported Aug 7 2026; src rubelliteenergy.com]
  { ticker:"RUBLF", name:"Rubellite Energy",      etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:8.5, gasProd:26, opCostBoe:13, royaltyRate:0.15,
    gaM:16, exploM:5, daM:73, taxRate:0.25, capex:133, shares:93.8, price:3.30, netDebtM: 158.1, hedge:{pct:56, oilPct:56, oilFloor:67.9, oilCeil:67.9, gasPct:0, gasFloor:0, gasCeil:0, note:"[adversarial re-audit Sep 2026: netDebtM materially corrected 114→158.1 — this field directly contradicted this record's own note text ('net debt C$158M'); confirmed via Rubellite's own Q2'26 balance-sheet reconciliation ($158,076K exactly), ~38% understated. capex materially corrected 95→133 — also contradicted the note's own 'CapEx C$125-130M unchanged' text; FY26 guidance is $125-130M E&D plus land/G&G/corporate brings total capex to ~$128-138M, using the midpoint. gaM materially corrected 12→16 — Q2 G&A (IFRS) $3,948K/qtr annualizes to ~$15.8M, consistent with FY guidance $3.00-3.50/boe × ~13,500 boe/d.] Q2'26: net debt C$158M; prod 13.4k (heavy oil 8.5); FY 13.2-13.8k unchanged; CapEx C$125-130M; oil is fixed-price swap ladder (no collars) through 2028 — confirmed, floor/ceil nudged 67.45→67.9 (H2'26 weighted, swap price ramps sharply 2027→$71.31, 2028→$70.03, not reflected). Gas RESET 28%/3.39→0/0/0 — Rubellite's full Q2'26 'Commodity price risk management' table lists ONLY crude oil + FX contracts, zero gas swaps/collars; the prior 3.39 figure is a stale rolled-off position, company currently carries no gas hedges at all. [Rubellite Q2 2026 MD&A, dated 2026-08-07]"} },
  // LCXEF: Lycos Energy (LCX.V:TSX); Saskatchewan/Alberta light oil; ~2,500 boe/day
  //        Focused Mannville/Waseca heavy oil + Bakken light; growing organically
  // ⟳ Q1-2026 refresh (Jul 2026): gas 2.1→0.6, roy 0.12→0.13, capex 20→27, sh 48→109, px 2→1.3, netDebt 100→-10. [Q1 2026 (period ended Mar 31 2026), reported May 26 2026; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): roy 0.13→0.17, sh 109→132 (post-close Aug 6 bought deal), netDebt -10→+26 (Provost/Sparky acquisition CLOSED Aug 6 2026, funded partly by debt — flips company to a net debt position). Production/capex left at pro-forma forward basis (current run-rate ~3.6 Mbbl/d oil roughly matches prior model; standalone Q2 actual was much lower pre-close). ⚠ Q2 shows realized derivative losses implying hedges exist, contradicting the "unhedged" assumption — structure/% not disclosed in press release, needs SEDAR+ financial statement notes to quantify; left unchanged pending that. G&A/D&A not disclosed in release, kept as-is. [Q2 2026 (period ended Jun 30 2026) + Aug 6 2026 acquisition close; src newsfilecorp.com]
  { ticker:"LCXEF", name:"Lycos Energy",          etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:3.5, gasProd:0.8, opCostBoe:22, royaltyRate:0.17,
    gaM:5, exploM:0, daM:15, taxRate:0.0, capex:50, shares:132, price:1.31, netDebtM: 36, hedge:{pct:0, note:"[core-financials re-score Sep 2026: taxRate corrected 0.23→0.0 (no current cash tax; standalone Q2 pre-close entity showed no tax provision), exploM corrected 3→0 (no exploration-expense line exists — G&G/land capitalized not expensed), netDebtM 26→36 (pro-forma post-close, using the deal's own C$36M net-debt figure vs. C$26M interim estimate), price confirmed ~1.31 (CAD$1.84/USD$1.31 current)] Q2'26: Provost/Sparky acquisition CLOSED Aug 6 2026 (~C$70M, debt+equity funded) — flips to net debt ~C$36M pro-forma from net cash; exit guide 4-4.5k boe/d; capex C$50-55M; hedge status unclear — realized derivative losses reported despite 'unhedged' assumption, unquantified"} },
  // OILSF: Saturn Oil & Gas (SOIL.V:TSX); SK Bakken + Viking + Ridgeback assets
  //        2026E ~40K boe/d (39-41K mid); ~28K bbl/d oil + 72 MMcf/d gas
  //        Shares ~480M (diluted post Ridgeback + subsequent equity issuances); D&A $200M on acquired base
  //        SK royalty 12%; opex $20/boe; capex $70M sustaining
  // ⟳ Q1-2026 refresh (Jul 2026): oil 28→28.8, gas 50→32, G&A 15→19, capex 70→133, sh 480→180, px 2.43→4.18, netDebt 400→522. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): oil 32→33.7, gas 50→46.4, opex 20→15.21, G&A 19→20.9, sh 180→191, px 4.18→4.73. Hedge book confirmed structurally different from prior assumption — no oil floor near $65 exists and no gas collar exists before Q1'27; oil is now collars+swaps at $76.66-103.00, gas is fixed swaps only (no collar) at CA$2.69-3.40/GJ, both blended into single bands here. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src saturnoil.com]
  { ticker:"OILSF", name:"Saturn Oil & Gas",      etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:33.7, gasProd:46.4, opCostBoe:22.73, royaltyRate:0.12,
    gaM:28.3, exploM:0, daM:298, taxRate:0.0, capex:375, shares:191, price:4.84, netDebtM: 761.6, hedge:{pct:52, oilPct:62, oilFloor:79.15, oilCeil:94.02, gasPct:42, gasFloor:2.33, gasCeil:2.33, note:"[adversarial re-audit Sep 2026: opCostBoe materially corrected 20.98→22.73 — 20.98 matched Saturn's 'Net operating expenses' line exactly but excluded Transportation ($1.75/boe, disclosed separately); adding it per the file's dominant opex+transport convention (same fix applied to DALXF) gives $22.73/boe.] [core-financials re-score Sep 2026: opCostBoe 15.21→20.98, gaM 20.9→28.3, exploM 5→0 (no exploration-expense line exists), daM 200→298, taxRate 0.23→0.0 (current/cash tax is ~nil), capex 270→375 (FY26 guidance raised to C$355-375M), netDebtM 552→761.6 (matches this record's own note, which already cited C$762M — the numeric field had never been updated to match), price 4.73→4.84 (current CAD$6.85-7.13/USD$4.84). Shares:191 confirmed correct on the diluted-weighted-avg convention (vs. 178M basic) — no change. 8th-consecutive-quarter guidance-beat streak and active buyback program independently reconfirmed accurate, no note change needed there.] Q2'26: net debt C$762M; prod 41.4k boe/d; FY 43-44k avg / exit 48-50k; capex C$355-375M unchanged; hedge book is layered collars+swaps (oil) and fixed swaps only (gas). Oil floor/ceil are actually the CAD-settled tranche's native prices (CA$76.66-99.30 collar + CA$83.52 swap, blends to ~79/94) presented unconverted against a smaller separate USD-settled sub-book ($79.50-103.00 collar + $79.90 swap) — mixed-currency book, flag not fix. Gas is native CA$/GJ AECO (not USD/MMBtu Henry Hub as implied) — a true fixed floor/ceil AECO collar (CA$3.20-3.70) doesn't start until Q2'27 (corrected from Q1'27); the 'collar' rows before that are actually Malin/NW Rocky-vs-AECO basis swaps, not price collars. [Saturn Q2 2026 MD&A, dated 2026-07-29]"} },
  // PED: Pedevco Corp; DJ Basin post-merger 2026E ~7,250 boe/d
  //      80% oil=5.8K bbl/d; 10% NGL=0.73K bbl/d; 10% gas=4.35 MMcf/d
  //      LOE $12/boe + transport $2/boe = $14/boe; production taxes 7% of revenue
  //      G&A $12M; minimal interest; NOL carryforwards → 0% cash tax; capex $77M; 96M diluted shares
  // ⟳ Q1-2026 refresh (Jul 2026): oil 5.8→4.95, ngl 0.73→0.81, gas 4.35→5.9, opex 14→22, capex 77→18, sh 96→13.3, px 0.62→12.82, netDebt 50→86.7. [Q1 2026 (period ended Mar 31 2026), reported May 14 2026 (10-Q + press; src pedevco.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 22→26.51, G&A 12→13.6, px 12.82→13.77. Share count 13.3M reconfirmed correct (1-for-20 reverse split Mar 2026, not an error). Hedge book is now multi-instrument (3-way collars + swaps + costless collars, ~65% oil/~50% gas of 2H output) — blended to single bands; old gas ceiling ($4.35) was too low, old oil floor ($61.80) too high vs. actual. [Q2 2026 (period ended Jun 30 2026), reported Aug 13 2026; src sec.gov 10-Q]
  // ✓ Royalty-basis audit (Sep 2026, file-wide pass): CONFIRMED correct as-is, no change. Unlike most US
  //   names in this file, PED's own prior-pass comment already documented royaltyRate:0.07 as tax-only
  //   ("production taxes 7% of revenue"), not royalty -- so this is not a double-count case. PED bundles
  //   severance/ad valorem into LOE with no separate disclosed line, so no exact company match exists,
  //   but DJ Basin peer Civitas shows a combined 7.25% severance+ad valorem rate, in range of 0.07.
  //   ⚠ Separate flag, NOT resolved here: opCostBoe:26.51 was refreshed from reported LOE this same pass
  //   (Q2-2026 refresh comment above) -- if that refresh pulled a LOE figure that already includes
  //   production tax, royaltyRate:0.07 could now be double-counting against opCostBoe rather than against
  //   gross-vs-net production. Needs its own check against PED's Q2'26 10-Q cost breakdown.
  { ticker:"PED",   name:"Pedevco Corp",         etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:4.95, nglProd:0.91, nglRatio:0.375, gasProd:5.6, opCostBoe:26.51, royaltyRate:0.07,
    gaM:13.6, exploM:0, daM:40, taxRate:0.00, capex:38, shares:13.3, price:13.26, netDebtM: 73, hedge:{pct:58, oilPct:65, oilFloor:62.66, oilCeil:70.29, gasPct:50, gasFloor:3.92, gasCeil:4.04, note:"[core-financials re-score Sep 2026: capex materially corrected 18→38 (the modeled 18 was actually the H1 total mistaken for a full-year figure — H1 net capex alone was $18.0M and original FY guidance of $16-20M net is already exhausted; management has flagged an 'expanded capital program' with no revised FY number published yet, so 38 is a reasoned H1-annualized estimate, not firm guidance); all other fields (production, opCostBoe, gaM, daM, taxRate, shares, netDebtM) independently reconfirmed accurate, no change; price 13.77→13.26 (current).] Q2'26: net debt ~$73M; prod 6.8k boe/d; FY Adj EBITDA $60-70M; hedge book now multi-instrument (3-way collars+swaps+costless collars) blended into single bands; 20+ wells planned 2H"} },
  // ROKRF: Rok Resources (ROK.V / OTCQB:ROKRF); SE Saskatchewan light oil (Frobisher + Midale)
  //        ⚠ MAJOR DEVELOPMENT (Mar 4, 2026): Going-private deal with Blue Alaska OIL TRADING
  //          TERMINATED. Blue Alaska failed to fund after court approved arrangement in Dec 2025.
  //          ROK describes it as "repudiation"; seeking legal remedies to recover C$3.0M escrow deposit.
  //          Board meeting to determine next steps — company is STANDALONE AGAIN as of March 2026.
  //        Production (at termination): ~3,100 boe/d active + 250 boe/d temporarily shut in (~3,350 total)
  //        Balance sheet: ~C$5.0M cash/working capital (excl. disputed C$3.0M escrow); ZERO DEBT
  //        Net cash (ex-escrow) ~C$5.0M × 0.73 = US$3.7M → netDebtM:-4
  //        Production mix: ~66% liquids (oil + NGLs); oilProd ~2.25K bbl/d; gas ~4.9 MMcf/d AECO
  //        OpEx ~C$22-25/boe (high for size — small producer with fixed cost burden)
  //        SK royalties ~12%; G&A + interest ~C$5-6M/yr (no interest now; pure G&A); capex C$12M/yr
  //        Shares: 219.8M outstanding (NCIB authorized up to 18.3M buybacks Jun 2025–Jun 2026)
  //        Price: C$0.22 × 0.73 = US$0.16 (was near C$0.239 deal price; dropped on termination)
  //        NAV context: TP NAV not recently disclosed but deal price implied C$52M enterprise value
  //        Key risk: Very small producer; high fixed costs; legal dispute adds uncertainty;
  //          management/board must now rebuild strategic plan; AECO gas price risk on ~27% of volume
  //        EMP Metals Corp (16.47% stake, ~18.9M shares) retained by ROK — a lithium/EV metals play
  //          that was to be spun to shareholders as part of the deal; now retained asset
  // ⟳ Q1-2026 refresh (Jul 2026): oil 2.25→2.29, gas 4.9→4.96, roy 0.12→0.16, capex 9→14.7, px 0.16→0.21, netDebt -4→-6. [Q1 2026 (period ended Mar 31 2026), MD&A filed May 28 2026; src boereport.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 22→25.0, D&A 4→10.9 (confirmed via primary financials — previously significantly understated), px 0.21→0.30, netCash 6→7.1. Q2 actual mix: 1,662 bbl/d oil + 364 boe/d NGL + 6,065 Mcf/d gas = 3,037 boe/d total (55%/12%/33% oil/NGL/gas-boe) — the NGL line was previously missing from the model entirely. [Q2 2026 (period ended Jun 30 2026), filed Aug 20 2026; src rokresources.ca]
  // ⚠ EXIT-RATE MODEL (Sep 2026, departs from this file's usual latest-quarter-actual convention, at user's direction): 3 new wells added ~400 boe/d in Aug-2026 (confirmed, boereport.com), taking run-rate to ~3,437 boe/d, and the company continues drilling with more wells expected online through year-end. Scaled the Q2 actual production mix proportionally (same 55%/12%/33% oil/NGL/gas-boe ratios) up to a 4,000 boe/d exit-2026 estimate — this is an extrapolation from the confirmed well-adds + continued-drilling commentary, NOT a company-disclosed exit-rate target (none found in the Q2 MD&A). Hedge zeroed: the sole remaining contract (200 bbl/d physical delivery @ ~$79) expires Sep 30 2026, before the Q4 period this exit-rate figure represents — company is effectively unhedged going forward. Royalty tightened to 15.2% (Q2 actual: royalties C$11.52/boe ÷ sales C$75.98/boe — both CAD, ratio is currency-independent). opCostBoe of 25.0 reconciles to the Q2 CAD netback (opex C$34.71/boe × ~0.73 CAD/USD ≈ US$25.34/boe) — left unchanged, confirmed correct rather than a stale figure.
  { ticker:"ROKRF", name:"Rok Resources",          etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:2.19, nglProd:0.48, nglRatio:0.48, gasProd:8.0, opCostBoe:25.0, royaltyRate:0.152,
    gaM:4.7, exploM:0, daM:10.9, taxRate:0.23, capex:14.7, shares:219, price:0.30, netDebtM: -7.1, hedge:{pct:0, note:"[core-financials re-score Sep 2026: nglRatio materially corrected 0.30→0.48 (Q2'26 NGL C$60.04/boe vs WTI-in-CAD ~C$117-131/boe), gaM corrected 4→4.7 (CAD $6.2-7.1M/yr converted, excl. separate SBC/business-development lines), exploM corrected 1→0 (no exploration-expense line exists — G&G capitalized not expensed). Production figures (oilProd/nglProd/gasProd) are intentionally an exit-2026 extrapolation per the note below, not stale — cross-checked against Q2'26 actuals (oil 1.66/ngl 0.36/gas 6.07) and confirmed internally consistent with the same scaling ratio. opCostBoe/daM/capex/netDebtM all independently reconfirmed via primary source, no change.] Modeled unhedged at a 4,000 boe/d exit-2026 run-rate (see comment above); Blue Alaska going-private deal remains terminated, standalone"} },

  // ── NEW CANADIAN O&G ADDITIONS ──────────────────────────────────────────────
  //    WCS heavy oil haircut applies to CDDRF (Clearwater heavy) and SPGYF (Peace River heavy)
  //    AECO discount: gasProd for AECO sellers = actual MMcf/d (gas slider set lower by user)
  //    VET: European gas at TTF (~150% of HH); gasProd inflated 25% to reflect partial TTF premium
  //    All USD; FX assumed C$1.00 = US$0.72

  // CDDRF: Headwater Exploration (HWX:TSX); Clearwater/Grand Rapids heavy oil; Peace River AB + McCully NB
  //        2026E ~28,900 boe/d: 11.8K heavy + 7.3K light = 19.1K oil + 2.0K NGL + 46.8 MMcf/d AECO gas
  //        ⚠ Clearwater/Grand Rapids heavy sells ~WCS; oilProd = (11.8×0.80 + 7.3×1.0) = 16.7 Mbbls/d
  //        OpEx+transport $13.95/boe; royalty 18.3%; G&A+interest net ~$1.30/boe = ~$10M USD
  //        Capex $185M CAD / 1.39 = $133M USD; 238M shares; net cash ~C$125M → netDebt -$90M USD
  // ⟳ Q1-2026 refresh (Jul 2026): oil 16.7→18.5, ngl 2→0.1, gas 46.8→7.1, roy 0.183→0.202, capex 133→180, px 8.8→9.32, netDebt -90→-2. [Q1 2026 (period ended Mar 31, 2026), reported Apr 30, 2026 — dividend ; src headwaterexp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): netDebt -9→-6.5, px 9.32→10.50. Production/capex/opex/royalty/G&A all confirmed within threshold. D&A could not be independently verified this pass (PDF extraction failed) — left unchanged. [Q2 2026 (period ended Jun 30 2026), reported Jul 23 2026; src headwaterexp.com]
  { ticker:"CDDRF", name:"Headwater Exploration",    etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:23.0, nglProd:0.15, nglRatio:0.81, gasProd:8.2, opCostBoe:10.32, royaltyRate:0.202,
    gaM:9.58, exploM:5, daM:84.5, taxRate:0.23, capex:213.6, shares:238, price:10.50, netDebtM: -7.3, hedge:{pct:0, note:"[adversarial re-audit Sep 2026: currency-mixing bug FIXED (was flagged but not applied) — app.js has NO FX conversion anywhere (confirmed by reading its oil_producer revenue/cost formulas: revenue uses raw USD WTI pricing, costs are consumed as raw numbers×1e6 with no currency field), so CAD-native cost fields silently overstate USD costs by ~39%. Converted opCostBoe/gaM/daM/capex/netDebtM ×0.72: 14.33→10.32, 13.3→9.58, 117.3→84.5, 297→213.6, -10.2→-7.3. This matches the same bug class already fixed elsewhere in this file (e.g. BTE/CNQ/NXE all get this conversion) — CDDRF/SPGYF were the two records where it was identified but left as a flag instead of applied.] [core-financials re-score Sep 2026: nglRatio materially corrected 0.30→0.81 (Q2'26 realized NGL price ~$104/bbl CAD vs WTI-benchmark ~$128.27/bbl CAD — condensate/pentane-heavy stream realizes close to crude, not a discounted propane/butane mix), gaM materially corrected 10→13.3, daM materially corrected 91→117.3, capex materially corrected 180→297 (accelerating Marten Hills West/Grand Rapids buildout + new Greater Pelican/Seal exploration), netDebtM -6.5→-10.2 (Q2'26 net cash confirmed larger). opCostBoe kept near-prior at 14.33 (production $8.27/boe + transport $6.06/boe bundled) rather than the isolated production-only figure of $8.27 — flagging the definitional ambiguity rather than guessing which convention the model intends. price:10.50 already matches the current USD OTC quote; CAD TSX home price is C$14.48 — currency-mixing flag noted, not changed, since capex/gaM/daM/netDebtM are all CAD-native per the company's own reporting.] Q2'26: net cash C$9-10M; record 24.6k boe/d; FY guide 25k; CapEx development C$250M; McCully gas seasonal hedge mostly expired, Clearwater/Grand Rapids heavy oil essentially unhedged (prior pct:5 was a no-op anyway — no oilPct/gasPct set — corrected to 0 to match the note's own 'essentially unhedged' language)"} },

  // SPGYF: Whitecap Resources (WCP:TSX); Montney/Duvernay/conventional; Veren merger closed May 2025
  //        2025E avg ~297K boe/d (63% liquids): Montney/Duvernay condensate + SK/AB light + Peace River heavy
  //        ⚠ Mixed: heavy oil ~30% at WCS (×0.80), light/condensate ~70% (×1.0); blended haircut → oilProd: 117
  //        ⚠ NGL ~65K bbl/d Montney/Duvernay condensate (nglRatio 0.85 condensate-heavy)
  //        ⚠ Gas 660 MMcf/d actual AECO; gasProd = actual (adjust gas slider for AECO)
  //        OpEx+transport ~$14/boe; royalty blended ~13%; G&A $100M + finance $125M = $225M USD
  //        Capex $2.6B CAD / 1.39 = $1.87B USD; 1,241M shares; net debt ~$3.5B CAD = $2.52B USD
  // ⟳ Q1-2026 refresh (Jul 2026): oil 117→183, ngl 65→39, gas 462→888, roy 0.13→0.12, capex 1872→1476, sh 1241→1214, px 8.8→11.8, netDebt 2520→2340, nglRatio 0.85→0.35. [Q1 2026 (period ended Mar 31 2026), reported Apr 29 2026 — latest avai; src boereport.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 14→11.2, roy 0.12→0.133, G&A 225→108, D&A 700→1593 (reflects full post-Veren merger scale), px 11.8→13.35 (TSX-converted; OTC quote appears stale). Hedge book confirmed a layered swap+collar ladder across oil (WTI+basis) and gas (AECO+NYMEX+basis) — blended into single band. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src wcap.ca]
  { ticker:"SPGYF", name:"Whitecap Resources",        etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:200.7, nglProd:38.4, nglRatio:0.25, gasProd:898.9, opCostBoe:11.88, royaltyRate:0.133,
    gaM:107.1, exploM:28.0, daM:1583.1, taxRate:0.243, capex:1512, shares:1215.7, price:13.35, netDebtM:1812.1, hedge:{pct:32, oilPct:32, oilFloor:64.35, oilCeil:68.6, gasPct:28, gasFloor:2.2, gasCeil:2.5, note:"[adversarial re-audit Sep 2026: currency-mixing bug FIXED (was flagged but not applied) — same fix as CDDRF (see that record for the app.js-formula reasoning: no FX conversion exists anywhere in the engine, so CAD-native cost fields overstate USD costs by ~39%). Converted gaM/daM/capex/netDebtM ×0.72: 148.8→107.1, 2198.8→1583.1, netDebtM 2516.8→1812.1; capex also corrected to 2100(CAD)×0.72=1512 — management's own words say 'high end of our $2.0-2.1B budget range,' and the prior note's 'reconciled to guidance midpoint' claim was itself arithmetically wrong (midpoint of 2.0-2.1 is 2.05, not 2.15). opCostBoe:11.88 left unconverted — it's a directly-disclosed $/boe figure, not independently derived from a larger CAD dollar amount, so the same ambiguity doesn't clearly apply; flagging as low-confidence rather than converting blind.] [core-financials re-score Sep 2026: nglRatio materially corrected 0.35→0.25, gaM materially corrected 108→148.8 (post-Veren merger combined-entity scale), exploM materially corrected 10→28 (explicitly broken out on income statement, ~3x prior), daM materially corrected 1593→2198.8, capex corrected 1476→2150 (was internally inconsistent with this record's own note already citing C$2.0-2.1B guidance; now reconciled to guidance midpoint), netDebtM 1820→2516.8 (independently verified via full balance-sheet reconciliation matching MD&A Note 5(f)(i)), taxRate 0.23→0.243, oilProd/nglProd/gasProd minor precision refinements. price:13.35 already matches current USD OTC quote (~13.18); CAD TSX home price is C$18.25 — currency-mixing flag noted (per-boe/per-unit metrics were already accurate; every absolute-dollar line is CAD-native per company reporting, so mixing a USD price against CAD financials will distort market-cap-based ratios ~1.38x).] Q2'26: net debt C$2.52B; prod 389k boe/d; FY guide 385k; CapEx C$2.0-2.1B (high end). oilPct 32% confirmed ('33% of net crude oil volumes hedged' per Q2'26 call); oilFloor/ceil confirmed close but are SILENT CAD conversions (native H2'26 blend ≈CA$88.8-94.7, i.e. CA$94.05 swap 47,000bbl/d + CA$73.44-96.48 collar 16,000bbl/d) — flag not fix. Gas materially overstated 2.84/3.26→corrected to ~2.2/2.5: real book is 3 programs — direct AECO swaps/collars (CA$/GJ) + direct NYMEX swaps/collars (US$/MMBtu, $3.70-4.19) + a 105,000 MMBtu/d NYMEX-AECO basis swap at FIXED -$1.46/MMBtu that nets the NYMEX leg back to AECO-equivalent economics. The old band blended converted-AECO with raw un-netted NYMEX prices, omitting the basis swap entirely — properly netted, true AECO-equivalent range is ~$2.15-2.54, well below old 2.84/3.26 (real economics are WORSE than previously modeled). [Whitecap Q2 2026 MD&A]"} },


  // PEYUF: Peyto Exploration (PEY:TSX); Deep Basin AB gas + condensate/NGL; legendary low-cost operator
  //        2026E ~130-135K boe/d: ~685 MMcf/d gas + ~16K NGL + ~3K condensate
  //        ⚠ Sells at AECO (~$0.75/Mcf below Henry Hub); adjust gas slider down for realized price
  //        opCostBoe $8/boe (opex $3.50 + transport $4.50 — best-in-class Deep Basin cost structure)
  //        royalty ~14% (Deep Basin gas variable); G&A $12M + finance $50M = $62M USD
  //        Capex $700M CAD / 1.39 = $504M USD; 200M shares; net debt ~$1.4B CAD = $1.0B USD
  // ⟳ Q1-2026 refresh (Jul 2026): capex 504→342, sh 200→205, px 19.9→18.07, netDebt 1008→784. [Q1 2026 (period ended Mar 31 2026), reported May 12 2026; src peyto.com]
  // ⟳ Q2-2026 refresh (Sep 2026): ngl 18→19, roy 0.14→0.071 (AB's price-sensitive formula running low at current AECO), D&A 185→294, px 18.07→17.71. Reconciled gaM:62 as G&A+interest bundled (matches original design comment "G&A $12M + finance $50M = $62M") — net debt is flat so left unchanged rather than applying the standalone G&A-only figure. Hedge book repriced materially higher on oil (now WTI swaps ~$92.6, up from $65.29) and lower on gas (~$2.91, down from $3.60), no longer single flat strikes. [Q2 2026 (period ended Jun 30 2026), reported Aug 11 2026; src peyto.com]
  { ticker:"PEYUF", name:"Peyto Exploration",         etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:3, nglProd:16, nglRatio:0.35, gasProd:758, opCostBoe:3.49, royaltyRate:0.071,
    gaM:62, exploM:10, daM:295, taxRate:0.24, capex:342, shares:205, price:17.91, netDebtM: 735, hedge:{pct:60, oilPct:40, oilFloor:92.57, oilCeil:92.57, gasPct:62, gasFloor:2.80, gasCeil:2.80, note:"[adversarial re-audit Sep 2026: STRUCTURAL TENSION RESOLVED with hard evidence — Peyto's own Q2'26 interim financial statements (Note 10, Revenue) disclose only two product-revenue lines, 'Natural gas sales' and 'Natural gas liquids sales,' no separate oil/condensate line, and the disclosed total (145,320 boe/d) reconciles exactly to gas 758.165 MMcf/d÷6 + NGL 18,959 bbl/d with zero remainder — proving oilProd:3 is NOT incremental production, it's a carve-out of the WTI-CAD-hedged condensate portion already inside the ~19 NGL total. Fix: netted nglProd 19→16 (=19−3) rather than zeroing oilProd, which is needed to keep the hedge object's oilFloor/oilCeil/oilPct tracking the real 'Crude Oil – WTI CAD' derivative book (Note 11 confirms 6,100bbl/d@CAD$93.33 Q3'26+5,300@CAD$91.70 Q4'26, exactly matching this record's existing hedge fields). opCostBoe materially corrected 8→3.49 — income statement gives Operating $39,841K CAD+Transportation $23,620K CAD=$63,461K CAD/qtr ÷(871.9 MMcfe/d×91days)=$4.83/boe CAD≈$3.49/boe USD at 1.383 FX; confirms a prior pass's own flagged-but-unapplied ~$3-4/boe estimate was right. daM materially corrected 353→295 — H1 D&A $203,977K CAD÷2×2=$407.95M CAD annualized≈$295M USD; the 353 figure had no clean sourcing. netDebtM currency-basis reverted 1016→735 — 1016 is the raw CAD net-debt figure ($1,015.92M CAD) fed directly against fields (capex:342, daM now 295) that are USD-converted, breaking internal consistency; 735 (=1016/1.383) restores the USD-consistent basis matching capex's own established conversion.] Q2'26: prod 145k boe/d (gas 758, ngl 19); capital $450-500M CAD unchanged. IMPORTANT: Peyto has ZERO crude oil production (87% gas/13% NGL, no oil line item) — the 'oil' field here is actually condensate/NGL swaps Peyto itself calls 'WTI CAD': 6,100 bbl/d@CAD$93.33(Q3'26)+5,300@CAD$91.70(Q4'26), volume-weighted CAD$92.57, confirmed exact but NATIVE CAD (not converted to USD) fed directly against this model's USD oilPx slider — a real calc mismatch, flagged not fixed. oilPct 40% is an undisclosed estimate (28-32% of NGLs or 55-64% of condensate alone, depending on base). Gas is a multi-year ladder across AECO 7A(CAD/GJ)+AECO 5A(CAD/GJ)+NYMEX HH(USD/MMBtu) 2026-2028 plus an embedded TTF derivative from 2029; using only AECO 7A (CAD$2.80/GJ, native, vs old 2.91) ignores the USD HH leg entirely. [Peyto Q2 2026 MD&A, dated 2026-08-11]"} },

  // KELTF: Kelt Exploration (KEL:TSX); Montney AB/BC gas-condensate growth story
  //        2026E ~50-52K boe/d (38% liquids, 62% gas): ~12K oil + 7K NGL + 189 MMcf/d AECO gas
  //        No WCS haircut — Wembley/Pipestone Montney condensate near WTI parity
  //        AFFO = Capex at current prices; meaningful FCF at $75 WTI / $3+ AECO
  //        OpEx+transport ~$9/boe (Albright plant online late 2025); royalty ~12%
  //        Capex $355M CAD / 1.39 = $255M USD; 185M shares; net debt ~$170M CAD = $122M USD
  // ⟳ Q1-2026 refresh (Jul 2026): oil 12→13, gas 189→130, capex 255→270, sh 185→200.6, px 6.12→7.27, netDebt 122→155. [Q1 2026 (period ended Mar 31 2026), reported May 7 2026; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): oil 12.6→11.8, opex 9→10.18, roy 0.12→0.132, G&A 25→16.9, D&A 140→176, sh 200.6→206, px 7.27→7.80. Hedge book restructured from ~1% to a real multi-commodity program (~20%): oil swaps ~25% @~$64.26, gas collar ~12% floor $2.13/ceiling $5.50. [Q2 2026 (period ended Jun 30 2026), reported Aug 6 2026; src keltexploration.com]
  { ticker:"KELTF", name:"Kelt Exploration",          etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:11.8, nglProd:7.5, nglRatio:0.40, gasProd:185, opCostBoe:10.18, royaltyRate:0.132,
    gaM:16.9, exploM:20, daM:176, taxRate:0.23, capex:275, shares:206, price:7.80, netDebtM: 175, hedge:{pct:20, oilPct:30, oilFloor:90.09, oilCeil:90.09, gasPct:12, gasFloor:2.80, gasCeil:5.50, note:"Q2'26: net debt C$242M (~US$175); FY 50-52k boe/d unchanged; YE net debt C$153M target. Oil: old 64.26 was in fact a silently-converted USD figure (raw book is CAD$90.09/bbl swap: 500bbl/d@$87.65+2,000@$93.08+500@$85.00+500@$85.65, all CAD WTI); switched to native CAD per this file's convention elsewhere, oilPct corrected 25→30 (3,500 bbl/d vs 11,812 bbl/d Q2 production). Gas: this is NOT a real collar — it's two unrelated instruments on different underlyings/currencies being forced into one floor/ceil pair: an AECO 7A PUT, 21,000 GJ/d @ CAD$2.80/GJ (floor, corrected from wrong 2.13), and a separate NYMEX HH CALL, 20,000 MMBtu/d @ USD$5.50/MMBtu (ceiling, confirmed correct) — genuinely cross-currency/cross-hub, do not read as one collar. [Kelt Q2 2026 Report, keltexploration.com]"} },

  // VET: Vermilion Energy (TSX+NYSE: VET); international multi-country O&G; Netherlands/Germany/France/Canada/US/Australia
  //     ~84K boe/d; ~42% liquids (35K oil/condensate), ~58% gas (~290 MMcf/d actual)
  //     ⚠ European gas (~50% of gas) at TTF (~150% of HH); gasProd inflated to 363 (290×1.25) to reflect partial TTF premium
  //     Royalty ~17% blended (varies by country); OpEx+transport ~$18/boe (international structure)
  //     G&A $100M + finance on ~$1.2B debt $72M + other $28M = $200M USD
  //     taxRate 0.28 — multi-country taxes (France, Germany, Australia add rate)
  //     Capex $600M USD; 168M shares; net debt ~$1.2B USD
  // ⟳ Q1-2026 refresh (Jul 2026): oil 35→24, ngl 0→12, gas 363→630, opex 18→11, roy 0.17→0.06, G&A 200→134, D&A 380→473, capex 600→443, sh 168→153, px 9→11.03, netDebt 1200→931. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src prnewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): gas 630→536, roy 0.06→0.08, G&A 134→92, D&A 473→663, capex 443→615 (confirmed FY guide $600-630M — prior 443 was stale, never matched guidance even pre-Q2), px 11.03→13.18. Hedge book is actually multi-currency three-way collars (WTI/Brent oil; TTF-EUR/HenryHub-USD/AECO-CAD gas) — blended into single USD bands using Henry Hub as the gas reference. [Q2 2026 (period ended Jun 30 2026), reported Jul 29 2026; src sec.gov 6-K]
  { ticker:"VET",   name:"Vermilion Energy",         etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:24, nglProd:12, nglRatio:0.22, gasProd:536, opCostBoe:10.79, royaltyRate:0.08,
    gaM:92, exploM:1, daM:663, taxRate:0.37, capex:615, shares:153, price:13.18, netDebtM:1224, hedge:{pct:54, oilPct:54, oilFloor:63.27, oilCeil:72.7, gasPct:50, gasFloor:3.50, gasCeil:4.49, note:"Q2'26: net debt $1.22B (1.3x); FY guide 121-123k boe/d; CapEx $600-630M guide unchanged. oilPct 54% confirmed exact (company states '54% of crude oil production hedged' for rest of 2026). Oil ceiling nudged 74.3→72.7 (blended Q3/Q4'26 WTI+Brent bought-put/sold-call/swap legs; ignores deferred option premiums of $4.84/bbl WTI, $8.49/bbl Brent baked into the structures). Gas $3.50/$4.49 is confirmed EXACT but ONLY for the NYMEX Henry Hub leg (24,000 mcf/d) — this badly understates the true blend, since AECO (~150,000+ mcf/d, CAD, priced $2.4-3.2) and TTF (tens of thousands mcf/d, EUR, priced $7-17) dominate by volume and diverge sharply in both directions. SEVERE structural fit issue — book spans WTI(USD)/Brent(USD)/AECO(CAD)/HH(USD)/TTF(EUR), swaps+collars+3-ways+sold options, plus separate equity swaps/FX collars/cross-currency IRS not captured at all. [Vermilion Q2 2026 MD&A, Supplemental Table 2, filed 2026-07-29]"} },

// HMENF: Hemisphere Energy (HME:TSXV); Atlee Buffalo/Jenner Mannville heavy oil SE Alberta + Marsden SK pilot
  //        2026E ~3,900 boe/d (99% heavy oil via polymer flood EOR) — ultra-low decline
  //        ⚠ WCS heavy oil; oilProd = 3,900 × 0.80 (WCS haircut) ÷ 1000 = 3.12 Mbbls/d
  //        opCostBoe adjusted up to $14 (actual $11/boe × 3900/3120 to compensate for WCS boepd reduction)
  //        royalty 17% (Mannville AB); G&A $3.50/boe ~$5M USD; debt-free → gaM minimal
  //        AFF $40M CAD at $60 WTI; FFF $28M CAD; capex $12M CAD / 1.39 = $9M USD
  //        ~93M shares; net cash >$5M USD (debt-free + working capital); Don Simmons CEO
  // ⟳ Q1-2026 refresh (Jul 2026): opex 14→15, sh 93→94, px 1.83→1.89, netDebt -5→-10. [Q1 2026 (period ended Mar 31 2026), reported May 13 2026 — "Declares Q; src newsfilecorp.com]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 15→10.3 (currency-basis correction — prior value conflated CAD with USD), roy 0.17→0.19, px 1.89→1.64, net cash 20→14.0. Confirmed still fully unhedged. capex kept on established CAD-as-reported basis (matches C$12M guidance exactly). D&A not disclosed this release, kept as-is. [Q2 2026 (period ended Jun 30 2026), reported Aug 20 2026; src hemisphereenergy.ca]
  { ticker:"HMENF", name:"Hemisphere Energy",        etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:3.53, gasProd:0.275, opCostBoe:14.35, royaltyRate:0.19,
    gaM:6.4, exploM:0, daM:7, taxRate:0.23, capex:12, shares:94, price:1.83, netDebtM: -19.5, hedge:{pct:0, note:"[core-financials re-score Sep 2026: opCostBoe materially corrected 10.3→14.35, gaM 5→6.4, price materially corrected 1.64→1.83, netDebtM -14→-19.5 (more net cash than modeled, no bank debt confirmed).] Q2'26: no bank debt, WC $19.5M CAD (net cash); prod 3,576 boe/d (99% heavy); FY ~3,900; explicitly confirmed unhedged; small residual legacy hedge losses rolling off, not new hedges"} },

  // ═══════════════════════════════════════════════════════════════════════════════
  // US SUPER MAJORS
  // ═══════════════════════════════════════════════════════════════════════════════

  // CVX: Chevron Corporation (NYSE: CVX)
  //      2026E: 3,980-4,100 MBOED (mid ~4,040); includes full-year Hess/Guyana contribution
  //      Production mix: ~55% liquids (2,220 MBbl/d oil+NGL), ~45% gas (~10,920 MMcf/d)
  //      Permian: >1,000 MBOED; Guyana Stabroek (30% WI via Hess): ~200-220 MBOED net
  //      2026 capex: $18.0-19.0B organic; upstream ~$17B; US ~$10.5B (Permian ~$6B)
  //      fixedRevM: downstream/chemicals net contribution; fixedCostM: downstream ops
  //      royaltyRate 5%: low global blended (much PSC international, TCO Kazakhstan, Guyana)
  //      2025: $27B returned to shareholders (record); $20B adj. FCF; net debt/CFFO ~1.0x
  //      Cost reductions: $1.5B structural achieved in 2025; targeting $3-4B by end 2026
  //      Key risks: Guyana arbitration with ExxonMobil/Hess pre-emption; Venezuela exposure; Tcto integration
  // ⟳ Q1-2026 refresh (Jul 2026): oil 2220→2435, gas 10920→8541, sh 1995→1977, px 150→191.07, netDebt 15000→40100. [Q1 2026 (period ended Mar 31 2026), reported May 1 2026. Q2 2026 not y; src chevroncorp.gcs-web.com]
  // ⟳ Q2-2026 refresh (Sep 2026): oil 2435→2585, D&A 10000→23780 (Hess purchase-price step-up + higher production base — a genuine ongoing change, not one-time). ⚠ SG&A jumped +233% to ~$5B annualized (Hess/Guyana integration overhead) but NOT applied — same double-count risk as XOM: downstream segment earnings this quarter ($4.87B) were unusually high on a one-time divestiture gain and don't cleanly separate from the modeled fixedRevM/fixedCostM downstream contribution; gaM left unchanged pending manual reconciliation. [Q2 2026 (period ended Jun 30 2026), reported Jul 31 2026; src sec.gov 10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): FY2025 10-K confirms CVX's "net proved
  //   reserves exclude royalties and interests owned by others" -- per SEC Item 1204, confirming the
  //   double-count. Replaced with the directly-measured production-tax rate: royaltyRate 0.05→0.056
  //   (= FY2025 10-K Table III US column, "taxes other than income" $1,452M ÷ total revenue from net
  //   production $26,085M). ⚠ US-only calc — ~49% of CVX's modeled volumes are international PSC/
  //   government-take (unaddressed by a single field, same as XOM); existing Hess/international
  //   reconciliation issues remain separately unresolved. [src sec.gov 10-K, FY2025]
  // ✓ fixedRevM/fixedCostM sourcing audit (Sep 2026, 3rd pass): net downstream contribution was
  //   understated at $1,000M (3000-2000). Confirmed the existing flag that Q2'26 downstream earnings
  //   ($4,868M) are distorted -- Chevron's own release cites a real asset-sale gain plus a large
  //   favorable inventory-timing reversal (Q1'26 alone was a $817M downstream LOSS on ~$3B of unfavorable
  //   timing effects). Neither single quarter is representative; anchored instead to FY2025's full-cycle
  //   actual net downstream earnings of $3,022M (FY2024 was $1,727M) as the more stable base. fixedCostM
  //   2000→0 (fixedRevM held at 3000, net = $3,000M ≈ FY2025 actual). ⚠ UNRESOLVED, not fixed: Chevron's
  //   segment "earnings" are net-income-basis (after downstream's own SG&A/D&A/tax), while this net figure
  //   flows through the model's own consolidated gaM:1500/daM:23780 and taxRate:0.30 a second time --
  //   real risk of double-subtracting G&A/D&A and double-taxing this contribution, not quantifiable
  //   without Chevron's segment-level SG&A/D&A/tax breakout (not publicly disclosed). [src Chevron Q2 2026
  //   results; FY2025/FY2024 downstream earnings]
  { ticker:"CVX",   name:"Chevron",                  etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:2585, gasProd:8910, opCostBoe:10, royaltyRate:0.056,
    fixedRevM:3000, fixedCostM:0,
    gaM:1500, exploM:1024, daM:24328, taxRate:0.268, capex:18000, shares:1962, price:212.51, netDebtM:28600, hedge:{pct:0, note:"[core-financials re-score Sep 2026: gasProd 8541→8910 (Q2 press release 3,520 US+5,390 Intl MMCFD), exploM 400→1024 (Q2 exploration expense $256M×4), daM 23780→24328, taxRate 0.30→0.268 (Q2 effective rate 26.8%), capex 18500→18000, shares 1977→1962, price 191.07→212.51] Q2'26: net debt ~$28.5B; worldwide prod 4.07 MMBOED (+20% YoY); organic CapEx lower-end $18-19B unchanged; confirmed unhedged — commodity derivatives used only for physical shipment/trading risk, not production hedging"} },

  // COP: ConocoPhillips (NYSE: COP)
  //      World's largest independent E&P by production and proved reserves
  //      2026E: 2,230-2,260 MBOED (flat to +2% underlying; Marathon Oil integration complete)
  //      Production mix: ~54% liquids (1,210 MBbl/d oil+NGL), ~46% gas (6,200 MMcf/d)
  //      Lower 48: ~1,490 MBOED (Permian 840 + Eagle Ford 300 + Bakken 150 + other)
  //      2026 capex: ~$12.0B (down $500M from 2025; excludes Willow $1.5B + LNG ~$1.5B equity)
  //      Adj. operating costs: $10.2B guidance (down $400M from 2025)
  //      Capital returns: targeting 45% of CFO; $0.84/sh quarterly dividend (8% raise in 2025)
  //      Long-cycle projects: Willow (Alaska, 180K boe/d at peak, first oil 2029); LNG (NFE+NFS+PALNG)
  //      Marathon Oil synergies: >$1B run-rate captured; +$1B one-time benefits 2025
  //      Balance sheet: $7.4B cash + $1.1B liquid investments; net debt ~$8B; investment grade
  //      royaltyRate 8%: global blended (Lower 48 ~15-18%; international PSCs lower)
  // ⟳ Q1-2026 refresh (Jul 2026): oil 1210→1644, gas 6200→3988, capex 12000→12250, sh 1258→1218, px 107→116.57, netDebt 8000→16964. [Q1 2026 (period ended Mar 31 2026), reported Apr 30 2026; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): opex 9→11.88, D&A 7000→11900 (reflects post-Marathon Oil integrated asset base — prior figure was pre-merger stale), px 116.57→136.19. Capex/net debt/production confirmed within threshold. [Q2 2026 (period ended Jun 30 2026), reported Aug 6 2026; src sec.gov 8-K/10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, COP's disclosed production
  //   is net-of-royalty; the header comment above documented royaltyRate:0.08 as pure "global blended
  //   (Lower 48 ~15-18%; international PSCs lower)" royalty -- confirming the double-count. Replaced with
  //   the directly-measured production-tax rate: royaltyRate 0.08→0.06 (Q2'26 10-Q Lower 48 segment:
  //   "taxes other than income taxes" $513M ÷ (1,479 MBOED × 91 days) = $3.81/boe over avg realized price
  //   $62.33/boe = 6.1%; consolidated total $793M/2,248 MBOED gives a consistent 6.2%). ⚠ Blends L48 with
  //   smaller Alaska/Canada/EMENA/AP segments; net-of-royalty language not independently re-confirmed for
  //   COP specifically this pass (relying on general Item 1204 applicability). [src sec.gov 10-Q, Q2 2026
  //   period ended Jun 30 2026]
  { ticker:"COP",   name:"ConocoPhillips",           etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:1100, gasProd:3750, opCostBoe:11.88, royaltyRate:0.06,
    gaM:762, exploM:368, daM:11778, taxRate:0.353, capex:12250, shares:1201, price:136.19, netDebtM:15600, hedge:{pct:0, note:"[core-financials re-score Sep 2026: gaM 800→762, exploM 400→368, daM 11900→11778 (6mo actuals ×2), taxRate 0.26→0.353 (Q2 & 6mo effective rate 35.3%), shares 1218→1201. ⚠ oilProd/gasProd flagged not fixed — total company production (2,248 MBOED) doesn't cleanly reconcile with the prior oilProd+gasProd split, suggests one or both understate actual; needs a dedicated oil/gas-mix source, not just extrapolation] Q2'26: net debt $15.6B; prod 2,248 MBOED (Permian record >900); capex guidance unchanged $12.0-12.5B; fully unhedged on commodity/production; $3.0B distributions (incl. $2.0B buybacks doubled QoQ)"} },

  // DVN: Devon Energy (NYSE: DVN)
  //      ⚠ PENDING MERGER WITH COTERRA ENERGY (CTRA): all-stock; 0.70 DVN/CTRA; expected Q2 2026 close
  //      Pro forma combined: >1.6 MMBOED; $1B annual synergy target; combined EV ~$58B
  //      2026 STANDALONE guidance: 835-855 MBOED (flat production, maintenance capital mode)
  //      Oil 388 MBbl/d | NGL ~161 MBbl/d (19%) | Gas ~1,750 MMcf/d (35%)
  //      2026 capex: $3.5-3.7B (down $500M from 2025 baseline; major cost-out achievement)
  //      Business optimization: $1B annualized pre-tax FCF target; >60% achieved by Q3 2025
  //      LOE targeting continued reduction; Delaware Basin co-development Wolfcamp/BoneSpring/Avalon
  //      2025: $3.1B FCF; $485M debt retired; net debt/EBITDAX 0.9x (strongest in years)
  //      fixedRevM: Cotton Draw Midstream net contribution (~$50M/yr post CDM acquisition close)
  //      royaltyRate 22%: Delaware Basin federal + OK Anadarko blended
  // ⟳ Q1-2026 refresh (Jul 2026): oil 388→500, ngl 161→322, gas 1750→3350, opex 10→8.2, capex 3600→4900, sh 630→1153, px 34→44.1, netDebt 7600→8500. [Q1 2026 (period ended Mar 31 2026), reported May 5-6 2026; src investors.devonenergy.com]
  // ⟳ Q2-2026 refresh (Sep 2026): CONFIRMED Devon-Coterra merger CLOSED May 7 2026 (combined entity retains Devon name/DVN ticker). opex 8.2→11.27, G&A 450→700 (likely still rising toward full-quarter run-rate), D&A 3500→5664, px 44.1→48.60. Hedge book restructured into three-way collars (not simple collars) — blended to single bands: oil ~41% coverage, gas ~42%. [Q2 2026 (period ended Jun 30 2026), reported Aug 4-5 2026; src investors.devonenergy.com / SEC 10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, DVN's disclosed production
  //   is net-of-royalty; the header comment above documented royaltyRate:0.22 as pure "Delaware Basin
  //   federal + OK Anadarko blended" royalty -- confirming the double-count. Replaced with the
  //   directly-disclosed tax rate: royaltyRate 0.22→0.074 (Q2'26 10-Q states explicitly "Production
  //   taxes 7.0% [of] oil, gas and NGL sales"; property taxes add $19M/$5,106M = 0.37% more → combined
  //   7.37%). Cleanest, most directly-disclosed % figure of the file's US majors batch. [src sec.gov
  //   10-Q, Q2 2026 period ended Jun 30 2026]
  // ✓ fixedRevM/fixedCostM sourcing audit (Sep 2026, 3rd pass): fixedRevM:200/fixedCostM:120 had NO
  //   traceable source -- doesn't match the header comment's own "$50M/yr post CDM acquisition close"
  //   figure under any gross or net reading, and neither field was ever touched by the Q1 or Q2-2026
  //   refresh comments (an un-reconciled placeholder from initial record creation). Devon completed 100%
  //   buyout of Cotton Draw Midstream (Aug 1 2025, $260M for the remaining NCI); Devon's own disclosure
  //   states this delivers "approximately $50 million in annual distribution savings" -- the only
  //   traceable, Devon-sourced dollar figure. Rebased to it: fixedRevM 200→50, fixedCostM 120→0 (treating
  //   the figure as already-net, since Devon doesn't break out CDM as a discrete segment). Also reduces
  //   the risk that CDM's own G&A/capex/D&A -- now fully consolidated -- was being double-counted against
  //   the company-wide gaM/capex/daM fields. [src Devon CDM buyout disclosure; Q2 2026 10-Q]
  { ticker:"DVN",   name:"Devon Energy",             etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:500, nglProd:322.5, nglRatio:0.35, gasProd:3350, opCostBoe:5.10, royaltyRate:0.074,
    fixedRevM:50, fixedCostM:0,
    gaM:700, exploM:50, daM:5664, taxRate:0.22, capex:4900, shares:1153, price:48.85, netDebtM:10438, hedge:{pct:32, oilPct:41, oilFloor:58.42, oilCeil:72.36, gasPct:42, gasFloor:3.44, gasCeil:5.17, note:"[core-financials re-score Sep 2026: opCostBoe MAJOR correction 11.27→5.10 — post-merger combined LOE guidance is $5.00-5.20/boe, far below pre-merger Devon-standalone Permian-heavy cost structure; Coterra's low-cost Marcellus/Anadarko gas assets dilute unit LOE sharply. taxRate 0.23→0.22, price 48.60→48.85, netDebtM 10400→10438. gaM/exploM/daM flagged unresolved — only H1'26 blended figures available (4mo standalone+2mo combined), annualizing would understate true combined run-rate; kept as-is pending Q3'26 10-Q (first full combined-entity quarter).] Q2'26: net debt ~$10.4B; Coterra merger closed May 7 2026; oil 503 Mbbl/d; FY oil ~500; CapEx ~$4.9B unchanged. CONFIRMED EXACT post-merger — Q3-Q4'26 strip: oil swaps 10,000bbl/d@$66.13 + collars 84,500bbl/d $56.25-73.11 + 3-way collars 113,000bbl/d sub-floor $49.36/floor $59.36/ceil $72.36, volume-weighted = $58.42/$72.36 exact; gas swaps 247,500 MMBtu/d@$3.80 + collars 1,130,000 MMBtu/d $3.36-5.47, volume-weighted = $3.44/$5.17 exact. oilPct/gasPct (41%/42%) not independently re-verified this pass (only Q1'26 language of ~30%/~35% found); worth a quick recheck but price data is solid. [10-Q Q2'26]"} },

// ═══════════════════════════════════════════════════════════════════════════════
  // US MID-CAP O&G
  // ═══════════════════════════════════════════════════════════════════════════════

  // SM: SM Energy (NYSE: SM) — post-Civitas merger (closed Jan 30, 2026)
  //     SM acquired CIVI in all-stock deal (1.45 SM/CIVI); combined EV ~$12.8B; SM is surviving entity
  //     Combined portfolio: Permian (Midland+Delaware) + DJ Basin (Colorado) + Uinta (Utah)
  //     2026E: 146-153 MMBoe (mid ~409 MBoe/d); 54% oil (221 MBO/d); 11 rigs, 4.5 crews
  //     Reflects 11 months of CIVI contribution + planned South Texas divestiture ($950M, 2Q26 expected)
  //     NGL mix: ~25% of total → ~103 MBbl/d; gas: ~21% → ~510 MMcf/d
  //     capex: $2.65-2.85B (mid $2.75B; 14% below pro forma 2025); ~45% to Permian
  //     H2 2026 run rate: 420-430 MBoe/d at 55% oil (post-South Texas sale)
  //     Synergies: $200-300M target; $185M already actioned
  //     Capital return: $0.88/yr dividend (+10%); 80% post-div FCF to debt, 20% buybacks
  //     Net debt: ~$8B combined (SM $1.8B + CIVI $2B + acquisition adjustments)
  //     royaltyRate 20%: blended DJ state + Permian federal/state + Uinta BLM
  // ⟳ Q1-2026 refresh (Jul 2026): oil 221→225, sh 250→240, px 25→29.89, netDebt 8000→7353. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src prnewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): ngl 100→51 (was overstated), gas 520→954 (was understated — combined entity is far more gas-weighted than modeled; total boe/d and hedge strikes were roughly right, but mix was miscalibrated), G&A 350→240 (synergy capture), D&A 2500→2250, px 29.89→38.04. Hedge strikes confirmed EXACT unchanged. South Texas divestiture is COMPLETE (closed Apr 30 2026, ~$900M proceeds redeemed all 2026 notes) — not merely planned. [Q2 2026 (period ended Jun 30 2026), reported Aug 5-6 2026; src prnewswire.com]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, SM's disclosed production
  //   is net-of-royalty; the header comment above documented royaltyRate:0.20 as pure "blended DJ state +
  //   Permian federal/state + Uinta BLM" royalty -- confirming the double-count. Replaced with the
  //   directly-disclosed tax rate: royaltyRate 0.20→0.068 (Q2'26 10-Q explicitly discloses "Production
  //   taxes as a percent of oil, gas, and NGL production revenue: 6.1%"; ad valorem tax $0.37/BOE adds
  //   ≈0.7% more, implied realized price ≈$53.3/boe → combined ≈6.8%). [src sec.gov 10-Q, Q2 2026 period
  //   ended Jun 30 2026]
  { ticker:"SM",    name:"SM Energy",                etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:229.8, nglProd:51, nglRatio:0.30, gasProd:953.7, opCostBoe:6.71, royaltyRate:0.068,
    gaM:316, exploM:84, daM:2377, taxRate:0.23, capex:3016, shares:237.5, price:37.73, netDebtM:6335, hedge:{pct:54, oilPct:53, oilFloor:61.01, oilCeil:64.42, gasPct:55, gasFloor:3.76, gasCeil:4.39, note:"[core-financials re-score Sep 2026: gaM materially corrected 240→316 (Q2 $79M×4), exploM materially corrected 40→84 (Q2 $21M×4), daM 2250→2377, capex 2750→3016 (Q2 $754M×4, may be front-loaded post-merger, treat as upper bound), shares 240→237.5, price 38.04→37.73, netDebtM 6250→6335] Q2'26: net debt $6.25B; prod 440 MBoe/d (oil 230); FY 418-423; CapEx $2.65-2.85B unchanged; South Texas divestiture complete, proceeds redeemed 2026 notes. Oil $61.01/$64.42 confirmed exact (Q3+Q4'26 volume-weighted swap+collar). Gas nudged 3.69/4.28→3.76/4.39 (~2-3% low vs recomputed Q3+Q4'26 NYMEX HH swap+collar blend). oilPct/gasPct (53%/55%) not independently confirmable from available text, unverified not wrong. [10-Q Q2'26]"} },

  // GPOR: Gulfport Energy Corporation (NYSE: GPOR)
  //       Natural gas-weighted E&P; Utica+Marcellus (E. Ohio) + SCOOP Woodford (C. Oklahoma)
  //       2026E: 1.030-1.055 Bcfe/d (mid ~1,042 MMcfe/d); liquids 18-21 MBbl/d (mid 19.5)
  //       Production mix: 89% gas, 7% NGL, 4% oil+condensate
  //       oilProd: 19 = lumped liquids (oil+NGL) in MBbl/d at approximate oil price equivalent
  //       gasProd: 928 MMcf/d (89% of production)
  //       2025: adjusted FCF $324.7M; net income $427.8M; $336.3M shares repurchased
  //       capex: $400-430M (mid $415M); 75% to SCOOP; 18 Utica + 6 Marcellus + 2 SCOOP wells
  //       "Pressure-managed" Utica: higher cumulative recovery, shallower decline, lower opex
  //       Cash market exposure: 30-40% Midwest, 10-15% Gulf Coast premium, 30-40% in-basin
  //       Balance sheet: leverage ~1.0x target; $1.5B buyback capacity; $650M 2029 notes only
  //       Key strengths: lean share count (heavy buybacks since bankruptcy emergence 2021);
  //                      high FCF/share; premium Utica gas windows; SCOOP optionality
  //       royaltyRate 22%: Ohio + Oklahoma state royalties
  // ⟳ Q1-2026 refresh (Jul 2026): sh 17.9→18, px 190→153.3, netDebt 700→829. [Q1 2026 (period ended Mar 31 2026), reported May 5 2026; src gulfportenergy.com]
  // ⟳ Q2-2026 refresh (Sep 2026): oil 5→4.2, gas 928→878, G&A 55→42.6, D&A 400→292, px 153.3→182.5. Hedge book now includes a substantial swap layer alongside collars (previously modeled as collars only), pushing coverage up (oil floor down to $55-72 range, gas ceiling up to $4.35) — blended to single bands, overall coverage now ~65-69% vs 53% before. [Q2 2026 (period ended Jun 30 2026), reported Aug 3-4 2026; src sec.gov 10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, GPOR's disclosed production
  //   is net-of-royalty. The header comment above explicitly labels royaltyRate:0.22 as pure "Ohio +
  //   Oklahoma state royalties" -- confirming the double-count. Replaced with the directly-measured
  //   production-tax rate: royaltyRate 0.22→0.028 (= "taxes other than income" $7,374K ÷ oil/gas/NGL
  //   revenue $261,553K, Q2'26). [src sec.gov 10-Q, Q2 2026 period ended Jun 30 2026]
  { ticker:"GPOR",  name:"Gulfport Energy",          etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:4.2, nglProd:9.86, nglRatio:0.35, gasProd:878, opCostBoe:7.7, royaltyRate:0.028,
    gaM:42.6, exploM:15, daM:292, taxRate:0.21, capex:430, shares:17.7, price:180.07, netDebtM: 921, hedge:{pct:80, oilPct:80, oilFloor:65.6, oilCeil:71.8, gasPct:68, gasFloor:3.71, gasCeil:3.90, note:"[core-financials re-score Sep 2026: added missing nglProd:9.86 (~6% of production, wasn't modeled at all), opCostBoe corrected to all-in basis 8→7.7 (LOE+tax+G&T $1.28/Mcfe), taxRate 0.24→0.21, shares 18→17.7, price 182.5→180.07, netDebtM 929→921] Q2'26: net debt ~$930M (~1.0x); FY capex ~$430M unchanged. Oil floor/ceiling $65.6/$71.8 confirmed exact (swap 2,000bbl/d @$72.19 + collar 1,250bbl/d $55.00-71.24, remaining 2026, WTI). oilPct corrected 45→80 — 3,250 bbl/d hedged vs disclosed Q2'26 oil+cond production of 4,203 bbl/d is ~77-82%, not 45% (low FCF impact, oil is only ~2.6% of GPOR's Mcfe mix). Gas 3.71/3.9/68% all confirmed exact (swap 455,000 MMBtu/d@$3.75 + collar 150,000@$3.61-4.35, HH). Real book is a 2026/2027/2028 ladder at drifting prices plus separate basis swaps (Rex/NGPL/TETCO/Transco/TGP) and NGL swaps not captured. [10-Q Q2'26, filed 2026-08-04, Note 10]"} },

  // CRK: Comstock Resources, Inc. (NYSE: CRK)
  //      Pure-play Haynesville/Bossier natural gas producer; N. Louisiana + E. Texas
  //      2026E: ~1,300+ MMcfe/d (ramping with 8 rigs in H2 2025; Legacy HV 4 rigs + Western HV ramp)
  //      Mix: ~97% gas, ~3% NGL/condensate
  //      Owns Pinnacle Gas System (midstream); gas services revenue ~$141M/Q ($564M annualized)
  //      Western Haynesville delineation: 36 MMcf/d IP rates on new wells (world-class)
  //      NextEra power hub agreement: direct datacenter supply → premium gas pricing potential
  //      BKV CCUS partnership: carbon capture at processing facilities (exclusive agreement)
  //      2025 events: Shelby Trough divestiture $430M (closed Dec 2025) → major debt reduction;
  //                   Cotton Valley sale $15.2M; dividend resumed $0.50/yr
  //      opCostBoe: $5 = ($0.80/Mcfe production cost × 6 ≈ $4.80/boe + minimal G&A)
  //      Net debt post-Shelby: ~$2.5B (down from $3.1B pre-sale)
  //      fixedRevM: Pinnacle Gas Services midstream margin contribution (~$200M annual)
  //      fixedCostM: Pinnacle operating costs (~$80M)
  //      Key risks: gas price sensitivity extreme (pure gas); leverage 2.5x at low prices;
  //                 Jerry Jones family (~60% ownership) = limited float; elevated capex vs peers
  //      royaltyRate 20%: Louisiana + Texas state royalties
  // ⟳ Q1-2026 refresh (Jul 2026): gas 1261→1325, capex 1100→1450, sh 294→291, px 20→12.93, netDebt 2500→2933. [Q1 2026 (period ended Mar 31 2026), reported May 5 2026 (10-Q/8-K), ea; src globenewswire.com]
  // ⟳ Q2-2026 refresh (Sep 2026): oil condensate 4→0.05 (down ~99% — essentially pure gas now), G&A 120→69, gas hedge 55%→63% (mgmt-cited), px 12.93→15.0 (sources disagreed $13.75-$16.02, used midpoint). ⚠ MAJOR: Pinnacle Gas Services net contribution confirmed far below model — actual net margin only ~$2M/qtr (gross rev ~$254M/yr vs. ~$252M/yr pass-through cost), not the ~$120M net previously assumed; fixedRevM/fixedCostM updated to reflect this. Pinnacle "stake sale" was a subsidiary-level recapitalization (Cactus bought out for $445M, Sixth Street affiliate took 27% for $600M) — proceeds stayed at PGS, did NOT pay down Comstock parent net debt. [Q2 2026 (period ended Jun 30 2026), reported Jul 29-30 2026; src sec.gov 10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): per SEC Item 1204, CRK's disclosed production
  //   is net-of-royalty. The header comment above explicitly labels royaltyRate:0.20 as pure "Louisiana +
  //   Texas state royalties" -- confirming the double-count. Replaced with the directly-measured
  //   production-tax rate: royaltyRate 0.20→0.025 (= "production and ad valorem taxes" $7,196K ÷ gas
  //   sales $287,745K, Q2'26; cross-checked via per-unit disclosure at 2.36%). LA horizontal-well
  //   severance suspension + TX high-cost gas exemptions plausibly explain a rate well below statutory.
  //   [src sec.gov 10-Q, Q2 2026 period ended Jun 30 2026]
  // ✓ fixedRevM/fixedCostM sourcing audit (Sep 2026, 3rd pass): CONFIRMED current and accurate. Q2'26
  //   10-Q "Gas services revenue"/"operating expense" line: Q2'26 alone $63.481M/$63.014M, annualized
  //   (×4) = $253.9M/$252.1M -- matches the modeled 254/252 almost to the dollar. Also confirms the
  //   existing comment's claim that the Jun 15 2026 Starville/Sixth Street $600M transaction was a
  //   subsidiary-level recapitalization (cash stayed inside Pinnacle Gas Services) -- no evidence of
  //   proceeds reaching Comstock parent. No change. [src Comstock Q2 2026 10-Q, SEC EDGAR]
  { ticker:"CRK",   name:"Comstock Resources",       etfs:["OIL"],  commodity:"oil", type:"oil_producer",
    oilProd:0.05, gasProd:1242.9, opCostBoe:4.2, royaltyRate:0.025,
    fixedRevM:254, fixedCostM:252,
    gaM:69, exploM:17.7, daM:670, taxRate:0.23, capex:1520, shares:293.6, price:15.59, netDebtM:3054, hedge:{pct:63, oilPct:0, oilFloor:0, oilCeil:0, gasPct:63, gasFloor:3.50, gasCeil:4.22, note:"[core-financials re-score Sep 2026: gasProd 1325→1242.9 (Q2 113.1Bcf÷91days), opCostBoe corrected to all-in basis 5→4.2 (LOE+G&T+production tax $78.68M/18.85M boe), exploM 15→17.7, daM materially corrected 700→670, capex 1450→1520 (H1 $847.7M + H2 guide $720-820M), shares 291→293.6, price 15.0→15.59, netDebtM 3089→3054 — watch for a lower figure next quarter once Pinnacle stake-sale proceeds ($600M) are applied] Q2'26: net debt ~$3.09B; prod 1.2 Bcfe/d (essentially all gas now); FY 1.25-1.40 Bcfe/d unchanged; CapEx $1.45-1.55B unchanged. Gas floor 3.51→3.50 (trivial correction); ceiling corrected 4.01→4.22 — didn't reconcile to any real combination in the 10-Q table (H2'26 swap 58.88Bcf flat $3.51 [zero upside, ~20% of book] + H2'26 collar 84.64Bcf $3.50-4.35 + 2027 collar 146.0Bcf $3.50-4.44, volume-weighted). gasPct 63% right for H2'26 but falls to ~33% for full-year 2027 (146.0Bcf collar-only vs ~438Bcf est. 2027 production) — not a flat number. Pinnacle net margin confirmed near-zero (Q2'26 ~0.7%, H1'26 ~1.8%); ownership restructured Jun 15 2026 (Cactus Midstream redeemed, Starville Evergreen/Sixth Street bought 27% Class A-2 for $600M) but stays consolidated as a VIE, doesn't move these fields. [10-Q Q2'26, filed 2026-07-30]"} },

// ═══════════════════════════════════════════════════════════════════════════════
  // US SMALL/MICRO-CAP O&G
  // ═══════════════════════════════════════════════════════════════════════════════

  // REPX: Riley Exploration Permian, Inc. (NYSE American: REPX)
  //       Small-cap Permian pure-play; Yoakum + Eddy (NM) counties
  //       2025 transformational M&A: Sold Dovetail Midstream ($123M cash + $60M contingent) in Q4 2025;
  //         Acquired Silverback Exploration II (July 2025, $142M cash) → added 5 MBoe/d + 300+ NM hz locations
  //         Net debt effect roughly neutral but Silverback adds valuable NM inventory and NGL-richer production
  //       2026 guidance (March 4, 2026 release): 35.0-37.0 MBoe/d (mid 36); oil 21.0-22.0 MBO/d (mid 21.5)
  //         Remaining ~14.5 MBoe/d = NGL + gas → gasProd ~87 MMcf/d (NGL+gas combined at boe basis)
  //       Q4 2025 LOE: $7.16/boe (improved from $9.03/boe in Q3 after Silverback integration)
  //         Total cash opex Q4: LOE $7.16 + admin $2.42 + prod taxes $2.44 = $12.02/boe → opCostBoe:12
  //       gaM = interest expense ONLY (admin already in opCostBoe); debt trail:
  //         YE2024 $269M → +$142M Silverback (Jul) → Q3 $375M → -$120M Dovetail proceeds (Q4) → YE2025 ~$255M
  //         Interest: ~$150M senior notes @~8.75% + ~$105M credit @~8.5% = ~$22M/yr → gaM:22
  //       FY2025: $213M operating CF; record $81M Total FCF; $161M net income ($7.59/diluted share)
  //       Year-end 2025 leverage 1.0x; liquidity ~$165M
  //       Dividend: $1.60/yr ($0.40/qtr); ~$100M buyback authorized; shares ~21.1M diluted
  //         (retired 250K shares via small Texas non-core asset sale in Q4 2025)
  //       Insider ownership: ~24% (Riley family); power generation + NM gas midstream = FCF optionality
  //       royaltyRate:0.20 = Permian landowner royalties (TX + NM); production taxes in opCostBoe
  // ⟳ Q1-2026 refresh (Jul 2026): oil 21.5→22.5, gas 87→96, opex 12→13, G&A 22→24, capex 200→210, sh 21.1→20.9, px 27.5→36.17, netDebt 255→231. [Q1 2026 (period ended Mar 31 2026), reported May 6 2026; src stocktitan.net]
  // ⟳ Q2-2026 refresh (Sep 2026): G&A(interest) 24→28, D&A 50→99 (asset base roughly doubled post-Silverback), px 36.17→39.43, netDebt 273→252 (old figure was gross debt mislabeled as net). Oil guide held at 22.5-23.5 (2H ramp expected; Q2 actual softer at 21.2). ⚠ gasProd:96 doesn't cleanly map to disclosed units (35.6 MMcf/d raw gas + 7.1 Mbbl/d NGL) — left unchanged pending unit reconciliation. Hedge book is now a layered swap+collar ladder through 2028, blended to single bands. [Q2 2026 (period ended Jun 30 2026), reported Aug 5 2026; src sec.gov 10-Q]
  // ✓ Royalty double-count fix (Sep 2026, file-wide audit): REPX's own 10-Q labels its production table
  //   "Production Data, net" and its 10-K confirms reserves reflect net revenue interest, with royalty
  //   owners' shares booked as a balance-sheet liability, never as revenue -- no royalty expense line
  //   exists anywhere, confirming the header comment's "royaltyRate:0.20 = Permian landowner royalties"
  //   was a pure double-count against already-net production. Its production/ad valorem tax ($3.67/boe =
  //   6.89% of net revenue) is a separate line already fully captured inside opCostBoe:13 (per the header
  //   comment's own cost buildup: "LOE $7.16 + admin $2.42 + prod taxes $2.44 = $12.02/boe") -- so once
  //   the royalty piece is removed, nothing is left to preserve in royaltyRate: 0.20→0.00. [src sec.gov
  //   10-Q, Q2 2026 period ended Jun 30 2026]
  { ticker:"REPX",  name:"Riley Exploration Permian", etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:21.24, gasProd:78.1, opCostBoe:13.09, royaltyRate:0.00,
    gaM:50.4, exploM:2, daM:98.8, taxRate:0.238, capex:267, shares:22.15, price:41.10, netDebtM: 247, hedge:{pct:50, oilPct:67, oilFloor:59.77, oilCeil:64.8, gasPct:22, gasFloor:3.62, gasCeil:4.27, note:"[core-financials re-score Sep 2026: oilProd 22.5→21.24, gasProd materially corrected 96→78.1 (implied 34,264boe/d total - 21,242 oil = 13,022 residual×6), gaM materially corrected 28→50.4 (Q2 G&A incl. SBC $12.6M×4), capex 235→267 (H1 accrual $133.7M×2), shares 20.9→22.15, price 39.43→41.10, netDebtM 252→247] Q2'26: net debt $252M (1.0x); FY oil 22.5-23.5 Mbbl/d unchanged (~30% growth); CapEx $230-242M. Oil floor 59.77 confirmed; ceiling corrected 71.1→64.8 — ~61% of hedged oil volume (4.62 of 7.557MM bbl) is fixed swaps averaging $62.16 with ZERO upside, only the remaining ~39% are true collars (ceilings $65.87-73.33, avg $68.90); ladder runs Q3'26-Q1'28, not Q2'28. Gas floor corrected 3.24→3.62; ceiling ~4.27 roughly held. Gas price hedging (swaps+collars) ENDS COMPLETELY after Q1'27 — only Waha basis-differential swaps continue to Q1'28; gasPct 22% understates near-term coverage (~33-37% Q3'26-Q1'27) while implying ongoing coverage that doesn't exist. REPX's realized gas price is structurally negative before hedges (Q2'26: -$4.12/Mcf, -$3.33 after) — the HH band overstates actual gas economics regardless. [10-Q Q2'26, filed 2026-08-05, Note 6]"} },

  // ⟳ Q2-2026 refresh (Sep 2026): G&A 70→93, hedge 30%→0% — company's own June 30 2026 financial statements confirm ZERO crude oil risk management contracts in place, fully unhedged/exposed for remainder of 2026 (only FX/COP currency collars exist, unrelated to oil price). D&A kept as placeholder — Q2 DD&A blends only 1 of 3 months of Frontera, full run-rate not yet representative; production/capex/net debt confirmed via guidance reaffirmation, Q2 actuals were partial-quarter post-acquisition noise. [Q2 2026 (period ended Jun 30 2026), reported Jul 31 2026; src parexresources.com]
  // ✓ Royalty-basis audit (Sep 2026, file-wide pass): CONFIRMED correct as-is, no change. Colombia's ANH
  //   royalty is a gross-production sliding scale (~8%→20% linearly between 5,000-125,000 boepd, cash or
  //   in-kind, per Law 756/2002); at Parex's ~85-91k boe/d that formula computes ≈16%, matching
  //   royaltyRate:0.16 almost exactly. NI 51-101 also requires Canadian reporting issuers (Parex is
  //   TSX-listed) to disclose gross/before-royalty production regardless of asset location, so the
  //   Canadian-convention basis applies here too, not the US net-of-royalty convention despite the
  //   Colombia-only asset base. [src Law 756/2002 sliding scale; NI 51-101 gross-disclosure requirement;
  //   Parex AIF]
  { ticker:"PARXF", name:"Parex Resources",        etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:83.5, nglProd:1.2, nglRatio:0.30, gasProd:16, opCostBoe:24.32, royaltyRate:0.16,
    gaM:93, exploM:40, daM:350, taxRate:0.35, capex:535, shares:96.2, price:20.68, netDebtM: 906.6, hedge:{pct:0, oilPct:0, oilFloor:0, oilCeil:0, gasPct:0, gasFloor:0, gasCeil:0, note:"[adversarial re-audit Sep 2026: opCostBoe UNDO-corrected 17.69→24.32 — the prior pass's 'fix' actually undercorrected: Parex's own netback table shows Production Expense $17.69/boe AND a separate Transportation Expense $6.63/boe; summing them (per the file's dominant opex+transport convention, confirmed by spot-checking Peyto/InPlay/other Canadian records) gives $24.32/boe — meaning the ORIGINAL 24.3 was actually correct and the 'correction' to 17.69 dropped the transport leg.] [core-financials re-score Sep 2026: opCostBoe 24.3→17.69 (Q2'26 actual opex/boe, prior overstated); oilProd 84→83.5 (H2 guide midpoint 82-91k boe/d, Q2 actual blended figure distorted by partial-month Frontera acquisition close); taxRate KEPT at 0.35 despite Q2 reported tax recovery — that recovery is a one-time acquisition-accounting artifact from the Frontera deal, not a sustainable rate; capex 505→535 (FY guide $495-515M plus post-quarter Thorsby-scale bolt-ons); netDebtM 907→906.6 (minor precision refinement, confirmed via Q2 balance sheet)] Q2'26: net debt $907M after Frontera close + $500M notes; H2 guide 82-91k boe/d reaffirmed; FY capex $495-515M unchanged; Brent-linked Colombia; confirmed ZERO oil hedges — fully unhedged for rest of 2026"} },
  // ⟳ Q2-2026 refresh (Sep 2026): roy 0.10→0.125 (consistent two-quarter trend, not noise), G&A 8→13, D&A 45→28.5, capex 36→34.5 (extrapolated from actuals — no formal guidance issued; excludes post-quarter Thorsby AB acquisition ~$8.9M). Confirmed fully unhedged (no derivative contracts per financial statement note). [Q2 2026 (period ended Jun 30 2026), reported Aug 27 2026; src arrowexploration.ca]
  // ✓ Royalty-basis audit (Sep 2026, file-wide pass): CONFIRMED correct as-is, no change. Same Colombia
  //   ANH sliding-scale royalty + NI 51-101 gross-disclosure regime as Parex (see its comment above);
  //   Arrow's own materials cite "~12% average royalty rate," matching royaltyRate:0.125 (already
  //   refreshed this pass from 0.10 on a 2-quarter trend, independent of this audit). Small post-quarter
  //   Thorsby, AB acquisition not yet reflected in production; immaterial to this conclusion. [src
  //   arrowexploration.ca]
  { ticker:"CSTPF", name:"Arrow Exploration",      etfs:["OILJ"], commodity:"oil", type:"oil_producer",
    oilProd:4.8, gasProd:0.6, opCostBoe:15.1, royaltyRate:0.125,
    gaM:13, exploM:3, daM:28.5, taxRate:0.30, capex:34.5, shares:286, price:0.40, netDebtM: -28.5, hedge:{pct:0, note:"[core-financials re-score Sep 2026: production/opex/G&A/D&A/tax/capex all reviewed and confirmed materially accurate, no change; netDebtM -28→-28.5 (minor precision refinement).] Q2'26: cash $28.5M, no debt; prod 4,902 boe/d (oil 4,801); Tapir/Mateguafa + Icaco growth; opex $15.05/boe; netback $63.42/boe; confirmed no derivative contracts, fully unhedged"} },
];
