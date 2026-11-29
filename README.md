# MODELAR — v4.0.22 · F4 Visuales · Canal oficial (EVALUACIÓN)

**Publicación autorizada por el usuario:** 28 de noviembre de 2026. **Estado: evaluación, no estable.** La nueva versión se anuncia en `release.json` **solo después** de publicar y verificar íntegramente el HTML y el paquete.

Esta es una **ACTUALIZACIÓN** de la v4.0.21.20, no una migración. Preserva `Modelar_proyecto.modelar.json`, los formatos de escenas, Biblioteca, Jugar, el editor y el sistema de recuperación.

## Descargar y actualizar

- [Aplicación v4.0.22 — Modelar.html](Modelar.html)
- [ZIP de actualización compatible con el instalador](paquetes/Modelar_v4_0_22_F4_VISUALES.zip)
- [Versión anterior v4.0.21.20 para reversión](versiones/Modelar_v4_0_21_20.html)
- [Canal oficial release.json](release.json)
- [Notas y criterios de F4](F4/README_F4.md)
- [Pruebas automatizadas F4](.github/workflows/f4-visuales.yml)

Desde una instalación existente: **Herramientas → Actualizaciones → Buscar nueva versión**. Confirma que aparezca `4.0.22` y `evaluacion`. Realiza respaldo del HTML y proyecto, acepta instalar y autoriza la carpeta. Si no puede arrancar, usa **Instalación y reparación → Recuperar versión anterior**. El instalador no sustituye el proyecto personal.

## F4 · Experiencia Visual

- 50 paletas / 300 códigos hex originales, 10 familias y patrones propios.
- Inicio → Ajustes → Visuales con galería visual, vista previa instantánea y confirmación **Aplicar**.
- Variantes Día/Noche por tema, automatización por horario local en modo Automático y elección manual fijada.
- Personalización de fondo, texto y seis roles; contraste verificado para aplicación.
- Brillos y color coherentes en controles, ventanas y galería. Los materiales 3D no se recolorean.
- Persistencia independiente en navegador y en `Modelar_apariencia.json` dentro de carpeta madre autorizada; sin tocar `Modelar_proyecto.modelar.json`.

## Calidad y limitaciones

Pruebas F4 de contrato y navegador Chromium aprobadas. Pruebas de regresión F3 de galería ejecutadas en Linux/Windows; la comprobación del paquete histórico F3 se separa del HTML actual. Permanece **pendiente** la aceptación integral en Windows con permisos físicos de carpeta, Rapier/terrenos y proyectos reales; se mantiene el estado evaluación. No se declara F4 cerrada ni se sustituye automáticamente el archivo sin permiso.

---

## Historial F3 anterior (conservado)

# MODELAR — Canal oficial de actualizaciones

**Versión anunciada:** **v4.0.21.20 — F3 Galería de Escenas**. **Estado: evaluación (no estable)**.

El usuario aceptó la versión y solicitó su publicación por Internet. El nuevo HTML y el ZIP están disponibles en la rama principal, y el manifiesto oficial `release.json` se activa únicamente tras verificar sus bytes. La actualización requiere consentimiento y permiso de carpeta: no se instala por sí sola.

**Limitación conocida:** el editor completo superó las pruebas Chromium en Linux, mientras que la ejecución headless integral en Windows aún se bloquea. Las pruebas de ZIP, instalador/reversión, archivo temporal, shader WebGL y controles aislados sí pasaron en Windows. La validación nativa con proyecto real de prueba, permisos File System Access y Rapier/terreno sigue pendiente. No se declara F3 cerrada ni v4.0.22 estable.

## Actualizar desde MODELAR

1. Haz respaldo de `Modelar_proyecto.modelar.json` y conserva la versión anterior de `Modelar.html`.
2. Abre **Herramientas → Actualizaciones → Buscar nueva versión**. El canal oficial es:

```text
https://raw.githubusercontent.com/Zhazkuat/modelar-updates/main/release.json
```

3. Verifica que anuncie **4.0.21.20 (evaluación)**, acepta la instalación y autoriza la carpeta que contiene MODELAR.
4. El actualizador guarda `.modelar-update-rollback.html`, verifica SHA-256 y deja un marcador de instalación pendiente hasta que la versión nueva arranca correctamente. Si no inicia, utiliza **Instalación y reparación → Recuperar versión anterior**, sin reemplazar el proyecto JSON.

## Código y archivos de esta publicación

- [Modelar.html — v4.0.21.20](./Modelar.html)
- [Paquete ZIP — v4.0.21.20](./paquetes/Modelar_v4_0_21_20_F3.zip)
- [HTML anterior — v4.0.21.19](./versiones/Modelar_v4_0_21_19.html)
- [Canal oficial de versiones](./release.json)
- [Informe de pruebas F3](./PRUEBAS_F3_4_0_21_20.md)
- [Matriz F3-01 a F3-22](./CHECKS_F3_4_0_21_20.json)

