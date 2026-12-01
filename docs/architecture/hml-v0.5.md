# Hanzzel Modular Architecture v0.5 — Owner choice first
2026-12-01 · Architecture draft, not a qualified hardware design.

## ES: propósito y requisitos
El propietario decide qué CPU, RAM, GPU, almacenamiento, batería, pantalla, teclado, puertos, carcasa y refrigeración utilizar dentro de perfiles compatibles. La unidad mínima de sustitución es un módulo, no una computadora completa. No imponer un fabricante único ni bloqueos artificiales de firmware. La notebook tiene formato de estación/gamer, no ultrafina. La V0.4 de 380 × 285 × 60 mm queda archivada como antecedente no aprobado; no determina el nuevo chasis.

## Topología
CPU Intel y placa mínima al centro; RAM extraíble a la izquierda, SSD en el centro, GPU dedicada en el sector delantero derecho, batería contigua pero protegida y sin recibir escape de GPU. CPU evacua hacia atrás, RAM hacia la izquierda, GPU hacia la derecha. Son direcciones propuestas, sujetas a medición; no hay dimensiones definitivas. No colocar la batería en un compartimiento de aire caliente. El núcleo de procesamiento no es el chasis: una estructura mecánica independiente admite cartuchos, guías, tornillos cautivos y paneles sustituibles. No exigir una placa grande que abarque todas las funciones.

## Núcleo mínimo Intel
Base de investigación: i5-13500T, socket LGA1700, dos canales DDR5, hasta 192 GB según tipo de memoria y plataforma, potencia base 35 W, turbo 92 W. Es candidato de estudio, no selección. Intel documenta Raptor Lake-S como plataforma CPU + PCH. Debe incluir socket, PCH, enlace DMI, VRM, desacoplos, relojes, reset, SPI flash, firmware, rutas de memoria y lógica de secuenciación. Disipador extraíble, no parte soldada del núcleo. No separar arbitrariamente VRM/PCH ni asumir que una PCB de conectores arranca sola. Comparar LGA1851 como alternativa sin comprometer compatibilidad de sockets.

## Interconexión
Backplane/arnés modular para datos y energía donde sea viable; DDR5 directa no se enruta sobre un bus genérico. HMI-MEM estudia (A) SO-DIMM normalizado en borde izquierdo del núcleo, (B) DDR5 CAMM2 de compresión en zona izquierda, (C) daughterboard de memoria solo con modelo SI y aprobación de plataforma. Para 128 GB, objetivo 2×64 GB o módulo de capacidad equivalente si plataforma, densidad, firmware, geometría y QVL lo permiten. No prometer 128/192 GB por leer el máximo del CPU. LPCAMM2 no es intercambiable con DDR5 CAMM2. CXL.mem es I+D separada y requiere host/firmware compatible; no sustituye RAM de arranque ni se presume disponible en LGA1700.

HMI-GPU usa PCIe nativo, enlace dedicado, riser/cable calificado y alimentación dimensionada; VRAM pertenece al cartucho gráfico. HMI-SSD usa NVMe M.2 2280; si se desplaza mediante cable, validar SI. HMI-IO usa USB, PCIe, SATA y DP/eDP según función. Cada módulo declara perfil mecánico, eléctrico, firmware y térmico. No unificar pinouts incompatibles. Ver [interface contract](../hmi/spec-v0.1.md).

## Owner choice
Documentar procedimientos de extracción, repuestos, restricciones y versiones. Los cambios CPU/RAM/GPU/energía se realizan apagados, sin cargador y con batería desconectada, salvo futuro perfil específicamente validado para hot-plug. Acceso a cada cartucho sin desmontar módulos no relacionados, salvo tapa y barreras de seguridad. Carcasa intercambiable conserva puntos de anclaje, envolventes y acceso térmico; cambiar pantalla/bisagras exige verificar mecánica, cable y energía. Actualización de una generación a otra preserva solamente perfiles compatibles. Sin certificación, no comercializar como producto validado.

## EN
An open owner-controlled modular workstation notebook. Center Intel compute island, left removable memory, central storage, front-right GPU, adjacent thermally protected battery. Independent chassis and thermal cartridges. The electrical minimum must include platform-specific power, PCH, firmware and memory routing. Mechanical interchangeability does not imply electrical interchangeability. No approved PCB, connector pinout, dimensions, hot swapping or production claims.

## Reference basis
Intel CPU: https://www.intel.com/content/www/us/en/products/sku/230578/intel-core-i513500t-processor-24m-cache-up-to-4-60-ghz/specifications.html
Intel datasheet ID 743844: https://edc.intel.com/content/www/us/en/design/products/platforms/details/raptor-lake-s/13th-generation-core-processors-datasheet-volume-1-of-2/
CAMM2 connector: https://www.amphenol-cs.com/product-series/ddr5-lpddr5-camm2.html
COM-HPC reference (not adopted as HMI): https://www.picmg.org/openstandards/com-hpc/
