# MODELAR v4.0.27 — Correcciones 90% · Publicación de evaluación

**PUBLICADA EN CANAL OFICIAL DE EVALUACIÓN / NO ESTABLE.** Base exacta: v4.0.26 publicada por el canal oficial de `Zhazkuat/modelar-updates`.

Esta actualización responde al informe de usuario de **90% de éxito** y a tres incidencias observadas tras instalar la build 4.0.26:
1. Iconos de algunas herramientas pequeños, deformados o con animación defectuosa.
2. Ayuda invasiva: solo debe estar en Ajustes; la tarjeta Ayuda de Inicio se convierte en Comunidad.
3. Inicio no regresa desde una escena abierta.

## Cambios concretos
- Iconos F8C: tamaños uniformes por contexto, proporciones SVG conservadas, separación texto-icono y prevención de iconos duplicados sobre F5; elimina flechas/X duplicadas.
- Ayuda: un único acceso en **Inicio → Ajustes → Preferencias → Abrir Ayuda**, cierre con regreso a Ajustes. Eliminados los accesos operativos de Inicio y Herramientas.
- Comunidad: conserva la posición anterior de Ayuda en Inicio. Está deshabilitada y se anuncia «en preparación»; no se inventó un servidor de comunidad.
- Volver a Inicio: desde escena **sin cambios** no requiere nuevo guardado físico. Si hay cambios se intenta guardado físico; si falla o no hay carpeta, se ofrece un diálogo de consentimiento para crear y verificar DOS copias en IndexedDB (copia operativa y rescate). El usuario puede cancelar y permanecer en la escena. La copia de navegador no se considera guardado físico y **no borra** la indicación de sincronización pendiente.

## Fuentes de autoridad
- `Modelar.html` es el único ejecutable. la versión anterior v4.0.26 se conserva en `versiones/Modelar_v4_0_26.html` para reversión.
- `DESARROLLO/aplicar_correcciones_90.py`: reconstrucción de este candidato desde v4.0.26 con SHA verificado.
- `DESARROLLO/PARCHE_CORRECCION_90.diff`: diferencias completas.
- `INFORME_CORRECCION_90.md`: diagnóstico, riesgos y resultados.
- `MANIFEST_LOCAL.json`: SHA-256 de los archivos y del candidato.

## Qué NO se ha hecho
- El paquete se publicó para el canal oficial de evaluación v4.0.27; la versión anterior v4.0.26 permanece disponible para reversión.
- No se certificaron pruebas físicas del motor WebGL/Three.js, permisos de carpeta Windows, reversión real o instalación.
- No se creó ni conectó una comunidad real; eso requiere diseño y autorización propia.
- No se modificaron `Modelar_proyecto.modelar.json`, mundos, proyectos personales o esquemas de Biblioteca.

## Pruebas físicas mínimas en Edge/Windows (proyectos desechables)
1. Abrir escena de prueba **sin cambios**, pulsar Inicio: debe volver inmediatamente sin pedir carpeta nueva.
2. Modificar un objeto sin carpeta conectada, pulsar Inicio: aparece decisión de recuperación. Elegir **Permanecer**, verificar objeto y escena aún activos.
3. Pulsar Inicio otra vez, aceptar copia en navegador: debe llegar a Inicio, señalando **carpeta sin verificar**. Reabrir la escena y comprobar cambios.
4. Repetir con una carpeta de prueba conectada: guardar y verificar físicamente antes de regresar. Negar permiso: nunca anunciar guardado físico sin su lectura.
5. Inicio → Ajustes → Preferencias → Ayuda → Cerrar: regresar a Preferencias; Herramientas e Inicio carecen de acceso de Ayuda.
6. Inicio muestra Comunidad «en preparación»; no envía datos ni abre enlaces.
7. Inspeccionar Manita, rotación, XYZ, inspector, sistemas solares y Biblioteca con 390, 810, 1120 px y varios temas F4. Ningún icono debe estar duplicado, pequeño o deformado.
8. Validar Deshacer/Rehacer, reversión y CARBEN sin cambios respecto a 4.0.26.

**Precaución:** si se conserva una copia solo en el navegador, la recuperación depende de esa instalación/perfil. Reconectar y verificar la carpeta madre antes de reemplazar el HTML, limpiar datos del navegador o cambiar de dispositivo.

## Canal e instalación

- Canal oficial: https://raw.githubusercontent.com/Zhazkuat/modelar-updates/main/release.json
- ZIP instalable: `paquetes/Modelar_v4_0_27_CORRECCION_90_EVALUACION.zip` con `manifest.json` (`modelar-update-v1`) en raíz.
- Antes de sustituir el HTML, respaldar carpeta madre y proyectos; los permisos y la instalación física requieren autorización del usuario.
- La clasificación es **evaluación**, no estabilidad certificada. Las pruebas E2E Windows/WebGL y reversión real continúan pendientes.
- La aplicación no incorpora recursos personales ni migraciones de Biblioteca.


## Fase 01 / Rama de desarrollo (NO PUBLICADA)

La reparación de Carpeta madre se desarrolla en `desarrollo/fase01-carpeta-v4.0.27-01a`. Leer `F10/ROADMAP_CORRECTIVO.md` y `F10/FASE01_PASO01A.md`. Esta rama no es instalable ni actualiza `release.json`. La versión oficial sigue v4.0.27.

## Fase 01B — desarrollo aislado (NO PUBLICADO)

La rama `desarrollo/fase01-carpeta-v4.0.27-01b` parte del commit 01A. Integra el diálogo de reconciliación de proyectos, comparación por identidad y recursos, exportación doble de JSON, respaldo verificado y decisiones explícitas (adoptar físico / conservar navegador / recuperar F9). Ver `F10/FASE01_PASO01B.md` y `F10/PRUEBAS_01B.json`. Las pruebas aisladas no certifican permisos nativos ni guardado físico real. La evaluación oficial continúa en v4.0.27; NO instalar esta candidata en proyectos personales ni actualizar `release.json` antes de 01C y autorización.


## Fase 01C — validación P0 en rama de desarrollo (NO PUBLICADA)

La rama `desarrollo/fase01-carpeta-v4.0.27-01c` parte de la candidata 01B y corrige un conflicto de revisión: antes de escribir desde la conciliación debe coincidir **SHA-256 completo** del archivo físico, no únicamente `saveId`. Se añade argumento optativo `expectedDigest` a `ModelarFolderStore.write`; las llamadas anteriores no cambian. Ver `F10/FASE01_PASO01C.md`, `F10/EJECUTAR_PRUEBAS_01C.cjs`, `F10/PRUEBAS_01C.json` y `F10/MANIFEST_01C.json`.

Pruebas aisladas verificadas: **12/12** sobre el núcleo extraído del HTML real, con File System Access simulado; 26 scripts clásicos parseados; 758 identificadores HTML sin duplicados. El ejecutor Node.js y el workflow CI están registrados, pero su ejecución no se da por confirmada. **01C sigue abierto:** pruebas físicas Edge/Windows, reinicio, escritura y reversión pendientes. No instalar en proyectos personales; `main` y `release.json` siguen intactos.
