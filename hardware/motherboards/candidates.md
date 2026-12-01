# Intel core candidates / Candidatos de núcleo Intel
Research snapshot: 2026-12-01. Manufacturer specifications only; no purchase, confirmed stock, binding quote, shipping or physical tests verified. Published prices are recorded in the [catalog](../../docs/data/catalog.json).

| Candidate | Socket | RAM | GPU connection | Role |
|---|---|---|---|---|
| PIESIA ITX610B | LGA1700, Intel 12th/13th gen, nominal 65 W | 2 DDR5 SO-DIMM, 64 GB | PCIe 4.0 x16 | First bench candidate; Chinese manufacturer |
| ASRock B860TM-ITX/TPM/TB4/DP | LGA1851, Intel Core Ultra Series 2, up to 65 W nominal | 2 DDR5 SO-DIMM, 128 GB | No conventional x16 slot listed; TB4/M.2 alternatives require validation | Layout reference and alternative |
| Lenovo ThinkPad P1 Gen 7 | Platform reference, not a socketed core candidate | Up to 64 GB removable LPCAMM2 LPDDR5X | Not assessed | Reference for removable low-power memory |

## Evidence
- PIESIA ITX610B official: https://www.piesia.com/prod_view.aspx?FId=t3%3A406%3A3&Id=899&TypeId=406 — 170 x 170 mm, about 500 g, DC 12–24 V, eDP/LVDS, PWM CPU/system fan headers, Linux listed. Confirm exact PCB revision, supported CPU BIOS list, connector power, GPU slot power, CAD and unit quotation; heading elsewhere mentions 14th gen but this specific spec lists 12th/13th.
- ASRock official: https://www.asrock.com/mb/Intel/B860TM-ITXTPMTB4DP/index.asp — separate RAM slots, M.2, SATA, TB4, LVDS; no conventional x16 listed. Manufacturer manual https://download.asrock.com/Manual/B860TM-ITXTPMTB4DP.pdf (PDF page 9 / printed page 6) shows RAM sockets above CPU socket with intervening free region. It is a layout reference, not a measured thermal result.
- Lenovo PSREF: https://psref.lenovo.com/Product/ThinkPad/ThinkPad_P1_Gen_7?tab=spec — upgradable LPCAMM2. Replacement guide: https://www.ifixit.com/Guide/Lenovo+ThinkPad+P1+Gen+7+LPCAMM2+Memory+Replacement/172267

## Selection gates
No final selection until unit procurement, actual price, mechanical drawing, cooler mounting/height, RAM clearance, CPU/VRM power limits, GPU link and power, panel pinout, Linux, and physical validation are confirmed. Request vendor documentation; do not infer electrical compatibility from connectors. Use PIESIA as investigation priority, not approved purchase. PIESIA public listing: USD 108 for 1–99 units, USD 110 sample; exact revision, freight and binding quote required. [Price evidence](../../docs/data/catalog.json).
