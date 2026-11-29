# MODELAR v4.0.25 — F6 Bloque 1 · evaluación técnica

**Aprobación de producto registrada: 29 de noviembre de 2026.** El usuario aprobó F6/Bloque 1 y autorizó preparar la actualización. Base: **v4.0.24** (F0–F5 aprobadas). Esta versión se distribuye como **evaluación técnica, NO estable**.

## Funciones incorporadas
- H0/H1: auditoría y contratos de autoridad contextual, restauración y guardado.
- H2: Biblioteca contextual, consulta desde Inicio sin escena, navegación conservada y limpieza de gestos.
- H3: galería única de 31 categorías, filtros, búsqueda, favoritos, recientes, fichas y miniaturas con caché.
- H4: consulta de recurso desde Jugar y retorno exacto a Biblioteca; **NO existe todavía editor individual avanzado de recursos en Jugar**.
- H5: ojo inmersivo independiente con entrada y salida, estado de cámara/visibilidad protegido.
- H6: vista previa fuera de persistencia, posición libre preferente, manita y colisiones no bloqueantes.
- H7: barra de siete acciones, copias provisionales, borrar rojo de sesión, Pasado/Futuro y lote confirmado por palomita.
- H8: corrección de cambio de escena para no restaurar cámara del contexto anterior.

## Validación y límites
Pruebas realizadas: 28/28 estructurales, 31/31 galería/Jugar aisladas, 43/43 sesiones simuladas, 12/12 visuales aisladas, 20 scripts JavaScript con sintaxis válida; no son pruebas del motor real. Matriz H8: 26 parciales, 6 pendientes, cero pruebas completas certificadas E2E. **No se ejecutaron pruebas completas Windows, permisos, WebGL/Three.js/Rapier, guardado/reapertura de proyectos reales ni reversión física**. Se requiere una copia de seguridad y la guía F6 antes de instalar o usar con datos personales. Cualquier fallo de P0 obliga a revertir a v4.0.24.

## Datos y actualización
Un único `Modelar.html`; sin migración de `Modelar_proyecto.modelar.json`, sin eliminar o sobrescribir Biblioteca o proyectos personales. Actualizador por HTTPS, SHA-256, confirmación de instalación y respaldo. `status: evaluacion` no equivale a certificación estable. Paquete oficial `paquetes/Modelar_v4_0_25_F6_BLOQUE1_EVALUACION.zip`. Restauración desde `versiones/Modelar_v4_0_24.html`.

## Reserva de alcance
El Inspector derecho contextual y el panel inferior de F6 pertenecen a otros bloques; diagnóstico/reparación de dependencias a futuro; edición avanzada en Jugar aún no implementada. Las reglas oficiales del proyecto siguen en revisión por acuerdo con el usuario.

---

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
