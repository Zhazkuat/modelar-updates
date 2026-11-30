# Guía de aceptación manual — MODELAR v4.0.26 (Windows y Microsoft Edge)

**Objetivo:** probar sin riesgo, sin reemplazar la instalación diaria. **No publicar ni activar el actualizador oficial todavía.** La ejecución debe realizarse en una carpeta de pruebas independiente.

## Preparación obligatoria

1. Conservar la versión oficial `Modelar.html` v4.0.25 y un ZIP de traslado del proyecto fuera de la carpeta de trabajo.
2. Crear una **carpeta de pruebas nueva y vacía**. Copiar a ella únicamente `Modelar.html` de este expediente. No copiar un proyecto personal ni autorizar acceso a la carpeta real.
3. Abrir el HTML con Edge, con Internet disponible para Three.js y sus addons. Abrir la consola del navegador antes de empezar (F12 → Consola).
4. Crear una escena **desechable**, con dos objetos y nombres inequívocos (A y B). Autorizar como carpeta madre únicamente la carpeta de prueba.
5. Registrar cada caso como **SUPERADO / FALLIDO / BLOQUEADO**, con captura o video, pasos y mensaje de consola. No marcar superado algo que no se ejecutó.

## Recorrido P0 de edición y navegación

**E01 — Arranque:** comprobar que el visor 3D muestra terreno y objetos. Ningún error fatal de carga de Three.js/OrbitControls o Rapier.

**E02 — Manita primer uso:** seleccionar A → Manita → arrastrar un desplazamiento corto → confirmar (✓). El objeto debe quedarse donde se vio en vista previa; comprobar objeto flotante y apoyado. Si salta, guardar captura antes/después.

**E03 — Historial:** mover A; escalar B; seleccionar A; Deshacer revierte primero B y después A; Rehacer los reaplica. Cámara, herramienta compatible, pestaña y selección no deben reiniciarse inesperadamente. Repetir con la colocación provisional de Biblioteca antes/después de confirmar.

**E04 — Ventanas:** Inicio → Modelar → X → Inicio; Inicio → Biblioteca → X → Inicio; Continuar sesión → Inicio; Ayuda → X/Escape; Herramientas → X/Escape. No debe persistir un pincel, órbita o Manita activa detrás de otra ventana.

**E05 — Biblioteca:** explorar categorías, fichas, vista 3D, importar/exportar **solo paquetes de ensayo**, volver, usar un recurso en una escena de prueba y comprobar que el original compartido no cambia.

## Recorrido de interfaz

**E06 — Cabecera:** abrir «Escena», contar exactamente cinco planetas (Vaciar, Importar, Exportar GLB, Carpeta madre, Física ZIP). Explorar con ratón sin ejecutar; probar Vaciar únicamente sobre la escena desechable.

**E07 — Inspector y herramientas:** recorrer cuatro iconos superiores, confirmar que no hay apartados duplicados. Mover/Manita/Girar/Tamaño visibles y contorno de selección sin recortes. Confirmar medidas numéricas y propiedades de malla.

**E08 — Ajustes y pantalla completa:** Visuales → escoger tema → cerrar y volver; Idioma muestra Español; Preferencias → Pantalla completa → Escape → volver; probar tema Día/Noche, foco de teclado y movimiento reducido.

**E09 — Disposición e iconos:** comprobar a 390 px y en ventana amplia, con y sin escena abierta. El botón Regresar no debe superponerse al sistema solar y los 80 iconos nuevos deben ser legibles.

## Persistencia, recuperación y CARBEN

**E10 — Guardado físico:** guardar la escena y comprobar `Modelar_proyecto.modelar.json` **desde el explorador de archivos**; cerrar/abrir HTML y verificar geometría/posiciones. Retirar permiso, editar, reautorizar y comprobar que la app no declara «guardado en carpeta» antes de verificarlo.

**E11 — Recuperación:** en un proyecto ficticio, generar los cinco puntos de rollback, restaurar uno y verificar conflictos y preservación de otros recursos. Probar la reversión del HTML en la carpeta de pruebas; verificar que el proyecto sigue igual. Nunca usar datos reales.

**E12 — CARBEN sin actualización:** Herramientas → Actualizaciones. Debe caminar sin buzón. Cerrar/reabrir, comprobar CPU, GPU y consola. Ninguna notificación antigua debe permanecer si el canal está al día o falla.

**E13 — CARBEN con actualización:** **Solo con canal canario de prueba expresamente autorizado**, que anuncie una versión real verificable. Confirmar aparición gradual del buzón, CARBEN caminando hacia él, lectura de carta, alejamiento y paseo. El buzón no debe desplazarse hacia CARBEN.

**E14 — Instalación confirmada:** también solo con canario autorizado: comprobar HTTPS, SHA-256, consentimiento, escritura física, reinicio con versión nueva y `finalizePending`. CARBEN no celebra por descargar ni por guardar; celebra una sola vez después del arranque físico verificado. No intentar este escenario en el canal oficial mientras v4.0.26 no esté aprobada.

## Evidencia para correcciones

Por cada fallo: versión de Edge, tamaño de ventana, tema, modo, pasos exactos, captura antes/después y primer mensaje de error de la consola. Si aparece un problema de guardado, no volver a guardar sobre el archivo dañado: conservar el respaldo sintético y comunicar el estado exacto.

**Criterio de salida:** todos los P0 ejecutados y superados, sin pérdida de proyecto, rollback verificable y aprobación del usuario antes de publicar.
