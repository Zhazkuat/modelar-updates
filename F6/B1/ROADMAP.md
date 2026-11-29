# MODELAR — F6 / BLOQUE 1
## Roadmap integral de Biblioteca contextual, visor inmersivo y colocación 3D

**Documento:** F6-B1-ROADMAP · **Versión:** 1.0 (planificación) · **Fecha:** 29 de noviembre de 2026  
**Base documental:** cuestionario de 37 decisiones y roadmap general de remodelación de MODELAR.  
**Build de partida para futura auditoría:** v4.0.24, estado técnico de evaluación.  
**Situación:** diseño funcional definido; **sin auditoría F6 ejecutada, sin programación, sin publicación**.

> **Regla de ejecución:** el orden propuesto a continuación es **preliminar**. La decisión 37 exige que la auditoría de solo lectura determine el orden definitivo, con aprobación del usuario antes de modificar el código. Ninguna etapa de implementación se declara terminada en este documento.

## 1. Objetivo y resultados esperados

Convertir la Biblioteca de MODELAR en una experiencia **compartida, inteligente, contextual y ligera**, capaz de localizar y previsualizar recursos, mantener la continuidad del trabajo y habilitar la colocación de modelos mediante un visor 3D inmersivo seguro. La Biblioteca no duplicará catálogos ni sustituirá los apartados de modificación avanzada.

**Resultados verificables esperados:**

1. La Biblioteca aparece **solo cuando el entorno la necesita**. Se puede consultar desde Inicio sin escena, pero no insertar allí.
2. La galería presenta categorías, búsqueda, recientes, favoritos, filtros, fichas, dependencias informativas y miniaturas con caché; preserva el contexto de navegación.
3. El **ojo inmersivo general** funciona en los módulos con visor 3D operativo, con entrada/salida sin alteraciones involuntarias de objetos, cámara ni paneles.
4. Los modelos colocables se previsualizan sin persistir, pueden moverse/duplicarse/borrarse dentro de una sesión aislada y se confirman **en lote mediante palomita**.
5. El enlace a **Jugar** permite continuar modificaciones mayores en su apartado y regresar a la Biblioteca exactamente al punto de origen.
6. La recuperación de escenas/proyectos, los contratos de F4/F5 y el actualizador se preservan; las pruebas distinguen lo comprobado de lo pendiente.

## 2. Alcance y límites

### 2.1 Dentro de F6, Bloque 1

- Biblioteca compartida en el lado izquierdo: visibilidad contextual, consulta desde Inicio, navegación, categorías y compatibilidad.
- Galería adaptable y ficha de solo consulta: búsqueda, favoritos, recientes y navegación entre dependencias reales.
- Miniaturas generadas a demanda con caché e invalidación por cambios reales; vista previa 3D individual.
- Puente contextual **Biblioteca → Jugar → Biblioteca**, sin implementar la edición avanzada en Biblioteca.
- Paleta del ojo inmersivo general en el extremo superior derecho; ocultación por inactividad con reaparición al puntero y acceso por teclado.
- Barra vertical translúcida y desplegable **solo para colocación**: palomita, manita, +, Pasado, Futuro, papelera y Cancelar.
- Colocación 3D no destructiva: posición libre preferente, colisiones permitidas voluntariamente, historial temporal y confirmación agrupada.
- Restauración exacta de estado y transición segura entre entornos y módulos.

### 2.2 Diferido: no mezclar con este bloque

| Funcionalidad | Destino / límite |
|---|---|
| Inspector contextual derecho y acciones próximas al objeto | Bloque posterior de F6. No reorganizar todavía su diseño estructural. |
| Panel inferior Geometría / Deformar / Física; modos Objeto / Caras / Vértices | Bloque posterior de F6. Mantener su funcionamiento durante la regresión. |
| Configuración avanzada de materiales, esqueletos, animaciones y comportamientos | Jugar. Desde Biblioteca solo ficha y acceso contextual. |
| Diagnóstico, reparación y revinculación de dependencias faltantes | Apartado futuro aún sin diseño aprobado. No agregar herramientas de reparación a Biblioteca. |
| Guardar y Salir con personaje animado | F7. |
| Incluir las reglas de proyecto en su configuración oficial | Se revisará al finalizar el nuevo trabajo, por acuerdo previo. |

### 2.3 Precedencia documental

El roadmap general de F6 indicaba «Biblioteca siempre accesible»; la **decisión 1**, más reciente y expresamente aprobada, lo precisa: **visible solo donde sea funcional**. Se conserva la consulta sin escena cuando exista acceso válido, pero no un panel permanente en todos los entornos. F0–F5 ya están aprobadas como producto; el estado de evaluación técnica de v4.0.24 sigue siendo independiente.

## 3. Hitos y puertas de control

