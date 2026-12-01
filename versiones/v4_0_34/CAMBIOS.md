# Cambios v4.0.34

## Motor

- Se conserva `Modelar.html` como ejecutable único.
- Se añadió el preset de creación de mundo `clean` / **Terreno limpio**.
- El terreno usa máscaras ponderadas y semilla estable en lugar de guardar miles de objetos de pintura.
- Se conectaron ocho materiales y los modos de pincel/región al terreno de Jugar y al entorno de Modelar.
- El guardado conserva `materialWeights` y `materialSeed`, con compatibilidad con el campo heredado `surface`.
- La colocación de recursos registra optimización de instancia no destructiva sin modificar el recurso de Biblioteca.

## Biblioteca

- Se catalogaron los paquetes vigentes de ImagineWorlds sin alterar sus archivos fuente.
- Se conserva la procedencia del paquete, entrada, variantes, SHA de referencia y estado de dependencia.
- El visor persistente usa un escenario gris separado y muestra clips reales de la carga GLB; si no hay clips, informa `Sin animaciones disponibles`.
- El movimiento y la rotación del visor son temporales. El restablecimiento conserva la base del recurso sobre el suelo de consulta.
- Los recursos externos permanecen separados del catálogo y del JSON de proyectos personales.

## Alcance no incluido

No se añadieron historial avanzado, Papelera unificada, clonación completa, agrupaciones complejas, publicación automática, LOD runtime completo, spline de carreteras, deformación física avanzada ni sustituciones silenciosas de dependencias ausentes.

## Seguridad de entrega

- Aplicación activa: sin modificaciones.
- Baseline: `Modelar_baseline_v4_0_31.html`.
- Archivos personales: no incluidos.
- Ejecutables: no incluidos.
- Instalación: exclusivamente manual por el usuario.
