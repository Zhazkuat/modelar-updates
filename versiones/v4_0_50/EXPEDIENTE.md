# Expediente MODELAR v4.0.50

Estado: ESTABLE PARA PUBLICACIÓN · pendiente únicamente la validación humana de Windows/WebGL.
Base: v4.0.49; fuente técnica local: v4.0.47 no instalada automáticamente.

Hallazgos: el buzón se hacía visible al comenzar la secuencia, la carta no desplazaba el texto, el puente Avisos leía una propiedad inexistente del feed y el controlador añadía un botón permanente de Mochila.

Corrección: el buzón queda visible desde la creación de la escena; la llegada usa el estado de aproximación; la lectura usa un contenedor con scroll suave; las notas se toman de release.json; la mochila se vincula al hit-test del personaje y a estados de pausa, lectura y reanudación. El clima añade humedad, niebla, tormenta y transiciones de luz sin cambiar el formato existente.

