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
