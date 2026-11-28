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
