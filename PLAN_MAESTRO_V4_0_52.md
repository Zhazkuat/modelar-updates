# Plan maestro detallado · MODELAR v4.0.52

## Objetivo

Corregir la experiencia visible de Actualizaciones sin tocar la instalación activa: Actualizaciones debe adoptar el tema de Inicio y Carben debe vivir una secuencia coherente de bosque, buzón, carta, celebración y mochila.

## Restricciones

- Trabajar únicamente dentro de `D:\APPS WEB\Modelar`.
- Conservar `ImagineWorlds/Modelar.html` y `Modelar_proyecto.modelar.json`.
- No usar proyectos personales para pruebas.
- No instalar ni reemplazar HTML automáticamente.
- No usar navegador, GUI, capturas, visión, Playwright ni Puppeteer.
- Publicar solo una actualización manual después de verificar HTML, ZIP, manifiestos y hashes.
- Mantener v4.0.51 como rollback.

## Fase 0 — Auditoría y protección · 100 % inicial

- Confirmar v4.0.51 activa y la etapa publicada.
- Registrar SHA-256 del HTML activo y del proyecto.
- Trabajar en una etapa v4.0.52 separada.
- Decodificar únicamente el payload técnico para análisis estático; no ejecutar una interfaz.

## Fase 1 — Tema de Inicio en Actualizaciones · 0 % → 100 %

- Leer los tokens F4 reales (`--f4-bg`, `--f4-surface`, `--f4-text`, `--f4-primary`, `--f4-secondary`, `--f4-accent`, patrón y modo).
- Enviar un snapshot al iframe Carben al entrar y al cambiar el tema.
- Mapear esos tokens a la superficie 3D y a la tarjeta de Actualizaciones.
- Evitar valores de tema duplicados que vuelvan a mostrar el fondo verde fijo de v4.0.51.

## Fase 2 — Escenario físico del buzón · 0 % → 100 %

- Mantener el buzón fijo desde la creación del escenario.
- No revelarlo ni reposicionarlo al iniciar `mailStartPreview()`.
- Mover solamente a Carben durante `approach`.
- Comprobar estáticamente que `mailStep()` nunca traslada el buzón.

## Fase 3 — Camino y entorno · 0 % → 100 %

- Solapar los segmentos del camino para eliminar cortes entre chunks.
- Añadir variación determinista de escala, altura, copa, color, inclinación y distribución de árboles.
- Sustituir el lago rectangular por una superficie irregular de agua con orillas y reflejo/transparencia moderados.
- Conservar la continuidad del desplazamiento lateral y la niebla/iluminación existentes.

## Fase 4 — Carta en mano y festejo · 0 % → 100 %

- Usar la posición mundial real de la mano de Carben para la extracción y lectura.
- Mantener la carta visible en la mano durante la celebración.
- No ocultar la carta en `f4StartVictory()`.
- Guardar el sobre únicamente al terminar el festejo, cuando Carben inicia el regreso.
- Mantener el brillo verde y el desplazamiento suave de las notas reales.

## Fase 5 — Mochila e inventario · 0 % → 100 %

- Mejorar la selección directa de Carben con raycast y área de tolerancia proyectada.
- Mantener el acceso sin botón permanente de Mochila.
- Abrir el inventario desde el personaje cuando la secuencia volvió a `walking`.
- Leer cartas guardadas en orden.
- Restaurar la mochila al cerrar y reanudar la marcha.

## Fase 6 — Clips reales · 0 % → 100 %

- Exponer solamente los ocho nombres presentes en el GLB.
- Añadir una lista contextual dentro del inventario, no una animación inventada.
- Permitir reproducir, pausar/restablecer y volver a la marcha.
- No editar el personaje ni alterar sus archivos fuente.

## Fase 7 — Empaquetado y pruebas · 0 % → 100 %

- Generar v4.0.52 desde la etapa v4.0.51.
- Parsear scripts clásicos y módulo ES.
- Verificar tema, buzón fijo, camino solapado, variación de árboles, lago, mano, festejo, guardado posterior y selección.
- Verificar `SHA256SUMS.txt`, manifiesto, ZIP y ausencia de proyectos personales.
- Registrar pruebas visuales como pendientes de validación humana.

## Fase 8 — Publicación manual · 0 % → 100 %

- Publicar HTML, ZIP, `release.json`, manifiestos y documentación.
- Conservar v4.0.51 para rollback.
- Verificar archivos remotos y hashes.
- No modificar la instalación activa ni declarar que se ejecutó una prueba visual.

## Criterio de cierre

La meta se completa cuando la build v4.0.52 está publicada y verificable, con todos los cambios estáticos comprobados. La validación humana de apariencia, WebGL, continuidad percibida y comodidad del clic seguirá claramente separada.
