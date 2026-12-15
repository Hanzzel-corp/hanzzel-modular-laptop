# HML checkpoint — 2026-12-01
## Implemented
- Public Intel modular laptop research project.
- Draft thermal and functional independence requirements and candidate register.
## Verified (documentary only)
- PIESIA ITX610B manufacturer lists socket LGA1700, DDR5 SO-DIMM, PCIe x16.
- ASRock B860TM-ITX manufacturer manual layout shows RAM in a distinct area from CPU; no standard x16 slot listed.
- Lenovo P1 Gen 7 documents removable LPCAMM2.
- V0.2: bilingual static dashboard, six candidate records, five price observations, compatibility matrix and hypothetical power calculator; initial dated snapshot.
- V0.3: display, input and bench CPU cooler candidates; catalog now 10 records, 7 structured price observations. Preserved V0.2 price snapshot.
- V0.4: parametric envelope source, FreeCAD macro, mechanical dashboard and first-order airflow estimate. STEP generated/reimported externally with 15 solids and zero positive-volume envelope overlaps; FreeCAD macro runtime untested.
- V0.5: architecture pivot to owner-controlled modular interfaces; HMI draft and offline test fixtures, electrical block register, ODM RFQ draft, lifecycle economics, revised conceptual dashboard. Fourteen synthetic checks executed in JS (14/14 passed); no real hardware authorization, no Node CLI execution claimed.
- V0.4 is historical and not accepted as the chassis/layout baseline.
- V0.6: Hardware Blueprint v0.1, 8 illustrative modules, 16 typed connections, graph validation, stable-slot replacement and simulated supervision. 17/17 synthetic checks executed in JS; Node CLI test file added, CLI execution not claimed. Blue Arrow public source references recorded. No hardware calls, power authorization or approved physical profiles.
## Pending
- Supplier binding quotations, shipping and import costs; scheduled source refresh and public Pages reachability (source must be main /docs).
- Mechanical drawings, compatible CPU/GPU/RAM SKU, power budget and cooling envelopes.
- FreeCAD runtime test, exact component CAD, detailed duct design, thermal simulation and matched experimental benchmarks.
- Bench prototype, battery safety and integration. No component purchased or selected definitively.
## Next
Integrate HMI manifest screening with typed physical topology, validate per-port electrical and mechanical contracts, and prototype a low-speed independent peripheral with observable evidence. Preserve owner approval and hardware safety boundaries.

Request feasibility and itemized ODM engineering quotes for minimal Intel core, with explicit memory interface and firmware rights. Obtain authorized platform documentation; validate direct DDR5 topology and connector choice before detailed KiCad and new FreeCAD dimensions. Commercial motherboards remain reference/bench options only. No RFQ sent, supplier selected or fabrication authorized. Preserve earlier catalog and snapshots.

## 2026-12-15 — Dashboard configurator extension (V0.6)
**Implemented:** bilingual dashboard with hypothetical HMI module selection, original Blueprint validator, model load/margin/runtime and bench candidate screening. Static Pages copies of runtime and topology preserve the original bytes; the added regression checks detect drift. No changes to core Blueprint, HMI draft, physical architecture or archived designs.
**Verified in JS:** 18/18 checks (source equality, default 182 W/68 W margin, GPU omitted 132 W/13 connections, 128 GB candidate and 256 GB rejection, insufficient budget rejection, immutability, no power authorization, invalid input rejection, conditional/incompatible/unknown bench pairs, UI anchors and old dashboard retention). Not actual electrical or thermal measurements. Added offline Node test file; Node CLI execution not claimed.
**Pending:** Pages deployment / MIME for ES modules, browser and Android tests, catalog price refresh, physical compatibility/qualification, approved electrical interfaces, thermal measurements. No hardware purchase or power authorization.
