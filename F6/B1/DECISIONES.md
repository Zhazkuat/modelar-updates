# MODELAR · F6 · Bloque 1
## Acta consolidada de decisiones de diseño 01–37

**Fecha:** 29 de noviembre de 2026  
**Estado:** cuestionario cerrado; diseño aprobado en conversación, pendiente de revisión global y auditoría del código.  
**Build de referencia a auditar:** MODELAR v4.0.24 (`Modelar.html`, paquete `Modelar_v4_0_24_FASES_APROBADAS_EVALUACION.zip`).  
**Alcance:** Biblioteca contextual izquierda, consulta de recursos, entrada al visor inmersivo, colocación temporal de modelos y continuidad de estado.  
**No realizado:** programación, pruebas de ejecución F6, cambios al proyecto, commits ni publicación en el actualizador.

### 1. Registro fiel de las 37 decisiones

| N.º | Estado | Decisión y reglas aceptadas |
|---:|---|---|
| 01 | Aprobada | Biblioteca **inteligente, compartida y contextual**: solo aparece cuando el entorno la necesita; estados oculta, consulta o uso permitido. |
| 02 | Aprobada | Combina **categorías y dependencias (C)** con **búsqueda, recientes y favoritos (D)**; prioriza recursos correspondientes a la actividad. Una sola Biblioteca, sin duplicados. |
| 03 | Aprobada | **Explorador inteligente**: vista previa compacta y dependencias reales desplegables, sin abandonar la Biblioteca. |
| 04 | Aprobada | Acceso a colocación 3D mediante **+** desde el recurso; visor inmersivo oculta la interfaz. Barra con palomita, manita, + duplicar, Pasado, Futuro, Borrar y Cancelar. Regreso al punto exacto de la Biblioteca. |
| 05 | Aprobada | **Colocación continua**: + va preparando copias sucesivas; la palomita finaliza. La confirmación definitiva del lote se entiende en conjunto con decisiones 10 y 18. |
| 06 | Aprobada | **Preguntar antes de cancelar** si hay copias en la sesión: conservar, descartar todo o continuar colocando. Preservar objetos anteriores. |
| 07 | Aprobada | **Historial completo aislado por sesión**: colocaciones, movimientos, duplicaciones y eliminaciones, con Pasado/Futuro; una acción nueva tras deshacer elimina su rama de rehacer. |
| 08 | Aprobada | Barra **vertical, transparente y a la derecha** del visor inmersivo para las siete herramientas de colocación. |
| 09 | Aprobada | Barra de colocación **visible por defecto**; flecha manual para contraer/desplegar, sin ocultación automática por inactividad. |
| 10 | Aprobada | **Posición inicial inteligente**: al elegir un objeto colocable se accede al visor 3D, se busca lugar libre según terreno, cámara y tamaño; el modelo es **solo vista previa**, sin inserción definitiva antes de palomita. |
| 11 | Aprobada | **Buscar y después asistir**: ampliar búsqueda de espacio libre; permitir ajuste manual y **colisión voluntaria** entre modelos. No desplazar objetos anteriores. |
| 12 | Aprobada | **Señal discreta de colisión**, informativa, sin cambiar la apariencia principal ni bloquear la palomita. |
| 13 | Aprobada | **Borrar** únicamente vista previa y objetos de la **sesión actual**, nunca los preexistentes. Registrarlo en historial. |
| 14 | Aprobada | Al seleccionar papelera, activar **modo Borrar** y señalar en **rojo** todos los candidatos de esta sesión; desactivar y limpiar marcas al salir. |
| 15 | Aprobada | En modo Borrar, pulsar objeto rojo lo **elimina directamente** sin aviso; Pasado lo restaura. El modo continúa activo para más eliminaciones. |
| 16 | Aprobada | **Manita = movimiento inteligente**: arrastre sobre superficie con ajustes de altura y ejes tridimensionales; admite objetos flotantes y superpuestos. |
| 17 | Aprobada | **Control combinado**: arrastrar objeto = mover objeto; arrastrar espacio vacío = cámara; rueda = zoom; gestos sin interferencia. |
| 18 | Aprobada | **Una operación agrupada** para el historial general: al confirmar con palomita, todas las copias de la sesión se registran como un lote; Deshacer/Rehacer general afecta a ese lote. |
| 19 | Aprobada y corregida | **Ficha informativa y acceso rápido a Jugar**: consultar información/dependencias en Biblioteca, pero implementar o modificar materiales, animaciones, esqueletos y comportamientos avanzados corresponde a **Jugar**. |
| 20 | Aprobada | **Regreso exacto desde Jugar**: conservar categoría, búsqueda, filtros, desplazamiento, recurso y ficha; pasar a Jugar la referencia del recurso seleccionado. |
| 21 | Aprobada | **Botón Volver a Biblioteca** dentro del flujo desde Jugar; guardar no provoca regreso automático; gestionar cambios sin guardar de forma segura. |
| 22 | Aprobada | **Ocultar y conservar**: fuera del contexto útil, ocultar Biblioteca, pero recordar su navegación; nunca mantener herramientas ni gestos activos en segundo plano. |
| 23 | Aprobada | **Conservación inteligente entre escenas/proyectos**: conservar navegación reutilizable, revalidar compatibilidad y selección; nunca transportar operaciones pendientes ni destinos de otra escena. |
| 24 | Aprobada | **Compatibles primero**, con **Ver toda la Biblioteca** para consultar otros recursos e indicar restricciones sin duplicarlos. |
| 25 | Aprobada | **Acceso contextual combinado**: consultar Biblioteca desde Inicio y mostrar acceso en módulos donde sea funcional. Sin escena no se insertan objetos. |
| 26 | Replanteada / por precisar | La pregunta de entrada automática, + o doble clic no recibió selección de A–D. La respuesta introdujo **una paleta independiente con ojo para el modo inmersivo general**, ubicada arriba a la derecha. Debe distinguirse de la colocación iniciada desde un recurso. La interacción exacta clic vs + se verificará sin darla artificialmente por cerrada. |
| 27 | Aprobada | **Ojo inmersivo en cualquier módulo con visor 3D funcional** (Modelar, Escenarios, Jugar cuando corresponda); paleta arriba a la derecha, invisible cuando no se usa, reaparece translúcida con el puntero; ojo/Esc para salir. |
| 28 | Aprobada | **Pausar y recuperar el estado exacto**: sin mover ni cambiar objetos, transformaciones, selección, herramienta o trabajo temporal. Prioridad a corregir los errores actuales de restauración mediante pruebas. |
| 29 | Aprobada | **Restauración exacta de cámara** al regresar: posición, orientación, zoom, distancia y objetivo; también recuperar distribución de paneles y estado de edición. |
| 30 | Aprobada | **Salida inteligente y segura** mediante ojo o Esc: si no hay operaciones pendientes, salida inmediata; si las hay, ofrecer conservar, descartar o continuar. |
| 31 | Aprobada | **Dos controles independientes y contextuales**: ojo gobierna inmersión general; barra vertical gobierna únicamente colocación activa. Sin autoridades ni eventos cruzados. |
| 32 | Aprobada | **Transición inteligente entre módulos**: comprobar pendientes; resolver antes de abandonar; salir de inmersivo; entrar al nuevo módulo normal sin herramientas o gestos heredados. |
| 33 | Aprobada | **Galería inteligente**: cuadrícula adaptable de miniaturas y ficha compacta; integrada con filtros, búsqueda, recientes, favoritos y dependencias. |
| 34 | Aprobada | **Miniaturas con caché** generadas automáticamente; vista 3D interactiva desde ficha, sin alterar el modelo original ni renderizar todas las casillas en tiempo real. |
| 35 | Aprobada | **Invalidación y actualización inteligente de miniaturas** solo al detectar cambios reales y cuando sea necesario volver a mostrarlas. |
| 36 | Redefinida por alcance | **Diagnóstico, reparación y revinculación de dependencias faltantes no corresponden a Biblioteca**. Se reservan a un **apartado futuro aún no diseñado**. La Biblioteca conserva solo información pertinente, sin reparación avanzada. |
| 37 | Aprobada | **Orden de implementación determinado por auditoría** de solo lectura de la versión vigente y sus dependencias. No fijar el orden técnico por preferencia visual antes de inspeccionar el código. |

