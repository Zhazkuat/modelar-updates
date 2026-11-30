# MODELAR v4.0.29 — Recepción interna de modelos · Evaluación

**CANAL OFICIAL DE EVALUACIÓN. NO CERTIFICADA COMO ESTABLE.** Publicación de evaluación desde v4.0.28.

## Alcance de esta build

- La lógica interna admite GLB, GLTF, OBJ, STL y PLY en Modelado y constructor de mundos.
- STL/PLY también se reconocen en transferencia, ZIP, actualización y preparador offline.
- La interfaz no anuncia todavía estos formatos: no se incorporaron rótulos, bienvenida ni ubicación visual para ellos.
- Se conserva la Biblioteca, el proyecto personal, el esquema de escenas y el respaldo v4.0.28.

## Integridad y límites

- HTML SHA-256: `43bcc98b7910265390bd4bd188f84b61456b18fc038736adc4c42e477cf98ddd`.
- ZIP: `paquetes/Modelar_v4_0_29_FORMATOS_EVALUACION.zip`, SHA-256 `989fce54e66fe028eb9c44eea0932378394b4e8831ad2d1e950fa005ac59c963`.
- Respaldo: `versiones/Modelar_v4_0_28.html`, SHA-256 `e334c9a72de3702409a5b201b48f2faa0cc91bd7db12adf97ab78d31b2973c38`.
- La validación visual, Edge/Windows, WebGL, motor 3D y mallas reales queda pendiente. No se declara estable.

## Historial v4.0.28 conservado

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
- ZIP ins