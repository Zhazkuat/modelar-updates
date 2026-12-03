# Auditoría Carben · MODELAR v4.0.51

## Hallazgo reproducible

En v4.0.50, `setToolsView('updates')` terminaba siempre con `window.ModelarCarbenHost?.leave()`. La llamada desmontaba el iframe nuevo inmediatamente después de seleccionar Actualizaciones; por eso quedaba visible `modelarUpdaterLiveStage`, el mecánico histórico. Avisos solo delegaba en esa pestaña y heredaba el mismo defecto.

## Corrección

- `setToolsView('updates')` llama `ModelarCarbenHost.enter()`.
- Las vistas Exchange, Seguimiento y Transferencia llaman `leave()`.
- Mientras Carben está activo, el host es el único contenido visible de `toolsUpdates`.
- No se instala ni se reemplaza automáticamente el HTML activo.

## Fases

| Fase | Estado |
|---|---|
| Auditoría de fuente y protección | COMPLETADA |
| Enrutamiento único Carben | COMPLETADA |
| Conservación de buzón, carta, mochila, festejo y clima | VERIFICADA ESTÁTICAMENTE |
| HTML, ZIP, manifiestos y SHA-256 | COMPLETADA |
| Windows/WebGL/animación visual | PENDIENTE VALIDACIÓN HUMANA |

## Evidencia

- HTML v4.0.51: `BABE69A5A9E2845BDBF8D44697E0270C79328DB2D99CA9F54F28E99ECB6BA290`.
- ZIP: `724A1084A44C5C21A448A046CA99B33148CF3F649A01A86F2C3C551E74187628`.
- ZIP: 6,049,270 bytes.
- Scripts clásicos parseados: 26 sin errores.
- Módulo ES parseado con `node --input-type=module --check`.
- HTML activo y proyecto personal: sin modificación.

## Limitaciones

No se utilizaron navegador, GUI, captura, visión, WebGL ni pruebas visuales automatizadas. No se declara aprobada la percepción visual hasta que el usuario abra la versión publicada.

