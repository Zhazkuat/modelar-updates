# MODELAR — F6/Bloque 1 · H1 — Contratos de estados, autoridad y reversión

**Fecha:** 29 de noviembre de 2026  
**Estado:** especificación técnica elaborada, **pendiente de revisión y aprobación**; no implementada.  
**Base:** H0 estático sobre v4.0.24, decisiones D01–D37 y roadmap F6/B1.  
**Principio:** la autoridad real no se duplica. F6 debe respetar `CONTEXT_AUTHORITY`, `syncUIAuthority`, `JUGAR_NAV`, `WORLD_TOOL_AUTHORITY`, guardado existente, apariencia F4 y presentación F5.

## 1. Propiedad y responsabilidades

| Propietario | Control y capacidad | Prohibición |
|---|---|---|
| `CONTEXT_AUTHORITY` existente | Autorizar transición funcional, limpiar gestos abandonados, invalidar operaciones de contexto | No convertir su `leave()` destructivo en una supuesta pausa exacta. |
| `syncUIAuthority` existente | Habilitar/ocultar acciones efectivamente disponibles | No depender de ocultación CSS como autorización funcional. |
| `JUGAR_NAV` + guardado/F3 existentes | Entrar/salir de Jugar, validación de guardado, tareas y autorizaciones | No forzar cambio si falla guardado físico o hay trabajo pendiente. |
| `WORLD_TOOL_AUTHORITY` existente | Propiedad del modo `anadir` del editor de mundos | No reutilizarlo como dueño del ojo inmersivo general. |
| F4 / F5 existentes | Temas, 50 paletas, modos visuales, iconografía y órbitas de presentación | F6 no implementa una segunda autoridad visual ni reescribe preferencias. |
| Adaptador F6 futuro | Estado de **presentación** de Biblioteca e inmersión; snapshots y token de sesión, bajo control de autoridades anteriores | No guardar, mover o eliminar modelos por cambiar su propio estado de vista. |
| Transacción F6 futura | Preparar objetos temporales y comandos locales; solicitar commit atómico al controlador funcional del escenario/mundo | No escribir al registro global ni al proyecto antes de la confirmación explícita. |

**Regla de titularidad:** un clic tendrá un único destinatario operativo. Cuando cambie la generación de contexto, los callbacks asíncronos antiguos perderán validez; no crear una nueva autoridad competidora.

## 2. Estados mínimos

### 2.1 Biblioteca

- `oculta`: el contexto no tiene uso real o pertenece a otra pantalla; no hay acciones disponibles.
- `consulta`: se navega y se previsualiza, pero no existe destino válido para colocar; Inicio y escenas ausentes son ejemplos.
- `colocacion_habilitada`: recurso **colocable**, módulo y escena/mundo compatibles, sin bloqueo activo.

**Transiciones:** `oculta ↔ consulta ↔ colocacion_habilitada` según el contexto **y la selección real**, no solo la pestaña visible. El cambio de entorno conserva estado de navegación, pero no gestos, permisos vencidos ni operaciones pendientes. La ficha de dependencias siempre es informativa.

### 2.2 Ojo inmersivo general

- `normal`: visor con interfaz habitual.
- `entrando`: validar bloqueos, resolver o suspender herramienta de forma segura y capturar snapshot completo **antes** de ocultar.
- `inmersivo`: paneles normales ocultos, paleta del ojo superior derecha recuperable por puntero y teclado; cámara temporal utilizable.
- `saliendo`: resolver operación pendiente, invalidar eventos tardíos, devolver cámara/UI/herramienta a estado original, comprobar invariantes.

**Transiciones:** `normal → entrando → inmersivo → saliendo → normal`. En caso de error se revierte a `normal` mediante snapshot intacto; si alguna operación no admite pausa segura, **la entrada se bloquea** con explicación y opciones, sin simular estado guardado.

### 2.3 Sesión de colocación

