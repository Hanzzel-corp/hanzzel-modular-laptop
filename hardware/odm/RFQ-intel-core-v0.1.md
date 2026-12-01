# Request for quotation / Solicitud de cotización — HML Intel compute island
Status: ready for supplier discussion; not sent, no binding quote or order. Public non-confidential scope.

Dear ODM engineering team,
We are developing an open modular Intel workstation notebook and request a feasibility assessment and itemized quotation for a custom minimum compute PCB, not an existing laptop mainboard or complete PC. Please quote engineering separately from prototype manufacturing.

## Requested scope
- Socketed Intel desktop CPU, compare LGA1700 (i5-13500T research baseline) and LGA1851; specify supported CPUs, lifecycle, chipset, firmware and licensing. Provide local VRM, PCH and sequencing necessary for a bootable platform.
- Direct DDR5 removable memory on left edge: quote 64 GB and 128 GB validated configurations; assess up to CPU/platform limit. Compare standard SO-DIMM and DDR5 CAMM2 where validated; quote a separate memory PCB feasibility study only if SI/PI budget permits. No soldered DRAM.
- Dedicated PCIe GPU link and NVMe SSD connection; USB, SATA, display and management interfaces routed to separate modules as feasible. No soldered discrete GPU. Identify native lane allocation, signal budgets, approved risers and connector options; no unspecified universal pinout.
- No battery circuitry on compute PCB unless essential; protected external supply for first bench. Replaceable CPU cooler with mounting drawing. No fixed chassis dimensions: propose smallest practical core with connector clearance and repair access.
- Linux boot and driver support. Document CPU/GPU/RAM limits, firmware update/recovery, access to Intel platform documentation under appropriate rights, and no artificial vendor lock-in.
- Deliverables: schematic, PCB source/stackup and manufacturing files, BOM with alternates, STEP/mechanical drawings, connector pinouts, SI/PI review, firmware binary and update/recovery documentation, source/redistribution rights where legally available, test plan and prototype results. Identify any restricted Intel/licensed material and propose public/private deliverable separation. Do not publish confidential third-party material.
- Quote NRE/design, firmware, tooling, prototype assembly/testing, certification exclusions, lead time, MOQ and unit prices for 1/5/10/100 units, Incoterms, shipping to Argentina, warranty and revision cost. Identify payment milestones and ownership of design/IP. No order authorization.

Supplier leads: PIESIA ODM https://en.piesia.com/about.aspx?TypeId=36&fid=t8%3A36%3A8 ; PCB assembly suppliers are fabrication-only unless separately contracted for engineering. Compare at least two qualified ODM responses before selecting. Request evidence of prior socketed Intel designs and ability to obtain licensed documentation. Do not disclose credentials or confidential designs.

ES: solicitar factibilidad y costos separados de ingeniería no recurrente (NRE), firmware, prototipos y producción. No comprar placas ni aceptar presupuesto sin revisión técnica y aprobación del propietario.