| Hito | Entrega concreta | Dependencias | Estado |
|---|---|---|---|
| **H0 — Auditoría** | Inventario real, autoridades, errores de restauración, riesgos y orden técnico definitivo | README, SSOT, expediente, build v4.0.24 | Pendiente; primero obligatorio |
| **H1 — Contratos** | Estados, permisos, snapshots, semántica de confirmar/cancelar, compatibilidad | H0 y validación de ambigüedades | Propuesto |
| **H2 — Biblioteca contextual** | Visibilidad correcta, consulta, continuidad y seguridad de transiciones | H1; sistema actual de escenas | Propuesto |
| **H3 — Galería y catálogo** | Fichas, miniaturas, caché, filtros, favoritos y recientes | H1–H2; contrato real de recursos | Propuesto |
| **H4 — Enlace con Jugar** | Ir/volver conservando exactamente el origen | H1–H2; rutas existentes a Jugar | Propuesto |
| **H5 — Ojo inmersivo** | Paleta, pausa, cámara/paneles/selección restaurados, Esc | H1; controles reales de cámara | Propuesto |
| **H6 — Colocación base** | Previsualizar, posicionar, mover y señalar colisión | H1 + H5; escena, picking y terreno | Propuesto |
| **H7 — Sesión transaccional** | Duplicar, borrar, historial aislado, confirmar lote, Cancelar | H6; historial y persistencia | Propuesto |
| **H8 — Regresión integral** | Matriz de pruebas, evidencias, errores y reversión | H2–H7 en orden revisado | Propuesto |
| **H9 — Cierre y actualizador** | Documentación, HTML/ZIP verificados y publicación autorizada | H8 + aceptación de usuario | No autorizado todavía |

**Interpretación:** salvo H0, esta numeración identifica **paquetes de trabajo y dependencias**, no obliga a programarlos en ese orden. H0 producirá una planificación revisada que podrá reordenarlos, combinarlos o subdividirlos si el código lo exige.

## 4. Desglose técnico por hito

### H0 — Auditoría de solo lectura (bloqueante)

**Objetivo.** Reconocer la arquitectura real antes de diseñar código y localizar los defectos actuales de recuperación de estado.

**Actividades:**

- Releer el `README.md` vigente, `SSOT.md`, `EXPEDIENTE.md`, `CAMBIOS.md`, roadmap general, `manifest.json` y matriz de validación; confirmar versión y respaldo de partida.
- Inspeccionar el único `Modelar.html` v4.0.24 sin editarlo. Catalogar DOM, eventos, paneles, rutas de Inicio/Modelar/Escenarios/Jugar y visibilidad actual de Biblioteca.
- Mapear `CONTEXT_AUTHORITY`, `syncUIAuthority`, F4 y presentación F5, las transiciones de módulo, las autoridades de guardado y los gestos activos.
- Seguir los flujos reales de escenas/proyectos, selección/picking, cámara y controles orbitales; verificar dónde existen duplicidades de «Carpeta y biblioteca» y sus manejadores.
- Investigar con pruebas reproducibles los errores de cámara/objeto/selección al entrar y salir de vistas o herramientas; no afirmar una causa sin evidencias.
- Localizar catálogo de recursos, identidad de modelos, relaciones, miniaturas, acceso a Jugar, historial, persistencia y posibles soportes de colisión (geométrica/física).
- Establecer **orden definitivo basado en riesgo** y documentar lo no implementado, inaccesible o no verificable.

**Entregables:** `AUDITORIA_F6_B1.md`, inventario de controladores/eventos, mapa de autoridad, matriz de riesgos, requisitos técnicos y orden revisado.  
**Puerta de salida:** fuente de verdad identificada, conflictos documentados y propuesta de ejecución aceptada; **no se editó código**.

### H1 — Contratos de autoridad, vida útil y reversión

**Objetivo.** Evitar herramientas «vivas», inserciones prematuras, cambios de cámara/objeto y pérdida de contexto.

**Actividades:**

- Reutilizar la autoridad operativa existente; describir la separación entre **Biblioteca**, **inmersión general** y **sesión de colocación** sin crear motores o autoridades paralelos.
- Contrato de Biblioteca: `oculta`, `consulta`, `colocación habilitada` con precondiciones objetivas.
- Contrato de inmersión: `normal`, `entrando`, `inmersivo`, `saliendo`; definir snapshot de cámara (posición, cuaternión/orientación, objetivo, proyección/zoom), paneles, foco, selección y herramienta pausada.
- Contrato de colocación: `inactiva`, `vista previa`, `lote pendiente`, `confirmando`, `cancelando`; ninguna mutación persistente antes de confirmación explícita.
- Definir transacciones, ownership de objetos y límites del historial temporal. Separar objetos preexistentes de candidatos en sesión.
- Resolver documentalmente los **dos puntos ambiguos**: clic/ficha frente a +/entrada, y + provisional frente a palomita/Cancelar.
- Prever foco, Escape, teclado, pérdida de foco, visibilidad y fallos de restauración; mantener accesibilidad.

