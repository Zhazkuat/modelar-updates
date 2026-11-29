# F5.8 — Matriz de aceptación T01–T20

**Estado:** 0/20 criterios cerrados para publicación estable. 16 con evidencia parcial automatizada, 4 pendientes de ejecución integral o física. Los resultados parciales **no** equivalen a aprobación del criterio.

| ID | Prioridad | Criterio del roadmap | Estado | Evidencia y limitación |
|---|---|---|---|---|
| T01 | P1 | Identidad coherente con Inicio | Parcial | Capas F5 y DOM real; inspección visual completa pendiente. |
| T02 | P1 | Símbolos originales reconocibles | Parcial | 31 símbolos SVG y controles; reconocimiento final del usuario pendiente. |
| T03 | P0 | Expansión estable sin parpadeos | Parcial | Pruebas F5.3 en DOM simulado; recorrido de escritorio real pendiente. |
| T04 | P1 | Nombre visible al seleccionar | Parcial | Etiqueta F5.3 implementada; inspección visual final pendiente. |
| T05 | P0 | Dependencias orbitales funcionales | Parcial | F5.4: Chromium aislado 10/10; sin editor completo. |
| T06 | P0 | Detención orbital precisa | Parcial | F5.4: pausa y selección aislada; prueba de puntero real pendiente. |
| T07 | P0 | Navegación jerárquica | Parcial | F5.4: dos niveles y regreso en banco aislado. |
| T08 | P0 | Una sola rama activa | Parcial | F5.4/F5.5: lógica comprobada en banco aislado. |
| T09 | P0 | Limpieza al cambiar canal | Parcial | F5.5: 23/23 en banco aislado; regresión completa pendiente. |
| T10 | P0 | Sin acciones accidentales ni botones fantasma | Parcial | Delegación/origen y deshabilitados en banco aislado; no motor completo. |
| T11 | P1 | Compatibilidad con 50 temas | Parcial | 50/50 recorridos en banco F5.6; 50 tarjetas en DOM real; inspección humana pendiente. |
| T12 | P0 | Persistencia y Día/Noche | Parcial | F4 previsualizar/cancelar y variantes en banco; permisos físicos pendientes. |
| T13 | P0 | Suspensión de animaciones ocultas | Parcial | F5.7: 33/33 aislado y 36/36 DOM real sin motor. |
| T14 | P0 | Rendimiento 3D preservado | Pendiente | Requiere medir escena y juego con Three.js real; no se estimó FPS de MODELAR. |
| T15 | P0 | Ratón y teclado | Parcial | F5.5 y F5.7 aislados; recorrido completo en Windows pendiente. |
| T16 | P1 | Movimiento reducido y contraste | Parcial | F5.7 aislado y DOM Chromium; contrastes forzados Windows pendientes. |
| T17 | P0 | Ventanas de escritorio | Pendiente | DOM probado a 1366×820; varias resoluciones y monitores reales pendientes. |
| T18 | P0 | Conservación de escenas, mundos y Biblioteca | Pendiente | Sin proyectos de usuario; esquemas/código F5.7 preservados, no persistencia real. |
| T19 | P0 | Windows y Rapier reales | Pendiente | Requiere Windows físico, permisos nativos y motor Rapier. |
| T20 | P0 | Actualización, documentación y reversión | Parcial | ZIP/README/SSOT/manifiesto y respaldo listos; actualizador oficial no activado ni probado. |

## Umbral de aprobación

- **P0: 15/15 requeridos** para publicar estable; **P1: 5/5 requeridos** para cerrar F5. Actualmente **ninguno está certificado íntegramente**.
- Se hicieron 62/62 comprobaciones estáticas F5.8, 36/36 casos Chromium sobre DOM real sin importar el módulo 3D, y se repitieron 46/46 estáticos y 33/33 Chromium aislado F5.7.
- La navegación directa del HTML íntegro devolvió `ERR_BLOCKED_BY_ADMINISTRATOR`. El motor Three.js/Rapier no se ejecutó en esta validación.
- Los indicadores de FPS 60/19 del banco F5.7 son **simulación de regulación**, no resultados de rendimiento del producto.
- Los archivos del usuario no están incluidos ni se han modificado.
