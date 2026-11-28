# EXPEDIENTE DE EVALUACIÓN — F3 v4.0.21.20

**2026-11-28 · Contrato:** ROADMAP_MODELAR_F3_PARCHE_GALERIA_ESCENAS.pdf, 9 páginas. Se leyó el README actual del repositorio y se examinaron `ModelarInicioBridge`, `initializeScenes`, `renderScenes`, `switchModelarScene`, `createNewModelarScene`, `finishModelarSceneOpening`, `updateSceneAccess`, `syncUIAuthority`, `saveSceneLocal`, `queueProjectCommit`, `ModelarFolderStore` y actualizador independiente.

## Registro de fuente y reversión

- Repositorio: https://github.com/Zhazkuat/modelar-updates
- Rama oficial inalterada: `main` en commit original `def52e2da44fbbd75c8687e8131f20191dd555cc`, v4.0.21.19.
- SHA-256 del HTML original verificado contra feed: `3430462d40613fe9e754239a005667e640e275d958fdcb0c5c111749ccf777d2`.
- Rama aislada de trabajo: `f3-evaluacion-4.0.21.20`, que preserva el ancestro sin modificación destructiva.
- El `release.json` no se promociona; se retiene la recuperación del HTML anterior.

## Hallazgos de seguridad

El método heredado `saveSceneLocal(true)` puede devolver éxito tras persistir solamente en IndexedDB. El controlador heredado de borrar escena creaba una copia de protección pero aún permitía eliminación definitiva. F3 bloquea la eliminación y crea guardia de salida con validación del guardado físico y relectura. La salida directa a Jugar también pasa por la guardia. El autoguardado que solo llega a IndexedDB conserva estado pendiente y advierte al cerrar.

## Auditoría estática de candidata

- ESM sintácticamente parseable (tras retirar únicamente líneas de import).
- Sin IDs HTML duplicados.
- Sin cambio al esquema de proyecto ni importación de JSON de usuario.
- Fuente del SHA F3 disponible en manifest.
- Estas comprobaciones NO verifican interacciones reales, GPU/WebGL, teclado, móvil, permisos reales ni reinicio.
- La validación Windows y los 22 casos de aceptación deben completarse antes de habilitar el feed.

## Matriz F3

Consultar `CHECKS_F3_4_0_21_20.json`. Todos los casos F3 permanecen como **pendientes de aceptación real** hasta producir evidencia; las comprobaciones estáticas son solo señales complementarias.

## Política de cambio remoto

Publicar artefactos únicamente en rama de evaluación. No mover `main`, no cambiar feed ni anunciar disponibilidad desde actualizador. No distribuir `Modelar_proyecto.modelar.json`. Revertir el HTML en la carpeta local usando respaldo, sin reemplazar los datos del usuario.
