# Hanzzel Modular Laptop (HML)
Open modular Intel laptop engineering project

**Owner choice · Minimal Intel compute island · Open module interfaces · Independent thermal zones**

Proyecto público de ingeniería de una computadora portátil Intel. El objetivo principal es la independencia térmica y funcional de CPU, RAM, GPU y otros subsistemas, no solo su reparación. La carcasa se diseña alrededor de la arquitectura.

Public engineering project for a modular Intel laptop. The primary goal is independent thermal management and functional separation of CPU, RAM, GPU and peripheral subsystems, rather than repairability alone.

## Current direction / Dirección actual — V0.6
El propietario elige los módulos. El proyecto desarrolla un núcleo Intel mínimo, cartuchos extraíbles y una estructura de interconexión, no una notebook convencional adaptada. El diseño V0.4 queda como antecedente no aprobado.

- [Hardware Blueprint v0.1 — declarative physical topology](hardware-blueprint/README.md)
- [Hardware graph](hardware-blueprint/system.v0.json)
- [V0.5 architecture](docs/architecture/hml-v0.5.md)
- [HMI interface specification draft](docs/hmi/spec-v0.1.md)
- [Offline HMI compatibility experiment](hmi/README.md)
- [Electrical / KiCad phase 0](hardware/electrical/README.md)
- [ODM RFQ](hardware/odm/RFQ-intel-core-v0.1.md)
- [Owner economics](docs/architecture/owner-economics.md)

## Engineering documents / Documentación
- [Architecture v0.1 — thermal independence](docs/architecture/thermal-independence-v0.1.md)
- [Intel motherboard candidate register](hardware/motherboards/candidates.md)
- [Checkpoint — implemented, verified, pending](CHECKPOINT.md)

- [Dashboard source](docs/index.html)
- [Catalog JSON](docs/data/catalog.json)
- [Price history](docs/data/history/2026-12-01.json)

## Status / Estado
Concept and manufacturer specification research. No hardware purchase, final component selection, physical prototype, measured thermal performance yet; published price observations are recorded separately from confirmed purchase quotes. FreeCAD runtime validation, detailed CAD, scheduled price collection and public Pages reachability are pending. V0.2 adds a static bilingual dashboard, sourced catalog, historical price snapshot, preliminary compatibility checks and power calculator.

V0.3 extends the catalog with display, modular input and independent CPU cooling references. See [peripheral research](hardware/peripherals/candidates.md).

Archived V0.4 (not approved): [mechanical lab and FreeCAD macro](cad/FreeCAD/README.md), provisional 3D envelopes and independent cooling zones.

V0.6 introduces a simulation-only Hardware Blueprint inspired by Blue Arrow: typed ports, graph validation, stable-slot replacement and observation. Eight illustrative modules, sixteen connections and seventeen synthetic checks passed in the JS execution environment. No electrical authorization or hardware runtime.

Hanzzel Corp · Open engineering research.

## V0.6 dashboard extension — 2026-12-15
- [Configurator source](docs/configurator.mjs): owner-selected hypothetical RAM, optional GPU, aggregate budget and energy; existing Blueprint validator mirrored byte-for-byte for Pages.
- Bench catalog screening reports conditional, incompatible and unknown pairs separately, with individual dated prices. No purchasing or electrical authorization.
- [Regression checks](docs/configurator.test.mjs): run `node docs/configurator.test.mjs` locally. The implementation was checked in a JS execution environment, not a browser or physical prototype.
