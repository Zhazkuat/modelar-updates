# MODELAR v4.0.27 — Publicación oficial de evaluación

- F9-01. Inicio desde una escena con salida limpia y decisión de respaldo temporal verificable si el guardado físico falla.
- F9-02. Ayuda vive únicamente en Ajustes > Preferencias, con regreso a esa misma ventana.
- F9-03. Inicio: la antigua tarjeta de Ayuda es ahora Comunidad, sin servicio fingido.
- F9-04. Normalización y desduplicación de SVG y separación texto-icono; no se altera el motor orbital F5.
- Regresiones automatizadas en DOM simulado; pruebas completas Edge/Windows pendientes.
- v4.0.26 oficial preservada en `versiones/Modelar_v4_0_26.html` para reversión.
- Aprobación del usuario para actualizar directamente el canal oficial; validación física pendiente.


## Fase 01C — reconciliación con huella física (desarrollo aislado)

- Se corrige el intervalo en que una revisión física con `saveId` constante podía modificarse antes de la escritura 01B. La ruta de conciliación ahora pasa la huella SHA-256 observada y `ModelarFolderStore.write` la verifica dos veces.
- Función de huella interna en `modelarFolderCore`; sin depender del estado privado del módulo de edición.
- Se conserva la firma anterior de tres argumentos, el guardado existente y la verificación del archivo escrito.
- 12/12 verificaciones aisladas; Edge/Windows y reversión física pendientes. No publicación, no cambio de `release.json`.
