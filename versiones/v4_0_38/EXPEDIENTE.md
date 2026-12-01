# Expediente de actualización — MODELAR v4.0.38

- ID: QA-CORRECTIVO-038.
- Agente: Codex.
- Objetivo: corregir sincronización de carpeta madre, festejo no visible y exposición histórica de v4.0.26.
- Base: v4.0.37 publicada; instalación activa v4.0.31 conservada.
- Estado: COMPLETADO para el alcance de código aprobado.
- Publicación: estable, por aprobación explícita del usuario.

## Archivos revisados

- `PREPARACION_TERRENOS_PERSONAJES_BIBLIOTECA_2026-11-30\Modelar.html`.
- Suite estática de terrenos, personajes y Biblioteca.
- Plan de trabajo, manifiesto, feed y registros de build.

## Modificaciones

Se modificó únicamente la etapa de desarrollo. No se modificó la instalación activa ni ningún proyecto personal. No se alteraron los ZIP fuente de ImagineWorlds.

## Resultado verificable

La suite estática terminó con salida `PASS_STATIC`, 8 comprobaciones principales más la validación `STATIC-02B` del payload Carben. El HTML final y el paquete tienen SHA-256 registrados en `SHA256SUMS.txt`.

## Pendientes

Validación humana de la animación y prueba física de permisos/sincronización en Windows. No se utilizaron herramientas visuales automatizadas.
