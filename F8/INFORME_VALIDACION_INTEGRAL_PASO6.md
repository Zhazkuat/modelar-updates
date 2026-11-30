# MODELAR v4.0.26 — Fase 8 · Paso 6: validación integral y prepublicación

**Estado: CANDIDATA DE PREPUBLICACIÓN, NO ESTABLE Y NO PUBLICADA.** La publicación sigue **BLOQUEADA** hasta completar pruebas críticas en Windows/Edge con el motor y la carpeta reales.

## 1. Fuentes y trazabilidad

Se leyeron README F8D, su informe y matriz, reglas del proyecto, registro maestro, README e informe F8C, plan consolidado y manifiesto. Base **exacta** F8D: `RESPALDO_F8D_PASO5.html` (SHA-256 `72797ac0c095d66cdc5a98d4efc423d5280b6396e61d4741aeb0cfcc502204e8`); original F8C conservado (`9949af2ba45280bcfe75eb45ac34f2b98225c8cda469e08c45876d5707f3b359`). La versión v4.0.25 respaldada coincide con `6010cdf44a4f74789ee54ec87d950530159a55841e36da8fd3622c96a6f10aeb`. No se consultaron, abrieron ni alteraron carpetas personales. **No se publicó nada en GitHub ni se cambió `release.json`.**

## 2. Única corrección del código durante el Paso 6

El README *embebido* aún iniciaba con F7D, omitiendo que MODELAR v4.0.26 había incorporado F8A–F8D. Se añadió un encabezado de prepublicación y sus límites delante del historial existente, sin tocar los controladores del editor, instalación, CARBEN, los datos 3D ni la Biblioteca.

- Archivo: `Modelar.html` (cambio exclusivamente del literal `MODELAR_README`).
- Construcción reproducible: `DESARROLLO/sincronizar_readme_integrado.py` verifica la huella de F8D y recrea el HTML exacto.
- Referencia de reversión: `RESPALDO_F8D_PASO5.html` conserva los bytes de F8D sin el cambio documental.
- Los respaldos históricos y `CARBEN_F4_INTEGRADO.html` siguen intactos.
- El nuevo SHA-256 se consigna en `MANIFEST_LOCAL.json`; no confundirlo con el hash del paquete anterior F8D.

## 3. Pruebas automatizadas **realmente ejecutadas**

| Verificación | Resultado | Significado y límites |
|---|---|---|
| Regresión conjunta F8A–F8D | **23/23 suites** | Ejecución nueva completa y registrada en `Pruebas/RESULTADOS_PASO6_REGRESION_INTEGRAL.json`, funciones/DOM reales con dobles para el motor |
| Comprobación estática | **27/27 scripts JavaScript**, **637 IDs** únicos | Sintaxis y estructura, no runtime 3D |
| Integridad F8D original | **90 entradas ZIP**, SHA-256 coincidentes | Certifica el paquete de partida; no la publicación remota |
| Inmutabilidad/reversión de archivos ficticios | **14/14** | Instalación por copia y restauración del HTML en directorio temporal; **no** es el instalador oficial |
| Compilación documental Paso 6 | **Determinista** | `Modelar.html` regenerado desde respaldo F8D; sin cambios funcionales |

Las suites probadas abarcan navegación F8A, Biblioteca, Manita, Deshacer/Rehacer, Ajustes F8B, iconos F8C, órbitas F5, CARBEN/iframe F8D, ventanas, selección, memoria, indicadores y colocación. Los detalles verificables —con resultados, códigos de salida y límites de los mocks— se encuentran en `Pruebas/RESULTADOS_PASO6_REGRESION_INTEGRAL.json`.

**Registro de incidencia en la ejecución:** la primera carrera paralela se interrumpió por límite global tras 19 suites aprobadas, antes de producir un resumen completo. Las restantes se ejecutaron individualmente. Luego se corrieron las 23 secuencialmente por lotes y **todas** terminaron correctamente: ese registro, y no el proceso incompleto, fundamenta el 23/23.

## 4. Intento de arranque completo — BLOQUEADO POR EL ENTORNO

Se intentó abrir `Modelar.html` íntegro en Chromium Linux. La navegación a `file://` fue bloqueada con `ERR_BLOCKED_BY_ADMINISTRATOR`; también una URL de prueba, y la inyección directa de 2.9 MB de HTML agotó el plazo de `DOMContentLoaded`. El CDN configurado para `three@0.164.1` no resuelve DNS desde el contenedor (`Could not resolve host: cdn.jsdelivr.net`). Por consiguiente:

- **No se certifica el arranque completo del motor 3D.** No se atribuye el bloqueo a un defecto probado del HTML.
- No se ha comprobado el render CARBEN GLB mediante Three.js real, sombras, Rapier, física, refresco de WebGL, cámara ni animaciones completas.
- No se han verificado permisos de carpeta Windows/FileSystemAccess, guardado físico, cinco puntos de rollback, recuperación selectiva ni reinstalación real.
- No se ha realizado una actualización canaria del canal, ni instalación confirmada tras reiniciar, ni celebración posterior de CARBEN.
- No se ha ejecutado en Microsoft Edge/Windows. La prueba web simulada no sustituye la prueba requerida.

Los **12 escenarios W01–W12 continúan sin certificación física**; consulta `MATRIZ_ESTADO_PASO6.md`.

## 5. Puertas P0 para levantar el bloqueo

1. **Arranque + WebGL/Three.js/Rapier en Edge** con carpeta de prueba real, sin errores bloqueantes.
2. **F8A P0:** primer arrastre con Manita, confirmación sin salto, Deshacer/Rehacer en orden y sin cambiar cámara, selección ni panel; Biblioteca y retorno Inicio funcionan.
3. **Persistencia:** el archivo de proyecto se escribe, se vuelve a leer y mantiene la identidad; interrupciones de permiso no generan falsos éxitos; recuperación y cinco respaldos verificables.
4. **F8B/C:** sistema solar, cuatro iconos, Ajustes, 50 temas, identidad SVG y accesibilidad se ven correctamente bajo Edge.
5. **F8D:** sin actualización buzón oculto; con actualización verificada animación y caminata completas; instalación física con SHA y reinicio comprobados **antes** de una única celebración real.
6. **Reversión:** el instalador/procedimiento real puede volver a v4.0.25 sin perder escenas, Biblioteca ni permisos.
7. **Documentación/publicación:** usuario revisa la candidata, elige opcionalmente aportar un modelo 3D cuando la versión esté lista, y autoriza publicación específica; entonces se genera un paquete `modelar-update-v1` con HTML y hashes finales, se suben/verifican archivos y se actualiza `release.json` **al final**.

**No se han producido pruebas de flujo remoto real de actualización.** No usar capturas aisladas de CARBEN como prueba de una instalación ya completada.

## 6. Política para la siguiente decisión

**Bloqueo actual = validación física pendiente, no defecto de código confirmado por la regresión aislada.** Esta entrega es un expediente para revisión en una carpeta desechable. No instalar sobre proyectos personales, no anunciar actualización automática y no publicar `release.json`. En caso de fallo de P0, documentar reproducción, capturas, error de consola y la fase correspondiente; corregir y repetir pruebas antes de cualquier publicación.
