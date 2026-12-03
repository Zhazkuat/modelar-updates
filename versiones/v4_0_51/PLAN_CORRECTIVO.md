# Plan detallado de trabajo · MODELAR v4.0.51

## Objetivo

Eliminar el regreso visible a las representaciones históricas del actualizador y hacer que Avisos, Inicio → Herramientas y la pestaña Actualizaciones abran una única experiencia: Carben caminando por el bosque.

## Fases ejecutadas

1. **Auditoría y protección (100 %)**
   - Revisar la instalación activa, la build v4.0.50, el puente Carben, la ruta de Avisos y la autoridad de salida.
   - Mantener intactos `ImagineWorlds/Modelar.html` y `ImagineWorlds/Modelar_proyecto.modelar.json`.
   - Crear una etapa aislada dentro de `Archivo_Tecnico/Historial_Builds_2026-12-01`.

2. **Ruta única del actualizador (100 %)**
   - Cambiar `setToolsView('updates')` para llamar a `ModelarCarbenHost.enter()`.
   - Mantener `leave()` al cambiar a cualquier otra vista.
   - Ocultar el taller histórico mientras Carben está activo; no usarlo como fallback visual.

3. **Conservación de la experiencia Carben (100 % estático)**
   - Conservar buzón fijo, avance del personaje, carta con desplazamiento suave, iluminación verde, mochila desde el personaje, festejo verificado, clima gradual y notas reales del feed.
   - No inventar textos ni modificar Biblioteca o proyectos personales.

4. **Empaquetado y rollback (100 %)**
   - Generar HTML v4.0.51, ZIP, manifiesto, SHA-256 y documentación.
   - Conservar v4.0.50 para reversión.
   - Publicar sin reemplazar automáticamente la instalación activa.

5. **Validación humana (0 %, pendiente)**
   - El usuario debe abrir la build en Windows/Chrome o Edge y comprobar visualmente la animación, la llegada al buzón, la lectura, el festejo, la mochila y el clima.

## Criterio de publicación

Publicar como estable para actualización manual porque las pruebas estáticas, hashes y paquete son verificables. La calidad visual y WebGL no se certifican desde terminal y quedan expresamente pendientes de validación humana.

