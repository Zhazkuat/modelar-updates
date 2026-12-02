# Expediente MODELAR v4.0.48

Estado: ESTABLE PARA PUBLICACIÓN · pendiente únicamente la validación humana de Windows/WebGL.
Base: v4.0.47.

Hallazgo: v4.0.47 ejecutaba ModelarCarbenHost.enter() cada vez que se abría la pestaña Actualizaciones. La clase is-carben ocultaba todos los controles integrados y mostraba el iframe histórico.

Corrección: la pestaña Actualizaciones fuerza la salida del iframe histórico y mantiene visible el actualizador integrado. La instalación sigue requiriendo confirmación explícita y apertura manual del nuevo HTML.

