# MODELAR v4.0.35 — Recibo de actualización

Estado: **EVALUACIÓN MANUAL · NO ESTABLE**.

Esta corrección conserva las funciones de Terreno, Biblioteca y visor de v4.0.34 y corrige el estado del actualizador.

## Correcciones

- Avisos compara la versión del canal con la etiqueta real `meta[name="modelar-build"]`, no con un selector ambiguo ni con un fallback histórico.
- Una escritura y lectura exactas dejan un recibo local de versión preparada; Avisos no vuelve a anunciar esa misma actualización mientras la build esté pendiente de abrir o ya sea la actual.
- La carta actualiza sus puntos mediante estados `pending`/`complete` y brillo verde para candidato, notas, integridad y escritura.
- El nuevo arranque sigue pendiente hasta que el usuario abre el HTML nuevo; no se declara automáticamente.
- La celebración dura más tiempo y se mantiene visible tras la confirmación de escritura verificada.
- La documentación descargable no presenta la build histórica anterior como versión operativa.

## Seguridad y límites

La aplicación activa `ImagineWorlds\Modelar.html` no se modifica. La actualización sigue siendo manual. No se usaron herramientas visuales, no se abrieron ventanas, y la validación humana de animación, brillo, layout y arranque queda pendiente.