- `inactiva`: no existe objeto temporal.
- `vista_previa`: una copia temporal visible y ajustable; no figura en guardado ni historial global.
- `lote_pendiente`: una o más copias «fijadas visualmente» dentro de la sesión y una vista previa siguiente.
- `confirmando`: se valida contexto, se consolida todo el lote como **un único cambio**.
- `cancelando`: diálogo conservar/descartar/continuar; la opción conservar exige confirmación explícita del lote.

**Transiciones:** `inactiva → vista_previa ↔ lote_pendiente → confirmando → inactiva` y `vista_previa/lote_pendiente → cancelando → [confirmando | inactiva | estado previo]`. No hay ruta `vista_previa → persistencia` sin confirmación de usuario.

## 3. Contexto y snapshots de retorno exacto

**Capturar al entrar** (sin `applyEditorState` ni serializar/reconstruir mallas):

- Identidad de módulo/escena/mundo y generación de `CONTEXT_AUTHORITY`; recurso y selección por identificador estable, no referencia DOM obsoleta.
- Cámara: vector de posición, orientación/cuaternión, objetivo del `OrbitControls`, `zoom`, `fov` o parámetros ortográficos, `near`, `far`, proyección/aspecto cuando corresponda, parámetros de orbit/pan y estado de habilitación. Restaurar sin interpolación, damping residual ni autoajuste inesperado.
- Editor: modo Objeto/Caras/Vértices, herramienta real y subherramientas, gizmo, selección, geometría/transformaciones existentes, estado de manos/puntero y transacción suspendida cuando sea pausables.
- UI: visibilidad y dimensiones de paneles, página de navegación, sección/ficha abierta, filtros, búsqueda, favoritos/recentes visibles, `scrollTop`, ruta origen, foco previo y estado de pestañas.
- Estado de contexto async: token de carga/operación e ID de escena/mundo para rechazar resultados tardíos.

**Nunca usar** `captureEditorState()` como sustituto de este snapshot: en v4.0.24 incluye `physicalSynchronizeProfiles(workspace)` y serialización completa; `applyEditorState()` destruye/reconstruye y deselecciona. Se propone un snapshot **puro e inmutable** para inmersión y navegación, separado del formato de guardado.

**Invariante de recuperación:** antes y después de un ciclo ojo-entrar/ojo-salir sin edición confirmada, cada objeto mantiene el mismo UUID, padre, posición, cuaternión, escala, selección y datos; la cámara recupera su posición, orientación y objetivo. Las operaciones confirmadas explícitamente **no** se revierten al restaurar la UI.

## 4. Permisos y matriz de eventos

| Acción | Condición obligatoria | Efecto autorizado | Al fallar |
|---|---|---|---|
| Abrir Biblioteca | Entorno funcional o Inicio de consulta | Solo navegación y render de fichas | Ocultar; no persistir cambio |
| Ver ficha | Recurso resoluble | Selección informativa y dependencias reales | Ficha de ausencia; no eliminar |
| Abrir colocación | Recurso colocable + escena/mundo válido + guardado no bloqueado | Crear copia temporal aislada | Mantener Biblioteca y explicar |
| Activar ojo | Visor 3D operativo; herramienta segura para pausar o resolver | Snapshot y ocultación de paneles | Permanecer en interfaz anterior |
| Mover con manita | Sesión vigente + objeto temporal propio + puntero válido | Transformación provisional local | Ignorar el evento |
| + Duplicar | Vista previa propia válida | Fijar copia **provisional** y crear siguiente | No crear duplicado global |
| Borrar | Modo Borrar + UUID de copia **de esta sesión** | Ocultar/quitar temporal y registrar undo local | Prohibir borrar modelo preexistente |
| Pasado/Futuro | Sesión vigente + comando local disponible | Undo/redo local; nueva acción descarta rama redo | Sin modificar historial global |
| Palomita | Contexto original vigente + operación valida + usuario confirma | Commit atómico del lote y una entrada global | Revertir íntegramente y dejar sesión recuperable |
| Cancelar | Sesión activa | Diálogo; conservar exige confirmar explícitamente, descartar revierte el lote | No persistir implícitamente |
| Salir con Esc/ojo | Sin pendientes o luego de resolverlos | Restauración exacta de cámara/UI/selección | Permanecer si la restauración no es segura |
| Ir a Jugar | Recurso válido + ruta y guardado autorizados | Transferir ID y contexto de origen; no edición en Biblioteca | No navegar si falla salida protegida |
| Volver de Jugar | Cambios guardados/resueltos | Restaurar Biblioteca al punto exacto; refrescar miniaturas obsoletas | Mensaje de recurso faltante, nunca perder sesión |

