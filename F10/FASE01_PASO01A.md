# Fase 01 / Paso 01A — Reconexión sin sobrescrituras

**Candidata no publicada** de la versión 4.0.27, basada en el commit oficial `905605427061847276903bd54835495f0f29d8ec`. La rama `desarrollo/fase01-carpeta-v4.0.27-01a` es exclusivamente de trabajo. No reemplaza MODELAR oficial ni certifica Edge.

## Código y dependencias

- `Modelar.html`: se mantiene el ejecutable único y se conservan `ModelarFolderStore.read/write`, `makeEditorRecord`, `restoreAutosave`, `chooseWorkingDirectory` y sus identificadores originales.
- `chooseWorkingDirectory` intercepta solo las reconexiones con cambios locales pendientes: lee el proyecto físico, protege previamente el navegador y pide confirmación. No llama a `ModelarFolderStore.write`.
- Si `isSameEntry` y `saveId` no confirman misma carpeta/revisión, el vínculo pasa a `folderReconcileRequired=true`. Guardar físico se bloquea en `queueProjectCommit` sin alterar las comprobaciones del almacenamiento.
- El bloqueo se persiste en `modelar.f01.revision-por-conciliar`. Un segundo intento de reconectar no lo libera; tras reiniciar, `restoreAutosave` mantiene la copia navegador en lugar de reemplazarla automáticamente por la física.
- Se escribe y verifica una copia temporal independiente `modelar.f01.preconexion-protegida`. La copia `modelar.f9.ultima-salida-verificada` conserva su clave. Ambas pueden exportarse manualmente desde el diálogo Estado de carpeta madre, sin restaurar ni sobrescribir.
- La carpeta conectada por el usuario se comunica al controlador visual F4; la operación `attachFolder` lee apariencias, pero no escribe automáticamente.

## Pruebas realmente ejecutadas

- **14/14** casos de la función **real extraída** de `Modelar.html`, con dobles de FileSystemAccess, permisos, IndexedDB, confirmaciones e interrupciones.
- **27/27** scripts JavaScript parseados (26 clásicos + 1 módulo tras omitir sus líneas de importación para el parser), **718 IDs HTML únicos**.
- La ejecución real bajo Microsoft Edge/Windows con proyecto físico, reinicio y FileSystemAccess **no se ha realizado**.

## Pendientes y reversión

No está implementada aún la ventana 01B de conciliación; un conflicto identificado bloquea la escritura hasta resolverlo. No abrir una instalación personal con esta rama. Para revertir desarrollo, volver al commit oficial congelado; no se ha modificado `main`, el canal, proyectos ni permisos.
