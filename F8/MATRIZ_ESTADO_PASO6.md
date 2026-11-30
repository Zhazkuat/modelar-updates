# Matriz de estado técnico — Paso 6 (no confundir con certificación Windows)

| ID | Prioridad | Resultado Paso 6 | Evidencia / motivo |
|---|---|---|---|
| A01 | P0 | **PASS — aislado** | Regresión F8A de Manita/colocación/historial, sin Three.js real |
| A02 | P0 | **PASS — aislado** | F8A navegación y Biblioteca, Chromium con módulo simulado |
| A03 | P1 | **PASS — aislado** | Sistema solar F8B, disposición móvil e inspector, sin motor completo |
| A04 | P1 | **PASS — aislado** | Iconos F8C y eventos, sin prueba visual Edge/50 temas |
| A05 | P0 | **PASS — aislado** | CARBEN F8D buzón/host/animaciones y receipt simulado; no instalación real |
| A06 | P0 | **PASS — estático** | 27/27 scripts, 637 IDs, SHA/ZIP original |
| A07 | P0 | **PASS — sintético** | Reversión de bytes en carpeta temporal; no API real |
| W01 | P0 | **BLOQUEADA EN ESTE ENTORNO** | Sin acceso CDN, Chromium no puede completar arranque 3D; Edge/Windows pendiente |
| W02 | P0 | **PENDIENTE** | Render GLB, GPU/WebGL en Edge/Windows no probado |
| W03 | P0 | **PENDIENTE** | Pantalla completa con preferencia/reinicio en Windows |
| W04 | P0 | **PENDIENTE** | Desconexión y reconexión de permisos FileSystemAccess reales |
| W05 | P0 | **PENDIENTE** | Cinco puntos de rollback físicos |
| W06 | P0 | **PENDIENTE** | Restauración selectiva, conflictos y proyecto físico |
| W07 | P0 | **PENDIENTE, NO AUTORIZADO** | Canal canario; no se publicó ningún release |
| W08 | P0 | **PENDIENTE, NO AUTORIZADO** | Celebración una sola vez después de W07 |
| W09 | P0 | **PENDIENTE** | Rollback real del instalador sin tocar proyectos personales |
| W10 | P1 | **PENDIENTE** | Escape/diálogos con WebGL, perfil GPU/RAM |
| W11 | P1 | **PENDIENTE** | Manita, XYZ, selección, malla densa en motor real |
| W12 | P1 | **PENDIENTE** | 50 temas, movilidad 390px, accesibilidad Windows |

**Publicación bloqueada**: los PASS aislados no cierran las pruebas W. No ejecutar W07/W08 contra el repositorio oficial sin autorización.
