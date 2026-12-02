# Expediente MODELAR v4.0.49

Estado: ESTABLE PARA PUBLICACIÓN · pendiente únicamente la validación humana de Windows/WebGL.
Base: v4.0.48.

Hallazgos: algunas rutas de Modelar no solicitaban F3.requestExit y el editor Modificar mapa bloqueaba la salida con un prompt de texto.

Corrección: una autoridad de navegación guarda el mapa si es necesario, detiene Jugar/Modificar, limpia el contexto y abre el destino solicitado. Escape usa la misma ruta; si el guardado físico no puede confirmarse, conserva el mapa abierto y muestra el motivo.

