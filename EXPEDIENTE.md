# Expediente de publicación — MODELAR v4.0.52

La v4.0.52 corrige la divergencia de tema entre Inicio y Actualizaciones y los defectos confirmados en la escena Carben de v4.0.51. La etapa es PARCIAL para validación humana: las pruebas estáticas y de integridad pasaron, pero no se certifican desde terminal la apariencia, WebGL, Windows x64 ni las animaciones visibles.

Evidencia: HTML SHA-256 `4915E9FC82E68CB249BDEC7985A9E46AF63A2F78FA9EB9CFE97E1D4833FF7562`; ZIP SHA-256 `F17C2CA05666E62ED802F83D1A438C91DC12E9AF822F582056C951C630751F28`; base remota `9cd4497b5864c87d6c480b98dfd1b56354dcd93d`.

Pruebas: 27 scripts de la página principal y 4 del payload con sintaxis válida; tema, buzón, camino, árboles, lagos, carta, guardado, selección, clips, manifiesto, SHA256SUMS y ZIP verificados por terminal. No contiene proyectos personales.

---

# Expediente de publicación — MODELAR v4.0.33

La v4.0.33 corrige la tarjeta que parecía detenida: el progreso conserva su barra, pero ahora la evidencia avanza por cinco puntos reales. La tarjeta lee notas únicamente desde la fuente seleccionada; si no hay notas, lo indica. El festejo queda ligado a la escritura y lectura exactas confirmadas por el instalador.

HTML SHA-256: `d39ef701a9d65c5625e2657e9d2196912fbc3cddd8cf0e85ba7cffb5ce1ea477`; ZIP SHA-256: `828b67def8ca859fe15f727b7db9d71735e4b19ae5a95b94e5760dcd89edcff6`; respaldo v4.0.32: `53308e51d1a259d4e52a791d6a780526568d751dfaa23156244dc8d52e037843`.

Pruebas por terminal: identidad, parseo de 26 scripts clásicos, 5/5 unidades de carpeta, SHA-256 y contenido de ZIP. No se incluyen proyectos personales.

Limitaciones: no se ejecutaron herramientas visuales, GUI, navegador, Playwright, Puppeteer, WebGL, Three.js, Rapier ni permisos físicos de Windows. Estado: evaluación, no estable.

---

# Expediente de publicación — MODELAR v4.0.32

La v4.0.32 corrige la confusión visual por la que un registro histórico v4.0.26 aparecía en una superficie visible. La build actual queda identificada en el taller animado y el historial anterior se conserva fuera de esa vista.

HTML SHA-256: `53308e51d1a259d4e52a791d6a780526568d751dfaa23156244dc8d52e037843`; ZIP SHA-256: `9fc075011674159484ba9882a7cc44836eb3cbac68215c64e7f600ffc037aedd`; respaldo v4.0.31: `0a6b4f48f21ed9684f64af9ef6893b6b186ae5a12b8b1cdba9e1ccdd8bf8ba58`.

Pruebas por terminal: parseo de scripts, F3-UPD-01…07, F3-U01…U05 y F3-FS-01…08. No se incluyen proyectos personales.

Limitaciones: no se ejecutaron herramientas visuales, GUI, navegador, Playwright, Puppeteer, WebGL, Three.js, Rapier ni permisos físicos de Windows. Estado: evaluación, no estable.

---

# Expediente de publicación — MODELAR v4.0.31

# Expediente de publicación — MODELAR v4.0.49

La v4.0.49 corrige dos bloqueos de navegación. En Modelar, algunas entradas llamaban directamente a Inicio o al cambio de módulo sin ejecutar F3. En Modificar mapa, la salida dependía de un prompt de texto que podía dejar al usuario atrapado.

La nueva autoridad `requestSafeNavigation` detiene primero Jugar/Modificar, guarda el mapa cuando hay cambios o sincronización pendiente, limpia el contexto y abre el destino. Escape utiliza la misma ruta. Si el guardado físico no puede confirmarse, no se cierra el mapa y se informa el motivo.

Evidencia: HTML SHA-256 `73fc2ba91ca8780aafa318d43b3f5c49dfe884dfa888ca6c2a87f3862c607247`; ZIP SHA-256 `3afd62622f8bca05cc842da6cfa51dbdb4db864ed2763c1e36ae388a05599f46`. No se incluyen proyectos personales.

