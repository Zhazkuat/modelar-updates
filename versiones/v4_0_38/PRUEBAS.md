# Pruebas v4.0.38

## Aprobadas por análisis estático

- `STATIC-01`: instalación activa conserva el SHA-256 del baseline v4.0.31.
- `STATIC-02`: 26 bloques JavaScript clásicos pasan sintaxis.
- `STATIC-02B`: 3 bloques del payload Carben pasan sintaxis; la versión interna queda en `.38` y no queda la declaración instalada `.26`.
- `STATIC-03`: IDs únicos y controles de visor/terreno presentes.
- `STATIC-04`: máscaras, seed, visor, procedencia, Biblioteca y preset de terreno conectados.
- `STATIC-05`: tres ZIP ImagineWorlds conservan tamaño y SHA canónicos.
- `STATIC-06`: catálogos 10/13/24+kit de madera conservados.
- `STATIC-07`: etapa sin proyecto personal ni ejecutable.

## No ejecutadas

- CMake/CTest/MSVC: no existe `CMakeLists.txt` ni `cl.exe` en la carpeta madre.
- Runtime físico de Windows, permisos reales y sincronización de un handle del sistema.
- WebGL/Three.js y observación humana del festejo.

La build se publica estable por aprobación explícita del usuario; las limitaciones técnicas quedan registradas y no se presentan como pruebas ejecutadas.