### 2. Modelo funcional acordado

**Biblioteca:** módulo lógico compartido. Solo aparece por autoridad contextual; en Inicio permite consultar, y con escena compatible permite acceso a colocación. Categorías, búsqueda, recientes, favoritos, ficha y galería no crean duplicados. Los recursos incompatibles pueden consultarse en «Ver toda la Biblioteca». Los filtros y la navegación sobreviven a ocultar el panel, pero operaciones activas nunca sobreviven cambios de contexto.

**Visor inmersivo general:** controlado por la paleta superior derecha con **ojo**. Al entrar, se ocultan paneles habituales; la paleta se vuelve invisible y se revela translúcida por proximidad del puntero. Al salir, se restauran exactamente cámara, interfaz y estado de edición. La inmersión puede estar disponible en cualquier módulo con visor 3D real y no debe cambiar datos del modelo.

**Colocación inmersiva de modelos:** al iniciar desde Biblioteca se guarda el estado exacto de origen. Se propone una ubicación libre; el objeto es solo una vista previa. Se permite reubicar, superponer voluntariamente, duplicar, borrar objetos de la misma sesión y deshacer/rehacer las acciones de la sesión. La **palomita** confirma una operación agrupada definitiva. La barra de colocación aparece solo durante esta sesión y no reemplaza el ojo general. Se restaura la Biblioteca al finalizar. Cualquier salida con trabajo pendiente debe resolverlo expresamente.

