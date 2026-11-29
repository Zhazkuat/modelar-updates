# MODELAR v4.0.22 — F4 Visuales · Build de evaluación

**Base:** `Modelar.html` oficial 4.0.21.20 (F3), blob `6d7c30c62d047665ccc00a26e7ab8bb6fb607b15`.
**Roadmap:** `03_ROADMAP_REMODELACION_MODELAR.pdf`, fase F4.
**Catálogo de origen:** PDF adjunto `Modelar_50_Paletas_6_Colores.json`, SHA-256 original `100062a1bd2b39de4aedd4d6f43fa3fba4eb7cc8e39b05b3cbc7e3ba85cc8bf8`.

## Implementado
- 50 temas con 300 códigos originales verificados, 10 familias y 10 patrones.
- En Inicio → Ajustes → Visuales, galería de miniaturas agrupadas, preview inmediato y Aplicar.
- Día (07:00–18:59) y Noche (19:00–06:59) automáticos por horario local; al elegir manualmente un tema queda fija su variante, salvo que el usuario elija otra vez Automática.
- Cada paleta conserva intactos sus seis colores base y obtiene una variante complementaria generada sin modificar la fuente. Personalización de seis roles, incluyendo fondo y texto, con bloqueo de combinaciones de contraste insuficiente.
- Capa de tokens cromáticos, sombras y patrones para Inicio, Galería, editor 2D, controles y diálogos. **No modifica materiales ni canvas de geometría 3D.**
- Guardado independiente del proyecto en `localStorage` (`modelar.visual.settings.v1`) y `Modelar_apariencia.json` en la carpeta madre autorizada. En caso de diferencias en la carpeta, pide consentimiento antes de sobreescribir. Recuperación manual desde carpeta.
- `prefers-reduced-motion` respetado. Solo controles seleccionados o activos resaltados.

## Estado y pruebas
Esta es una **build de evaluación**, no una versión estable ni una sustitución automática del feed oficial. Las suites `F4/tests/theme_contract.cjs` y `F4/tests/theme_browser.cjs` comprueban colores, rutas, preview/reversión, persistencia y UI real en Chromium. El workflow `.github/workflows/f4-visuales.yml` genera un ZIP sin archivos de proyecto personales.

**Permanecen pendientes:** comprobación visual exhaustiva de todos los paneles y estados, pruebas físicas en Windows Edge/Chrome con carpeta autorizada, proyectos reales previos, Three.js/Rapier, rendimiento y contraste bajo todas las combinaciones personalizadas.

**Seguridad de datos:** no sustituir `Modelar_proyecto.modelar.json`. Conservar la versión HTML anterior para revertir.
