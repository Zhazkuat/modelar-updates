# Expediente de actualización — QA MODELAR v4.0.37

- Agente: Codex.
- Objetivo: preparar una actualización manual para corregir el recorrido Carben–buzón, la lectura verde de cartas, la mochila de sobres, el acceso directo al editor de mundos y la creación inicial sin terreno.
- Versión activa encontrada: v4.0.31; SHA activo: `0A6B4F48F21ED9684F64AF9EF6893B6B186AE5A12B8B1CDBA9E1CCDD8BF8BA58`.
- Versión preparada: v4.0.37.
- Estado: PARCIAL, evaluación manual.

## Archivos revisados

`Modelar.html`, `PRUEBAS_ESTÁTICAS_TERRENOS_PERSONAJES_BIBLIOTECA.mjs`, el plan de trabajo, los tres ZIP de ImagineWorlds y sus hashes canónicos.

## Modificaciones

Se modificó únicamente la copia de desarrollo. No se modificó la instalación activa, ningún proyecto personal ni los ZIP fuente. No se instaló ni ejecutó automáticamente la build.

## Pruebas reales

La suite estática terminó 8/8 PASS. La sintaxis de 26 bloques clásicos pasó. CMake/CTest, ventanas, WebGL, reinicio y validación humana: NO EJECUTADOS o PENDIENTES según `PRUEBAS_4_0_37.md`.

## Limitaciones y pendientes

La confirmación visual del movimiento, carta, mochila, modelos, animaciones, terreno vacío y flujo directo requiere revisión humana en Windows. La compilación MSVC no fue posible dentro de la carpeta madre.

## Resumen verificable

La build 4.0.37 está preparada para actualización manual y conserva la versión anterior para rollback. El usuario debe conservar la versión anterior, revisar el paquete y realizar la actualización desde la aplicación; no se anuncia como estable.
