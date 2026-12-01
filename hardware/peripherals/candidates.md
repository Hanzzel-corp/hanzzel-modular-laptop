# Independent peripheral and cooling modules — V0.3
2026-12-01. Candidates only, not tested hardware.

| Module | Reference | Engineering gate |
|---|---|---|
| Screen | BOE NE160QDM-NZ2, 16 in 2560x1600, eDP 40-pin 4 lanes | Exact revision, panel drawing, pinout, voltage and backlight; bridge/controller if required |
| Keyboard | Framework Laptop 16 One Piece Keyboard (US) | USB module documentation, connector/power and mechanical envelope, Spanish layout alternative |
| Touchpad | Framework Laptop 16 module | 122.6 x 76.6 mm touch surface, not entire module; electrical controller and adapter |
| CPU cooling | Noctua NH-L9i-17xx | 95 x 95 x 37 mm, socket matches candidate; board clearance and load capacity unverified |
| RAM cooling | Independent air duct and optional heat spreader | Measure module temperature under CPU-only and memory load |
| GPU cooling | Separate intake/exhaust and stock GPU cooler initially | Riser, power, fan intake, exhaust separation |

Evidence: https://www.enlcd.com/es/products/38934 ; https://www.laptopscreen.com/English/screen-part-number/NE160QDM-NZ2/ ; https://github.com/FrameworkComputer/InputModules ; https://frame.work/laptop16?tab=specs ; https://frame.work/marketplace/keyboards/ ; https://frame.work/marketplace/parts/ ; https://www.noctua.at/en/products/nh-l9i-17xx/specifications ; https://www.pcb.se/en/Meny/Cooling/Air_Cooling/CPU/Noctua?id=NH-L9I-17XX

Panel replacement price from $68.01, currency/exact substitution not confirmed; excluded from structured price totals. Framework US reference listings $79 keyboard and $49 touchpad, stock and shipping unconfirmed. Neither is a Chinese OEM quotation.

## Mechanical decision
Do not fix chassis thickness before obtaining actual board stack height, CPU cooler clearance and GPU envelope. 37 mm cooler alone is not chassis thickness. Separate ducts are a design requirement, not an experimentally confirmed improvement. Battery excluded from first bench tests. No purchase until interfaces and electrical power are verified.