SHA-256 HTML v4.0.21.20: `9fd3c7d15aa35caf9b58483a1d073af8bc8d1eaa58527afa7b9c8bb8ed6db85e`.
SHA-256 ZIP v4.0.21.20: `00ebca529a7057ed98a7abd979edeec67d90d8d347ac86df9cbd28047aa79fee`.

No descargar ni sustituir `Modelar_proyecto.modelar.json` desde el canal. El ZIP contiene HTML y documentación, no datos personales.

---

## Historial técnico anterior a la publicación

Los apartados siguientes reproducen el registro de desarrollo previo al anuncio oficial, cuando `release.json` todavía ofrecía v4.0.21.19. Las referencias a «pendiente de publicación» son **históricas**. Las limitaciones de validación Windows siguen vigentes.

# MODELAR — F3 Galería de Escenas · v4.0.21.20 (EVALUACIÓN)

**Estado:** v4.0.21.20 aceptada por el usuario. Todavía NO está publicada en Internet; `release.json` del canal oficial continúa en v4.0.21.19. La aceptación de la versión no equivale a afirmar que están superadas las 22 pruebas F3.

**Trabajo correctivo:** se corrigió la versión de bienvenida y la ruta Inicio → Galería; se aplazó el renderizado 3D hasta la recuperación de escenas; se añadieron pruebas unitarias de persistencia y suites de Windows Edge / Chromium. El diagnóstico de arranque de Edge terminó correctamente en el run 46187124302. Las pruebas funcionales de navegación y permisos físicos siguen pendientes de cierre, por lo que no se activa el feed. La huella del paquete anterior a estas correcciones ya no corresponde al HTML actual y no debe instalarse como versión oficial.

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

La v4.0.21.20 no está disponible aún desde el feed oficial. Cuando se complete la validación, habrá que publicar primero HTML/ZIP y comprobar sus hashes; solo después se podrá activar `release.json`. Para evaluar en copia independiente, conservar `Modelar.html` v4.0.21.19 y proyecto físico; nunca colocar un JSON personal dentro del paquete de actualización. Si la versión evaluada falla, utilizar la opción **Instalación y reparación → Recuperar versión anterior** si existe instalación pendiente o restituir el HTML v4.0.21.19 respaldado sin sustituir el proyecto.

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

## F3 · Pruebas automatizadas y corrección gráfica (28-11-2026)

- Se eliminó el atributo GLSL duplicado instanceColor en césped; prueba Three.js/WebGL real aprobada en Linux y Windows.
- El renderer principal se pausa mientras Inicio, bienvenida o galería ocultan el editor.
- Chromium Linux, aplicación íntegra, pasó smoke (10) y regresión (14), más comprobaciones de almacenamiento, tarjetas, archivo temporal y shader.
- Windows Edge y Chromium aprobaron unidades, archivo temporal y shader, pero el arranque completo no cerró en el ejecutor headless. Falta Windows físico y autorización nativa de carpeta.
- Evidencia y matriz: PRUEBAS_F3_4_0_21_20.md y CHECKS_F3_4_0_21_20.json. No activar release.json sin los P0.

## F3 · Siguiente paso del roadmap: integración real de Biblioteca y previews (28-11-2026)

- F3-12: Biblioteca accesible sin escena, aviso de consulta y prohibición efectiva de insertar: **superada en Chromium Linux** con el HTML completo.
- F3-14: preview WebGL estática y giratoria desde escena con geometría; identidad de escena y bytes JSON OPFS conservados: **superada en Chromium Linux**.
- F3-15: al entrar al editor se libera el canvas de vista previa; la galería vuelve sin excepciones: **superada en Chromium Linux**.
- Evidencia: https://github.com/Zhazkuat/modelar-updates/actions/runs/46193456639 (subpruebas F3-12A/B, F3-14 y F3-15).
- La prueba usa carpeta OPFS aislada por el navegador; no equivale a una prueba nativa de carpeta Windows. Los P0 pendientes bloquean la publicación remota.

## F3 · Regresión real de autoridad entre Modelar y Jugar

- F3-21A: Inicio → Jugar muestra la galería sin crear escenas: PASÓ.
- F3-21B: Jugar → Inicio → Galería conserva autoridad contextual: PASÓ.
- F3-21C: una escena activa sin carpeta madre no puede abandonar Modelar hacia Jugar: PASÓ.
- F3-21D: tras guardar en almacenamiento aislado OPFS, Jugar abre y la escena sigue en el registro: PASÓ.
- Evidencia: https://github.com/Zhazkuat/modelar-updates/actions/runs/46193817888. Esta comprobación no valida todavía Rapier, edición de terrenos ni permisos nativos Windows.
