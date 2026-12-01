# HMI — Hanzzel Modular Interface v0.1 (draft)
An integration contract, NOT a new DDR/PCIe protocol, pinout or certified standard. Normative draft words MUST/SHOULD describe proposed requirements.

## Families
| Family | Native link | Mechanical/electrical contract | State |
|---|---|---|---|
| CORE | CPU socket, DMI, DDR, PCIe | Replaceable platform-specific compute island; no universal LGA adapter | design pending |
| MEM-DDR5 | Direct DDR5 SO-DIMM or DDR5 CAMM2 | distinct keyed profiles; short controlled-impedance routes; SPD and firmware training | design pending |
| GPU | PCIe | qualified link width/gen/riser, power keyed separately, cooling envelope | design pending |
| SSD | M.2 NVMe | M-key, 2280 candidate, retention and airflow | reference |
| IO | USB / SATA / PCIe | connector-specific profile and cable limits | reference |
| DISPLAY | DP/eDP/HDMI | exact panel pinout, power, backlight, timing | pending |
| POWER | protected DC | voltage/current/polarity, fusing, inrush, connector mating, BMS and charger qualification | pending |
| CTRL | proposed SMBus/I2C auxiliary | management only, not memory or GPU data path; address arbitration, power isolation | pending |
| THERMAL | PWM/tach/sensors | fan power, inlet/exhaust and safe failure behaviour | pending |
| CHASSIS | mechanical only | datum, fastener, keepout, extraction, force/cycle qualification | pending |

## Interface control document (ICD)
Each profile MUST specify unique ID/revision, mating connector part numbers and keying, approved pin assignments, operating and absolute maximum ratings, current per contact, sequencing and discharge, ground and ESD, signal budget and cable length, firmware requirements, mechanical drawings and keepouts, service procedure, operating temperature and qualification test report. All actual connector pinouts, tolerances, voltage classes and force limits are TBD until supported by engineering data. Unknown values block electrical approval. Never adapt connectors based only on shape.

## Manifest and management
JSON is the software exchange format, not a wire protocol. An offline manifest can describe a module; later a read-only EEPROM/FRU may provide identity via a separately qualified auxiliary bus. Native SPD, PCIe enumeration and NVMe identify functions through their existing protocols. MCTP/PLDM are management references, not required for V0.1. Do not invent I2C addresses or expose write access until bus and firmware design complete. Treat identities as untrusted; a matching manifest cannot authorize power. Version major incompatibility rejects; minor versions require explicit host support. No hidden manufacturer allowlist; validated profiles and objective limits only.

## Startup and service state
OFF/ISOLATED -> mechanically secured -> identity and profile inspection -> electrical/thermal authorization by qualified implementation -> power sequencing -> native initialization/POST -> OS enumeration -> RUN. Any fault -> safe shutdown or inhibit according to approved electrical design. Removal only OFF/ISOLATED for V0.1. Do not power the system from a software validator. Battery removal and residual energy discharge per validated service procedure; never rely solely on software to prevent electrical damage.

## Qualification
EVT: design review, SI/PI simulation, firmware rights, power sequencing and fault tests, POST, memory training across capacities, PCIe link/errors and OS enumeration. DVT: thermal cross-coupling, sustained workloads, repeated insertion cycles, vibration, connector/ESD and fault handling. PVT: manufacturing yield, inspection, traceability, repair documentation, applicable EMC/electrical/battery testing. An interface is not universal until at least two independent compatible implementations are demonstrated; no claim yet. 
