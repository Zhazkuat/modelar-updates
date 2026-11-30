# MODELAR — Fase 01 / Paso 01C (validación y cierre P0)

**Estado: EN EJECUCIÓN · candidata de desarrollo NO PUBLICADA.** Base: rama 01B, Git blob `dd73e704ba3acedaef46bb71b0ee45825f662456`. Rama de trabajo: `desarrollo/fase01-carpeta-v4.0.27-01c`. Versión oficial sin modificar: v4.0.27 en `main`.

## Hallazgo P0 y corrección

**F01C-001: conflicto de revisión con saveId constante.** En 01B, `recheck()` compara la huella SHA-256 física y `ModelarFolderStore.write()` vuelve a leer el archivo, pero `write()` solo exigía que coincidiera `saveId`. Un proceso externo podía modificar el contenido del mismo proyecto entre esas lecturas, conservando `saveId`, y quedar sobrescrito.

Se añadió un cuarto parámetro **opcional** `expectedDigest` a `ModelarFolderStore.write(dir, record, expectedId, expectedDigest)`. Solo la ruta 01B de «Conservar navegador y escribir carpeta» entrega `preview.diskHash` y obliga a comprobar SHA-256 de la revisión física **dos veces**: antes y después de consultar el permiso de escritura. El método mantiene la comparación original de `saveId` y la relectura de bytes después de escribir. Las llamadas previas con tres argumentos conservan el contrato.

La huella se calcula en una función local del controlador clásico `modelarFolderCore` con `crypto.subtle` y `TextEncoder`. NO se depende de `B2_ROLLBACK`, cuyo ámbito es el módulo de edición.

## Pruebas realizadas durante desarrollo

Se ejecutó el controlador `modelarFolderCore` extraído del Git blob real `634f9a84eba95c9f5b1775abd72753358c88bb0d`, con sistema de archivos y WebCrypto simulados. **12/12 verificaciones aisladas superadas**: revisión idéntica, mismo saveId con contenido distinto, compatibilidad de tres argumentos, saveId diferente, permiso denegado, archivo inexistente, cambio físico entre dos lecturas, fallo de escritura, digest inválido, registro inválido, paso de huella desde 01B y ausencia de dependencia entre módulos.

Inspección estática: 26 scripts clásicos analizados sintácticamente, 1 script `type=module` pendiente de analizar con Node.js, 2 payloads no JavaScript omitidos; 758 IDs HTML, cero duplicados. El ejecutor reproducible `F10/EJECUTAR_PRUEBAS_01C.cjs` y CI de rama `.github/workflows/modelar-f01c.yml` están incluidos. Los resultados de Node/CI se documentarán solo cuando conste su ejecución real.

**No se han ejecutado pruebas físicas de Edge/Windows, de permisos nativos, ni de reinicio/reversión.** No se declara cerrada la Fase 01 ni aprobada la estabilidad.

## Matriz 01C — pruebas físicas aún pendientes

Todas deben ejecutarse con **carpeta desechable y proyecto de prueba**, en Edge/Windows. No se solicita abrir proyectos personales con este ejecutable.

| Caso | Criterio de aceptación | Estado |
|---|---|---|
| C01 | Permiso revocado y restablecido sin escritura involuntaria | PENDIENTE_FISICO |
| C02 | Nuevo handle de la misma carpeta: identidad comprobada | PENDIENTE_FISICO |
| C03 | Carpeta distinta: solo lectura, sin overwrite | PENDIENTE_FISICO |
| C04 | saveId igual + revisión igual y distinta: sin conflicto oculto | PENDIENTE_FISICO |
| C05 | saveId divergente: rechazo incluso con nombres iguales | PENDIENTE_FISICO |
| C06 | Sin carpeta enlazada: recuperación navegador explícita | PENDIENTE_FISICO |
| C07 | Carpeta sin proyecto físico: bloqueo y rescate exportable | PENDIENTE_FISICO |
| C08 | Rescate F9 más reciente: restauración explícita y bloqueo | PENDIENTE_FISICO |
| C09 | IndexedDB indisponible: denegar aplicación | PENDIENTE_FISICO |
| C10 | Fallo/interrupción de escritura: respaldo verificable y bloqueo | PENDIENTE_FISICO |
| C11 | Reinicio Edge: relectura, permiso y estado coherentes | PENDIENTE_FISICO |
| C12 | Reversión a 01B/base v4.0.27 sin alterar datos | PENDIENTE_FISICO |

## Riesgos que siguen abiertos

1. **TOCTOU no atómico:** el archivo puede cambiar entre la segunda lectura y `createWritable()`; File System Access no ofrece una transacción comparativa de escritura con hash. Requiere pruebas físicas y, si fuese necesario, una estrategia adicional antes de publicar.
2. La confirmación humana de los dos JSON descargados no prueba automáticamente su persistencia en disco.
3. La escritura del proyecto físico y la actualización de IndexedDB no son transacciones atómicas entre sí; un corte exige recuperación supervisada.
4. El mecanismo de restauración F9 y el bloqueo tras reinicio requieren validación nativa.
5. Los resultados de 01B (10/10) son pruebas con dobles, no una certificación de Edge/Windows.

## Reversión y alcance

- No se editó `main`, `release.json`, ni `Modelar_proyecto.modelar.json` de nadie.
- Para retirar la corrección, regresar a la rama 01B anterior. No instalar 01C sobre una carpeta personal.
- La Fase 02 (Ojo), 03 (Actualizaciones), 04 (QA integral) y 05 (publicación) no se iniciaron en esta rama.
- **Puerta de salida P0: BLOQUEADA** hasta validar los casos físicos críticos y documentar recuperación/reversión.
