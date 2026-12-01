# HML — Independencia térmica y funcional / Thermal and functional independence
Estado / status: proposed engineering requirements, 2026-12-01. Not validated hardware.

## ES — Principio rector
La motherboard es el núcleo de cómputo e interconexión, no el contenedor obligatorio de todos los subsistemas. La independencia térmica es un objetivo primario: cada fuente de calor debe poder recibir un sistema de disipación adecuado, sustituible y ampliable sin rediseñar los demás. La modularidad y reparabilidad son consecuencias. La carcasa se adapta a la arquitectura. No se exige aislamiento térmico absoluto ni distancia arbitraria.

| Zona | Requisito de diseño | Interfaz y límite |
|---|---|---|
| CPU | Intel x86-64 con socket, disipador y flujo propios | Socket y VRM de la placa; respetar potencia turbo y límites del fabricante |
| RAM | Reemplazable, región separada y acceso a disipador/aire propio | DDR5 SO-DIMM inicialmente; CAMM2/LPCAMM2 solo en plataforma compatible |
| GPU + VRAM | Módulo separado con refrigeración propia | PCIe; validar ancho de enlace, riser, potencia, firmware y geometría |
| VRM/chipset | Refrigeración local sin recircular hacia RAM | Sensores y límites del fabricante |
| SSD/SATA | Región separada, disipación según medición | M.2/NVMe o SATA; controlador dedicado si corresponde |
| Batería y carga | Zona protegida de fuentes calientes, monitorizada | Sistema comercial certificado; no fabricar pack de celdas en V1 |
| I/O, teclado, touchpad, pantalla y audio | Módulos periféricos sustituibles | USB HID, SATA, eDP/DP/HDMI, según pinout real |
| Ventilación | Conductos CPU/GPU independientes; RAM con flujo propio si necesario | PWM y sensores; control seguro incluso si el SO falla |

## Memoria: no confundir distancia física con longitud eléctrica
La posición de la RAM depende de la topología de pistas, impedancia, pérdidas, diafonía, sincronización y entrenamiento del controlador. Un PCB puede ubicar los módulos en otra región de la placa; no se establece una distancia máxima universal. No usar cables DDR5 genéricos. Una placa secundaria de memoria es una hipótesis de I+D: exige documentación del controlador Intel, diseño de interconexión, simulación de integridad de señal, pruebas de arranque y estrés. LPCAMM2 no es eléctricamente intercambiable con SO-DIMM ni compatible por defecto con un CPU de escritorio.

## Protocolo experimental
1. Seleccionar núcleo por distribución física, interfaces, BIOS, documentación, alimentación y precio unitario. Obtener CAD y cotas reales.
2. Construir banco con fuente comercial adecuada; sin batería en primera prueba. Verificar POST, memoria, GPU, USB, pantalla y Linux.
3. Medir temperatura ambiente, CPU, GPU, RAM (sensor del módulo cuando disponible, de otro modo sonda aislada), VRM, SSD y zona de batería simulada; medir potencia y ruido.
4. Comparar configuración base y conductos separados a igual ambiente, carga, límites de potencia y ruido; medir cargas CPU, GPU, memoria y combinadas. Registrar potencia, frecuencia, throttling, temperaturas sostenidas y rendimiento.
5. Medir acoplamiento térmico: incremento de temperatura de RAM/GPU al cargar solo CPU respecto de reposo, y viceversa. Registrar incertidumbre, tiempo hasta estabilidad y repetibilidad. No declarar mejora hasta medirla.
6. Parametrizar en FreeCAD volúmenes, anclajes, holguras, cables, conductos y extracción de módulos. Modelar flujo/temperatura después de conocer datos reales. Mantener flujo seguro para batería y VRM.
7. Criterio de aceptación: estabilidad eléctrica, ausencia de errores de memoria y cumplimiento de límites térmicos de cada fabricante; comparar rendimiento sostenido, ruido, volumen, masa y consumo. Umbrales cuantitativos pendientes de selección.

## EN — Core engineering principles
The motherboard is a compute/interconnect core; peripheral subsystems should be independent where interfaces permit. Thermal independence is the primary objective, not merely repairability. Use separate CPU and GPU cooling paths, a serviceable RAM zone with optional dedicated airflow, and protect battery and storage from hot exhaust. Respect CPU socket, power delivery and DDR signal-integrity constraints. A remote RAM daughterboard is research only, not a validated extension. Compare matched workloads and ambient conditions; document cross-heating, sustained performance, noise, power, mass and size. No hardware, temperatures or safety certification claimed yet.

See [candidate register](../../hardware/motherboards/candidates.md) and [checkpoint](../../CHECKPOINT.md).
