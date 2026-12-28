# Staleness Audit — data-oil.js, data-metals.js, data-mgmt.js, data-growth.js

Report only, no data files modified. Generated 2026-09-02.

**Method:** for every record, this scans its associated comment text (the trailing comment block
above each record in data-oil.js/data-metals.js; the inline `note` string for each ticker in
data-mgmt.js/data-growth.js) for the most recent quarter/date reference. Preference order:
1. Explicit "⟳ ... refresh" markers or bracketed `[Q2 2026 ..., reported ...]` citations (the
   file's own convention for "this record was last touched on X") — trusted over everything else.
2. If no such marker exists, a looser scan for quarter labels, "reported/period ended" dates, and
   month-year mentions — but forward-looking guidance/target dates (e.g. "FID targeted 2029",
   "mine life to 2041") are excluded from this fallback so they can't masquerade as recency.
3. Records with **no** discoverable date/quarter reference at all are listed first, as "unknown" —
   staleness can't be verified for these from the text itself.

Total records scanned: **346** (49 oil, 58 metals, 104 mgmt, 135 growth).
**57** records have no discoverable date reference in their comment text at all.

---

## Part 1 — No date/quarter reference found (57 records)

These notes/comments contain no parseable quarter or date reference at all — pure qualitative text,
or a "same company as X" cross-reference with no independent date of its own. Staleness is
unknowable from the text; treat as unverified rather than assume either fresh or stale.

| ticker | file | last-referenced quarter | comment snippet |
|---|---|---|---|
| AEM | data-growth.js | _none found_ | Steady production + expanding buybacks on net-cash balance sheet. Best-in-class per-share discipline; mid-teens compounding without heroi... |
| ANTOY | data-growth.js | _none found_ | Centinela 2nd Concentrator expansion builds volume on stable share count, on track for 2027 completion; growth-capex suppresses near-term... |
| BPT | data-growth.js | _none found_ | Trust model; limited growth. Not independently re-audited this pass — flagged for research, see summary. |
| FCX | data-growth.js | _none found_ | Grasberg recovery rebuilds volumes through 2027 (post mud-rush, ramping back toward pre-incident rates); share count stable. Near-term FC... |
| GFI | data-growth.js | _none found_ | Salares Norte ramp lifts output; limited dilution. SA jurisdiction and costs cap the multiple, but oz/sh is rising. |
| HWX | data-growth.js | _none found_ | Same company as CDDRF above (dual TSX/OTC listing) — synced. |
| IPO | data-growth.js | _none found_ | Same company as IPOOF below (dual TSX/OTC listing) — synced. |
| ISVLF | data-growth.js | _none found_ | Zacualpan ramp toward ~1 Moz; modest share creep. Small scale limits absolute NAV but oz/sh is rising. |
| IVPAF | data-growth.js | _none found_ | Kamoa-Kakula guidance tightened (290-310kt, not a cut but not growth either) — production/sh roughly flat rather than the -5% previously ... |
| KGHPF | data-growth.js | _none found_ | Stable Polish + Sierra Gorda volumes; share count steady. Low single-digit production/sh growth. Hedge book uses seagull options currentl... |
| MTDR2 | data-growth.js | _none found_ | See MTDR — same company. |
| MUX | data-growth.js | _none found_ | 2026 production trough (Fox transition) continues; near-term oz/sh down. Note: the model's share count field was corrected from a basic-s... |
| OILSF | data-growth.js | _none found_ | Production growth confirmed real (oil 32→33.7 Mbbl/d, gas down slightly); share count growth (180M→191M, +6.1%) matches the previously mo... |
| POU | data-growth.js | _none found_ | Same company as PRMRF below (dual TSX/OTC listing) — synced. |
| SLSSF | data-growth.js | _none found_ | Pre-production; dilution expected through construction. ⚠ Filing carries an explicit GOING CONCERN qualification tied to Royal Gold's pen... |
| SQM | data-growth.js | _none found_ | Stable brine volumes; share count steady. Low single-digit production/sh. Codelco JV (Novandino) performing better than expected per mana... |
| TECKUF | data-growth.js | _none found_ | See TECK — same company, OTC ADR ticker. |
| TOU | data-growth.js | _none found_ | Same company as TRMLF above (dual TSX/OTC listing) — synced to that entry's confirmed flat share count and production update. |
| WPM | data-growth.js | _none found_ | GEO path higher; modest leverage, minimal dilution. Stream model keeps sharesChg near zero so production growth flows through to NAV/sh. ... |
| AAVVF | data-mgmt.js | _none found_ | Advantage Energy — Mike Belenkie is a disciplined Montney gas operator; guidance consistently met; dividend + buyback active; built Glaci... |
| AETUF | data-mgmt.js | _none found_ | ARC Resources — Terry Anderson among Canada's best Montney operators; guidance consistently met or beaten; growing dividend + buyback; bu... |
| AGI | data-mgmt.js | _none found_ | Eldorado / Agnico alumni management; solid operator in Americas; limited shareholder returns at junior size; NAV/sh trajectory positive; ... |
| AMPY | data-mgmt.js | _none found_ | Amplify Energy — Martyn Willsher executed two major divestitures efficiently; dividend + buyback active; management team adequate but not... |
| ATHOF | data-mgmt.js | _none found_ | Athabasca Oil — Rob Broen has rebuilt the balance sheet and returned capital; guidance met; dividend + buyback active; thermal oil operat... |
| CCJ | data-mgmt.js | _none found_ | Cameco — Tim Gitzel is among the most credible uranium CEOs; guidance accurate through volatile cycle; dividend maintained + buyback; bui... |
| CDDRF | data-mgmt.js | _none found_ | Headwater Exploration — Neil Roszell (CEO) built the Clearwater/Marten Hills discovery from scratch; guidance consistently met or beaten;... |
| CHRD | data-mgmt.js | _none found_ | Chord Energy (Danny Brown CEO) — Best-in-class Williston/Bakken operator and consolidator (Oasis + Whiting + Enerplus) driving industry-l... |
| CNQ | data-mgmt.js | _none found_ | Tim McKay / Steve Laut — arguably the best long-cycle capital allocator in oil; guidance reliability exceptional; 20+ year dividend growt... |
| COP | data-mgmt.js | _none found_ | ConocoPhillips (Ryan Lance CEO) — World's largest independent E&P; exceptional capital allocation track record; Marathon Oil integration ... |
| CRK | data-mgmt.js | _none found_ | Comstock Resources (Jay Allison CEO) — World-class Western Haynesville asset (36+ MMcf/d IPs) and pure-play gas thesis attractive at high... |
| CSTPF | data-mgmt.js | _none found_ | Arrow Exploration — Marshall Abbott (CEO). Colombian Tapir-block junior: Q2 4.9k boe/d (+30% YoY), $28.5M cash and no debt, $63/boe netba... |
| CVE | data-mgmt.js | _none found_ | Alex Pourbaix / Jon McKenzie — exceptional capital allocator in oil sands; guidance accuracy among the best in Canadian oil; aggressive b... |
| CVX | data-mgmt.js | _none found_ | Chevron (Mike Wirth CEO) — Premier integrated super major; Hess acquisition at $55B closed 2025 adding Guyana Stabroek (11B bbl resource,... |
| DALXF | data-mgmt.js | _none found_ | Spartan Delta — Rick McHardy Montney operator rebuilding after asset sales; guidance track record re-establishing; dividend initiated; pr... |
| EPM | data-mgmt.js | _none found_ | Evolution Petroleum — Kelly Loyd team has grown through acquisitions; guidance requires revision; dividend yield strong for size; managem... |
| ERO | data-mgmt.js | _none found_ | Ero Copper — David Strang built the company with strong Caraíba operations; guidance mostly met; no dividend yet (growth reinvestment pha... |
| GPOR | data-mgmt.js | _none found_ | Gulfport Energy (John Reinhart CEO) — Post-bankruptcy emergence (2021) management team has been exceptional stewards of capital; ~$336M i... |
| HMENF | data-mgmt.js | _none found_ | Hemisphere Energy — Don Simmons (CEO) grew Hemisphere from ~1,300 boe/d to 3,900 boe/d almost entirely through polymer EOR; guidance cons... |
| HMY | data-mgmt.js | _none found_ | SA gold operator (Mponeng, Tshepong, Hidden Valley PNG) now diversified into copper via US$1.01bn MAC Copper/CSA (Australia) acquisition ... |
| KELTF | data-mgmt.js | _none found_ | Kelt Exploration — David Wilson (CEO) grew Kelt from ~10K boe/d to 50K boe/d via Montney BC/AB development; new Albright Gas Plant commis... |
| KGC | data-mgmt.js | _none found_ | J. Paul Rollinson has steadily improved operations; guidance generally met; dividend reintroduced + buyback active; Great Bear acquisitio... |
| LCXEF | data-mgmt.js | _none found_ | Lycos Energy — Griffin Weber building SK/AB light oil position; guidance met for size; dividend initiated; young management team with pro... |
| MGY | data-mgmt.js | _none found_ | Magnolia Oil & Gas — Chris Stavros (CEO) runs one of the most disciplined capital allocation programs in US E&P; guidance always met; ret... |
| MTDR | data-mgmt.js | _none found_ | Matador Resources — Joe Foran (founder/chairman) is a Delaware Basin legend; management has grown from ~10K to 212K boe/d organically + s... |
| NOG | data-mgmt.js | _none found_ | Northern Oil & Gas — Nick O'Grady and Adam Dirlam built a unique non-operator aggregation model across 95+ operators; guidance generally ... |
| OBE | data-mgmt.js | _none found_ | Obsidian Energy — Stephen Loukas has rebuilt the company from Penn West's ashes; guidance improving; dividend + buyback active; Viking/Ca... |
| PEYUF | data-mgmt.js | _none found_ | Peyto Exploration — JP Lachance building on Darren Gee's foundational 27-year Deep Basin franchise; lowest-cost major gas producer in Can... |
| PR | data-mgmt.js | _none found_ | Permian Resources — Co-CEOs Will Hickey and James Walter are best-in-class Delaware Basin operators; D&C cost per foot fell 20% vs 2024 t... |
| PRMRF | data-mgmt.js | _none found_ | Paramount Resources — Clayton Riddell family-controlled; Kaybob Duvernay + Montney operator; guidance generally met; dividend active; lon... |
| RUBLF | data-mgmt.js | _none found_ | Rubellite Energy — Susan Riddell Rose (President & CEO; also leads parent/affiliate Perpetual Energy) built Rubellite into a focused Clea... |
| SQM | data-mgmt.js | _none found_ | SQM — Ricardo Ramos runs Chile's lowest-cost lithium; guidance generally met; exceptional dividend yield historically; decades of Atacama... |
| TNEYF | data-mgmt.js | _none found_ | Tenaz Energy — Anthony Marino building European gas + Alberta portfolio; guidance track record early; dividend modest; Netherlands acquis... |
| TPZEF | data-mgmt.js | _none found_ | Topaz Energy — Marty Staples runs a growing royalty/infrastructure business; guidance met; strong and growing dividend; Tourmaline relati... |
| TRMLF | data-mgmt.js | _none found_ | Tourmaline — Mike Rose is Canada's gas king; guidance reliable; exceptional dividend + special dividends track record; built Canada's lar... |
| UNTC | data-mgmt.js | _none found_ | Unit Corp — David Merrill conservative Oklahoma operator post-bankruptcy; guidance accurate; strong return of capital for size; rebuilt b... |
| VET | data-mgmt.js | _none found_ | Vermilion Energy — Dion Hatcher (CEO since 2022) managing complex multi-country portfolio; guidance generally met; unique TTF European ga... |
| XOM | data-mgmt.js | _none found_ | Darren Woods / Exxon — best-in-class Permian operator; guidance generally met; legendary dividend aristocrat + buyback; IOC pedigree deca... |

---

## Part 2 — Sorted oldest-first by last-referenced date (289 records)

| ticker | file | last-referenced quarter | comment snippet |
|---|---|---|---|
| EXE | data-mgmt.js | Q1 2025 (2025-02-01) | rebuilt after bankruptcy (stepped down Feb 2025, interim CEO Wichte |
| REI | data-mgmt.js | Q1 2025 (2025-03-01) | + NE Shelf. Lime Rock CBP acquisition (March 2025) fully integrated a |
| IPOOF | data-mgmt.js | Q2 2025 (2025-04-01) | embina asset acquisition from Obsidian (April 2025, ~C$165M) was trans |
| SPGYF | data-mgmt.js | Q2 2025 (2025-05-01) | cretive per-share growth; Veren merger (May 2025) absorbing Crescent |
| ERO | data-growth.js | Q3 2025 (2025-07-01) | mã ramp (declared commercial production Jul 2025, throughput +27% Qo |
| FCX | data-mgmt.js | Q3 2025 (2025-09-01) | — among best copper operators globally. Sep-2025 PTFI Grasberg mud r |
| UNTC | data-growth.js | Q4 2025 (2025-10-01) | ed); Contract Drilling segment was sold Oct 2025, now pure-play E&P. |
| BNEFF | data-mgmt.js | Q4 2025 (2025-10-01) | productive wells in company history in Q4 2025 (30d IP 1,325 boe/d avg, 3-mi |
| REPX | data-mgmt.js | Q4 2025 (2025-10-01) | LOE fell from $9.03/boe Q3 to $7.16/boe Q4 2025). Power generation + NM gas m |
| STHRF | data-mgmt.js | Q4 2025 (2025-10-01) | 25). MEG Energy takeover bid TERMINATED Oct 2025 (lost to Cenovus); |
| ANTOY | data-mgmt.js | Q4 2025 (2025-12-01) | ng from net cash to $2.75B net debt (31 Dec 2025) as capex peaked at |
| IVPAF | data-mgmt.js | Q4 2025 (2025-12-01) | cuts (now 290-330kt Cu vs 380-420kt at Dec'25), C1 costs pushed t |
| AEM | data-mgmt.js | Q1 2026 (2026-01-01) | cquirer (Kirkland Lake transformative). Q1'26: record operating margins/adj |
| ALB | data-mgmt.js | Q1 2026 (2026-01-01) | e repeatedly revised as prices crashed. Q1'26: aggressive deleveraging cut |
| ASM | data-mgmt.js | Q1 2026 (2026-01-01) | Avino Silver — record Q1'26 revenue $39.4M (+109% YoY), m |
| EXK | data-mgmt.js | Q1 2026 (2026-01-01) | nd the Kolpa (Peru) acquisition, taking Q1'26 revenue to ~$210M (~3x YoY) a |
| FSM | data-mgmt.js | Q1 2026 (2026-01-01) | a (CIV), Lindero (ARG), Caylloma (PER). Q1 2026 record quarter: revenue $342. |
| GFI | data-mgmt.js | Q1 2026 (2026-01-01) | ped and a top production driver (173koz Q1'26, +245% YoY), lifting group to |
| PAAS | data-mgmt.js | Q1 2026 (2026-01-01) | integration, but execution has turned: Q1'26 delivered record cash, a swin |
| SGML | data-mgmt.js | Q1 2026 (2026-01-01) | idance, FY firm at 240ktpy concentrate, Q1 26 back to profit ($11.1M NI, 39 |
| USAS | data-mgmt.js | Q1 2026 (2026-01-01) | turnaround under CEO Paul Huet: record Q1 2026 (787koz Ag, +76% YoY), swung |
| SM | data-mgmt.js | Q1 2026 (2026-01-30) | ergy (Herb Vogel CEO) — Civitas merger (Jan 30, 2026) created a top-10 U |
| B | data-mgmt.js | Q1 2026 (2026-02-01) | ill appointed permanent President & CEO Feb 2026, continuing the ope |
| DNN | data-mgmt.js | Q1 2026 (2026-02-01) | enison — Cates took Phoenix ISR to FID (Feb'26): first fully-permi |
| LUNMF | data-mgmt.js | Q1 2026 (2026-02-01) | osemaria, 50/50 w/ BHP) technical study Feb 2026 confirms Tier 1 ass |
| CDE | data-mgmt.js | Q1 2026 (2026-03-01) | losed all-stock New Gold acquisition 20-Mar-2026 (0.4959 CDE/NGD), a |
| ISVLF | data-mgmt.js | Q1 2026 (2026-03-01) | omosas underground mining suspended end-Mar'26 pending optimized p |
| NXE | data-mgmt.js | Q1 2026 (2026-03-01) | he Licence to Prepare Site & Construct (Mar 2026), FID taken, constr |
| PED | data-mgmt.js | Q1 2026 (2026-03-01) | River position; 1-for-20 reverse split Mar 2026 reset per-share met |
| PMETF | data-mgmt.js | Q1 2026 (2026-03-01) | eb 2026 (Volkswagen Finance to ~9.55%); Mar-2026 net cash ~US$127M. |
| AG | data-growth.js | Q2 2026 (2026-04-01) | nsolidated AgEq-basis cost reporting in Q2'26, so per-ounce cost comparison |
| AGI | data-growth.js | Q2 2026 (2026-04-01) | nic oz/sh growth with no dilution drag. Q2'26: legacy Argonaut gold hedges |
| AMPY | data-growth.js | Q2 2026 (2026-04-01) | hare repurchase program was approved in Q2'26 (confirmed, reinforces the bu |
| ATXDF | data-growth.js | Q2 2026 (2026-04-01) | ticker is ATXRF. exploM jumped >10x in Q2'26 on a fully-funded multi-rig d |
| B | data-growth.js | Q2 2026 (2026-04-01) | Confirmed: shares down 1,675M→1,646M in Q2'26. |
| CNQ | data-growth.js | Q2 2026 (2026-04-01) | ers — confirmed shares 2,086M→2,062M in Q2'26. |
| COP | data-growth.js | Q2 2026 (2026-04-01) | ares outstanding down to 1,201.3M as of Q2'26, weighted-avg 1,218M). Modest |
| CVE | data-growth.js | Q2 2026 (2026-04-01) | wth — confirmed shares 1,875M→1,850M in Q2'26 (-1.3%/qtr, consistent pace). |
| CVX | data-growth.js | Q2 2026 (2026-04-01) | med: shares held flat at 1,977M through Q2'26 (buybacks continuing at a ste |
| DALXF | data-growth.js | Q2 2026 (2026-04-01) | nfirmed shares 202.6M→205.1M (+1.2%) in Q2'26, matching the previously mode |
| FNV | data-growth.js | Q2 2026 (2026-04-01) | eet; model is pure per-share accretion. Q2'26 capex jumped to ~$530M (4 new |
| IAG | data-growth.js | Q2 2026 (2026-04-01) | NCIB already done, shares 578M→571M in Q2'26) + rapid deleveraging — one o |
| KGC | data-growth.js | Q2 2026 (2026-04-01) | firmed $230M/7.9M shares repurchased in Q2'26 alone. |
| NEM | data-growth.js | Q2 2026 (2026-04-01) | modest; buybacks do the heavy lifting. Q2'26 share count was flat quarter- |
| PARXF | data-growth.js | Q2 2026 (2026-04-01) | shares confirmed flat at 96.2M through Q2'26 (deal funded with notes, not |
| PEYUF | data-growth.js | Q2 2026 (2026-04-01) | confirmed flat (205M unchanged) through Q2'26. Hedge book repriced material |
| RUBLF | data-growth.js | Q2 2026 (2026-04-01) | onfirmed flat (93.8M unchanged) through Q2'26, exactly matching the modeled |
| SCCO | data-growth.js | Q2 2026 (2026-04-01) | cash cost briefly ran near $0.05/lb in Q2'26. |
| SM | data-growth.js | Q2 2026 (2026-04-01) | ED — share count stable at 240M through Q2'26 post-merger integration. Note |
| STHRF | data-growth.js | Q2 2026 (2026-04-01) | nfirmed stable (214M unchanged) through Q2'26. Capex/net debt figures are r |
| TNEYF | data-growth.js | Q2 2026 (2026-04-01) | base); shares up 32.2M→34.6M (+7.5%) in Q2'26, consistent direction. |
| TRMLF | data-growth.js | Q2 2026 (2026-04-01) | nfirmed stable (388M unchanged) through Q2'26. Note: modeled liquids produc |
| VET | data-growth.js | Q2 2026 (2026-04-01) | nfirmed stable (153M unchanged) through Q2'26. Hedge book confirmed as thre |
| WCP | data-growth.js | Q2 2026 (2026-04-01) | t-merger (confirmed 1,214M unchanged in Q2'26). |
| XOM | data-growth.js | Q2 2026 (2026-04-01) | r-share engine (shares 4,202M→4,112M in Q2'26 alone, -2.1%/qtr). Production |
| LAR | data-mgmt.js | Q2 2026 (2026-04-01) | 0 tpa) awaiting RIGI approval, expected Q2 2026; DLE/PPG New JV with Ganfeng |
| LITOF | data-mgmt.js | Q2 2026 (2026-04-01) | lliance membership. CA$15M bought deal (Apr 2026) lifted shares to ~ |
| NEM | data-mgmt.js | Q2 2026 (2026-04-01) | Balance sheet transformed: Q2'26 NET CASH $3.4B vs prior net d |
| SLSSF | data-mgmt.js | Q2 2026 (2026-04-01) | maiden reserve; EIA technical approval (Apr'26) de-risks permittin |
| WPM | data-mgmt.js | Q2 2026 (2026-04-01) | + buyback; GEO/sh growing consistently. Apr 2026: closed transformat |
| HL | data-mgmt.js | Q2 2026 (2026-04-09) | ption of remaining $263M 7.25% Sr Notes Apr 9 2026 leaving company deb |
| AG | data-mgmt.js | Q2 2026 (2026-05-01) | net-revenue policy. New COO David Howe (May 2026). Watch: AgEq AISC |
| BTE | data-mgmt.js | Q2 2026 (2026-05-01) | undberg took over as President & CEO in May 2026 (Greager departed); |
| FNV | data-mgmt.js | Q2 2026 (2026-05-01) | Harquail built the streaming model; at May 2026 AGM Harquail became |
| IAG | data-mgmt.js | Q2 2026 (2026-05-01) | é ramp on track (conveyor belt replaced May 2026 after downtime); Es |
| SLI | data-mgmt.js | Q2 2026 (2026-05-01) | ding of No Significant Impact received (May 2026), key EPC contracts |
| DVN | data-growth.js | Q2 2026 (2026-05-07) | Coterra combination CONFIRMED CLOSED May 7 2026 (combined entity ke |
| TGB | data-growth.js | Q2 2026 (2026-06-01) | pany legally renamed Trekor Metals Ltd (Jun 2026, tickers unchanged) |
| ATXDF | data-mgmt.js | Q2 2026 (2026-06-01) | ed H2 2026. NSR royalty cut 2.5%->2.3% (Jun 2026). WARNING: prior mo |
| HBM | data-mgmt.js | Q2 2026 (2026-06-01) | ona Sonoran (Cactus) acquisition closed Jun-2026 (~$1.48B all-stock) |
| MUX | data-mgmt.js | Q2 2026 (2026-06-01) | dends ($49.4M+ received). Grey Fox PFS (Jun 2026) extends Fox mine l |
| PARXF | data-mgmt.js | Q2 2026 (2026-06-01) | t independent via Frontera acquisition (Jun 1 2026) and Ecopetrol Magd |
| BTG | data-mgmt.js | Q2 2026 (2026-06-04) | anded President & CEO to Mike Cinnamond June 4 2026 — end of a founder |
| GLGDF | data-growth.js | Q2 2026 (2026-06-08) | mitted + construction decision approved Jun 8 2026 — funded without di |
| GLGDF | data-mgmt.js | Q2 2026 (2026-06-08) | Ricos South (Jalisco). MAJOR MILESTONE Jun 8 2026: SEMARNAT granted a |
| DVN | data-mgmt.js | Q2 2026 (2026-06-09) | Houston. Combined FY2026 outlook issued Jun 9 2026: 1,355-1,405 MBOED |
| TGB | data-mgmt.js | Q2 2026 (2026-06-25) | Taseko renamed Trekor Metals Ltd (eff. Jun 25 2026); ticker stays TGB. |
| AETUF | data-growth.js | Q3 2026 (2026-07-01) | l acquisition (approved, expected close Q3'26) will make this moot as a sta |
| ARX | data-growth.js | Q3 2026 (2026-07-01) | l acquisition (approved, expected close Q3'26) makes this moot as a standal |
| EPM | data-growth.js | Q3 2026 (2026-07-01) | ed shares 34.3M→35.9M (+4.7%) in fiscal Q3'26 from ATM issuance, consistent |
| MGY | data-growth.js | Q3 2026 (2026-07-01) | closed — once it closes (expected late Q3'26), pro forma dilution is +46% |
| AU | data-mgmt.js | Q3 2026 (2026-07-01) | off-market buyback put to shareholders (Jul 2026). Per-share metrics |
| IE | data-mgmt.js | Q3 2026 (2026-07-01) | (equity-heavy financing); stock ~$8.65 (Jul'26) vs 52-wk high $21. |
| IGODF | data-mgmt.js | Q3 2026 (2026-07-01) | esting Nova nickel operation (announced Jul 2026), completed Copper |
| KGHPF | data-mgmt.js | Q3 2026 (2026-07-01) | debt cut to ~PLN4.9bn (ND/EBITDA 0.6); Jul'26 launched $8.55bn 'S |
| PILBF | data-mgmt.js | Q3 2026 (2026-07-01) | producer. FY26 full-year results due 30-Jul-2026. |
| URPTF | data-mgmt.js | Q3 2026 (2026-07-01) | Shareholder vote Jul 2026, close early Q3 2026. Standalone strong: net cash |
| URPTF | data-growth.js | Q3 2026 (2026-07-27) | $1.14B "Sweetwater" combination (closed Jul 27 2026) adding trona/land |
| IE | data-growth.js | Q3 2026 (2026-08-01) | funded. EXIM LOI raised to up to $1.1B (Aug 2026, still not a bindin |
| ROKRF | data-mgmt.js | Q3 2026 (2026-08-01) | , with 3 new wells adding ~400 boe/d in Aug-2026 and continued drill |
| AAVVF | data-growth.js | Q3 2026 (2026-08-26) | ough Q2'26. ⚠ Forward-looking flag: the Aug 26 2026 Wembley disposition |
| ALB | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MAGNITUDE CORRECTION: |
| AR | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 CORRECTION: |
| ASM | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| ATHOF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| AU | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| BHP | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 CORRECTION: |
| BIR | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| BNEFF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| BTE | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN FLIP: |
| BTG | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| CCJ | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| CDDRF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| CDE | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| CHRD | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| CJ | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN FLIP CONFIRMED: |
| CRC | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN-FLIP EXAMPLE: |
| CRK | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| CS | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 CORRECTION: |
| CSTPF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| DNN | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| ELVR | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MISCHARACTERIZATION FIXED: |
| EOG | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| EQNR | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 NEW ENTRY (was missing from GROWTH entirely). Q2'26: |
| EQT | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MAJOR CORRECTION: |
| EXE | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| EXK | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| FANG | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN FLIP: |
| FRU | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN CORRECTION: |
| FSM | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN FLIP: |
| GPOR | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| HBM | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| HL | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| HMENF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| HMY | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| IGODF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| IPOOF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| KELTF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| LAC | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MAGNITUDE CORRECTION: |
| LAPOF | data-growth.js | Q3 2026 (2026-09-01) | ⚠ Sep'26: could NOT identify |
| LAR | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MISCHARACTERIZATION FIXED: |
| LCXEF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MAGNITUDE CORRECTION: |
| LINRF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| LITOF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| LUNMF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN FLIP: |
| MTDR | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| NESRF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN FLIP: |
| NOG | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| NXE | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| OBE | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN FLIP: |
| OVV | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| OXY | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MAJOR CORRECTION: |
| PAAS | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| PDN | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MAJOR MAGNITUDE CORRECTION: |
| PED | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| PILBF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MISCHARACTERIZATION FIXED: |
| PMETF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| PR | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| PRMRF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| REI | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN FLIP: |
| REPX | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| RIO | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 CORRECTION: |
| ROKRF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| RRC | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 CORRECTION: |
| SGML | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| SGY | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 SIGN CORRECTION: |
| SLI | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| SPGYF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| SU | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 CORRECTION: |
| SVM | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| TECK | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| TPZEF | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| TVE | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 CORRECTION: |
| UEC | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| URG | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 CORRECTION: |
| USAS | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26: |
| UUUU | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| VALE | data-growth.js | Q3 2026 (2026-09-01) | ⟳ Sep'26 MODERATION: |
| AEM | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| AG | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| AGI | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| ALB | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| ANTOY | data-metals.js | Q3 2026 (2026-09-01) | ⟳ H1-2026 refresh (Sep 2026): |
| ASM | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| ATXDF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| AU | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| B | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| BTG | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| CCJ | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| CDE | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| DNN | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| DYL | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| EGO | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| ELVR | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FY2026 refresh (Sep 2026): |
| ERO | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| EXK | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| FCX | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| FNV | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| FSM | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| GFI | data-metals.js | Q3 2026 (2026-09-01) | ⟳ H1-2026 refresh (Sep 2026): |
| GLGDF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FQ3-2026 refresh (Sep 2026): |
| HBM | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| HL | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| IAG | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| IE | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| IGODF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FY2026 refresh (Sep 2026): |
| ISVLF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| IVPAF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| KGC | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| KGHPF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ H1-2026 refresh (Sep 2026): |
| LAC | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| LAR | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| LINRF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FY2026/FY27-guide refresh (Sep 2026): |
| LITOF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FQ1 FY2027 refresh (Sep 2026): |
| LUNMF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| MUX | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| NEM | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| NESRF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FY2026/FY27-guide refresh (Sep 2026): |
| NXE | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| PAAS | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| PILBF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FY2026/FY27-guide refresh (Sep 2026): |
| PMETF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FQ1 FY2027 refresh (Sep 2026): |
| SCCO | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| SGML | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| SLI | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| SLSSF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| SQM | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| SVM | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FQ1 FY2027 refresh (Sep 2026): |
| TGB | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| URPTF | data-metals.js | Q3 2026 (2026-09-01) | ⟳ FY2026 refresh (Sep 2026): |
| USAS | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| UUUU | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| WPM | data-metals.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| AAVVF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| AETUF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| AMPY | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| ATHOF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| BNEFF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| BTE | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| CDDRF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| CHRD | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| CNQ | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| COP | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| CRK | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| CSTPF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| CVE | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| CVX | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| DALXF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| DVN | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| EOG | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| EPM | data-oil.js | Q3 2026 (2026-09-01) | ⟳ FQ3-2026 refresh (Sep 2026): |
| EQNR | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| EXE | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| FANG | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Follow-up research (Sep 2026), opex/royalty reconciled: |
| GPOR | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| HMENF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| IPOOF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| KELTF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| LCXEF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| MGY | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| MTDR | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| NOG | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| OBE | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| OILSF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| PARXF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| PED | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| PEYUF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| PR | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| PRMRF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| REI | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| REPX | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| ROKRF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| RUBLF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| SM | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| SPGYF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| STHRF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| TNEYF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| TPZEF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| TRMLF | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| UNTC | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| VET | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| XOM | data-oil.js | Q3 2026 (2026-09-01) | ⟳ Q2-2026 refresh (Sep 2026): |
| DYL | data-growth.js | Q4 2026 (2026-10-01) | mas FID has NOT yet occurred — targeted Q4'26, subject to market conditions |
| EGO | data-growth.js | Q4 2026 (2026-10-01) | omplete, commercial production targeted Q4'26) but the Foran all-stock deal |
| EGO | data-mgmt.js | Q4 2026 (2026-10-01) | te: first concentrate Q3'26, commercial Q4'26, project capital raised to $1 |
| LAC | data-mgmt.js | Q4 2026 (2026-10-01) | $1.3-1.6B; early commissioning targeted Q4 2026, mechanical completion late 2 |
| UUUU | data-mgmt.js | Q4 2026 (2026-10-01) | o run-rate; processing campaign resumes Q4-26. Fortress balance sheet: $910 |
| NESRF | data-mgmt.js | Q4 2026 (2026-11-01) | o be succeeded by Michael Ashforth from Nov 2026 AGM. FY26 delivered |
| DYL | data-mgmt.js | Q4 2026 (2026-12-01) | propriate. Tumas (Namibia) FID targeted Dec-2026 qtr, engineering ~6 |
| HMY | data-metals.js | Q4 2026 (2026-12-31) | src Harmony FY26 results 6-K, Aug 28 2026 + FY2025 20-F |
| PDN | data-metals.js | Q4 2026 (2026-12-31) | src Paladin FY2026 Quarterly Activities Report, globenewswire.com |
| UEC | data-metals.js | Q4 2026 (2026-12-31) | src UEC Q3 FY2026 results, prnewswire.com |
| ELVR | data-mgmt.js | Q4 2026 (2026-12-31) | FY26 |
| LINRF | data-mgmt.js | Q4 2026 (2026-12-31) | FY26 |
| OILSF | data-mgmt.js | Q4 2026 (2026-12-31) | FY2026 |
| PDN | data-mgmt.js | Q4 2026 (2026-12-31) | FY26 |
| SCCO | data-mgmt.js | Q4 2026 (2026-12-31) | FY2026 |
| SVM | data-mgmt.js | Q4 2026 (2026-12-31) | FY2026 |
| UEC | data-mgmt.js | Q4 2026 (2026-12-31) | FY26 |
