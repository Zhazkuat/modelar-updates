# MODELAR F6/B1 — Guía de verificación física antes de publicar

**Uso exclusivo con copias y proyectos de prueba.** No sustituir `Modelar.html` oficial, no conceder permisos a una carpeta con proyectos personales durante el ensayo y no instalar esta candidata sobre datos existentes.

## Preparación

1. Guardar copia de la build oficial v4.0.24 y sus proyectos. Abrir `Modelar.html` de este ZIP en una carpeta de pruebas separada.
2. Confirmar que el navegador permite ejecutar Three.js/Rapier y que el visor muestra la escena. Si falla, anotar mensaje de consola/captura y no declarar superada ninguna prueba del motor.
3. Crear un proyecto y dos escenas **de prueba** (A y B). Colocar un modelo preexistente en A y otro en B. Guardar copias independientes.

## Pruebas críticas P0

- [ ] **P0-01 Estado de cámara:** anotar/capturar cámara de A; abrir ojo, girar/zoom, salir por ojo y Esc; comparar encuadre exactamente con origen.
- [ ] **P0-02 Cambio de escena:** con la cámara de B en un lugar distinto, cambiar de escena tras haber usado el ojo o la vista previa en A. B debe conservar su cámara, sin reponer la de A.
- [ ] **P0-03 Ninguna inserción anticipada:** abrir recurso con `+ Añadir`, moverlo y cancelar. Guardar/reabrir el proyecto de prueba: el objeto no debe existir.
- [ ] **P0-04 Lote atómico:** duplicar 3 recursos provisionales, confirmar con palomita y guardar. Deshacer desde el escenario debe retirar el lote entero; Rehacer debe recuperarlo entero.
- [ ] **P0-05 Borrado rojo:** papelera marca candidatos de sesión; clic borra uno y Pasado lo recupera. Un objeto preexistente nunca puede eliminarse desde ese modo.
- [ ] **P0-06 Cancelar con copias:** probar las tres rutas Conservar (palomita explícita), Descartar y Continuar. Ninguna modifica el proyecto sin acción explícita.
- [ ] **P0-07 Guardado físico/reapertura:** exportar o guardar proyecto de prueba, cerrar y reabrir. Comparar cantidad de modelos, materiales, cámara y biblioteca. No migrar formatos silenciosamente.
- [ ] **P0-08 Cambio de contexto:** cambiar de Modelo/Escenarios/Jugar y regresar; verificar que herramientas, clics y gestos del editor anterior no permanecen activos.
- [ ] **P0-09 Salida segura:** si existe operación sin guardar, el ojo y Esc deben solicitar resolución; cancelar el diálogo deja intacta la tarea.
- [ ] **P0-10 Comparación base:** volver a abrir la build oficial v4.0.24 con copia de proyectos; confirmar que no fue sobrescrita.

## Compatibilidad, experiencia y P1

- [ ] Consulta desde Inicio sin escena, con inserción bloqueada.
- [ ] Galería: búsqueda, favoritos, recientes, compatibilidad primero y Ver toda Biblioteca.
- [ ] Ficha de recurso: dependencias declaradas y vista previa 3D rotatoria sin modificar el objeto.
- [ ] Miniatura: cambia al modificar un modelo y no degrada el visor 3D principal.
- [ ] Desde una ficha de recurso guardado, ir a Jugar y volver; conserva filtros, búsqueda y desplazamiento. No fingir editor individual inexistente.
- [ ] Manita: mover objeto sobre terreno, usar Mayús para altura, arrastrar el fondo para girar cámara y rueda para zoom. Colisión informativa no impide superposiciones voluntarias.
- [ ] Barra derecha: visible por defecto, flecha contraer/desplegar; ojo de inmersión independiente.
- [ ] Temas F4: comprobar Día/Noche y varios de los 50 temas. F5: foco, menús orbitales, símbolos, Escape y movimiento reducido.
- [ ] Foco/teclado y ventanas de diferentes tamaños; verificar que ningún diálogo quede invisible o sin salida.
- [ ] Repetir con editor de mundo en Jugar cuando exista mundo abierto, cuidando los guardados y permisos.

## Evidencia mínima

Para cada prueba: anotar ID, equipo/navegador, resultado (superada/fallida/bloqueada), versión/carpeta de prueba, captura o mensaje de consola, y si hubo cambios en los archivos guardados. Si falla una prueba P0, detener la publicación.