## 5. Transacción de lote y reversión

1. Al crear sesión, registrar `{sessionId,contextGeneration,sceneId/worldId,sourceResourceId}` y snapshots de navegación y cámara.
2. Cada copia provisional obtiene su propio identificador **de sesión**, nunca se presenta como objeto persistido y no entra en `workspace` serializable sin un sistema de exclusión verificable.
3. `+` **no guarda**; prepara una nueva copia de vista previa y deja la anterior colocada solo dentro de la sesión. Permite N copias y colisiones intencionales señaladas discretamente.
4. La manita y el raycast del fondo se excluyen mutuamente: seleccionar la copia para arrastrar no debe girar cámara ni iniciar gesto del editor anterior; si se arrastra el fondo, no cambia la transformación de copia.
5. La papelera tiñe en rojo exclusivamente copias con `ownerSessionId` coincidente. Clic en rojo elimina directamente esa copia; cada baja es deshacible.
6. Historial local con comando reversible `{tipo, id, antes, después}` para añadir/mover/duplicar/eliminar; al ejecutar acción nueva después de deshacer, vaciar redo local.
7. La palomita prepara y valida el conjunto de copias restantes, hace **un commit atómico** con registro `undo/redo` general único y regresa al snapshot de Biblioteca. Si falla cualquier alta, revierte todas las altas de ese intento y conserva el trabajo temporal cuando sea posible.
8. Cancelar con lote ofrece `Conservar`, `Descartar` y `Continuar`; **Conservar** abre o ejecuta la misma confirmación explícita que la palomita, con etiqueta inequívoca; no se guarda automáticamente.
9. Finalizada la sesión, invalidar tokens asíncronos, desconectar manejadores temporales, liberar geometrías auxiliares y borrar resaltados rojos. La Biblioteca vuelve al mismo scroll, filtro, búsqueda, categoría y ficha.
10. La restauración del visor no deshace el lote confirmado: solo restaura el contexto de trabajo anterior y sus transformaciones **no editadas**.

## 6. Colisiones: contrato honesto

- Posición inicial: buscar primero un punto válido sobre terreno según raycast y volumen aproximado (`Box3`/bounding volumes); ampliar radio en varios intentos con límite finito.
- Si no se encuentra, permitir reubicación manual asistida y marcar intersección como dato **informativo**, no bloqueo.
- Si el usuario superpone intencionalmente, se permite confirmar, excepto restricciones fundamentales del motor/datos (coordenadas no finitas, escena inválida).
- No prometer test exacto de contacto malla contra malla; Rapier puede emplearse solo si el motor tiene autoridad y está disponible, sin crear simulador paralelo.
- Objetos preexistentes nunca se empujan, borran ni mueven automáticamente para hacer espacio.

## 7. Clic, botón +, ojo y Cancelar — resolución de ambigüedades

**Propuesta técnica P1 — no aprobada todavía:** conservar **dos caminos complementarios** para un objeto 3D colocable con escena válida: clic en la **tarjeta** abre directamente el visor de colocación (D10); botón **+** abre el mismo flujo como acceso explícito (D04). Un control independiente **Información** abre la ficha (D03/D19). Sin escena o recurso no colocable, clic en tarjeta abre **solo la ficha**; + está ausente o deshabilitado. Esto concilia las declaraciones explícitas sin usar el ojo para insertar. El ojo solo entra en **inmersión general**, no crea objetos.