Pruebas por terminal: parseo de 27 scripts, ausencia del prompt histórico, rutas de navegación segura, manifiesto, ZIP y SHA-256. Navegador, WebGL, Three.js, Rapier y permisos físicos Windows: pendientes de validación humana.

---

# Expediente de publicación — MODELAR v4.0.48

La v4.0.48 corrige el defecto reproducido en la .47: `setToolsView('updates')` ejecutaba `ModelarCarbenHost.enter()`, activaba la clase `is-carben` y ocultaba el panel integrado nuevo. La corrección fuerza la salida del iframe histórico y deja la confirmación integrada como superficie oficial.

Evidencia: HTML SHA-256 `b79415ca200fa9d8dbf02a4e827033de79a3a6c12848af4d0e5103856933ccf0`; ZIP SHA-256 `c2e967fb13e0eac1f576911ab5ede2f587dd06761f14ca3b12cff4b97ff17b6b`; reversión técnica v4.0.47 conservada en el historial de publicación.

Pruebas por terminal: parseo de scripts, identidad v4.0.48, ausencia de llamada automática al legado, estructura de ZIP y huellas SHA-256. No se ejecutaron navegador, GUI, WebGL, Three.js, Rapier ni permisos físicos Windows por la restricción de herramientas visuales. La validación humana permanece pendiente.

No se incluyen proyectos personales ni datos de Biblioteca.

---

La v4.0.31 corrige la superficie de actualización sin alterar el formato de proyecto ni los datos del usuario. La build .30 mostraba el panel nuevo en reposo, pero después de verificar una versión abría la ventana histórica. La .31 mantiene todo el flujo normal dentro del panel nuevo.

## Evidencia

- HTML SHA-256: `0a6b4f48f21ed9684f64af9ef6893b6b186ae5a12b8b1cdba9e1ccdd8bf8ba58`.
- ZIP SHA-256: `6da312f8ce436e916c23ec51bb20745c57c9cc44092e509c2b58589025b0aa59`.
- Respaldo: `versiones/Modelar_v4_0_30.html`, SHA-256 `d04737eac5fbcb82c0f6c0f027813353a6a494c96fd64c250c2dcb727e229be3`.
- Pruebas por terminal: 26 scripts clásicos parseados, 1 módulo identificado, 7/7 instalador, 5/5 núcleo y 8/8 filesystem.
- Sin proyectos personales ni Biblioteca dentro del paquete.

## Limitaciones

No se ejecutaron herramientas visuales, GUI, navegador, Playwright, Puppeteer, WebGL, Three.js, Rapier ni permisos físicos de Windows. Estado: evaluación, no estable.

---

# Expediente de publicación — MODELAR v4.0.30

La v4.0.30 corrige tres defectos de continuidad: una verificación de release que no reconocía como última la build vigente, una consulta automática del canal al abrir Actualizaciones y un estado inicial que presentaba una carpeta no elegida como desconectada. También evita reutilizar una carpeta madre recordada de otra instalación y separa el estado local por carpeta de instalación.

## Evidencia

- HTML: d04737eac5fbcb82c0f6c0f027813353a6a494c96fd64c250c2dcb727e229be3; ZIP: 664bf66e4b6b6b9a23501c05deb083573242e6bade059404464f62ef8609ac37; reversión: 43bcc98b7910265390bd4bd188f84b61456b18fc038736adc4c42e477cf98ddd.
- Pruebas por terminal: identidad/contrato, ausencia de consulta automática, 5/5 núcleo de carpeta, 8/8 filesystem y 7/7 instalador.
- Sin datos personales: no se incluyeron proyectos, Biblioteca ni respaldos del usuario.

## Limitaciones

No se ejecutaron herramientas visuales, GUI, navegador, Playwright, Puppeteer, WebGL, Three.js, Rapier ni el diálogo nativo de carpetas. La reconexión, guardado físico, cierre/reapertura y rollback en Windows quedan pendientes. Estado: EVALUACION, no estable.

## Historial v4.0.29 conservado

# Expediente de entrega — MODELAR v4.0.29 (evaluación)

