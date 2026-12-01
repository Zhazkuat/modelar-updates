# Expediente de corrección — MODELAR v4.0.35

- Agente: Codex.
- Objetivo: corregir el recibo visual y el estado de actualización reportados por el usuario.
- Versión activa encontrada: v4.0.31; build de corrección: v4.0.35.
- Estado: PARCIAL, evaluación manual.

## Síntomas atendidos

Avisos podía seguir notificando una versión ya escrita; la carta no dejaba un recibo persistente, los puntos no tenían un estado operativo suficiente para el brillo verde, la celebración era demasiado breve y una lectura histórica podía reaparecer como referencia visible.

## Evidencia

La suite estática pasó 7 comprobaciones y dejó CMake/CTest como NO EJECUTADA por ausencia de `CMakeLists.txt` y `cl.exe`. El SHA de la aplicación activa sigue coincidiendo con el baseline. No se abrió navegador ni se ejecutó una prueba visual.

## Limitaciones

No se certifican todavía WebGL, permisos físicos, reinicio del HTML, canal HTTPS en el equipo del usuario, brillo/animación percibidos ni rollback. La build no se instala automáticamente.
