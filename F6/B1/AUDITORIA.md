# MODELAR — F6/Bloque 1 · H0 — Auditoría de solo lectura

**Fecha:** 29 de noviembre de 2026  
**Estado:** revisión estática ejecutada; pruebas integrales 3D/Windows pendientes.  
**Fuente de verdad auditada:** `Modelar.html` v4.0.24 extraído de `Modelar_v4_0_24_FASES_APROBADAS_EVALUACION.zip`.  
**Alcance:** H0 del `ROADMAP_MODELAR_F6_BLOQUE1_DEFINITIVO_v1.md`; las decisiones de F6 no están implementadas.  
**Modificación del producto:** NINGUNA.

## 1. Documentos de partida y verificación

Se leyeron antes de intervenir el código: `README.md`, `SSOT.md`, `EXPEDIENTE.md`, `CAMBIOS.md`, `manifest.json`, registro F5, roadmap F6/B1 y acta de decisiones. Se verificó la versión declarada **4.0.24** y la coherencia criptográfica:

- SHA-256 de `Modelar.html` = `e52e1cb42f632249158046953f6c8bbdbecb0a9a50b83b06517633444c1696dd` (**coincide** con `manifest.json` y con la copia independiente).
- SHA-256 de `README.md` = `48b9b73917fa56d85b1e463eccd5660865f4e1ff9675dcf5b583fd24e6242d44` (**coincide** con el manifiesto).
- El paquete indica `schema:modelar-update-v1`, `entrypoint:Modelar.html`, `status:evaluacion`. F0–F5 están aprobadas como producto; **no** se certificó un dispositivo físico ni una versión técnicamente estable.
- Se conservaron intactos el ZIP, el HTML original y todos los archivos personales del usuario; solo se escribieron informes y evidencias derivados.

## 2. Inventario técnico verificable

| Elemento | Resultado | Fuente en HTML |
|---|---|---|
| Archivo ejecutable | Un HTML de 1,165,205 bytes, 9,454 líneas | `Modelar.html` íntegro |
| Controles DOM | 426 elementos con ID; **0 IDs duplicados**; 213 botones | DOM analizado con parser HTML |
| JavaScript inline | 21 nodos `<script>`: uno es `importmap`; **20/20** scripts verificaron sintaxis con `node --check` | Evidencia JSON adjunta |
| Motor principal | Módulo Three.js + `OrbitControls` y soporte Rapier importable; herramientas de cámara en el mismo módulo | Líneas 2219–2230, 2356, 2881 |
| Autoridad contextual | `CONTEXT_AUTHORITY` controla transiciones y finalización de gestos | 7802–7860 |
| Autoridad UI | `syncUIAuthority` y `UI_AUTHORITY_RULES` deciden controles disponibles y consulta sin escena | 7713–7798 |
| Navegación de Jugar | `JUGAR_NAV`, `onJugarStateExit/Enter`, `setAppMode` | 2900–2972, 4175–4200 |
| Galería de escenas | `MODELAR_F3_GALLERY` con salida de guardado físico | 7060–7300 |
| Biblioteca compartida | `libraryItems`, `MODELAR_LIBRARY_CATEGORIES`, `catalogResourceList` y dos presentaciones | 5640–5651, 7452–7637 |
| Guardado | `makeEditorRecord`, `queueProjectCommit`, IndexedDB y carpeta madre | 7316–7350 |
| Temas F4 y capa F5 | `ModelarF4` gobierna apariencia; F5 es presentación y delegación | `SSOT.md`; scripts F4/F5 al final del HTML |

### Mapa de autoridades y eventos actuales

