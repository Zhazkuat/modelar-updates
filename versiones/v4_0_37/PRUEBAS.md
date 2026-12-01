# Pruebas v4.0.37

## Aprobadas por análisis estático

- 8/8 comprobaciones de la suite estática.
- 26 bloques JavaScript clásicos pasan sintaxis.
- La instalación activa conserva el SHA-256 del baseline v4.0.31.
- Los tres ZIP ImagineWorlds conservan tamaño y SHA-256 canónicos.
- No hay proyecto personal ni ejecutable en la etapa.
- El código contiene el acceso directo al editor, el preset `none`, la mochila, la iluminación verde secuencial y el catálogo de GLB no listados.

## No ejecutadas

- CMake/CTest y compilación MSVC: no hay `CMakeLists.txt` ni `cl.exe` en la carpeta madre.
- Apertura de ventanas, WebGL/Three.js/Rapier, reinicio físico, permisos de carpeta y guardado/carga real.

## Pendientes de validación humana

- Ver que Carben camina hasta el buzón sin desplazamiento del buzón.
- Ver la iluminación verde de cada texto, el plegado del sobre, la celebración y la Mochila.
- Confirmar que Modificar entra directamente al mundo editable y que el mundo nuevo no muestra terreno.
- Confirmar visualmente todos los modelos y animaciones reales de los ZIP.
