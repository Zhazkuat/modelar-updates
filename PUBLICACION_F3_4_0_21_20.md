# MODELAR v4.0.21.20 — registro de publicación

**Canal:** oficial, **calidad:** evaluación (no estable). **Fecha:** 28-11-2026.

## Artefactos

- `Modelar.html` SHA-256: `9fd3c7d15aa35caf9b58483a1d073af8bc8d1eaa58527afa7b9c8bb8ed6db85e`.
- `paquetes/Modelar_v4_0_21_20_F3.zip` SHA-256: `00ebca529a7057ed98a7abd979edeec67d90d8d347ac86df9cbd28047aa79fee`.
- Respaldo del HTML anterior v4.0.21.19 en `versiones/Modelar_v4_0_21_19.html`.
- El feed mantiene el nombre `release.json` y una URL relativa `Modelar.html`.

## Verificación y límites

- El HTML y el ZIP se comprobaron en GitHub por Git blob SHA y tamaños. La prueba Node verifica ZIP/manifiesto/hashes y compatibilidad con el instalador.
- Las siete pruebas del instalador con una carpeta temporal incluyen copiar el HTML anterior, comprobar SHA, bloqueo de instalación duplicada, reversión, permisos denegados, restauración tras fallo y confirmación de arranque. El JSON de proyecto permaneció intacto.
- Linux Chromium: aplicación completa, escenas, OPFS, Biblioteca, vistas 3D, Jugar y navegación aprobadas.
- Windows: controles aislados, disco temporal, WebGL e instalador aprobados; editor completo con GPU real/selector nativo/usuario continúa sin validación integral.

**No publicar como estable ni declarar cerrada F3** hasta completar los P0 y la matriz de aceptación. El usuario autorizó distribuir esta build como evaluación pese a las pruebas restantes; el instalador requiere consentimiento explícito.

## Recuperación

Si la nueva versión no inicia, utilizar Instalación y reparación → Recuperar versión anterior en el equipo. Si la reparación no funciona, restaurar manualmente el HTML previo; nunca sustituir `Modelar_proyecto.modelar.json`.
