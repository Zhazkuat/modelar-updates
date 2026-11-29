# EXPEDIENTE — F4 Visuales v4.0.22 · EVALUACIÓN

**Autorización expresa:** 2026-11-28. **Alcance:** construir y publicar F4 de evaluación, no declararla estable.

## Protocolo observado

1. Se leyó README.md antes de modificar código y se auditó el HTML y sus rutas de Inicio, Ajustes, folder store y color CSS.
2. Se integraron 50 paletas del catálogo exacto y se comprobó la huella FNV de 300 códigos (`0x2d6c1050`).
3. Se creó el panel Ajustes → Visuales, variantes Día/Noche, preview, Aplicar, personalización de 6 colores y persistencia separada.
4. La auditoría previa a publicación encontró el verificador interno de release reclamando que README y Desarrollo seguían en F3. Se corrigieron el último registro de BUILD_HISTORY y la versión del README embebido.
5. Se comprobaron suites F4 de contrato y Chromium; las suites heredadas F3 conservan verificación contra el paquete **histórico F3**, no contra el HTML F4 actual.
6. Se exige empaquetado `modelar-update-v1` con `manifest.json`, `README.md`, `CAMBIOS.md`, `Modelar.html` y SHA-256 comprobable.

## Riesgos restantes

- No se ha demostrado la equivalencia visual pixel a pixel para cada elemento con colores hardcodeados de módulos heredados.
- Sigue pendiente aceptación nativa de Windows con permisos File System Access y proyecto físico anterior, Rapier/terreno y todas las operaciones de exportación.
- No sustituir `Modelar_proyecto.modelar.json`. Mantener `Modelar.html` anterior como rollback.

---

## Expediente histórico F3 (conservado)

# EXPEDIENTE DE CORRECCIÓN Y VALIDACIÓN — F3 v4.0.21.20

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

## Continuación correctiva · 28-11-2026

El usuario aceptó expresamente la v4.0.21.20 y solicitó ejecutar pruebas antes de publicar por Internet. Se corrigió el `BUILD` del controlador de bienvenida, la ruta que abría Inicio aun cuando fallase la galería y el inicio prematuro del render 3D. Se incorporaron `tests/f3-core-unit.mjs`, `tests/f3-diagnose.mjs`, `tests/f3-smoke.mjs`, `tests/f3-regression.mjs`, `tests/vendor.mjs` y workflows en Windows Edge y Chromium. Cinco pruebas directas del núcleo de guardado pasaron en carpeta simulada. El diagnóstico del arranque real de Edge pasó en GitHub Actions run 46187124302; la suite de interacciones aún debe cerrar satisfactoriamente. El ZIP previo corresponde a HTML anterior a estos parches: no debe promoverse como paquete oficial. Se mantiene el bloqueo sobre `release.json` mientras falten pruebas críticas.

## F3 · Pruebas automatizadas y corrección gráfica (28-11-2026)

- Se eliminó el atributo GLSL duplicado instanceColor en césped; prueba Three.js/WebGL real aprobada en Linux y Windows.
- El renderer principal se pausa mientras Inicio, bienvenida o galería ocultan el editor.
- Chromium Linux, aplicación íntegra, pasó smoke (10) y regresión (14), más comprobaciones de almacenamiento, tarjetas, archivo temporal y shader.
- Windows Edge y Chromium aprobaron unidades, archivo temporal y shader, pero el arranque completo no cerró en el ejecutor headless. Falta Windows físico y autorización nativa de carpeta.
- Evidencia y matriz: PRUEBAS_F3_4_0_21_20.md y CHECKS_F3_4_0_21_20.json. No activar release.json sin los P0.

## F3 · Siguiente paso del roadmap: integración real de Biblioteca y previews (28-11-2026)

- F3-12: Biblioteca accesible sin escena, aviso de consulta y prohibición efectiva de insertar: **superada en Chromium Linux** con el HTML completo.
- F3-14: preview WebGL estática y giratoria desde escena con geometría; identidad de escena y bytes JSON OPFS conservados: **superada en Chromium Linux**.
- F3-15: al entrar al editor se libera el canvas de vista previa; la galería vuelve sin excepciones: **superada en Chromium Linux**.
- Evidencia: https://github.com/Zhazkuat/modelar-updates/actions/runs/46193456639 (subpruebas F3-12A/B, F3-14 y F3-15).
- La prueba usa carpeta OPFS aislada por el navegador; no equivale a una prueba nativa de carpeta Windows. Los P0 pendientes bloquean la publicación remota.

## F3 · Regresión real de autoridad entre Modelar y Jugar

- F3-21A: Inicio → Jugar muestra la galería sin crear escenas: PASÓ.
- F3-21B: Jugar → Inicio → Galería conserva autoridad contextual: PASÓ.
- F3-21C: una escena activa sin carpeta madre no puede abandonar Modelar hacia Jugar: PASÓ.
- F3-21D: tras guardar en almacenamiento aislado OPFS, Jugar abre y la escena sigue en el registro: PASÓ.
- Evidencia: https://github.com/Zhazkuat/modelar-updates/actions/runs/46193817888. Esta comprobación no valida todavía Rapier, edición de terrenos ni permisos nativos Windows.

## Publicación oficial v4.0.21.20 — evaluación (28-11-2026)

El usuario aceptó explícitamente esta versión y volvió a solicitar su publicación en Internet. Se incorpora F3 al canal oficial como **evaluación**, sin afirmar cierre de los 22 casos de aceptación. Se conservaron las evidencias de Windows incompletas y el resultado integral de Linux.

- Modelo publicado: `Modelar.html` SHA-256 `9fd3c7d15aa35caf9b58483a1d073af8bc8d1eaa58527afa7b9c8bb8ed6db85e`.
- Paquete ZIP compatible con el instalador: SHA-256 `00ebca529a7057ed98a7abd979edeec67d90d8d347ac86df9cbd28047aa79fee`.
- Versión anterior preservada en `versiones/Modelar_v4_0_21_19.html`, y el instalador conserva su propia copia local antes de reemplazar HTML.
- Prueba del ZIP exacto y siete operaciones del instalador en directorio aislado: Windows Edge y Linux Chromium, aprobadas en CI. El proyecto JSON centinela no fue modificado.
- **Pendientes críticos:** permisos nativos de carpeta, proyecto previo con datos reales de prueba, editor/rapier completo en Windows y reversión manual en un equipo Windows real.
- El canal debe actualizar `release.json` **después** de confirmar que los bytes de HTML y ZIP coinciden. No distribuir como estable.
