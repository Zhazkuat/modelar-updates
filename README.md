# MODELAR — F3 Galería de Escenas · v4.0.21.20 (EVALUACIÓN)

**Estado de esta rama:** candidata no aprobada. **El canal oficial y su `release.json` continúan en v4.0.21.19**, sin ofrecer esta candidata desde el actualizador remoto. La entrega se probó solo en validaciones estáticas: quedan pendientes Chromium/Edge con motor real, permisos de carpeta Windows, persistencia tras reinicio, móvil, actualización local y pruebas F3-01 a F3-22 con evidencias. No instalar sobre un proyecto sin respaldo y aceptación.

**Base:** [MODELAR v4.0.21.19 verificada](https://github.com/Zhazkuat/modelar-updates/blob/def52e2da44fbbd75c8687e8131f20191dd555cc/Modelar.html), cuya huella SHA-256 `3430462d40613fe9e754239a005667e640e275d958fdcb0c5c111749ccf777d2` coincide con el manifiesto oficial vigente.

## Cambios F3 propuestos

- Inicio → Modelar abre una galería fullscreen de escenas; creación en un clic de Modelado o Entorno con ID y nombre únicos, y entrada directa al editor.
- Tarjetas de expansión exclusiva con vista previa de snapshots reales (terreno incluido), rotación pausada al salir de pantalla, movimiento reducido y fallback.
- Renombrar y duplicar escena conservando la original; la eliminación queda bloqueada hasta disponer de Papelera segura de 30 días.
- Regresar guarda físicamente y abre galería. Inicio y la salida directa hacia Jugar verifican escritura y lectura del JSON físico antes de salir; un fallo mantiene el editor abierto. IndexedDB no confirma el archivo físico: si solo existe copia en navegador, persiste el estado pendiente y la protección al cerrar.
- Conserva sin migración el formato de `Modelar_proyecto.modelar.json`, Biblioteca, Jugar, física, editor y actualizador heredados.

## Documentación y aceptación

Consulta [CAMBIOS.md](CAMBIOS.md), [SSOT.md](SSOT.md), [EXPEDIENTE.md](EXPEDIENTE.md) y [CHECKS_F3_4_0_21_20.json](CHECKS_F3_4_0_21_20.json). Estas comprobaciones estáticas no constituyen aceptación de las 22 pruebas de usuario.

## Actualización y reversión

La candidata no está disponible desde el feed oficial. Cuando se complete la validación, habrá que publicar primero HTML/ZIP y comprobar sus hashes; solo después se podrá activar `release.json`. Para evaluar en copia independiente, conservar `Modelar.html` v4.0.21.19 y proyecto físico; nunca colocar un JSON personal dentro del paquete de actualización. Si la candidata falla, utilizar la opción **Instalación y reparación → Recuperar versión anterior** si existe instalación pendiente o restituir el HTML v4.0.21.19 respaldado sin sustituir el proyecto.

---

## README del canal oficial vigente (v4.0.21.19, conservado)

# MODELAR — Canal oficial de actualizaciones

**Versión publicada oficialmente:** **v4.0.21.19 · F2 Inicio y navegación**.

La publicación está disponible para descarga desde el actualizador de MODELAR; continúa identificada como **build de evaluación** porque faltan las pruebas finales en el equipo Windows con motor Three.js/Rapier y proyectos reales. **No es la versión estable v4.0.22.**

- [Aplicación completa — Modelar.html](./Modelar.html)
- [Manifiesto del canal — release.json](./release.json)

## Actualizar online desde la v4.0.21.18

1. Conserva respaldo del `Modelar.html` actual y de `Modelar_proyecto.modelar.json`.
2. Abre **Herramientas → Actualizaciones** y comprueba que el canal configurado sea:

```text
https://raw.githubusercontent.com/Zhazkuat/modelar-updates/main/release.json
```

3. Pulsa **Buscar actualización**. Deberá ofrecer la **v4.0.21.19**; acepta la confirmación e indica la carpeta madre si la solicita el navegador.
4. Reabre `Modelar.html` y verifica que aparezca **4.0.21.19**.

Si falla la conexión o la autorización del navegador, usa el **ZIP de actualización v4.0.21.19** entregado en ChatGPT mediante **Elegir archivo local**. No debes borrar ni sobrescribir tus archivos de proyecto.

## Novedades F2

- Nueva pantalla de **Inicio** después de las tres bienvenidas habituales y al regresar desde otros módulos.
- Siete accesos: Modelar, Jugar, Continuar, Ajustes, Ayuda, Salir y Herramientas.
- Navegación contextual y retorno a Inicio sin modificar el formato de los proyectos.
- Hora local; **Ajustes** y **Guardar y Salir** siguen deshabilitados hasta fases F4 y F7; noticias y clima reales aún no están incorporados.
- Se mantienen las correcciones previas de Escenas, visor y actualizador.

## Política del canal

Publicar el HTML primero; comprobar el blob remoto byte a byte; actualizar al final `release.json` con la versión y su SHA-256 exacto. Cada instalación requiere autorización, respaldo y control de errores. No declarar una build estable por el solo hecho de estar publicada.