**Entregables:** contrato de eventos/estados, diagrama de transiciones, inventario de snapshots y reglas de rollback.  
**Puerta de salida:** cero rutas que inserten, borren o muevan objetos sin una autoridad y una confirmación definida.

### H2 — Biblioteca contextual y continuidad

**Objetivo.** Abrir únicamente donde tenga valor funcional y cerrar sin perder navegación ni heredar operaciones.

**Actividades:**

- Implementar las condiciones de visibilidad por módulo, escena activa y recurso/destino válido; permitir consulta desde Inicio.
- Distinguir **navegación conservada** de **herramientas/gestos cancelados** en cada cambio de ventana, escena y proyecto.
- Restaurar búsqueda, categorías, filtros, orden, scroll, recurso y ficha cuando regrese a un contexto compatible.
- Verificar de nuevo identidades y compatibilidad al abrir otro proyecto; no transferir destinos ni inserciones pendientes.
- Conservar botones, manejadores y rutas existentes aunque se oculte o reubique la superficie visual. No eliminar todavía el Inspector derecho fuera de este alcance.

**Entregables:** Biblioteca contextual verificable y matriz de permisos por contexto.  
**Puerta de salida:** en contextos sin utilidad la Biblioteca no estorba; sin escena hay consulta pero no inserción; no existen herramientas huérfanas.

### H3 — Galería compartida, fichas y miniaturas

**Objetivo.** Navegación visual eficiente sin duplicar recursos ni multiplicar renderizadores.

**Actividades:**

- Mapear recursos reales de la Biblioteca a una identidad única. Reutilizar las categorías existentes; no crear subapartados sin datos reales que lo justifiquen.
- Galería de miniaturas con columnas responsivas, estados vacíos y respaldo si falla una imagen.
- Búsqueda, filtros de contexto, «Ver toda la Biblioteca», recientes y favoritos sin copiar archivos ni objetos 3D.
- Ficha informativa con dependencias reales disponibles y vista previa interactiva solo bajo demanda; sin aplicar materiales, animaciones o esqueletos desde aquí.
- Caché de miniaturas, invalidación al cambiar realmente el recurso y regeneración diferida; evitar bloquear Three.js/Rapier y usar presupuesto de memoria.
- Preservar accesibilidad, etiquetas y comportamiento de teclado sobre tarjetas y controles, adaptando identidad F5 y temas F4.

**Entregables:** galería, ficha y caché con pruebas de consistencia.  
**Puerta de salida:** ninguna búsqueda o filtro modifica la Biblioteca original; las miniaturas corresponden al recurso y no degradan el visor principal.

### H4 — Puente con Jugar y retorno exacto

**Objetivo.** Transferir contexto sin implementar edición mayor dentro de Biblioteca.

**Actividades:**

- En ficha compatible, acceso **Modificar en Jugar**; enviar referencia estable, no una copia informal del recurso.
- Capturar contexto de origen: módulo, categoría, consulta, filtros, scroll, ficha y selección.
- Ofrecer **Volver a Biblioteca** cuando el flujo provenga de allí; respetar guardados y cambios pendientes de Jugar antes de navegar.
- Al regresar, recuperar la navegación precisa y refrescar vistas previas si hubo cambios guardados.
- Si la referencia deja de ser válida, informar con claridad y mantener una ruta de regreso sin fallar ni perder datos.

**Entregables:** navegación bidireccional y prueba de continuidad.  
**Puerta de salida:** Jugar conserva autoridad sobre sus ediciones; guardar no obliga a abandonar; regresar no altera objetos ni reactiva acciones antiguas.

### H5 — Modo inmersivo general independiente

**Objetivo.** Dar prioridad al espacio 3D sin perder ni modificar el estado anterior.

**Actividades:**

- Paleta con ojo en la esquina superior derecha, fuera de los controles de edición habituales. Se vuelve invisible en inmersión y reaparece translúcida al acercar puntero **o foco de teclado**.
- Ocultar paneles normales sin eliminar sus estados ni desenganchar manejadores; conservar encuadre, selección, foco y herramientas pausables.
- Al regresar por ojo o Esc, restaurar exactamente cámara, zoom, objetivo, paneles y trabajo pausado; evitar gestos residuales y clics dobles.
- Operación no pausables: resolver de forma explícita antes de entrar/salir. Diferenciar modo general de sesión de colocación.
- Al cambiar de módulo, resolver pendientes y salir del inmersivo antes de mostrar el nuevo contexto en su estado normal.

**Entregables:** ojo/contexto inmersivo probado en cada módulo con visor real.  
**Puerta de salida:** restauración exacta demostrada en pruebas, sin mutación silenciosa y sin pérdida de funcionalidad F4/F5.

### H6 — Colocación 3D: previsualización, posición y cámara