La build v4.0.29 se publica desde v4.0.28 para dejar preparadas funciones internas de recepción de modelos GLB, GLTF, OBJ, STL y PLY. No se añadieron rótulos, bienvenida ni ubicación visual para los formatos; esa decisión queda pendiente.

HTML SHA-256 `43bcc98b7910265390bd4bd188f84b61456b18fc038736adc4c42e477cf98ddd`; ZIP SHA-256 `989fce54e66fe028eb9c44eea0932378394b4e8831ad2d1e950fa005ac59c963`; reversión `versiones/Modelar_v4_0_28.html` SHA-256 `e334c9a72de3702409a5b201b48f2faa0cc91bd7db12adf97ab78d31b2973c38`.

Pruebas no visuales: 26 scripts clásicos y 1 módulo ES con sintaxis válida; regresión F3 heredada 5/5, 8/8, 7/7 y 4/4. Pendientes: navegador, WebGL, motor 3D, mallas reales, permisos físicos y validación humana en Windows. No se publica como estable.

## Historial v4.0.28 conservado

El usuario autorizó expresamente publicar la candidata acumulada 01A-01C, sin incorporar nuevos modelos 3D. No se afirma que esté completa la Fase 02/03/04/05.

Origen commit `79ece7d9f85bfadf9f99cc9bb113134513d83415`, HTML original SHA256 `7146736004a41d83f80ee185fdac492d2aefbd1166a1d442427a73a52340e1c2`. El HTML cambia solo la identidad de versión de 4.0.27 a 4.0.28 en cuatro ubicaciones; se conservan los controladores F01A-01C. Se entregan documentos y pruebas anteriores con su clasificación real.

Integridad: parser de scripts clásicos, comprobación de IDs, ZIP compatible con `modelar-update-v1` y huellas SHA-256. Se preservan `versiones/Modelar_v4_0_27.html` y el paquete oficial v4.0.27; CARBEN verifica el HTML remoto antes de instalar.

**Pendiente:** pruebas físicas Edge/Windows, File System Access, recuperación/reinicio, reversión real y carrera de escritura no atómica. No utilizar con proyectos personales sin pruebas en carpeta desechable.
# Expediente de publicación — MODELAR v4.0.50

La v4.0.50 corrige el flujo de Carben reportado por el usuario: el buzón ya no aparece al iniciar; la llegada conserva la aproximación física; el texto de la carta se desplaza suavemente; el feed usa sus notas reales; la mochila se abre al seleccionar al personaje y guarda los sobres; la celebración se reserva para el recibo de instalación y arranque verificados. También se añadieron transiciones graduales de humedad, niebla, viento, lluvia, tormenta e iluminación.

HTML SHA-256: `f48412d422639694bb0d14008811aee6a02d85c6f39cc97e6f4c83f8cc25b088`; ZIP SHA-256: `2292bf4abc8258a31e43607f1fd51f0702190ac11ab19cce594c187f83a2b595`.

Pruebas de terminal: 27 scripts parseados, contrato de payload, feed, manifest, ZIP y protección del proyecto. No se incluyen proyectos personales.

Limitaciones: no se ejecutaron navegador, GUI, WebGL, Three.js, audio, permisos físicos de Windows ni validación visual humana. Estado: estable para publicación manual; comprobación visual pendiente.

---


# Expediente de publicación — MODELAR v4.0.51

Hallazgo: `setToolsView('updates')` desmontaba siempre el puente Carben mediante `ModelarCarbenHost.leave()`; por eso el taller histórico quedaba visible. Avisos heredaba el defecto al delegar en la pestaña.

Corrección: Actualizaciones llama `ModelarCarbenHost.enter()`; el resto de las vistas desmonta Carben. El host nuevo es el único contenido visible de `toolsUpdates` mientras está activo. No se instala automáticamente.

Pruebas de terminal: 26 scripts clásicos parseados sin errores, módulo ES validado con `node --input-type=module --check`, hashes del HTML/ZIP, SHA256SUMS y ausencia de archivos personales en el ZIP.

Limitaciones: navegador, GUI, WebGL, animación visible, permisos físicos y validación humana quedan pendientes. Estado: estable para actualización manual, no certificación visual.
