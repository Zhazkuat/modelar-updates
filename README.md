# MODELAR — Canal oficial de actualizaciones

**Última build:** v4.0.21.18 · **Evaluación** (CANAL-002). La aplicación y el actualizador se distribuyen en el único archivo `Modelar.html`.

- [Aplicación completa HTML](./Modelar.html)
- [Manifiesto del canal](./release.json)

## Corrección de esta build

El botón «Buscar actualización» de las builds 21.16/21.17 depende del módulo Three.js. Si la CDN del motor no carga, el taller animado sigue visible, pero el botón no inicia la búsqueda. Esta build incorpora un controlador clásico independiente del motor gráfico y añade «Buscar versión oficial en GitHub» dentro de **Instalación y reparación**, accesible incluso cuando el editor no arranca.

En ambos recorridos se valida el manifiesto HTTPS, el HTML del mismo origen, la versión y SHA-256. Nada se escribe hasta la confirmación explícita de instalación y el permiso para la carpeta madre.

## Para pasar desde la v4.0.21.16

**Recomendación:** no intentes actualizar mediante su botón inerte. Descarga el ZIP de instalación completa de la 21.18 entregado en el chat, respalda la carpeta `Modelados`, extrae únicamente el nuevo `Modelar.html` y sustituye el anterior con la aplicación cerrada. **Nunca borres ni sobrescribas `Modelar_proyecto.modelar.json`.**

Una vez instalada la 21.18, puedes comprobar el funcionamiento con **Herramientas → Actualizaciones → Buscar actualización**; si el editor 3D falla, utiliza **Instalación y reparación → Buscar versión oficial en GitHub**.

URL del canal para configurar, si es necesario:

```text
https://raw.githubusercontent.com/Zhazkuat/modelar-updates/main/release.json
```

El manifiesto se actualiza **después** de verificar el HTML remoto byte a byte, nunca antes.

**Estado:** versión de evaluación. Se probaron controladores con Chromium y fallos de CDN simulados, pero falta certificar ejecución completa en Windows con Three.js/Rapier, permisos de carpeta y proyectos reales. No es v4.0.22 estable.