**Objetivo.** Proponer una ubicación útil y permitir mover el objeto sin convertirlo todavía en contenido definitivo.

**Actividades:**

- Abrir desde Biblioteca con snapshot del punto de navegación y del contexto de escena (una vez resuelto contrato clic/+ de H1).
- Calcular una **posición inicialmente libre preferente** según cámara, terreno, tamaño y ocupación; ampliar búsqueda si hace falta.
- Permitir sobreposición voluntaria. Distinguir advertencia visual **informativa** de bloqueo; no desplazar objetos preexistentes.
- Vista previa provisional que no se incorpore al guardado normal, exportación o historial general antes de confirmación.
- Manita: arrastre sobre superficie, altura/profundidad y ejes; fondo para control de cámara, rueda para zoom, sin conflictos de picking.
- Barrera de selección y estados: nunca afectar un objeto anterior por un arrastre destinado a la vista previa.

**Entregables:** una vista previa reubicable con cámara operativa y validación de no mutación.  
**Puerta de salida:** ningún gesto inserta silenciosamente; el usuario puede elegir una superposición intencional.

### H7 — Barra de colocación y transacciones de sesión

**Objetivo.** Permitir colocar múltiples copias con historial aislado, borrado seguro y confirmación explícita.

**Actividades:**

- Barra vertical transparente derecha, visible por defecto y contraíble manualmente mediante flecha; existe **solo durante colocación** y no reemplaza el ojo.
- Implementar siete acciones: **palomita**, **manita**, **+ Duplicar**, **Pasado**, **Futuro**, **Borrar** y **Cancelar**.
- `+`: preparar sucesivas copias provisionales. El trabajo de la sesión no se añade al historial general hasta que la **palomita** confirma el lote.
- Papelera: entrar en modo Borrar, destacar en rojo **solo copias de sesión**, clic para eliminar sin aviso; recuperación por Pasado.
- Historial temporal detallado de altas, traslados, duplicaciones y bajas; rehacer invalidado al ejecutar una nueva acción tras deshacer.
- Palomita: un commit atómico del lote al escenario y **una operación agrupada** en historial general; restaurar el punto exacto de Biblioteca.
- Cancelar con copias: ofrecer conservar/descartar/continuar sin introducir persistencia implícita; «Conservar» deberá conducir a una **confirmación explícita**.
- Al salir por ojo/Esc/cambio de módulo, usar el mismo protocolo de protección de trabajo pendiente, sin mezclar historial local con global.

**Entregables:** sesión transaccional completa y matriz de reversión.  
**Puerta de salida:** objetos previos inviolables; lote reversible como unidad; cancelar no guarda ni pierde trabajo sin decisión.

### H8 — Integración, regresión y verificaciones cruzadas

**Objetivo.** Validar F6/B1 sin sacrificar motor, datos ni fases aprobadas.

**Actividades:**

- Ejecutar pruebas estáticas de sintaxis/contratos, DOM/handlers, navegador aislado y motor completo cuando el entorno lo permita.
- Comprobar Inicio, Modelar, Escenarios, Jugar, escenas ausentes, cambio de proyecto, persistencia, Biblioteca compartida y navegación exacta.
- Revisar cámara, gestos, selección, objetos duplicados, colisión, Pasado/Futuro, cancelación y confirmación bajo errores y operaciones repetidas.
- Probar `Modelar.html` sin cambiar esquema de datos, respaldo y reversión, importación de proyectos de prueba y reabrir archivos guardados.
- Verificar F4 (50 temas, Día/Noche) y F5 (órbitas, 31 símbolos, foco, movimiento reducido, rendimiento), además de accesibilidad.
- Registrar separadamente validaciones físicas Windows, Three.js/Rapier y permisos reales, sin declararlas realizadas si no fue así.

**Entregables:** matriz de resultados, pruebas reproducibles, evidencias y listado de limitaciones.  
**Puerta de salida:** cero pérdidas de datos, cero inserciones/cambios silenciosos, regresiones P0 resueltas o señaladas como bloqueo.

### H9 — Cierre, paquete y actualizador oficial (solo después de autorización)

**Objetivo.** Cerrar un proceso completo, documentarlo y publicarlo correctamente; **no** es una acción de esta planificación.

**Actividades:**

1. Revisar junto con el usuario los resultados de H8 y obtener autorización de cierre/publicación.
2. Consolidar README/SSOT/expediente/historial/acta F6, versión y procedimiento de reversión.
3. **Justo antes de publicar**, ofrecer la posibilidad **opcional** de aportar un modelo 3D para ampliar la Biblioteca; no pedirlo al comenzar ni bloquear la publicación si no se aporta.
4. Si se aporta, revisar categoría, formato real y dependencias, e integrar **solo si es seguro y autorizado**; si requiere un apartado nuevo, diferir sin bloquear.
5. Empaquetar único `Modelar.html`, ZIP, manifiesto, pruebas, respaldo y SHA-256; excluir proyectos personales.
6. Publicar y verificar archivos remotos en el repositorio del actualizador; **actualizar `release.json` al final**, una vez comprobados artefactos y hashes.
7. Verificar detección de la nueva versión; informar resultado y evidencias sin afirmar instalación en el equipo del usuario.

