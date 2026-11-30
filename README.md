# MODELAR v4.0.26 — Fase 8 (F8A–F8D) · Publicación de evaluación

**Publicación autorizada por el usuario. Canal de EVALUACIÓN, NO estable.** Base oficial anterior: v4.0.25. No se han certificado las pruebas físicas P0 de Edge/Windows, motores Three.js/Rapier, carpeta madre y actualización real. No sustituir el entorno personal sin respaldo y consentimiento de instalación.

## Cambios incluidos
- F8A: Manita y confirmación de colocación, cronología Deshacer/Rehacer, conservación de cámara/selección y ventanas.
- F8A: Inicio, Biblioteca de consulta independiente, ventanas de Ayuda/Herramientas, controles de regreso y uso explícito de recursos.
- F8B: cabecera y sistema solar F5 de cinco acciones, inspector de cuatro autoridades, Ajustes Visuales/Idioma/Preferencias, Pantalla completa en Preferencias.
- F8C: catálogo de 80 iconos SVG originales y limpieza visual.
- F8D: buzón de CARBEN únicamente tras resultado de actualización, caminata hasta el buzón y regreso; celebración condicionada a verificación del instalador.

## Evidencia y límites
- Paso 6: 23/23 suites aisladas; 27/27 scripts JavaScript válidos y 637 IDs únicos; 14/14 pruebas sintéticas de inmutabilidad/reversión del HTML en carpetas ficticias.
- **Sin certificación nativa:** W01–W12 pendientes. La regresión simulada no valida WebGL completo ni permisos del sistema.
- Se conserva sin cambios el formato de `Modelar_proyecto.modelar.json` y la Biblioteca compartida. El ZIP no incluye proyectos personales.
- La versión v4.0.25 queda respaldada por historial Git y `versiones/Modelar_v4_0_25.html`. Reversión física pendiente de comprobar.

## Actualización
- Canal: `https://raw.githubusercontent.com/Zhazkuat/modelar-updates/main/release.json`.
- El feed anunciará v4.0.26 **únicamente después** de verificar la disponibilidad de `Modelar.html` y del ZIP oficial en GitHub.
- Paquete instalable: `paquetes/Modelar_v4_0_26_FASE8_EVALUACION.zip` con `manifest.json` en raíz, esquema `modelar-update-v1`, hashes SHA-256 y código idéntico al HTML del canal.
- Instalar mediante Herramientas → Actualizaciones, seleccionando el ZIP local o el feed, siempre tras aceptar el respaldo y los permisos. Reiniciar la aplicación y verificar la instalación antes de borrar respaldos.
- En caso de error, no confirmar ni anunciar instalación completa; restaurar el respaldo y conservar los datos.

Consulta `F8/INFORME_VALIDACION_INTEGRAL_PASO6.md`, `F8/MATRIZ_ESTADO_PASO6.md` y `F8/GUIA_PRUEBAS_EDGE_WINDOWS_PASO6.md` para pruebas pendientes y aceptación.
