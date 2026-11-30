# MODELAR v4.0.28 — Carpeta madre · Fase 01 (01A + 01B + 01C)

**CANAL OFICIAL DE EVALUACIÓN. NO CERTIFICADA COMO ESTABLE.** Publicación autorizada expresamente. Origen: v4.0.27 oficial; candidata `desarrollo/fase01-carpeta-v4.0.27-01c`, commit `79ece7d9f85bfadf9f99cc9bb113134513d83415`.

## Correcciones incorporadas

- **01A — Reconexión protegida:** carpeta inspeccionada sin escritura automática; permiso, identidad, revisión y recuperación IndexedDB separados; divergencias conservan bloqueo persistente.
- **01B — Reconciliación explícita:** comparación de revisiones y recursos, dos exportaciones JSON y confirmación humana antes de adoptar físico, conservar navegador o recuperar F9. No existe fusión automática.
- **01C — Verificación adicional:** exige SHA-256 completo de la revisión física antes de escribir en la conciliación, incluso si el `saveId` no cambió. Las llamadas de escritura anteriores con tres argumentos se conservan.
- Se mantiene un único `Modelar.html`, la Biblioteca compartida, F4/F5, F9 y CARBEN. No se modifica el esquema personal de proyectos.

## Estado de las pruebas

- El núcleo 01C tiene evidencia histórica de **12/12 casos aislados simulados**. No equivale a pruebas reales.
- Compilación empaquetada: **26 scripts clásicos parseados**, **1 scripts de módulo fuera del parser clásico**, **758 identificadores HTML, 0 duplicados**.
- **PENDIENTES:** Edge/Windows con permisos nativos, carpetas distintas, recuperación tras reinicio, fallo IndexedDB, escrituras interrumpidas y reversión real. Persiste riesgo de carrera no atómica entre la última lectura y el sistema de archivos.
- La aprobación de evaluación no significa estabilidad certificada. Usar primero una carpeta y un proyecto desechables. Evitar proyectos personales hasta verificar este proceso en el equipo destino.

## Instalación y reversión

- Canal: `https://raw.githubusercontent.com/Zhazkuat/modelar-updates/main/release.json`.
- ZIP instalable: `paquetes/Modelar_v4_0_28_FASE01_EVALUACION.zip`. `manifest.json` usa `modelar-update-v1` e incluye hashes del HTML y README.
- Respaldo anterior: `versiones/Modelar_v4_0_27.html`; paquete 4.0.27 conservado. El instalador mantiene el mecanismo temporal de rollback hasta comprobar arranque.
- No eliminar `Modelar_proyecto.modelar.json`, Biblioteca, copias F9/IndexedDB. Este ZIP no contiene proyectos personales.

## Documentos y trazabilidad

- `F10/FASE01_PASO01A.md`, `F10/FASE01_PASO01B.md`, `F10/FASE01_PASO01C.md` y `F10/ROADMAP_CORRECTIVO.md`.
- `F10/PRUEBAS_01A.json`, `F10/PRUEBAS_01B.json`, `F10/PRUEBAS_01C.json`; pruebas manuales en `F10/PRUEBAS_EDGE_PENDIENTES.md`.
- `F10/EXPEDIENTE_PUBLICACION_4028.md` diferencia evidencias simuladas y físicas.

## Alcance reservado

La anterior v4.0.27 corrigió Ayuda/Comunidad, iconos y retorno a Inicio. Esos ajustes se conservan. Las fases 02 (Ojo), 03 (CARBEN como ventana única), 04 (QA integral) y 05 (cierre estable) no forman parte de esta actualización parcial.