**Entregables:** nueva build y paquete únicamente tras trabajo completado y aprobado.  
**Puerta de salida:** actualización reproducible, reversible, trazable y verificada; estado técnico declarado con exactitud.

## 5. Contratos transversales de aceptación

| Contrato | Condición no negociable | Referencias |
|---|---|---|
| Autoridad contextual | Solo aparecen accesos y acciones válidas; cambiar de contexto cancela gestos anteriores | D01, D22, D23, D32 |
| Biblioteca única | Un recurso = una identidad; múltiples vistas nunca duplican datos | D02, D03, D24, D33 |
| Consulta sin escena | Inicio permite revisar recursos; no existe inserción sin destino | D01, D25 |
| Sesión no destructiva | Vista previa y copias provisionales sin persistencia antes de confirmar | D04, D05, D10, D18 |
| Clic con responsabilidad | Selección/consulta y colocación no se confunden | D04, D10, D26 |
| Cámara protegida | Entrada/salida no altera encuadre original ni transformaciones de modelos | D17, D28, D29, D30 |
| Dos controles | Ojo general no gobierna acciones de barra de colocación | D08, D09, D27, D31 |
| Historial aislado | Cada sesión tiene undo/redo propio; lote confirmado aparece como un cambio global | D07, D13–D15, D18 |
| Colisión optativa | Preferir espacio libre, informar de intersecciones, nunca bloquear superposición voluntaria | D10–D12 |
| Jugar independiente | Biblioteca informa; Jugar implementa y modifica componentes avanzados | D19–D21 |
| Caché robusta | Miniatura actualizada según datos reales; sin render permanente por tarjeta | D33–D35 |
| Fuera de alcance | Diagnóstico/reparación no se implementan en Biblioteca | D36 |

## 6. Puntos abiertos para la auditoría

**O1 — Clic, botón + y ojo.** D04 describe entrada con +, D10 habla de seleccionar el modelo y entrar automáticamente, D26 incorpora un **ojo independiente**. El contrato final debe evitar que consultar una ficha provoque colocación. H0 deberá proponer las rutas exactas a partir del DOM real, para revisión antes de implementación. No se da una respuesta inexistente por aprobada.

**O2 — Copias provisionales y Cancelar.** D05 se formuló como «confirmar copia» pero D10 y D18 exigen **palomita como única confirmación persistente del lote**. El plan prioriza un lote provisional. En la opción «Conservar» de Cancelar, la interfaz debe solicitar una confirmación inequívoca, no escribir silenciosamente.

**O3 — Qué significa «estado exacto».** Capturar los valores antes del ojo, restaurarlos al salir y **no deshacer cambios deliberadamente confirmados** durante la sesión. Registrar si una herramienta puede pausarse o si se necesita resolver una operación activa primero.

**O4 — Colisiones.** Verificar capacidades reales de picking, raycast, cajas envolventes y Rapier. «Buscar espacio libre» no equivale a prometer intersecciones perfectas entre todas las mallas.

**O5 — Alcance real de Jugar.** El acceso «Modificar en Jugar» y la vuelta contextual se diseñan, pero no su editor interno. Si la función destino no existe todavía, mostrar un estado claro; no simular cambios o guardados.

**O6 — Compatibilidad y recursos existentes.** Favoritos, recientes, miniaturas y relaciones deberán adaptarse al esquema real. Sin evidencia de soporte, no se declara garantizado ningún formato o dependencia nueva.

## 7. Matriz inicial de pruebas (planes, no resultados)

