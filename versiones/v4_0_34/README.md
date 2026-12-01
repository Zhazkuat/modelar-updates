# MODELAR v4.0.34 — Terrenos, Biblioteca y personajes

Estado: **EVALUACIÓN MANUAL · NO ESTABLE**.

Esta etapa prepara la actualización manual de `Modelar.html` para el plan consolidado de Terreno limpio, materiales inteligentes, pintura regional, caminos, Biblioteca ImagineWorlds, visor 3D, personajes, entidades, optimización no destructiva y guardado seguro.

## Identidad

- Agente: Codex.
- Carpeta madre: `D:\APPS WEB\Modelar`.
- Versión activa encontrada: v4.0.31.
- Versión preparada en esta etapa: v4.0.34.
- Ejecutable: `ImagineWorlds\Modelar.html`.
- Publicación: manual; no se instala ni se ejecuta automáticamente.

La copia activa no fue modificada. El desarrollo está aislado en esta carpeta de preparación y conserva `Modelar_baseline_v4_0_31.html` para comparación y reversión. La versión previa empaquetada permanece en la carpeta madre.

## Funciones preparadas

- Preset **Terreno limpio**: superficie gris/neutra, iluminación, cielo, colisión, aparición segura y sin objetos, vegetación o escena importada.
- Máscaras de ocho materiales con pesos, semilla estable y variación procedural de color/escala para reducir patrones repetitivos.
- Pintura por pincel, reemplazo, mezcla y regiones rectangular, poligonal, total y por modos conectados; guardado de `materialWeights` y `materialSeed`.
- Materiales de césped, tierra, roca, arena, terracota, nieve, grava y asfalto; el asfalto alimenta el modo de camino existente.
- Catálogo separado de ImagineWorlds con procedencia, paquete, SHA de referencia, entrada, variantes, categoría, estado y clips declarados por los catálogos reales.
- Visor 3D de Biblioteca independiente, gris y no interactuable como entorno de juego; permite revisar, mover, rotar, encuadrar, acercar/alejar y reproducir únicamente animaciones presentes en la malla cargada.
- Instancias de mapa marcadas como optimización no destructiva, con culling de frustum y límites explícitos: LOD real, perfilado, instancing de runtime y física avanzada siguen pendientes.

## Seguridad

No se modifican proyectos personales ni el esquema de proyecto. Los paquetes de modelos se inspeccionaron sin extraerlos sobre proyectos. No se incluyeron ejecutables ni archivos de usuario en la etapa o en el paquete de publicación.

## Límites de esta evaluación

No se ejecutaron ventanas del navegador, WebGL, Three.js/Rapier reales, pruebas físicas en Windows, CMake/MSVC/CTest ni validación humana visual. La calidad visual de materiales, animaciones, controles y rendimiento queda pendiente de revisión humana. La publicación, si se realiza, debe conservar la etiqueta de evaluación y exigir que el usuario active la actualización manualmente.

Para el detalle por fases y el porcentaje ponderado consultar `PLAN_TRABAJO_TERRENOS_PERSONAJES_BIBLIOTECA.md` en la carpeta madre.