**Propuesta técnica P2 — no aprobada todavía:** la opción de Cancelar «Conservar copias» solicita una **confirmación afirmativa del lote** (misma ruta de la palomita). «Descartar» revierte el lote provisional; «Continuar» reanuda exactamente. La palabra «confirmada» usada antes para + se entiende como **fijada provisionalmente dentro de la sesión**, jamás guardada en el escenario.

**Por qué no están cerradas:** la respuesta a la pregunta 26 sustituyó las alternativas por el diseño del ojo general; no seleccionó explícitamente la ruta de clic/+ definitiva. La entrada con Cancelar y la palomita tienen dos textos históricos distintos. La implementación debe esperar revisión de P1/P2, para no decidir contra la intención del usuario.

## 8. Condiciones para pausar/restaurar una herramienta

**Pausable:** lectura estable del estado transitorio, puntero liberado de forma segura, ningun callback pendiente puede aplicar mutaciones mientras el ojo está activo; conserva exactamente sus valores y puede reanudar sin reejecutar el gesto.

**No pausable:** pintura de terreno a mitad de pincelada, edición de vértices a medio arrastre, transformaciones que actualmente `finishGestures()` convierte en registro, física en marcha o guardado activo, **hasta demostrar lo contrario con pruebas**. En estos casos: avisar y pedir terminar/descartar/continuar antes de entrar, no invocar ciegamente `CONTEXT_AUTHORITY.leave()`.

**Salida:** Esc y el ojo usan un solo protocolo; `blur`, pérdida de visibilidad, cambio de escena/módulo y carga async invalidan gestos/tokens vencidos. Restauración exacta validada con snapshots de antes/después y sin cambios de proyecto cuando solo cambia la vista.

## 9. Contratos de persistencia y ruta a Jugar

- **Biblioteca única:** fuente de identidad `libraryItems`, catálogo `catalogResourceList`; vistas de Modelar y Jugar no duplican objetos guardados. No cambiar esquema de `Modelar_proyecto.modelar.json` sin aprobación explícita.
- **Navegación:** estado UI temporal separado de datos de modelos; filtrado/favoritos/recientes no mutan modelos. Establecer persistencia propia de preferencias si se aprueba, sin mezclar con F4 ni F5.
- **Jugar:** enviar ID de recurso y restaurar punto de origen. `JUGAR_NAV` y `MODELAR_F3_GALLERY.requestExit` tienen prioridad y pueden exigir confirmación de archivo físico; no simular editor de recursos avanzado si no existe.
- **Vista previa 3D:** demanda explícita; miniatura no equivale a recurso; un fallo de miniatura no altera catálogo. Invalidar por cambio real en la revisión del recurso cuando esa revisión sea definible.
- **Actualizador:** ni `release.json` ni paquetes se tocan en H0/H1. Publicación solo después del proceso completo H8/H9, pruebas y autorización.

## 10. Matriz de aceptación de H1 documental

| ID | Criterio de diseño | Estado |
|---|---|---|
| H1-01 | Autoridades reutilizadas; sin duplicación de guardado/cámara/temas | **Definido** |
| H1-02 | Biblioteca oculta/consulta/colocación habilitada | **Definido** |
| H1-03 | Inmersión general con snapshot exacto y rollback | **Definido** |
| H1-04 | Sesión provisional + palomita como commit único | **Definido** |
| H1-05 | Borrado restringido a IDs de sesión; historial local | **Definido** |
| H1-06 | Colisiones opcionales, con advertencia discreta | **Definido** |
| H1-07 | Estado exacto de Biblioteca y Jugar | **Definido** |
| H1-08 | P1 clic/+ y P2 cancelar/conservar | **Propuesta; requiere revisión** |
| H1-09 | Contratos implementados y pruebas integrales | **No iniciado; etapas H2–H8** |

**Conclusión H1:** diseño técnico de estados, eventos y reversión **preparado**, no programado. H1 permanece pendiente de revisión de P1/P2 y validación de aceptación; no hay modificación del motor ni datos de usuario.
