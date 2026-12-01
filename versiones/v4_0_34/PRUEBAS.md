# Pruebas v4.0.34

## Aprobadas por análisis estático

Ejecutadas con `node PRUEBAS_ESTÁTICAS_TERRENOS_PERSONAJES_BIBLIOTECA.mjs` dentro de la carpeta de preparación:

1. `STATIC-01` PASS — el SHA de la aplicación activa coincide con `Modelar_baseline_v4_0_31.html` (`0A6B4F48F21ED9684F64AF9EF6893B6B186AE5A12B8B1CDBA9E1CCDD8BF8BA58`).
2. `STATIC-02` PASS — 26 bloques JavaScript clásicos pasan `vm.Script`.
3. `STATIC-03` PASS — no hay IDs duplicados y están presentes los controles de visor, terreno, regiones y optimización.
4. `STATIC-04` PASS — máscaras, semilla, visor, procedencia, preset Terreno limpio y optimización están conectados al HTML.
5. `STATIC-05` PASS — los tres paquetes ImagineWorlds conservan tamaño y SHA-256 canónicos.
6. `STATIC-06` PASS — 10 catálogos de galería, 13 registros oficiales, 24 árboles y 1 kit de madera.
7. `STATIC-07` PASS — la etapa no contiene `Modelar_proyecto.modelar.json` ni ejecutables.
8. `STATIC-08` — NO EJECUTADA: no existe `CMakeLists.txt` ni `cl.exe` en la carpeta madre.

Salida resumida:

```text
status=PASS_STATIC
build=4.0.34
stageSha=67857279D28B3E541B0BF54AAB278DB03996C31ABE34F6266919892667E4A85A
visualTests=PENDIENTES_VALIDACION_HUMANA
runtimeWindows=NO_EJECUTADA
```

## Pendientes de validación humana o runtime

- Abrir el HTML en Chrome/Edge Windows y comprobar layout, controles y ausencia de solapamiento.
- Crear un Terreno limpio, pintar campos, mezclar materiales y comprobar guardado/carga y deshacer/rehacer.
- Revisar visualmente anti-repetición, bordes de carreteras, pendientes, colisiones y vegetación.
- Abrir modelos de cada paquete en el visor y comprobar apariencia, escala, rotación y animaciones reales.
- Probar personajes y entidades en Jugar, instancing, LOD y rendimiento con varias instancias.
- Probar permisos físicos, actualización manual, rollback y reconexión del canal.
- Ejecutar CMake/CTest/MSVC si se dispone de un proyecto de compilación autorizado.

No se declara ninguna de estas pruebas como aprobada sin evidencia real.