| ID | Escenario | Criterio esperado | Medio propuesto |
|---|---|---|---|
| T01 | Abrir Biblioteca desde Inicio sin escena | Consulta disponible, inserción imposible | Chromium DOM + motor |
| T02 | Abrir módulo sin función de Biblioteca | Biblioteca oculta, acción inactiva | Chromium DOM |
| T03 | Cambiar entre escenas | Conserva navegación; cancela destino anterior | Motor + guardado |
| T04 | Cambiar de proyecto | Revalida recurso, filtro y permisos | Proyectos de prueba |
| T05 | Buscar y filtrar | Resultados correctos, sin duplicación | DOM + catálogo |
| T06 | Favoritos y recientes | Identidades estables, no copias de archivos | DOM + persistencia |
| T07 | Ver toda la Biblioteca | Muestra incompatibles solo para consulta | DOM |
| T08 | Ficha y dependencias | Solo relaciones existentes; sin edición avanzada | DOM + recursos |
| T09 | Miniatura inicial | Representa recurso y tolera fallo de render | Three.js navegador |
| T10 | Modificar recurso | Invalida solo miniatura relacionada | Cache + navegador |
| T11 | Abrir vista previa 3D | Un recurso a la vez, sin mutarlo | Three.js navegador |
| T12 | Ir a Jugar y regresar | Misma búsqueda/ficha/scroll al volver | Navegación + proyecto |
| T13 | Jugar con cambios sin guardar | Bloquea salida destructiva o confirma | Navegación |
| T14 | Abrir ojo desde visor operativo | Oculta paneles; estado original intacto | Motor navegador |
| T15 | Salir por ojo | Cámara y paneles restaurados exactamente | Cámara + DOM |
| T16 | Salir por Esc | Sin pendientes sale; con pendientes pregunta | Teclado + DOM |
| T17 | Cambio de módulo en inmersivo | Sin gestos huérfanos; nuevo módulo normal | Integración |
| T18 | Pausar herramienta | Objeto, selección y transformaciones idénticos | Motor + snapshots |
| T19 | Entrar a colocar | Vista previa no persistida | Guardar/reabrir |
| T20 | Posición inicial | Prefiere espacio libre sin mover existentes | Terreno + modelos |
| T21 | Superposición voluntaria | Permite confirmar con aviso discreto | Motor 3D |
| T22 | Manita sobre objeto | Mueve solo recurso provisional | Picking + cámara |
| T23 | Arrastrar fondo y rueda | Controla cámara sin mover objeto | Ratón + motor |
| T24 | Barra contextual | Solo en colocación; contraer/desplegar | DOM + accesibilidad |
| T25 | Duplicación continua | Acumula copias provisionales | Sesión + motor |
| T26 | Borrar rojo | Solo candidatos de sesión; elimina por clic | Sesión + picking |
| T27 | Pasado/Futuro local | Recupera cambios; invalida rama nueva | Historial |
| T28 | Palomita y salida | Un lote persistente; regreso exacto | Guardado + historial |
| T29 | Cancelar con copias | Conservar/descartar/continuar sin efecto oculto | Transacción |
| T30 | Deshacer lote desde escenario | Retira todo el grupo; rehacer lo restaura | Historial global |
| T31 | Temas F4 y controles F5 | Identidad visual, foco, órbitas intactas | DOM + visual |
| T32 | Motor, permisos y reversión | No pérdida de datos ni instalación implícita | Windows físico pendiente |

**Umbral:** ninguna prueba P0 de pérdida de datos, transformación involuntaria, duplicación persistente no autorizada o restauración defectuosa puede darse por aprobada sin evidencia. Distinguir: `pendiente`, `parcial`, `superada`, `fallida` y `no ejecutable en el entorno`.

## 8. Riesgos técnicos iniciales

| Riesgo | Prioridad | Prevención y verificación |
|---|---|---|
| R1: mover objeto al cambiar de vista o recuperar cámara | **P0** | Snapshot antes del cambio, restauración precisa, regresión antes/después de transformaciones |
| R2: registrar vista previa como objeto definitivo | **P0** | Ownership de sesión, commit exclusivo por palomita, guardado/reapertura de prueba |
| R3: eliminar modelos anteriores por selección equivocada | **P0** | Candidatos limitados a IDs creados en sesión, resaltado rojo, validación de autoridad |
| R4: perder escenario al salir/cancelar/cambiar módulo | **P0** | Transacciones, preflight de pendientes, rollback y prueba con proyecto de prueba |
| R5: duplicar controladores F4/F5 o romper botones del DOM | **P0** | Auditoría de eventos, reutilización de autoridad, regresión de manejadores |
| R6: miniaturas sobrecargan GPU/memoria | **P1** | Caché, render diferido y una vista 3D interactiva a demanda |
| R7: navegación restaurada con recurso ya inválido | **P1** | Validación por identidad al recuperar filtros/scroll/selección |
| R8: falsa promesa de detección de colisiones perfecta | **P1** | Identificar método real y declarar precisión/límites; permitir superposición |
| R9: acceso a Jugar no implementado realmente | **P1** | Auditar la ruta; deshabilitar/no fingir acciones inexistentes |
| R10: Escape/ocultación imposibles de usar sin ratón | **P1** | Foco, teclado, accesibilidad, Escape y movimiento reducido |

## 9. Reglas de documentación, respaldo y entrega

- **Antes de programar:** lectura obligatoria de README vigente, SSOT, expediente, roadmap, manifiesto y revisión de código real; respaldo reproducible de la build inicial.
- **Durante cada hito:** cambio localizado, prueba y registro de lo modificado/no modificado; checkpoint de reversión; validación del usuario cuando corresponda. No cambiar proyectos personales ni esquemas sin autorización.
- **Entre hitos:** no adelantar ventanas, herramientas o categorías reservadas para otros bloques. Las pruebas críticas deben repetirse.
- **Al completar el proceso:** entregar documentación coherente, HTML único, ZIP compatible, hashes, pruebas y respaldo; solicitud de modelo 3D **solo al preparar la publicación** y sin obligación de aporte.
- **En el actualizador:** publicar cada proceso completo y aprobado, no cada subpaso inconcluso. Confirmar archivos remotos antes de activar el feed; actualización local requiere consentimiento explícito.
- **Estado técnico:** aprobación de diseño ≠ implementación ≠ pruebas en Windows real. Una etapa solo se marca finalizada con su evidencia correspondiente.