| Entrada visible / gesto | Controlador actual | Efecto relevante | Evidencia |
|---|---|---|---|
| Pestañas izquierda | `setLeftPage` → `CONTEXT_AUTHORITY.beforePanel` | Oculta/abre página, termina gestos; puede llevar scroll a 0 | 5653–5681 |
| Categoría de Biblioteca | `openLibraryCategory`, `resetLibraryCategory` | Cambia subvista y filtro; clic en pestaña Biblioteca reinicia categoría | 7472–7490, 5676–5681 |
| Añadir modelo guardado | `renderLibrary` → `addObject` | Deserializa y añade el objeto **de inmediato** | 7487–7498, 2432–2437 |
| Añadir recurso predefinido | `placeCatalogResource` | Crea y añade de inmediato en Modelar; en Jugar delega a `worldPlaceObject` | 7580–7599 |
| Añadir en mundo Jugar | `renderWorldLibrary` → `worldPlaceObject` | Posiciona cerca de objetivo de cámara y añade a `workspace` inmediatamente | 7600–7620, 3928–3940 |
| Seleccionar objetos | Eventos `pointerdown/up`, `select/deselect`, raycaster, TransformControls | Activa Inspector, gizmo y herramientas de selección | 2436–2438, 2486–2489 |
| Cámara | `OrbitControls`, `focusOn` y vistas predefinidas | Cámara y objetivo mutan durante navegación | 2356, 2489–2491 |
| Undo/redo general | `record`, `undo`, `redo` | Historial global; `undo/redo` ejecutan `deselect()` | 2406–2431 |
| Salir de escena | `MODELAR_F3_GALLERY.requestExit/physicalSave` | Exige escritura/lectura verificadas en carpeta antes de salida protegida | 7240–7300 |
| Guardar proyecto | `queueProjectCommit` | Cola serial; carpeta madre preferente, respaldo en navegador no equivale a guardado físico | 7316–7350 |
| Cambio de módulo | `setAppMode` + `CONTEXT_AUTHORITY.beforeModule` + `JUGAR_NAV` | Puede rechazar transición y cancela herramientas | 4175–4200 |
| Herramientas asíncronas | `PENDING_OPERATION_AUTHORITY` | Cancela lecturas y diagnósticos, bloquea escrituras pendientes | 4339–4359 |
| Respuesta visual F5 | `ModelarF5Context`, `ModelarF5Orbit`, `ModelarF5Global` | Presentación sin adquirir autoridad de datos | 8919–8970, SSOT F5 |

**Nota:** el área derecha ya contiene un bloque plegable «Carpeta y biblioteca», agregado por `reorganizeRightPanel` (línea 6810). Es una duplicación visual de acceso, pero retirar o mover sus acciones pertenece a la reorganización posterior del Inspector, salvo necesidad técnica justificada y aprobada.

## 3. Hallazgos y diferencias con las decisiones aprobadas

| ID | Prioridad | Hallazgo comprobado | Necesidad F6 / riesgo |
|---|---|---|---|
| F6-H0-01 | **P0** | Inserción inmediata en `renderLibrary`, `placeCatalogResource` y `worldPlaceObject`. | No existe lote provisional con confirmación única mediante palomita; una navegación equivocada puede escribir en escena. |
| F6-H0-02 | **P0** | `CONTEXT_AUTHORITY.leave()` termina gestos, cambia modo de edición a `object` y devuelve panel inferior a `inicio`; `finishGestures` puede registrar una transformación. | No cumple recuperación exacta de herramienta/estado; no reutilizar `leave` sin un protocolo específico de pausa/restauración. |
| F6-H0-03 | **P0** | `captureEditorState()` serializa `workspace` y guarda de cámara solo posición/objetivo; `applyEditorState()` reconstruye mallas y deselecciona. | No sirve como snapshot ligero y exacto del ojo inmersivo; se requiere snapshot específico no destructivo de controles, cámara y UI. |
| F6-H0-04 | **P1** | `setLeftPage(...,scroll=true)` pone `scrollTop=0`; pulsar Biblioteca llama `resetLibraryCategory`. | No se conserva navegación exacta al regresar o alternar módulos. |
| F6-H0-05 | **P1** | Biblioteca existe en páginas de Modelar y en el editor de mundos Jugar, con mismo catálogo pero DOM y eventos distintos. | Hay que unificar consulta/identidad sin duplicar datos ni romper `WORLD_TOOL_AUTHORITY`. |
| F6-H0-06 | **P1** | El registro de recurso guardado tiene `id,category,name,model,thumb,createdAt`; hay caché por categoría, y la miniatura de modelo se genera al guardar. | No se ve una invalidación automática por revisión del modelo ni índices persistentes de favoritos/recientes; no asumir relaciones semánticas ya existentes. |
| F6-H0-07 | **P1** | `setAppMode`, F3 y Jugar tienen bloqueos de escritura/navegación y transiciones que pueden fallar de forma segura. | El puente a Jugar debe respetar guardado físico, tokens y bloqueos en lugar de forzar navegación. |
| F6-H0-08 | **P1** | `undo/redo` generales deseleccionan tras aplicar cambios y guardan pares de instantáneas para escenas. | El historial temporal de colocación no debe injertarse en ese historial antes del commit del lote. |
| F6-H0-09 | **P1** | `worldPlaceObject` usa `orbit.target` y altura de terreno, sin algoritmo de búsqueda libre ni vista previa transaccional. | Hace falta evaluar Box3, terreno y raycast; colisiones informativas, sin prometer detección exacta de todas las mallas. |
| F6-H0-10 | **P2** | La galería F3 ya contiene una lógica de miniaturas de escenas y caché de imágenes. | Se podrá estudiar para reutilizar patrones, no mezclar sus propietarios ni datos con Biblioteca. |
| F6-H0-11 | **P1** | Inicio muestra Modelar, Jugar, Continuar, Ajustes, Ayuda, Salir y Herramientas; **no** tarjeta directa de Biblioteca; galería F3 sí tiene botón Biblioteca. | La entrada desde Inicio aprobada necesita diseñarse sin inventar una ruta ya presente. |
| F6-H0-12 | **P1** | No se encontraron elementos/identificadores dedicados al ojo inmersivo F6 ni una barra de sesión provisional. | Ambas interfaces y sus estados requieren implementación posterior a H1. |

