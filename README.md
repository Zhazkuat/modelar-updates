# MODELAR — Canal de actualizaciones

Repositorio público para distribuir la aplicación **MODELAR** desde su actualizador animado integrado en un único archivo `Modelar.html`.

## Build publicada

**v4.0.21.15 — EVALUACIÓN (F0–F1 remodelación)**. Esta build corrige la navegación al abrir escenas activas. No es una publicación estable de v4.0.22; siguen pendientes pruebas del motor gráfico real, persistencia física en Windows y actualización remota de extremo a extremo.

- [Aplicación completa HTML](./Modelar.html)
- [Manifiesto del canal](./release.json)
- URL HTTPS que debe configurarse una sola vez en Herramientas → Actualizaciones:

```text
https://raw.githubusercontent.com/Zhazkuat/modelar-updates/main/release.json
```

## Primera instalación

1. Descarga la instalación completa ZIP facilitada para v4.0.21.15 y extrae `Modelar.html` a la carpeta `Modelados`. No necesitas instalar versiones anteriores.
2. Ábrelo con Chrome/Edge.
3. Entra en **Herramientas → Actualizaciones**; pega y guarda la URL HTTPS anterior.
4. Pulsa **Buscar nueva versión**. Si ya tienes la 4.0.21.15 aparecerá el mensaje de que estás al día.
5. En una futura build superior, el centro buscará el HTML, comprobará su versión y SHA-256 y solicitará permiso para instalarlo sin abandonar `Modelar.html`.

**Importante:** no se puede cerrar ni sustituir una pestaña abierta sin intervención y permisos de usuario en todos los navegadores. Si el navegador no permite escritura en la carpeta, el actualizador debe informar del bloqueo. Conserva una copia de la build anterior para reversión.

## Publicación de futuras builds

Publicar primero `Modelar.html`, verificar sus bytes y SHA-256; publicar `release.json` **al final**, aumentando `version`, actualizando `sha256HTML` y agregando notas. Los archivos deben servirse desde el mismo origen HTTPS con CORS adecuado. No anunciar builds no verificadas.

El README histórico completo, SSOT, Expediente y pruebas siguen incluidos en el paquete de instalación completo entregado con cada build.
