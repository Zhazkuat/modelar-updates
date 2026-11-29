# SSOT — MODELAR v4.0.22 · F4 Visuales · EVALUACIÓN

**Único ejecutable:** `Modelar.html`. **Versión anterior:** 4.0.21.20. **Autoridad del proyecto:** `Modelar_proyecto.modelar.json` en carpeta madre, sin migración y sin cambios de esquema. **Autoridad visual:** `window.ModelarF4` y `localStorage:modelar.visual.settings.v1`, sincronizable en `Modelar_apariencia.json` con permiso.

## Autoridad de apariencia

- Paletas originales de seis roles: fondo, superficie, texto, principal, secundario y acento; 50 ids y 300 códigos exactos, variantes Día/Noche derivadas.
- `ModelarF4.open()` inicia un borrador; cambios se previsualizan globalmente y **no** se guardan antes de Aplicar. Cancelar revierte.
- Automático: Día 07:00-18:59, Noche 19:00-06:59 hora local. La selección manual de paleta fija la variante visible hasta reactivar Automático.
- Solo la identidad visual de la interfaz adopta los tokens; colores y materiales de objetos 3D NO se alteran.
- No se modifica el archivo principal de proyecto. La escritura de preferencias en carpeta madre es independiente, requiere permisos y confirma lectura del mismo texto.

## Publicación

F4 se publica solo como evaluación con pruebas F4 Chromium Linux. Permisos físicos reales de carpeta en Windows, Rapier y regresión completa están pendientes. Conservar `versiones/Modelar_v4_0_21_20.html` para reversión.

---

## SSOT histórica F3 (conservada)

# SSOT — MODELAR v4.0.21.20 · F3 ACEPTADA · PUBLICACIÓN PENDIENTE

**Ejecutable único:** `Modelar.html`. **Base:** v4.0.21.19. **Modelo de datos:** sin migración. **Autoridad física:** `Modelar_proyecto.modelar.json` dentro de carpeta madre; IndexedDB es recuperación.

## Estados de navegación

Inicio → Modelar → Galería de Escenas → Editor. Desde el editor, Regresar → Galería, Inicio → pantalla principal. La galería usa un único estado `selectedId`; el editor sigue usando `activeSceneId`. Las previsualizaciones no cambian `activeSceneId`. `ModelarInicioBridge`, `syncUIAuthority`, `CONTEXT_AUTHORITY` y controladores existentes siguen gobernando las transiciones.

## Persistencia y seguridad

Antes de salir del editor, incluso desde el acceso directo a Jugar, se exige referencia a carpeta madre, permiso readwrite, archivo existente coherente con la revisión esperada, escritura mediante `queueProjectCommit`, resultado `folderSaved` y relectura desde `ModelarFolderStore.read` con `saveId` coincidente. Si no se confirma, la salida se cancela y permanece el editor. Si no existe permiso de carpeta, solo hay recuperación de navegador, no guardado físico.

La eliminación definitiva de escenas se mantiene deshabilitada incluso en el panel heredado. La copia de seguridad preexistente no sustituye la Papelera segura. Biblioteca accesible sin escena en modo consulta, inserción bloqueada cuando no hay escena.

## Galería y rendimiento

Dos tarjetas de creación; las escenas existentes se generan desde `modelarScenes[]` y snapshots del propio modelo. Three.js ObjectLoader parsea un grupo independiente; se agrega relieve/materiales de terreno si están serializados. IntersectionObserver crea vistas cuando están visibles, un único visor seleccionado gira, se libera en salida o visibilidad perdida. Se respeta `prefers-reduced-motion`. Fallback accesible si falla la miniatura.

## Módulos excluidos y decisiones futuras

No introducir motor nuevo de historial, libro/flechas, ramificación de operaciones, Duplicar/Clonar piezas, agrupación nueva, IDs/restauración de Biblioteca, Papelera de 30 días o F4–F8. Estas decisiones siguen aprobadas para posteriores fases.

## Calidad / publicación

**Estado:** candidata no aprobada. Las 22 pruebas F3 siguen pendientes de ejecución observacional real (ver CHECKS). El feed oficial sigue en v4.0.21.19 hasta completar las condiciones críticas. No se incluye ni se sobreescribe ningún proyecto personal.

## Estado de publicación · 28-11-2026

F3 aceptada por el usuario; cambios aún en rama de trabajo, sin fusionar en `main` ni modificar `release.json`. La suite automatizada incluye validación separada de almacenamiento (sin navegador), diagnóstico de arranque Edge y regresiones en navegación/OPFS; ninguna prueba que falle o quede inconclusa se considerará aprobada.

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
