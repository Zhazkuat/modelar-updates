# MODELAR — Canal público de actualizaciones

La aplicación y su actualizador animado viven dentro del único archivo `Modelar.html`.

**Build disponible:** v4.0.21.16 · **Evaluación** · Corrección CANAL-001 (búsqueda que queda esperando).

## Archivos publicados

- [Aplicación completa HTML](./Modelar.html)
- [Manifiesto vigente](./release.json)

**Dirección para configurar en Herramientas → Actualizaciones:**

```text
https://raw.githubusercontent.com/Zhazkuat/modelar-updates/main/release.json
```

La build v4.0.21.16 informa errores de red, termina la búsqueda y permite cancelarla sin modificar archivos. La descarga remota se valida mediante SHA-256 y requiere confirmación antes de escribir en la carpeta madre.

**Publicación no equivale a certificación:** faltan pruebas desde Chrome/Edge en el equipo Windows del usuario, con permisos de la carpeta madre y Three.js/Rapier reales. MODELAR v4.0.22 estable aún no está publicada.

## Recuperación si la build anterior se queda buscando

En la build anterior, entra en Herramientas → Actualizaciones → **Elegir archivo local** y usa el ZIP de actualización de la v4.0.21.16 facilitado en el chat. No borres el archivo `Modelar_proyecto.modelar.json`. Conserva el HTML anterior para reversión. No es un segundo actualizador: esta transición local cambia el mismo `Modelar.html`.

## Política de futuras publicaciones

1. Preparar y probar el HTML.
2. Publicar el HTML y comprobar SHA/hash remoto.
3. Solo después publicar `release.json` actualizado.
4. Mantener historial/README, distinguir actualización de instalación completa, no anunciar versiones sin comprobar.
