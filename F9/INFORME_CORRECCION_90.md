# MODELAR — Informe correctivo tras prueba de v4.0.26

**Retroalimentación:** «Éxito de esta build. 90%». La cifra es una valoración suministrada por el usuario, **no una métrica automática**.

**Versión preparada:** v4.0.27, candidata local; pendiente de pruebas reales, aceptación y publicación.

## 1. Hallazgos comprobables en código de v4.0.26

| Incidencia | Evidencia | Riesgo |
|---|---|---|
| Inicio bloqueado al salir de una escena | `MODELAR_F3_GALLERY.requestExit` incluía `!shown && !!activeSceneId` dentro de `needsSave`. La función `physicalSave` exigía carpeta madre y permiso incluso sin cambios que escribir. | P0: no poder salir del editor. |
| Ayuda en lugares incorrectos | `#helpBtn` pertenecía a Herramientas; Inicio conservaba `data-home-action="ayuda"`. | P1: duplicación y navegación invasiva. |
| Iconos pequeños/deformes | El hidratador F8C podía introducir un SVG dentro de contenedores con el SVG F5 original; varios botones conservaban escala `1.25em`, no garantizaban proporción/espacio y tenían flechas o X junto al SVG del mismo significado. | P1: legibilidad y consistencia visual. |

## 2. Correcciones

- `requestExit('inicio')` y `requestExit('galeria')` evitan la escritura física obligatoria si el editor no tiene cambios pendientes. Se impide abandonar una operación provisional activa.
- Con cambios pendientes se intenta `physicalSave` original. Si no está disponible, `browserRecoveryExit` solicita una elección explícita en un diálogo propio. Si el usuario acepta, escribe en las claves operativa y `modelar.f9.ultima-salida-verificada`; luego relee y compara `saveId` y número de escenas. Si falla una sola comprobación, **no cambia de pantalla**. El estado de carpeta pendiente no desaparece.
- La tarjeta de Inicio `Ayuda` pasa a `Comunidad` (sin ruta de Ayuda; deshabilitada hasta que exista servicio aprobado).
- `#helpBtn` conserva su identidad y acciones pero reside dentro de `Ajustes → Preferencias`. El diálogo original sigue funcionando y, al cerrarlo, se restaura esa pestaña.
- El hidrador de iconos respeta SVG F5 ya presentes y mantiene la proporción de los nuevos. Se normalizan medidas y separación texto-icono y se suprimen flechas y cierres duplicados.

## 3. Evidencia automatizada ejecutada

- Análisis estático: **27/27 scripts JavaScript válidos**, **644 IDs únicos**, importmap válido.
- Nueva batería F9 de regreso a Inicio/guardado simulado: **17/17**.
- Nueva batería F9 de Ayuda, Comunidad, proporciones y accesibilidad de iconos: **21/21**.
- Iconografía F8C: **32/32**, dinámicos **17/17**, sistema solar **13/13** y diseño responsive **10/10**.
- Autoridad de ventanas: **186/186**.
- Historial **16/16**, colocación **22/22**, Manita **24/24**, órbitas F5 **33/33**, duplicación **31/31**, inicio F6 **13/13**, memoria F6 **37/37**, XYZ **19/19**, Caras/Vértices **39/39**, indicador **14/14**, intercambio de Biblioteca **15/15**.
- CARBEN F8D: movimiento **28/28**, puente **14/14**, integración F7D **55/55**. La suite F7D antigua se actualizó únicamente en su expectativa de metadatos, de v4.0.26 a v4.0.27; se conservó una copia sin modificar.
- La suite original `test_f8b_interfaz.py` comprobaba que Ayuda viviera dentro de Herramientas. Esa expectativa es incompatible con el nuevo requisito y se reemplazó funcionalmente por `test_ayuda_iconos_f9.py`. No se ha declarado aquella suite como aprobada.

Todas estas pruebas se realizaron con dobles de partes del sistema o DOM Chromium aislado. **No certifican** WebGL, carpeta física ni el retorno sobre una escena real de Windows.

## 4. Riesgos y aceptación pendiente

- Verificar en Edge que la copia de navegador se restaura realmente tras reiniciar el HTML y no solamente en el mismo proceso. La nueva clave de rescate secundaria se conserva como protección adicional, pero no hay un nuevo recuperador automático para ella.
- La salida por copia en navegador **no sustituye** guardar el proyecto en la carpeta madre. Queda marcado `folderSyncPending` y `dirtyEditor`; el usuario debe sincronizar físicamente.
- Revisar visualmente los botones concretos que el usuario encontró dañados. Sin capturas individuales de esos controles no es posible afirmar que se hayan identificado todos los fallos de diseño.
- No hay conexión de Comunidad ni destino web aprobado. Está deshabilitada explícitamente, sin efectos secundarios ni tráfico.
- La versión oficial v4.0.26 permanece intacta; **no se publicó v4.0.27**.

## 5. Reversión

Copiar `RESPALDO_OFICIAL_v4_0_26.html` como `Modelar.html` exclusivamente en una carpeta de ensayo. Mantener datos de prueba aparte. No usar una instalación personal para pruebas destructivas.
