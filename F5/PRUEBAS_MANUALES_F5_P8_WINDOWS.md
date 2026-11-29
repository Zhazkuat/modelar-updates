# F5.8 — Plan de validación en Windows (OBLIGATORIO antes de publicación estable)

**Estado:** todas las casillas siguen pendientes. Este documento NO acredita pruebas físicas.
**Base:** v4.0.22 aprobada → F5.7 implementada → paquete F5.8 de evaluación.

## Preparación segura

- [ ] Cerrar MODELAR y conservar la build oficial aprobada en su ubicación original.
- [ ] Respaldar el archivo principal `Modelar.html` y el proyecto `Modelar_proyecto.modelar.json` fuera de la carpeta madre, verificando SHA-256 de cada copia.
- [ ] Extraer esta candidata a una carpeta de ensayos **independiente**; abrir solamente el `Modelar.html` de esa carpeta.
- [ ] Utilizar una carpeta madre y un proyecto **de prueba**, con copias verificadas. No empezar con proyectos irremplazables.
- [ ] Registrar Windows, Edge/Chrome y versión, GPU, aceleración, resolución, fecha y ruta de prueba (sin publicar información personal).

## T01-T11 — Interacción visual

- [ ] Recorrer Inicio, barra superior, Modelar, escenas, Biblioteca, Jugar, Herramientas, Ajustes, Inspector, panel inferior y diálogos: colores, contornos, jerarquía y foco legibles.
- [ ] Comparar la identidad de los símbolos contra Inicio; comprobar que disponible, explorada, seleccionada y deshabilitada no se confundan.
- [ ] Acercar y retirar el ratón varias veces; expansión y retorno sin tirones ni clics accidentales.
- [ ] Abrir Modificadores → Objeto/Caras/Vértices → acciones, con y sin objeto seleccionado; confirmar que los controles deshabilitados no ejecutan.
- [ ] Pausar la órbita al entrar con el puntero; navegar con Enter, Espacio, flechas, Inicio/Fin y Escape; confirmar máximo una rama abierta.
- [ ] Saltar entre Biblioteca, editor, Jugar, Inicio y Ajustes; ni órbitas ni gestos pendientes deben sobrevivir al cambio.
- [ ] Revisar las 50 paletas en Día/Noche, incluyendo contornos/reflejos/foco y cambios en controles dinámicos. Registrar capturas de muestras extremas.

## T12-T17 — Persistencia, rendimiento, accesibilidad

- [ ] Probar F4 Aplicar/Cancelar y reapertura: paleta y modo permanecen coherentes; F5 no los sobrescribe.
- [ ] En Ajustes → Visuales seleccionar Automático/Económico/Equilibrado/Ultra, cerrar y reabrir. Registrar que no cambia el proyecto ni las preferencias F4.
- [ ] Medir FPS/latencia/CPU/GPU en **la misma escena de prueba** antes y después (3 repeticiones por perfil), y verificar que el regulador no degrade modelado ni juego.
- [ ] Minimizar, cambiar de ventana, perder foco y volver; no deben quedar ciclos decorativos ni operaciones vivas.
- [ ] Activar movimiento reducido y contraste alto de Windows; foco y etiquetas deben seguir accesibles.
- [ ] Comprobar escritorio en al menos 1024×768, 1366×768 y 1920×1080, con zoom de navegador 100 % y 125 %, sin desbordamiento ni botones inaccesibles.

## T18-T20 — Seguridad y publicación

- [ ] Crear, guardar, cerrar y reabrir una escena, un mundo y material de Biblioteca compartida en un **proyecto de prueba**.
- [ ] Repetir guardado con permiso denegado: confirmar que MODELAR bloquea la salida cuando corresponde y conserva datos recuperables.
- [ ] Abrir y probar Rapier: iniciar/pausar/finalizar la simulación, cambiar de canal y comprobar que no quedan recursos ni operaciones huérfanas.
- [ ] Exportar/importar un recurso de prueba; probar una actualización ZIP **solo en carpeta de ensayo** con backup y rollback; no cambiar el canal oficial.
- [ ] Comprobar el `manifest.json`, el SHA-256 del HTML y que no aparece ningún proyecto personal empaquetado.
- [ ] Si hay fallos P0, **no publicar**; cerrar la candidata y volver a la build oficial aprobada. Registrar defecto, repro, captura y versión.

## Registro por comprobación

Anotar por cada T01–T20: **Fecha · Entorno · Proyecto de prueba · Resultado (Pasa/Falla/Pendiente) · Evidencia · Incidencia y pasos · Responsable**.

## Condición de publicación

F5 se podrá clasificar estable únicamente cuando todos los P0 estén aprobados con evidencia y se completen los P1. Este paquete F5.8 es **candidata de evaluación, no estable**. Requiere decisión posterior del usuario sobre publicación.