**Jugar:** recibe la referencia de recurso cuando se pulsa «Modificar en Jugar», sin configurar componentes desde la Biblioteca. El botón «Volver a Biblioteca» restaura el punto de origen y respeta su propio guardado.

### 3. Asuntos que deben verificarse en auditoría (no son cambios de decisiones)

1. **Pregunta 26, ruta de entrada.** La decisión 10 expresa «elegir un modelo abre visor», mientras la 4 define «+» y la 26 fue sustituida por la paleta del ojo. Verificar y documentar un contrato único: clic para ficha, + para colocación, o ambos, sin activar inserción por explorar. Evitar ambigüedades antes de codificar.
2. **Semántica de copias y Cancelar.** La decisión 5 habla de «confirmar una copia» con +, mientras las 10 y 18 exigen que **solo la palomita incorpore definitivamente el lote**. La alternativa «Conservar las copias» de la decisión 6 debe diseñarse sin crear un segundo guardado implícito. Propuesta a revisar: + acumula **copias provisionales de sesión**; «Conservar» dirige a una confirmación explícita equivalente a palomita, o al retorno al visor para pulsarla. Nunca persistir silenciosamente.
3. **Restauración exacta vs. cambios voluntarios.** Conservar exactamente los valores al entrar y salir del ojo cuando no se haya confirmado modificación. Definir snapshots, derechos de escritura y reversión. No deshacer acciones deliberadamente confirmadas al restaurar la cámara.
4. **Colisión y terreno.** Distinguir cálculo aproximado de ubicación libre, intersección de geometrías y colisión física Rapier. Permitir superposiciones voluntarias, respetando integridad y sin afirmar detección perfecta de todas las mallas sin verificar el motor.
5. **Alcance del roadmap F6.** El roadmap original habla de «Biblioteca siempre accesible», mientras la decisión 1 establece **visibilidad solo si es contextual**: esta última es la revisión aprobada para Bloque 1. El Inspector derecho y el panel inferior siguen perteneciendo a F6, pero **no** se han diseñado ni aprobado en este cuestionario. El visor inmersivo común amplía el alcance inicial y se debe presupuestar como subcomponente separado.
6. **Pruebas de Windows/Three.js/Rapier pendientes.** La build v4.0.24 continúa con estado técnico de evaluación, aunque F0–F5 estén aprobadas como producto. Las verificaciones que no se ejecuten no pueden darse por superadas.

### 4. Fuera de alcance de F6 Bloque 1

| Tema | Destino |
|---|---|
| Materiales, animaciones, esqueletos, comportamientos y configuraciones avanzadas | **Jugar**, como apartado de implementación/configuración; su diseño interno se definirá después. |
| Diagnóstico y reparación de modelos y archivos dependientes | **Apartado futuro sin nombre ni diseño aprobados**; no implementar en Biblioteca. |
| Inspector contextual derecho | **Otro bloque de F6**, según roadmap. |
| Panel inferior expandible Geometría/Deformar/Física, modos Objeto/Caras/Vértices y barra inferior | **Otro bloque de F6**, preservar lo existente. |
| Guardar y Salir con personaje animado | **F7** del roadmap. |
| Implantación de reglas generales del proyecto | Revisar al terminar el nuevo trabajo, según acuerdo anterior. |

### 5. Plan técnico propuesto, supeditado a auditoría

La decisión 37 impide imponer anticipadamente un orden definitivo. Esta **secuencia de dependencias** es provisional, no supone que se haya inspeccionado o modificado ya el código.

