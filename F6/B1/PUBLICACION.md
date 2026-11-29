# F6/B1 — Registro de publicación oficial de MODELAR v4.0.25

**Publicado y verificado:** 29 de noviembre de 2026. **Aprobación funcional del usuario:** F6 Bloque 1. **Estado técnico:** `evaluacion` — NO estable.

## Publicación y hashes
- HTML oficial: `Modelar.html`. SHA-256: `6010cdf44a4f74789ee54ec87d950530159a55841e36da8fd3622c96a6f10aeb`.
- ZIP: `paquetes/Modelar_v4_0_25_F6_BLOQUE1_EVALUACION.zip`. SHA-256 CI: `e60fd8314177d0e5cc72c820063d5736fd48a11382ebf065ee9c646e4f244908`.
- Respaldo: `versiones/Modelar_v4_0_24.html` (Git blob `1a3517c730e3aef44319fc4f71a813d1a45acc01`).
- PR fusionado: https://github.com/Zhazkuat/modelar-updates/pull/5
- CI F6/B1 superada (HTML, scripts, ZIP): https://github.com/Zhazkuat/modelar-updates/actions/runs/46309752172
- Feed activo: `release.json` versión 4.0.25, canal oficial, estado evaluación; actualizado después de verificar HTML, ZIP y respaldo.

## Validación pendiente
H8 continúa parcial: 26 escenarios con evidencia parcial, 6 pendientes, 0 pruebas de extremo a extremo certificadas. No se han ejecutado pruebas físicas completas en Windows con WebGL/Three.js/Rapier, permisos de carpeta, proyectos reales y reversión. El canal de evaluación no sustituye la validación P0; instalar solo con consentimiento explícito, respaldo y proyecto de prueba.

## Límites y continuidad
No se migró ni borró `Modelar_proyecto.modelar.json` ni la Biblioteca personal. El editor avanzado individual de Jugar y otros bloques F6 (Inspector y panel inferior) están fuera del alcance. El modelo 3D opcional fue solicitado, pero no se recibió antes de esta publicación y no se añadió contenido nuevo a la Biblioteca. El reglamento del proyecto continúa pendiente de revisión e integración por acuerdo del usuario.

**Nota CI histórica:** el conjunto antiguo F4/contrato sigue esperando la versión fija v4.0.22 en su aserción y puede informar fallo al probar builds nuevas; no se presenta ese resultado como prueba de compatibilidad F6. La pipeline específica F6/B1 de integridad y paquete fue superada.
