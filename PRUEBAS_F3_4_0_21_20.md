# MODELAR v4.0.21.20 — INFORME DE PRUEBAS F3

Fecha: 28 de noviembre de 2026. Estado: F3 aceptada en diseño, prueba automatizada parcial; publicación oficial no habilitada.

## Resultados observados

GitHub Actions, aplicación íntegra con Three.js y Rapier en Chromium Linux:
- Ejecución correcta: https://github.com/Zhazkuat/modelar-updates/actions/runs/46191550358
- Repetición correcta con la misma versión del HTML: https://github.com/Zhazkuat/modelar-updates/actions/runs/46192144071
- Núcleo de archivo: cinco comprobaciones; controlador de galería: ocho comprobaciones; disco físico temporal con adaptador: ocho; shader WebGL: dos; smoke de interfaz: diez; regresión con reinicio: catorce.
- Estas comprobaciones no equivalen a 47 pruebas independientes de aceptación F3. Algunas verifican el mismo escenario desde métodos diferentes.

GitHub Actions, Windows:
- Unidades de archivo y controlador, disco temporal y compilación WebGL en Edge: aprobadas. Registro: https://github.com/Zhazkuat/modelar-updates/actions/runs/46191550365
- Arranque completo Edge headless: tiempo límite de CI. Chromium headless Windows: mismo bloqueo. No se ha demostrado fallo en una instalación física de Windows.
- Prueba adicional con césped reducido SOLO EN MEMORIA del servidor CI: no permitió cerrar el arranque. No se modificó la densidad visual de producción.
- Permisos reales y selector nativo de carpeta en Windows no probados. No se deben dar por aprobados.

## Matriz F3-01 a F3-22

| Caso | Resultado | Evidencia observada | Límite pendiente |
|---|---|---|---|
| F3-01 | Ejecutada Linux | Galería real 390/810/1440 px sin desbordamiento | Windows UI real pendiente |
| F3-02 | Ejecutada Linux | Crear Modelado abre el editor | Repetir en Windows físico |
| F3-03 | Ejecutada Linux | Entorno con terreno persistido en OPFS | Carpeta madre Windows pendiente |
| F3-04 | Parcial | Abrir escena existente verificado | Reabrir la ya activa con geometría compleja |
| F3-05 | Parcial | Regresar con guardado OPFS y 8 comprobaciones de disco temporal Windows/Linux | Selector nativo de carpeta Windows no probado |
| F3-06 | Parcial | Inicio desde editor con OPFS | Salida nativa Windows pendiente |
| F3-07 | Parcial | Sin carpeta no permite salir; fallo físico simulado preserva archivo | Fallo de escritura en carpeta de usuario Windows pendiente |
| F3-08 | Parcial | Permisos denegados en unidad y disco temporal | Renovación de permiso nativo mediante diálogo pendiente |
| F3-09 | Parcial | Recarga de HTML con escenas e IDs OPFS conservados | Reinicio con datos reales de proyecto anterior en Windows pendiente |
| F3-10 | Ejecutada Linux | Renombrar y duplicar preserva ID original | Revisión Windows con modelos complejos |
| F3-11 | Ejecutada Linux y unidad | Eliminación deshabilitada en menú y panel | Auditoría integral de accesos fuera del flujo |
| F3-12 | Linux Chromium integrado | Biblioteca real, aviso de consulta e inserción bloqueada | Repetir con permisos y biblioteca previa en Windows |
| F3-13 | Ejecutada Linux y unidad | Una única tarjeta seleccionada | Verificar animación visual manual |
| F3-14 | Linux Chromium integrado | Miniatura y rotación WebGL, snapshot físico OPFS y escena activa intactos | Confirmar GPU/terreno en Windows |
| F3-15 | Linux Chromium integrado | Canvas WebGL retirado al entrar al editor y regreso sin error | Medir consumo y pausa GPU en Windows |
| F3-16 | Ejecutada unidad navegador | Fallback sin Three.js y botón Entrar funciona | Fallo real de GPU en editor íntegro pendiente |
| F3-17 | Parcial | Escape cierra menú; botones operables en Chromium | Tab Enter y lector de pantalla |
| F3-18 | Parcial | 390px sin desbordamiento Chromium | Dispositivo móvil físico pendiente |
| F3-19 | Parcial | MatchMedia reduced-motion reconocido | Confirmar ausencia de giro en 3D real |
| F3-20 | Parcial | Siete accesos Inicio verificados | Triple bienvenida y reloj 120 horas pendientes |
| F3-21 | Linux Chromium integrado parcial | Modelar↔Jugar, bloqueo sin guardar, cambio protegido tras OPFS, shader WebGL | Rapier, mundo, Objeto/Caras/Vértices en Windows pendientes |
| F3-22 | Parcial | HTML 4.0.21.20 verificado; SHA; feed 4.0.21.19 protegido | Instalación HTTP real + reversión desde app pendientes |

## Correcciones de código verificadas

- El shader original del césped declaraba el atributo instanceColor ya inyectado por Three.js. Se eliminó la declaración duplicada; shader compilado por un navegador real en Linux y Windows.
- El render principal se detiene mientras Inicio, bienvenida o galería ocupan la pantalla; evita trabajo 3D innecesario detrás de dichas vistas.
- Se mantuvieron la guardia del archivo de proyecto físico y el bloqueo de eliminación destructiva.
- No se cambió el formato de Modelar_proyecto.modelar.json. No se proporcionaron archivos personales.

## Publicación

No activar release.json hasta completar pruebas críticas de permisos nativos de Windows, proyectos previos, modos 3D/Jugar y actualizador/reversión. El canal main mantiene v4.0.21.19.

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