**Precisión sobre los defectos reportados:** los hallazgos anteriores demuestran **condiciones y riesgos en el código**, no reproducen por sí mismos el fallo visual que el usuario observa en Windows. No se puede atribuir causalidad exclusiva sin una prueba funcional de Three.js/Rapier y comparación antes/después.

## 4. Pruebas realizadas y límites

| Comprobación | Resultado | Alcance real |
|---|---|---|
| Coincidencia de HTML independiente y ZIP v4.0.24 | **OK** | Comparación byte a byte + SHA-256 |
| SHA-256 HTML y README frente a manifiesto | **OK** | Integridad de origen documental |
| IDs de DOM duplicados | **0 duplicados** | Análisis estático de HTML; no DOM generado en tiempo de ejecución |
| Sintaxis JS inline | **20/20 OK** | `node --check`: no ejecuta lógica, WebGL ni módulos externos |
| Navegador Chromium, apertura del HTML `file://` | **BLOQUEADA** | `ERR_BLOCKED_BY_ADMINISTRATOR`; no se llegó al DOM |
| Navegador Chromium, apertura por `http://127.0.0.1` | **BLOQUEADA** | `ERR_BLOCKED_BY_ADMINISTRATOR`; no se llegó al DOM |
| Gestos, cámara y selección reales | **NO EJECUTADA** | Requiere dispositivo/navegador autorizado y dependencias 3D |
| Persistencia real y reversión física | **NO EJECUTADA** | Nunca se probó con proyectos personales ni carpeta madre real |

Evidencias: `evidence/H0_ESTADISTICAS_Y_SINTAXIS.json`, `evidence/H0_NAVEGADOR_SMOKE.json`, `evidence/H0_NAVEGADOR_HTTP.json`.

## 5. Orden técnico revisado propuesto (decisión 37)

**Secuencia recomendada por dependencias/riesgo:** `H0 → H1 → H2 → H5 → H6 → H7 → H3 → H4 → H8 → H9`.

Motivación: primero autoridad contextual y continuidad; después resolver la recuperación exacta del ojo inmersivo **antes** de arriesgar operaciones con modelos; luego previsualización y transacciones; solo cuando sean seguras, rehacer la galería visual y abrir el puente con Jugar. Se pueden intercambiar H3/H4 si el análisis de integración posterior lo permite, sin adelantar su alcance. **Esta es una propuesta técnica, pendiente de aprobación y de pruebas**, no una modificación del roadmap original ni una programación realizada.

## 6. Condiciones de cierre de H0

- [x] Build v4.0.24 identificada y verificada por SHA-256.
- [x] README/SSOT/Expediente/Cambios/manifiesto y roadmap consultados.
- [x] Inventario real de DOM, rutas, autoridades, eventos y datos realizado.
- [x] Riesgos y discrepancias de F6/B1 documentados.
- [x] Orden técnico revisado propuesto.
- [x] No se editó el código del producto ni se publicó actualización.
- [ ] Reproducción del error físico de cámara/objeto en entorno 3D real (**bloqueada por entorno**).
- [ ] Aprobación del orden revisado por el usuario (**pendiente**, sin impedir preparar H1 documental).

**Conclusión H0:** auditoría estática completada con límites claros. H1 puede definirse **documentalmente**; su aprobación final y la implementación requieren resolver los contratos ambiguos y verificar los errores activos.
