# MODELAR · F6 / Bloque 1 — Matriz H8 acumulativa

**Estado: regresión parcial. 0 pruebas certificadas de extremo a extremo.**

| ID | Caso | Estado | Evidencia y límites |
|---|---|---|---|
| T01 | Consulta Biblioteca desde Inicio sin escena | parcial | Implementación H2 y comprobación estática; falta navegador de aplicación completa |
| T02 | Ocultación de Biblioteca en contexto no funcional | parcial | Autoridad H2 conservada; falta cambio real de módulos |
| T03 | Cambio de escena y conservación de navegación | parcial | Controles H2; F6 rechaza token vencido en simulación; falta proyecto real |
| T04 | Cambio de proyecto y revalidación | pendiente | Requiere proyectos de prueba con motor completo |
| T05 | Buscar y filtrar recursos | parcial | Búsqueda por nombre y dependencia verificada en maqueta Chromium; pendiente catálogo/motor real. |
| T06 | Favoritos y recientes | parcial | Favoritos, orden reciente y unicidad verificados parcialmente en navegador aislado; falta persistencia real tras reiniciar. |
| T07 | Ver toda la Biblioteca | parcial | Ver toda / regresar a categoría comprobados con tres recursos en prueba aislada. |
| T08 | Ficha y dependencias | parcial | Ficha muestra categorías y dependencias declaradas; no modifica datos; faltan modelos complejos reales. |
| T09 | Miniatura inicial | parcial | Tarjeta y respaldo visual comprobados; miniatura real con WebGL no verificada. |
| T10 | Invalidar miniatura tras cambio | parcial | Invalidación por cambio de referencia de modelo probada en DOM aislado; regeneración GPU pendiente. |
| T11 | Vista previa 3D desde ficha | pendiente | Vista previa 3D implementada a demanda; falta ejecutar y girar un modelo real en Three.js. |
| T12 | Ir a Jugar y volver con mismo contexto | parcial | Jugar→Biblioteca conserva referencia/selección en flujo simulado; guardado F3 y JUGAR_NAV real pendiente. |
| T13 | Jugar con cambios sin guardar | pendiente | Guardado existente F3 preservado; la prueba física con proyecto sin guardar no se ejecutó. |
| T14 | Ojo en visor 3D funcional | parcial | CSS/DOM Chromium aislado; no se ejecutó el motor completo |
| T15 | Salida con ojo restaura cámara | parcial | Snapshot y simulación previa H5; requiere Three.js físico |
| T16 | Escape y diálogo para pendientes | parcial | DOM y ruta JS comprobados; no interacción real en visor |
| T17 | Cambio de módulo mientras está inmersivo | pendiente | Controladores identificados, prueba con motor no ejecutada |
| T18 | Pausar y recuperar herramienta | parcial | Se bloquea entrada con gesto activo; reanudación de gesto a medio ejecutar no implementada |
| T19 | Entrar a colocar sin persistir | parcial | Simulación: objetos temporales fuera de workspace; falta guardado real |
| T20 | Buscar posición inicial libre | parcial | Búsqueda AABB en código y simulación; falta geometría/terreno real |
| T21 | Superposición voluntaria | parcial | Código informa sin bloquear; falta picking/motor real |
| T22 | Manita mueve solo recurso provisional | parcial | Estado local y captura de eventos identificados; falta interacción real de ratón |
| T23 | Arrastrar fondo/rueda controla cámara | pendiente | Necesita OrbitControls real y gestos físicos |
| T24 | Barra visible, contraíble y contextual | parcial | Chromium CSS aislado: 12/12, sin aplicación completa |
| T25 | Duplicación continua | parcial | VM H7: copias temporales y deshacer/rehacer; falta escena real |
| T26 | Borrado rojo restringido a sesión | parcial | VM H7: elimina solo candidatos y recupera; falta raycast físico |
| T27 | Pasado/Futuro local | parcial | VM H7: historial local, restaura/copias y descarta rama redo |
| T28 | Palomita confirma y regresa a Biblioteca | parcial | VM H7: un registro global para lote; falta persistencia real y paneles |
| T29 | Cancelar con copias | parcial | Diálogo nativo CSS; API confirma/descarta/continúa; falta prueba E2E |
| T30 | Deshacer y rehacer lote global | parcial | VM H7: acción global 1 por lote; aplicación real usa applyEditorState, no probada |
| T31 | Regresión de F4/F5 | parcial | Controladores conservados y DOM sintáctico; faltan 50 temas/órbitas interactivos |
| T32 | Motor, permisos y reversión | pendiente | Sin Windows físico ni carpeta madre; navegador completo bloqueado por política |

## Mediciones

- static_checks: 28/28
- gallery_dom_chromium: 31/31
- h7_vm_session: 38/38
- css_chromium_isolated: 12/12
- inline_js_scripts: 20/20
- dom_ids: 459
- dom_id_duplicates: 0
- full_app_browser: ERR_BLOCKED_BY_ADMINISTRATOR

**Resumen:** 26 parciales; 6 pendientes. Las parciales requieren validación real.

**No superado/pendiente:** proyecto físico Windows, motor Three.js/Rapier completo, apertura de app, cámara/gestos, guardado/reapertura, permisos, actualizador.
