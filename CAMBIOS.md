# CAMBIOS — MODELAR v4.0.22 · F4 Visuales

**Tipo:** ACTUALIZACIÓN DE EVALUACIÓN autorizada. **Base:** v4.0.21.20 F3, ejecutable monolítico `Modelar.html`. **Fecha:** 2026-11-28.

## Novedades F4

- Galería de 50 paletas en Ajustes → Visuales, 10 familias con miniaturas y sus patrones exclusivos.
- Cada tema conserva sus seis códigos originales; se genera variante complementaria Día/Noche con identidad estética coherente.
- Vista previa colorea inmediatamente la interfaz; Aplicar confirma y guarda, Cancelar restaura.
- Personalización de seis roles cromáticos con contraste mínimo antes de aplicar.
- Brillos y sombras temáticos sin cambiar materiales, mallas o archivos de proyecto.
- Configuración de apariencia separada en navegador y `Modelar_apariencia.json` mediante autorización de carpeta; no altera `Modelar_proyecto.modelar.json`.
- Actualizador existente, respaldo y reversión preservados. Paquete oficial incluye manifiesto verificable por SHA-256 y documentación; no incluye datos personales.

## Calidad

Los ensayos de F4 en Chromium y de catálogo se completaron. Persisten pruebas pendientes de Windows con permisos reales, WebGL/Rapier y proyectos previos. Estado: **evaluación**. El canal solo se activa después de comprobar bytes del HTML/ZIP publicados.

---

## Historial previo F3 (sin alterar)

# CAMBIOS — MODELAR v4.0.21.20 · F3 Galería de Escenas

**Tipo:** ACTUALIZACIÓN F3 aceptada por el usuario; publicación retenida hasta validación funcional, no versión estable.
**Origen:** v4.0.21.19, Git commit `def52e2da44fbbd75c8687e8131f20191dd555cc`.
**Fecha:** 2026-11-28. **Feed remoto:** no activado para F3; canal oficial v4.0.21.19.

## Incluido exclusivamente en F3

- Nueva galería fullscreen dentro del único `Modelar.html`, adaptable a móvil y operable mediante teclado.
- Crear Modelado / Crear Entorno sin diálogo, con nombre único y apertura inmediata en editor.
- Tarjetas que se expanden y resaltan de forma exclusiva, `Entrar a editar` y menú discreto con Renombrar, Duplicar y Eliminar deshabilitado.
- Vistas de escena desde `snapshot.model` y `terrain` clonados de solo lectura, miniaturas bajo demanda, giro lento de selección visible y fallback si falla render WebGL.
- Renombrar conserva ID, geometría e historial; duplicar produce ID nuevo, snapshots e historial independientes.
- Regresar, Inicio y salida directa a Jugar: se obliga un guardado físico verificado de `Modelar_proyecto.modelar.json` y bloqueo de salida ante errores. El respaldo solo en navegador mantiene estado pendiente.
- Deshabilitado el controlador de borrado definitivo existente mientras no haya Papelera de 30 días.
- README embebido, Desarrollo y SSOT actualizados a 4.0.21.20; versión heredada y archivos de usuario sin migrar.

## No incluido / reservado

Historial y ramas, clonar/duplicar piezas, agrupación avanzada, restauración desde Biblioteca, IDs complejos, Papelera 30 días y funciones F4–F8.

## Riesgos y salida

Falta prueba real en Windows Chrome/Edge, permisos File System Access, Three.js/Rapier, reinicio, móvil y regresiones. Los casos F3-01 a F3-22 no se consideran aprobados por sintaxis o revisión estática. Mantener `release.json` de v4.0.21.19 sin cambios. No introducir un archivo de proyecto JSON en ningún ZIP de actualización.

## Correcciones verificadas y pruebas añadidas

- Controlador de bienvenida sincronizado con build 4.0.21.20.
- La ruta Inicio → Modelar no oculta Inicio si la galería no puede abrirse.
- El bucle de renderizado 3D se inicia tras completar la recuperación de escenas.
- Cinco pruebas directas de lectura/escritura y bloqueo de sobrescritura del núcleo de carpeta superadas con almacenamiento simulado.
- Diagnóstico real de arranque Windows/Edge aprobado. Pruebas de interacción y permisos de carpeta Windows pendientes de aceptación; no se activa `release.json`.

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