## 10. Decisiones 01–37: matriz de trazabilidad completa

La tabla siguiente conserva el registro del acta aprobada y sus matices. **D26** no tiene respuesta de selección A–D porque se redefinió mediante la propuesta del ojo; **D36** delimitó el alcance en lugar de seleccionar una alternativa de reparación.

| ID | Estado de decisión | Regla funcional o aclaración acordada |
|---|---|---|
| D01 | Aprobada | Biblioteca **inteligente, compartida y contextual**: solo aparece cuando el entorno la necesita; estados oculta, consulta o uso permitido. |
| D02 | Aprobada | Combina **categorías y dependencias (C)** con **búsqueda, recientes y favoritos (D)**; prioriza recursos correspondientes a la actividad. Una sola Biblioteca, sin duplicados. |
| D03 | Aprobada | **Explorador inteligente**: vista previa compacta y dependencias reales desplegables, sin abandonar la Biblioteca. |
| D04 | Aprobada | Acceso a colocación 3D mediante **+** desde el recurso; visor inmersivo oculta la interfaz. Barra con palomita, manita, + duplicar, Pasado, Futuro, Borrar y Cancelar. Regreso al punto exacto de la Biblioteca. |
| D05 | Aprobada | **Colocación continua**: + va preparando copias sucesivas; la palomita finaliza. La confirmación definitiva del lote se entiende en conjunto con decisiones 10 y 18. |
| D06 | Aprobada | **Preguntar antes de cancelar** si hay copias en la sesión: conservar, descartar todo o continuar colocando. Preservar objetos anteriores. |
| D07 | Aprobada | **Historial completo aislado por sesión**: colocaciones, movimientos, duplicaciones y eliminaciones, con Pasado/Futuro; una acción nueva tras deshacer elimina su rama de rehacer. |
| D08 | Aprobada | Barra **vertical, transparente y a la derecha** del visor inmersivo para las siete herramientas de colocación. |
| D09 | Aprobada | Barra de colocación **visible por defecto**; flecha manual para contraer/desplegar, sin ocultación automática por inactividad. |
| D10 | Aprobada | **Posición inicial inteligente**: al elegir un objeto colocable se accede al visor 3D, se busca lugar libre según terreno, cámara y tamaño; el modelo es **solo vista previa**, sin inserción definitiva antes de palomita. |
| D11 | Aprobada | **Buscar y después asistir**: ampliar búsqueda de espacio libre; permitir ajuste manual y **colisión voluntaria** entre modelos. No desplazar objetos anteriores. |
| D12 | Aprobada | **Señal discreta de colisión**, informativa, sin cambiar la apariencia principal ni bloquear la palomita. |
| D13 | Aprobada | **Borrar** únicamente vista previa y objetos de la **sesión actual**, nunca los preexistentes. Registrarlo en historial. |
| D14 | Aprobada | Al seleccionar papelera, activar **modo Borrar** y señalar en **rojo** todos los candidatos de esta sesión; desactivar y limpiar marcas al salir. |
| D15 | Aprobada | En modo Borrar, pulsar objeto rojo lo **elimina directamente** sin aviso; Pasado lo restaura. El modo continúa activo para más eliminaciones. |
| D16 | Aprobada | **Manita = movimiento inteligente**: arrastre sobre superficie con ajustes de altura y ejes tridimensionales; admite objetos flotantes y superpuestos. |
| D17 | Aprobada | **Control combinado**: arrastrar objeto = mover objeto; arrastrar espacio vacío = cámara; rueda = zoom; gestos sin interferencia. |
| D18 | Aprobada | **Una operación agrupada** para el historial general: al confirmar con palomita, todas las copias de la sesión se registran como un lote; Deshacer/Rehacer general afecta a ese lote. |
| D19 | Aprobada y corregida | **Ficha informativa y acceso rápido a Jugar**: consultar información/dependencias en Biblioteca, pero implementar o modificar materiales, animaciones, esqueletos y comportamientos avanzados corresponde a **Jugar**. |
| D20 | Aprobada | **Regreso exacto desde Jugar**: conservar categoría, búsqueda, filtros, desplazamiento, recurso y ficha; pasar a Jugar la referencia del recurso seleccionado. |
| D21 | Aprobada | **Botón Volver a Biblioteca** dentro del flujo desde Jugar; guardar no provoca regreso automático; gestionar cambios sin guardar de forma segura. |
| D22 | Aprobada | **Ocultar y conservar**: fuera del contexto útil, ocultar Biblioteca, pero recordar su navegación; nunca mantener herramientas ni gestos activos en segundo plano. |
| D23 | Aprobada | **Conservación inteligente entre escenas/proyectos**: conservar navegación reutilizable, revalidar compatibilidad y selección; nunca transportar operaciones pendientes ni destinos de otra escena. |
| D24 | Aprobada | **Compatibles primero**, con **Ver toda la Biblioteca** para consultar otros recursos e indicar restricciones sin duplicarlos. |
| D25 | Aprobada | **Acceso contextual combinado**: consultar Biblioteca desde Inicio y mostrar acceso en módulos donde sea funcional. Sin escena no se insertan objetos. |
| D26 | Replanteada / por precisar | La pregunta de entrada automática, + o doble clic no recibió selección de A–D. La respuesta introdujo **una paleta independiente con ojo para el modo inmersivo general**, ubicada arriba a la derecha. Debe distinguirse de la colocación iniciada desde un recurso. La interacción exacta clic vs + se verificará sin darla artificialmente por cerrada. |
| D27 | Aprobada | **Ojo inmersivo en cualquier módulo con visor 3D funcional** (Modelar, Escenarios, Jugar cuando corresponda); paleta arriba a la derecha, invisible cuando no se usa, reaparece translúcida con el puntero; ojo/Esc para salir. |
| D28 | Aprobada | **Pausar y recuperar el estado exacto**: sin mover ni cambiar objetos, transformaciones, selección, herramienta o trabajo temporal. Prioridad a corregir los errores actuales de restauración mediante pruebas. |
| D29 | Aprobada | **Restauración exacta de cámara** al regresar: posición, orientación, zoom, distancia y objetivo; también recuperar distribución de paneles y estado de edición. |
| D30 | Aprobada | **Salida inteligente y segura** mediante ojo o Esc: si no hay operaciones pendientes, salida inmediata; si las hay, ofrecer conservar, descartar o continuar. |
| D31 | Aprobada | **Dos controles independientes y contextuales**: ojo gobierna inmersión general; barra vertical gobierna únicamente colocación activa. Sin autoridades ni eventos cruzados. |
| D32 | Aprobada | **Transición inteligente entre módulos**: comprobar pendientes; resolver antes de abandonar; salir de inmersivo; entrar al nuevo módulo normal sin herramientas o gestos heredados. |
| D33 | Aprobada | **Galería inteligente**: cuadrícula adaptable de miniaturas y ficha compacta; integrada con filtros, búsqueda, recientes, favoritos y dependencias. |
| D34 | Aprobada | **Miniaturas con caché** generadas automáticamente; vista 3D interactiva desde ficha, sin alterar el modelo original ni renderizar todas las casillas en tiempo real. |
| D35 | Aprobada | **Invalidación y actualización inteligente de miniaturas** solo al detectar cambios reales y cuando sea necesario volver a mostrarlas. |
| D36 | Redefinida por alcance | **Diagnóstico, reparación y revinculación de dependencias faltantes no corresponden a Biblioteca**. Se reservan a un **apartado futuro aún no diseñado**. La Biblioteca conserva solo información pertinente, sin reparación avanzada. |
| D37 | Aprobada | **Orden de implementación determinado por auditoría** de solo lectura de la versión vigente y sus dependencias. No fijar el orden técnico por preferencia visual antes de inspeccionar el código. |

