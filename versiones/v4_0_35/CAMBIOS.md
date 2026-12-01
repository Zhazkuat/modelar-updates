# Cambios v4.0.35

## Actualizador

- Nuevo recibo local `modelar.update.staged.v1` para recordar que el archivo fue escrito y verificado.
- Comparación numérica robusta entre versión instalada, versión preparada y canal remoto.
- Avisos usa exclusivamente `meta[name="modelar-build"]`; deja de interpretar el fallback histórico como versión actual.
- La carta conserva estados verdes por punto y expone `data-state="complete"` al completar cada comprobación.
- La celebración se activa después de escritura/lectura byte a byte y dura 5.2 segundos; la apertura del nuevo HTML continúa siendo manual.
- La build histórica anterior queda fuera de la documentación operativa descargada.

## Sin cambios

- No se modificó `ImagineWorlds\Modelar.html`.
- No se modificó `Modelar_proyecto.modelar.json` ni ningún proyecto personal.
- No se alteraron Biblioteca, paquetes de modelos ni mundos existentes.
- No se añadió instalación ni actualización automática.
