# Auditoría estática de Carben — MODELAR v4.0.52

Fecha de auditoría: 2026-12-02.
Agente: Codex.
Base: v4.0.51 local verificada.
Alcance: parche maestro de Actualizaciones, entorno Carben y carta; sin herramientas visuales.

## Causa confirmada

Actualizaciones se renderiza dentro de un `iframe srcdoc`. El documento hijo no hereda las variables CSS del tema F4 de Inicio. La build también tenía un buzón que se hacía visible durante `mailStartPreview`, segmentos de camino sin solape, variantes de árbol insuficientes, lagos rectangulares, una carta ocultada al iniciar la celebración, guardado en estados prematuros y un hit-test de selección exacto.

## Correcciones incorporadas

- Puente de tokens F4 del documento principal al iframe, con snapshot inicial y observador de cambios.
- Buzón visible y fijo desde el inicio; el desplazamiento queda limitado a Carben.
- Camino con segmentos solapados para evitar cortes en las uniones.
- Árboles con variación determinista de copa, altura, material, inclinación y distribución.
- Lagos con forma irregular, agua translúcida y orillas.
- Carta vinculada a la posición mundial de la mano durante toma, lectura y festejo.
- Sobre guardado al pasar a `depart`, después de finalizar la celebración y solo con recibo verificado.
- Selección de Carben con raycast y tolerancia por caja proyectada.
- Selector alimentado únicamente por los clips reales publicados por el modelo.

## Evidencia estática real

- HTML generado: `Modelar.html`, SHA-256 `99C4082E20F39D9D6A4802A44E40AC2B8BA814D8A0E96C18D270247DBAF23861`.
- Identidad encontrada: `4.0.52`; no quedaron referencias `4.0.51` en el HTML final.
- Scripts comprobados por sintaxis: 27 scripts de la página principal y 4 scripts del payload Carben.
- Marcadores confirmados: `themeSnapshot`, `postTheme`, `dataset.parentTheme`, `animation-tools`, `__carbenAnimationControl`, `placeLetterInHand`, geometría `ShapeGeometry`, ancho `11.34` y hit-test con tolerancia `28`.
- `SHA256SUMS.txt` generado para todos los archivos de la etapa.
- `Motor_Offline` conservado y su manifiesto local incluido.

## Protección y límites

- No se modificó `ImagineWorlds/Modelar.html` activo.
- No se modificó `ImagineWorlds/Modelar_proyecto.modelar.json`.
- No se modificaron Biblioteca ni proyectos personales.
- La build no se instaló automáticamente.
- La validación WebGL/Windows y la apariencia humana de tema, camino, árboles, lagos, carta, festejo y clips quedan pendientes; no se declaran aprobadas sin revisión humana.

