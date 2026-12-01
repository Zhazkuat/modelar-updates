# MODELAR v4.0.38 — Corrección aprobada

Estado: **ESTABLE POR APROBACIÓN EXPLÍCITA DEL USUARIO**.

Esta build corrige la persistencia y reconexión de la carpeta madre, hace visible el festejo verificado dentro de Carben y elimina la posibilidad de que el payload interno presente la v4.0.26 como versión instalada.

La instalación activa de `ImagineWorlds\Modelar.html` no fue modificada automáticamente. La build se entrega para actualización manual.

## Alcance

- Carpeta madre recordada por instalación y compatible con el vínculo histórico del instalador.
- Reconexión protegida: handle, permiso, identidad y revisión física se comprueban por separado.
- Capa de festejo visible durante `f4-victory`, con cobertura del modo de movimiento reducido.
- Versión interna del payload Carben derivada de `MODELAR_BUILD`.
- Sin cambios en proyectos personales, paquetes ImagineWorlds ni Biblioteca fuente.

## Límites

No se usaron herramientas visuales. La comprobación humana de WebGL, animación y permisos físicos de Windows debe realizarse al abrir manualmente la build.
