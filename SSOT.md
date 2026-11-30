# SSOT MODELAR v4.0.27 — Corrección del 90%

**Aprobación de publicación:** usuario autoriza incorporar el correctivo al actualizador oficial. **Estado técnico:** evaluación, no estable. Base v4.0.26 conservada para reversión.

Único ejecutable `Modelar.html`; no se cambia esquema de proyectos ni Biblioteca compartida. Siguen siendo autoridades `CONTEXT_AUTHORITY`, `syncUIAuthority`, F4 apariencia, F5 orbital, F6 contextos y F9 navegación protegida. El retorno de escena sin cambios no exige guardar; con cambios solicita comprobación física o consentimiento para recuperación en navegador, sin anunciar falsamente respaldo físico. Ayuda únicamente en Ajustes → Preferencias; Comunidad sin servicio habilitado.

**Pendientes:** regresiones físicas en Edge/Windows, WebGL/Three.js/Rapier, permisos de carpeta, recuperación tras reinicio y reversión efectiva.


## Fase 01 posterior a F9 — rama de desarrollo

Se inicia reconciliación no destructiva de Carpeta madre y rescate F9. Paso 01A: vínculo de revisión con bloqueo físico persistente y exportación manual F9/F01. Bloque 01B de conciliación y pruebas Edge/Windows sin ejecutar. No es cambio oficial del canal.

## Contrato 01B — todavía no es publicación

Durante conflicto F01, `folderReconcileRequired` y la comparación `saveId` son autoridades de bloqueo, no sugerencias visuales. El usuario debe inspeccionar dos revisiones, exportar y comprobar ambas, y confirmar una acción. Adoptar físico no escribe archivo físico; conservar navegador con escritura crea primero respaldo físico verificado y usa `ModelarFolderStore.write`; restaurar F9 mantiene bloqueo. Recursos por IDs, sin merge automático. Cualquier fallo preserva modo protegido. 01C Edge/Windows y pruebas de reversión siguen pendientes. Véase `F10/FASE01_PASO01B.md`.
