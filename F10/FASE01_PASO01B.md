# MODELAR — Fase 01 / Paso 01B: reconciliación controlada

**Estado: candidata de desarrollo, NO PUBLICADA y NO CERTIFICADA físicamente.** Base del trabajo: commit 01A `f6584c9d9f7faad89817f631da0eb42d2100357f`. Rama: `desarrollo/fase01-carpeta-v4.0.27-01b`. El ejecutable sigue siendo `Modelar.html`.

## Alcance implementado

- En `Estado de carpeta madre` aparece **Reconciliar revisiones (01B)** cuando persiste el bloqueo F01A.
- El diálogo lee ambas revisiones sin escribirlas y muestra `saveId`, resumen SHA y diferencias por ID en escenas, mundos, Biblioteca y videojuegos. La comparación enumera conteos de exclusivos y modificados, sin fusionar recursos.
- Antes de habilitar una decisión, crea **dos copias independientes en IndexedDB y las relee**; el usuario debe iniciar la exportación JSON de ambos proyectos y confirmar que verificó físicamente los archivos descargados. Iniciar una descarga no equivale a acreditar su recepción en disco.
- **Adoptar físico** escribe la copia física únicamente en recuperación de navegador y reinicia para reconstruir el contexto; no llama a `ModelarFolderStore.write`.
- **Conservar navegador y escribir carpeta** exige nueva lectura y SHA físico igual al observado, consentimiento explícito y **respaldo adicional verificado** en `Modelar_respaldos/Modelar_F01B_*.json` antes de invocar el `ModelarFolderStore.write` existente, que conserva su comprobación `saveId`. Relee el proyecto después de escribir.
- **Restaurar F9** restaura solo la copia operativa del navegador después de proteger la sesión anterior. Mantiene el bloqueo físico, que exige una nueva conciliación.
- Fallar la lectura, el permiso, la copia verificada, el `saveId` o la escritura NO libera el bloqueo físico.

## Componentes reutilizados

`ModelarFolderStore.read/write/valid`, `queueProjectCommit`, `folderReconcileRequired`, `F01_LOCK_KEY`, `F9_EXIT_RESCUE_KEY`, `B2_AUTO_SAVE.manualSafe`, `B2_ROLLBACK.digest`, `idbGet/idbPut`, y ventana `b2FolderInspectDialog`. Sin cambio de estructura de proyectos ni Biblioteca.

## Restricciones y riesgos abiertos

- Las descargas de navegador requieren comprobación humana; la API no certifica que el usuario guardó y puede abrir los archivos.
- No se garantiza atomicidad física frente a cambios externos simultáneos entre la última lectura y `createWritable`. Se compara SHA justo antes de proceder y se preserva respaldo, pero la verificación real debe completarse en Edge/Windows.
- Los respaldos F01B en IndexedDB usan claves nuevas; no sustituyen F9 ni F01A. El respaldo físico se crea solo si el usuario elige escribir la carpeta, no al abrir el diálogo.
- La carga del nuevo proyecto se materializa mediante reinicio de la aplicación. No se publica ni se recomienda instalar este candidato en carpetas personales antes de F01C.
- Si una escritura física final falla o queda incompleta, no se realiza rollback silencioso; se conserva el bloqueo y el respaldo verificable para recuperación manual supervisada.

## Validación obtenida

- 10/10 escenarios aislados con dobles, descritos en `F10/PRUEBAS_01B.json`.
- 27/27 scripts JS parseados (se omiten importmap y payload octet-stream); 758 identificadores HTML, ninguno duplicado.
- Pruebas físicas de permisos de Edge/Windows, reinicio, respaldos reales, descarga, fallos de escritura y recuperación real: **PENDIENTES EN 01C**.

## Reversión

La candidata anterior 01A permanece en `f6584c9d9f7faad89817f631da0eb42d2100357f`; `main` conserva v4.0.27. Para retirar este desarrollo, cambiar a 01A o a la versión oficial; jamás usar un instalador no certificado para revertir archivos personales.
