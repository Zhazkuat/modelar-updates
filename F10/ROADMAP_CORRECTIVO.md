# MODELAR — Plan correctivo posterior a v4.0.27

Base: commit `905605427061847276903bd54835495f0f29d8ec`, Modelar.html Git blob `4547f1a23945888687bd8eac6d1ded81d0720876`.
Estado: Fase 01 iniciada, 01A candidata en rama aislada. No es una versión publicada.

| Fase | Objetivo | Criterio de salida |
|---|---|---|
| **01/05 — Carpeta madre (P0)** | Reconexión y permisos; preservar archivo físico y copia IndexedDB; identificar revisiones; exportar rescates F9/F01. | Poder leer/reconectar sin escritura automática, bloqueo persistente de conflictos y reconciliación explícita con respaldo antes de guardar. |
| **02/05 — Ojo** | Anclar Ojo inmersivo al visor sin invadir Guardar; unificar la autoridad F5 del Ojo de propiedades. | Sin superposición a 390, 810, 1120 y 1440 px; accesibilidad, foco, Escape y movimiento reducido. |
| **03/05 — Actualizaciones** | CARBEN como ventana exclusiva; el actualizador anterior continúa solo como backend o rescate explícito. | No aparece UI histórica accidental; CARBEN independiente del arranque de Three.js del editor; SHA/rollback intactos. |
| **04/05 — Regresiones** | Edición, Biblioteca, modelos, F4/F5, autosalvado, visores, CARBEN y Edge/Windows reales. | Registro individual de pruebas realizadas y pendientes; P0 física sin corrupción de datos. |
| **05/05 — Publicación** | Consolidar build nueva, README, SSOT, expediente, ZIP, hashes, ofrecer modelo 3D opcional y subir artefactos. | Canal `release.json` actualizado AL FINAL, solo tras verificar remoto y autorización. |

## Desglose Fase 01

**01A (implementado en rama, pendiente Edge):** cuando hay cambios sin sincronizar, leer carpeta y su `saveId`, guardar y releer copia protegida de navegador, reconectar con consentimiento sin escritura automática; si identidad o revisión no se verifica, dejar vínculo de consulta, guardar bloqueo persistente en IndexedDB y bloquear el único camino de escritura del proyecto; ofrecer exportación manual de copias F9 y F01.

**01B (pendiente):** diálogo de comparación y reconciliación de revisiones; vista de recursos/diferencias y posibilidad de abrir copia física, conservar copia local o crear copia verificada antes de permitir escritura; preservación de ambas ramas y restauración explícita.

**01C (pendiente):** pruebas Edge/Windows con dos carpetas desechables, permisos revocados, cambios recientes, tras reinicio, respaldo de cinco puntos y reversión.

## Invariantes

No eliminar ni sobrescribir el archivo del usuario, `Modelar_proyecto.modelar.json`, la Biblioteca o los datos de navegador. No desactivar el control existente de `saveId`; no confundir copia local con guardado físico. No publicar `release.json` durante un subpaso incompleto.