## 11. Checklist de inicio del siguiente trabajo

- [ ] Confirmar que la fuente de trabajo sigue siendo la **build vigente** del actualizador (la v4.0.24 es solo la referencia de este documento).
- [ ] Leer de nuevo README, SSOT y expediente actuales; contrastar con el roadmap y acta.
- [ ] Realizar **H0 en modo de solo lectura**, sin editar `Modelar.html` ni ejecutar publicación.
- [ ] Presentar mapa de autoridades, riesgos comprobables y ruta técnica revisada de H1–H9.
- [ ] Resolver de forma explícita O1 y O2 antes de empezar a implementar la colocación.
- [ ] Aceptar un orden final por dependencias y proteger F0–F5.

**Conclusión:** el Bloque 1 queda **planificado y documentado**, no construido. La siguiente tarea autorizable es la **auditoría técnica de solo lectura H0**. El Inspector derecho y el panel inferior se planificarán en bloques independientes de F6.

---

**Fuentes consultadas (sin edición):** acta `MODELAR_F6_BLOQUE1_DECISIONES_01_A_37.md` (cuestionario de esta conversación); `03_ROADMAP_REMODELACION_MODELAR.pdf` del paquete de recuperación; `README.md` y `SSOT.md` dentro del paquete v4.0.24. Las propuestas de H0–H9, riesgos y pruebas son **planificación derivada**, no resultados de auditoría del código ni funciones ya implementadas.
