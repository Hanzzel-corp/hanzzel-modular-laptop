# HML mechanical laboratory — V0.4
2026-12-01. HISTORICAL / NOT APPROVED: superseded as layout direction by [V0.5](../../docs/architecture/hml-v0.5.md). Conceptual envelope study only, not a manufacturing drawing.

## Parametric source
- [layout.json](layout.json): dimensions and positions in mm; origin at front-left bottom; +Y towards rear, +Z upwards.
- [HML_V04.FCMacro](HML_V04.FCMacro): open/run in FreeCAD and choose layout.json. Each module is an editable Part::Box. Save as FCStd locally. To change canonical parameters edit JSON and regenerate; manual FreeCAD edits do not update JSON.
- STEP generated and reimported separately with CadQuery/OpenCascade: 15 solids, overall occupied bounds 380 x 285 x 59 mm; zero positive-volume AABB overlaps. FreeCAD runtime unavailable; macro not executed in FreeCAD. STEP is an envelope model, not actual detailed component geometry.

## Dimensions
Trial base envelope 380 x 285 x 60 mm (not final, excludes lid). Board 170 x 170 mm and cooler 95 x 95 x 37 mm per existing catalog; GPU 156 x 69 x 15 mm, 202 g, 50 W TBP per manufacturer https://www.sparkle.com.tw/files/20240729114820639.pdf . GPU flat orientation assumes compatible PCIe riser and bracket relocation; verify exact assembly and manufacturer PSU guidance (350 W or greater system PSU). Board thickness, socket location, RAM envelope and position, battery, keyboard, touchpad, SSD height, walls and all clearances are provisional. Board footprint does not establish the actual socket or memory location. No battery in bench prototype. No display/lid or real vent cuts in this iteration.

## Separate thermal paths
CPU: reserve rear plenum and rear exhaust; Noctua top-down cooler needs intake clearance and duct testing. RAM: distinct side region with dedicated intake/optional small fan and CPU/RAM baffle; verify VRM airflow. GPU: own chamber, intake plenum and rear/side exhaust; avoid recirculation and confirm cooler orientation. Battery: front reservation and barrier, never route exhaust through battery. Baffles are geometric concepts, not certified thermal barriers. Keep connectors accessible, do not obstruct cooler or board components.

## First-order airflow estimate (not CFD)
For air density 1.2 kg/m3 and specific heat 1005 J/kg/K, ideal volumetric flow = P/(rho*cp*deltaT). At 10 K bulk air rise CPU 92 W requires about 16.2 CFM, GPU 50 W about 8.8 CFM. These are ideal energy balance estimates, not fan selections or component temperatures. Static pressure, heat transfer, leakage and recirculation require measurement. RAM power unknown. No simulation of component temperature or validated performance yet.

## Next gates
Exact PCB drawing and socket coordinates, RAM module and socket height, connector/PCIe riser CAD and cable bend radius, fan pressure-flow curves, safe PSU, screen hinge geometry and input deck openings. Then revise layout, check collisions using actual models, simulate/measure airflow, mass and temperatures. Do not buy or manufacture based on these envelopes.
