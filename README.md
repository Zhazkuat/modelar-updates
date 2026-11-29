# MODELAR v4.0.24 — Fases aprobadas F0–F5

**APROBACIÓN DE PRODUCTO REGISTRADA · 2026-11-29.** Las fases entregadas F0, F1, F2, F3, F4 y F5 se encuentran aprobadas por el usuario. F4 Visuales y F5 Identidad visual/Motor Orbital ya no se anuncian como pendientes de aprobación.

El seguimiento de **Desarrollo**, el panel **SSOT** y el **Expediente** presentan el estado aprobado. La línea temporal sólo registra entregas reales y no inventa una próxima fase pendiente. La aplicación conserva el código del motor, los proyectos, la Biblioteca compartida y el actualizador.

**Estado técnico:** evaluación; no se declaran completadas pruebas Windows/Three.js/Rapier/permisos/proyectos/reversión no ejecutadas. F6 y fases futuras no están implementadas.

Versión base: v4.0.23. ZIP compatible: `paquetes/Modelar_v4_0_24_FASES_APROBADAS.zip`. Respaldo: `versiones/Modelar_v4_0_23.html`.

Registro: `F5/APROBACION_FASES.md`, comprobaciones `F5/CHECKS_FASES_APROBADAS_v4_0_24.md`.

---

# MODELAR v4.0.23 — F5 Identidad visual y motor orbital

**ACTUALIZACIÓN DE EVALUACIÓN · No estable · 2026-11-29.** Base: v4.0.22 F4 Visuales.

F5.1–F5.8 están consolidadas en el ejecutable único `Modelar.html`. Mantiene compatibilidad con la Biblioteca compartida, las escenas, los proyectos anteriores y el motor original. No modifica formatos de proyecto, ni añade funciones F6 o nuevas mecánicas de Jugar.

## Componentes F5
- Identidad visual basada en Inicio, catálogo de 31 símbolos SVG originales.
- Expansión contextual, desplazamiento de controles vecinos y dependencias orbitales jerárquicas.
- Una sola rama activa; estados visuales canal/herramienta/foco/disponibilidad y delegación de acciones a controladores existentes.
- Adaptación a 50 temas y variantes Día/Noche (conserva configuración original F4).
- Regulador visual automático y perfiles Automático/Económico/Equilibrado/Ultra; teclado y movimiento reducido.

## Actualización y reversión
- Instalación local: Herramientas → Actualizaciones → Elegir archivo local → `paquetes/Modelar_v4_0_23_F5_EVALUACION.zip`.
- Verificar v4.0.23 y estado *evaluacion*, respaldar la build y proyectos de prueba, autorizar expresamente la instalación.
- Respaldo histórico: `versiones/Modelar_v4_0_22.html`. El instalador conserva su propio respaldo antes de reemplazar HTML.
- Nunca incluye `Modelar_proyecto.modelar.json`; no sobreescribe proyectos.

## Calidad y límites
La F5.8 registró 62/62 comprobaciones estáticas, 36/36 casos de Chromium con DOM real sin módulo 3D y 33/33 pruebas aisladas de F5.7. **0/20 criterios certificados de extremo a extremo.** Pendiente arranque íntegro Three.js/Rapier, carpeta física Windows, proyectos de prueba, rendimiento y reversión real. No presentar como estable.

Ver `F5/MATRIZ_VALIDACION_F5_P8.md`, `F5/PRUEBAS_MANUALES_F5_P8_WINDOWS.md`, `F5/CHECKS_F5_P8.json`, `F5/ROADMAP_RESUMEN.md` y `EXPEDIENTE.md`.
