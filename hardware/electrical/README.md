# Electrical design workbench (KiCad phase 0)
No production schematic or Gerbers. The architecture net register is a block-level input to KiCad, not a routed schematic. Each connection is functional only; no pin numbers, voltages, cable or connector assignments are approved.

| From | To | Function | Design constraint |
|---|---|---|---|
| CPU | PCH | DMI | platform-specific fixed topology |
| CPU | VRM | rails, sense, sequencing | Intel platform design guidance and PI |
| CPU | MEM | DDR5 channels | short controlled impedance, SPD/training |
| CPU | GPU | PCIe | native lane allocation, riser signal budget |
| CPU/PCH | SSD | PCIe/NVMe | allocation and boot validation |
| PCH | IO | USB/SATA/PCIe | per-port controller, ESD and power |
| CPU/iGPU or GPU | DISPLAY | DP/eDP | explicit source/mux, panel compatibility |
| PCH | SPI/clock/reset/EC | firmware/boot | authorized docs, recovery |
| POWER | CORE/GPU/IO | protected rails | power budget, fusing, inrush, no shared undefined pinout |
| CTRL | sensors/FRU | management | proposed isolated sideband; no safety reliance |
| THERMAL | CPU/RAM/GPU | heat removal | independent paths, fail-safe supervision |

KiCad sheets planned: platform, power tree, memory, PCIe, peripherals, management, test points. First schematic must be produced with the ODM or Intel platform design guidance; ERC/DRC are not sufficient to qualify a DDR5/PCIe board. No fabrication release until exact pinouts, stackup, impedance, SI/PI, firmware, layout and safety reviewed.
