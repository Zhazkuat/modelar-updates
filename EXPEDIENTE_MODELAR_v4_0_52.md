# Expediente MODELAR v4.0.52

Estado: preparado para publicación manual; validación humana Windows/WebGL pendiente.
Agente: Codex.
Base: v4.0.51.

Causa del tema: Actualizaciones se monta en un iframe srcdoc aislado y no recibía las variables F4 del documento principal.
Causas Carben: el buzón se hacía visible durante mailStartPreview, los chunks del camino no se solapaban, tree() tenía pocas variantes, stream() era un cubo rectangular, f4StartVictory ocultaba la carta, el guardado se hacía en f4-folding y el hit-test exigía una intersección exacta.

Corrección v4.0.52: snapshot y observador de tokens F4; buzón fijo; geometría solapada; árboles/lago deterministas variados; mano mundial; carta visible durante f4-victory; guardado al pasar a depart; hit-test tolerante; selector alimentado por THREE_CLIPS.

Estado del expediente: PARCIAL para validación humana. La publicación, si se realiza, será oficial y manual; no se instalará automáticamente ni se tocará la instalación activa.
