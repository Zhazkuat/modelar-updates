# Expediente MODELAR v4.0.51

Estado: ESTABLE PARA PUBLICACIÓN MANUAL · validación humana de Windows/WebGL pendiente.
Agente: Codex. Objetivo: eliminar el regreso visible a las superficies históricas y hacer única la nueva experiencia Carben.
Base: v4.0.50; no se instala automáticamente.

Hallazgo reproducible: abrir Herramientas y pulsar Actualizaciones ejecutaba setToolsView('updates'), pero al final de esa función se llamaba siempre ModelarCarbenHost.leave(). Por eso el HTML mostraba el bloque modelarUpdaterLiveStage del mecánico histórico. El mismo problema afectaba Avisos porque Avisos solo delega en la pestaña.

Corrección: setToolsView('updates') llama ModelarCarbenHost.enter(); las demás vistas llaman leave(). El CSS de Carben mantiene el host como único hijo visible de toolsUpdates, sin fallback visual al mecánico.

Archivos revisados: ImagineWorlds/Modelar.html, Archivo_Tecnico/Historial_Builds_2026-12-01/BUILD_v4_0_51_UNIFICAR_ACTUALIZADOR/Modelar.html, build_carbensafe_v4_0_51.mjs, Motor_Offline/MANIFEST.json.
Modificaciones de la auditoría: ninguna sobre la instalación activa; solo se modificó la etapa de salida y se generó el paquete.

