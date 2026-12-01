# Hardware Blueprint v0.1 (HML v0.6)
Inspired by Hanzzel-corp/blue-arrow (public), not a copy of its runtime. Source files inspected: [blueprints/system.v0.json](https://github.com/Hanzzel-corp/blue-arrow/blob/main/blueprints/system.v0.json), [PORT_TYPES](https://github.com/Hanzzel-corp/blue-arrow/blob/main/docs/PORT_TYPES.md), [PORT_CONTRACTS](https://github.com/Hanzzel-corp/blue-arrow/blob/main/docs/PORT_CONTRACTS.md), [contract_enforcer](https://github.com/Hanzzel-corp/blue-arrow/blob/main/runtime/contract_enforcer.js). Blob SHAs respectively 512e2010907fc8c9b45f707ea54b73439fcd55c9, 8f19a04993b32b2cd62431523bf3d9d20c3c8618, 9fa3e7a3c8d80817c18170f82ddb189ffe7885bb, 8505be5bbb48677fec6181a3a8fdeaa16bdf55db.

## Purpose
Composition by typed ports. Stable module slot IDs; replacement checks graph and capacity without rewriting unrelated connections. Distinguish data, power, observation and control. Data bidirectional links are logical abstractions, not electrical pin directions. Observation permits fan-in/out and cannot directly connect to control. CPU, RAM, storage, power and thermal are required in this example notebook profile; GPU and IO optional. The simulated supervisor is virtual; physical EC/firmware is not implemented. All power labels, capacity ceilings and temperatures are illustrative (not a validated power tree, connector or trip threshold). The DDR5 link and memory power connection are conceptual; actual VRM/PMIC, SPD, training, rail allocation and board layout remain unresolved. No routing of DDR5 through generic backplane. No hot swap.

## Run
`node hardware-blueprint/test.mjs` (Node 18+). Offline, no dependencies. `system.v0.json` declares module/port graph. `runtime.mjs` implements graph validation, stable slot replacement and simulated observation. HMI v0.1 manifest screen remains separate: a graph match does not mean module electrical approval. No hardware calls, no authorization, no firmware. Actual host profiles, rail and per-port budgets, exact connectors, firmware, sensor provenance, physical topology and integration with HMI are pending. Simulation deliberately cannot energize anything. The physical owner remains decision maker. 

## Roadmap
1. Interface control documents for each physical port and qualified low-speed demonstration module.
2. HMI host manifest + Blueprint graph cross-validation, independent power/thermal checks.
3. Physical prototype: separate USB HID module and low-voltage telemetry on a commercial development board, then verified Intel ODM platform. No custom DDR5 prototype until platform docs and SI review.
4. Firmware/EC fail-safe, traceable physical evidence, manual approval and service lifecycle. Software telemetry is not a safety interlock. 
