# MODELAR v4.0.26 — F8D · Paso 5 · CARBEN

**Fecha:** 29 de noviembre de 2026. **Estado:** CANDIDATA DE EVALUACIÓN; no publicada ni autorizada para instalación en proyectos personales.

## Origen auditado

Base exacta: `RESPALDO_F8C_PASO4.html`, SHA-256 `9949af2ba45280bcfe75eb45ac34f2b98225c8cda469e08c45876d5707f3b359`.
Se leyeron el README F8C, la normativa, el registro maestro F8, los informes previos y el controlador real de CARBEN integrado por F7D. La versión oficial v4.0.25 se conserva sin alteración y el instalador sigue siendo de MODELAR, no del iframe.

## Diagnóstico corroborado mediante inspección de código

1. `buildMailbox()` creaba el buzón visible desde el arranque; la pantalla lo mostraba aunque no existiese una actualización.
2. `mailStep(approach)` **desplazaba el buzón** hacia CARBEN y mantenía quieto al personaje; la escena no correspondía a la interacción natural solicitada.
3. `f4ReturnToWalk()` llamaba a `mailReset()` inmediatamente: devolvía a CARBEN a su posición inicial mediante salto, sin animar el alejamiento.
4. La vista inicial de CARBEN era estrictamente lateral; el rostro se apreciaba poco.
5. Una búsqueda que regresaba «sin actualización» o un error no borraba la disponibilidad anterior dentro del puente CARBEN; existía riesgo de información visual obsoleta.

## Cambios realizados

- **Buzón condicional:** `mailbox.visible=false` por defecto, materiales transparentes. Solo se presenta al recibir `available` tras las verificaciones originales de versión, HTML y SHA-256 del actualizador. La aparición transiciona suavemente, sin desplazar el buzón hacia CARBEN.
- **Caminata física:** CARBEN se traslada de `x=-1.65` a `x=-0.25` en 3 s con interpolación suave y el clip aprobado `06_Caminar`. El buzón permanece fijo en `x=1.38`; conserva tapa, sobre, carta, campanilla, modelos, texturas y materiales.
- **Interacción:** sorpresa, apertura, extracción y lectura mantienen los clips existentes y las acciones de su rig original; se ajustan las posiciones de sobre y carta al nuevo lugar del personaje.
- **Despedida:** tras terminar la celebración validada (o tras una lectura no instalada con tiempo de espera), CARBEN vuelve caminando a su lugar original en 2.45 s; al terminar, el buzón desaparece, la carta se cierra y continúa el paseo ambiental. No hay salto brusco del personaje.
- **Cámara:** leve desplazamiento del punto de vista y giro parcial del personaje, conservando el carácter lateral de la animación y sin modificar el GLB.
- **Movimiento reducido:** lectura sin cinemática obligatoria, salida instantánea protegida y retorno al estado de paseo; no fuerza animaciones al usuario.
- **Sin actualización / error:** el host comunica `unavailable` y limpia la versión anterior del iframe; si el motor aún no terminó de cargarse, evita invocar métodos 3D prematuramente.
- **Seguridad:** se preservó `sandbox="allow-scripts"`, el único `checkChannel()`, la verificación SHA del HTML y el requisito de `ModelarRecovery.finalizePending` tras reinicio para celebrar una instalación **real**.
- **Sin paquete externo:** el HTML CARBEN F8D está embebido como payload base64 en el único ejecutable `Modelar.html`. `CARBEN_F4_INTEGRADO.html` es únicamente copia de referencia para auditoría y pruebas.

## Qué se conservó exactamente

- Datos GLB de CARBEN y captura provisional de fondo: **idénticos byte a byte** respecto a F8C.
- `CARBEN_F4_ORIGINAL_APROBADO.html` idéntico a su referencia SHA-256 `02db1c8a92f80c5635e94582f2de83cdcc9e93c0e7626afe7bd4feb1495d207c`.
- No se editaron README de otras versiones, biblioteca personal, carpetas del usuario, formatos de proyecto, canales de instalación ni `release.json` remoto.

## Pruebas que realmente se ejecutaron

| Prueba | Resultado | Alcance real |
|---|---:|---|
| CARBEN: caminata y buzón condicional | **28/28** | Código de escena literal con objetos Three.js simulados |
| CARBEN: host–iframe y ausencia de versión | **14/14** | Chromium, bridge original con visor 3D simulado |
| Regresión CARBEN F7D + pantalla completa | **55/55** | Chromium DOM aislado y scripts reales, sin WebGL remoto |
| Sintaxis JS / estructura HTML | **27/27** scripts, **637 IDs** únicos | Validación estática |
| F8C iconografía y orbital | **32/32**, **17/17**, **13/13**, **10/10** | Chromium aislado |
| F8B navegación y ventana | **39/39**, **10/10** | Chromium aislado |
| F8A navegación, Biblioteca e historial | **32/32**, **15/15**, **16/16**, **22/22** | Chromium aislado / motor simulado |
| Manita, selección, órbitas, ventanas y memoria | **24/24**, **39/39**, **33/33**, **31/31**, **13/13**, **37/37**, **19/19**, **186/186**, **14/14** | Chromium aislado y simuladores |
| Reproducción byte a byte desde F8C | **Correcta** | Construcción independiente, hashes equivalentes |
| Integridad ZIP y SHA-256 | **Correcta** | Cada entrada del manifiesto cotejada con el ZIP |

**Nota de ejecución:** una de las baterías agrupadas agotó el tiempo global después de registrar ocho suites correctas. Las suites restantes se repitieron después de manera independiente y pasaron. El agotamiento de tiempo no se contabiliza como prueba aprobada.

## Riesgos y pasos que faltan

1. **P0 — Falta retest físico Edge/Windows**: CARBEN con Three.js/WebGL completo, posición del personaje frente al buzón, sombras, rostro, rendimiento, tamaño 390px, movimiento reducido y cámara. No se afirma prueba visual del render 3D real.
2. **P0 — Falta flujo de actualización real** con canal GitHub, HTTPS, SHA, escritura de HTML en carpeta de prueba, reinicio y celebración posterior al recibo del actualizador. No se simuló un éxito de instalación real.
3. **P0 — Falta retest integral F8A**: Manita sin saltos, Deshacer/Rehacer contextual, navegación y guardado real en una carpeta de ensayo.
4. **Pendiente de revisión manual**: duración de 16 segundos de lectura sin instalación y ritmo de aparición/despedida. Valores técnicos de candidata, ajustables tras probar con el usuario.
5. **No publicar v4.0.26 aún**. Terminar el retest integral, corregir incidencias, obtener aprobación y seguir la regla de publicación del canal oficial.

## Reversión

Restituir exclusivamente `RESPALDO_F8C_PASO4.html` como `Modelar.html` en una copia de trabajo de evaluación; no sobrescribir la carpeta ni los proyectos del usuario. La referencia `RESPALDO_CARBEN_F8C.html` permite reconstruir el HTML F8D mediante `DESARROLLO/construir_f8d.py` y comprobar la huella SHA-256.

**Etapa siguiente:** validación final / prepublicación F8, con pruebas reales y resolución de todos los P0 antes de publicar.