**A0 · Auditoría de solo lectura — obligatoria.** Releer `README.md`, `SSOT.md`, expediente, historial, manifest y roadmap vigentes de v4.0.24. Identificar punto de entrada, controladores reales de Biblioteca, selección, herramientas, visibilidad de módulos, F4/F5, cámara, gestor de escenas y proyectos, persistencia, historial general, capa de picking, colisiones y rutas hacia Jugar. Mapear DOM, handlers, dependencias, estados y posibles duplicidades; identificar causas comprobables de errores actuales de retorno. Entregar mapa de autoridades, riesgos y orden revisado antes de editar.

**A1 · Contratos de estado y autoridades.** Proponer estados `biblioteca_oculta/consulta/disponible`, `visor_normal/inmersivo`, `colocacion_inactiva/vista_previa/lote_pendiente` y gestor aislado de historial temporal, reutilizando autoridades ya existentes en vez de crear motores paralelos. Definir snapshots/restauración, alcance por módulo y señalización accesible.

**A2 · Biblioteca contextual y persistencia de navegación.** Contextos habilitados, ocultación segura, consulta desde Inicio, conservación de posición de galería, búsquedas/filtros/categorías y retorno desde Jugar. Evitar que el panel derecho siga duplicando acciones; su remoción visual requiere localizar los handlers originales primero.

**A3 · Galería, miniaturas y fichas.** Contrato de recurso compartido, catálogo único, favoritos/recientes, compatibilidad, fichas informativas y navegación por dependencias reales. Caché de miniaturas e invalidación diferida, vista 3D individual sin multiplicar renderizadores activos.

**A4 · Ojo inmersivo común.** Paleta superior derecha, revelación por hover/foco de teclado, Escape y control para salir; snapshots precisos de cámara/selección/paneles, suspensión segura de gestos y recuperación. Interacción modular validada.

**A5 · Colocación transaccional.** Barra derecha, vista previa sin persistencia, posición libre preferente, manita/cámara, colisiones informativas, duplicación continua, borrado rojo limitado a la sesión, historial temporal, confirmación agrupada y cancelación protegida.

**A6 · Integración y regresión.** Escenario con y sin escena, Biblioteca desde Inicio, cambio de proyecto, enlace con Jugar sin modificar internamente Jugar, cambio entre módulos, selección, cámara, controles F5, temas F4, accesibilidad y rendimiento. Verificar datos históricos, guardar/reabrir, deshacer/rehacer, copias, gestos y colisiones; distinguir pruebas automatizadas, navegador aislado y comprobación física Windows.

**A7 · Cierre de proceso, solo con autorización.** Consolidar documentación y respaldo, realizar pruebas posibles, solicitar **opcionalmente** un modelo 3D en el momento de preparar la publicación, generar HTML/ZIP/manifiesto y verificaciones, y publicar la entrega cerrada mediante el actualizador oficial; nunca anunciar un canal sin archivos remotos verificados. No procede en esta fase de planificación.

### 6. Criterios mínimos de aceptación futuros

- Sin escena se consulta la Biblioteca, pero no se inserta nada.
- En contextos incompatibles la Biblioteca no se muestra y no queda activa.
- Navegación Biblioteca → colocación/Jugar → regreso recupera punto de origen, sin herramientas fantasma.
- Ojo inmersivo dentro de visor 3D no modifica transformaciones, selección, cámara al volver ni trabajo pausado.
- No se inserta ninguna vista previa sin confirmación explícita.
- El historial de sesión es reversible y no invade el historial anterior; la palomita agrupa el lote.
- El modo Borrar marca en rojo solo recursos de la sesión y no elimina modelos anteriores.
- Las colisiones se priorizan evitar automáticamente, pero pueden aceptarse intencionalmente.
- La Biblioteca no implementa reparación de dependencias ni edición avanzada de Jugar.
- Nada de lo anterior modifica o borra proyectos personales.

### 7. Próxima entrega a revisar

**Auditoría F6/B1 de solo lectura**, usando la build v4.0.24 vigente y sus documentos. Resultado esperado: inventario de interfaces/controladores, matriz de autoridad y dependencias, conflictos confirmados en código, orden técnico por riesgo y pruebas de regresión. **Ningún cambio de código ni publicación sin una nueva instrucción del usuario.**

---

**Trazabilidad:** las 37 entradas proceden del cuestionario de esta conversación. La descripción de F6 en `03_ROADMAP_REMODELACION_MODELAR.pdf` establece Biblioteca izquierda, visor estable, Inspector derecho, panel inferior, conservación Objeto/Caras/Vértices y consulta sin escena; las respuestas posteriores del usuario precisan o modifican el diseño del Bloque 1. El README y SSOT de v4.0.24 se leyeron desde su ZIP local, solo como referencia documental; no se ejecutó auditoría del código.
