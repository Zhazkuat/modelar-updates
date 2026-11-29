# SSOT v4.0.25 — F6 Bloque 1 en evaluación

**Producto:** F0–F5 y F6 Bloque 1 aprobados por el usuario. **Validación:** H8 parcial, pruebas nativas no certificadas. Único HTML, esquema de proyectos y autoridad F4/F5 protegidos. Nueva autoridad F6 para Biblioteca/inmersión/sesión; operaciones de colocación solo se confirman mediante palomita. Editor avanzado Jugar, Inspector y panel inferior pendientes. Reversión a v4.0.24.

---

# SSOT — MODELAR v4.0.24 · Fases aprobadas

La aprobación del usuario de las fases **F0, F1, F2, F3, F4 y F5** es definitiva respecto a las entregas actuales. No hay fases implementadas esperando autorización.

**Autoridades sin cambio:** CONTEXT_AUTHORITY, syncUIAuthority, F4 apariencia y F5 presentación. F6 y posteriores no están implementadas. **Certificación técnica distinta de aprobación:** la matriz de pruebas sigue reflejando la evidencia real y no se falsifican resultados.

Reversión: preservar v4.0.23 en `versiones/Modelar_v4_0_23.html`; datos de proyectos intactos.

---

# SSOT — MODELAR v4.0.23 F5 · evaluación

Único ejecutable: `Modelar.html`. Base anterior: v4.0.22 F4 Visuales. Estado: evaluación, no estable.

La autoridad funcional sigue siendo `CONTEXT_AUTHORITY`, `syncUIAuthority` y los controladores reales existentes. Los componentes `ModelarF5` (símbolos, expansión, órbitas, contexto, integración y rendimiento) representan estados y delegan comandos; no duplican la autoridad de guardado, modelado ni física.

Apariencia: 50 paletas y sus preferencias F4 intactas. El perfil F5 es una preferencia de rendimiento independiente. Datos: `Modelar_proyecto.modelar.json` y Biblioteca compartida protegidos; no se introducen nuevos formatos ni migraciones.

F6 conserva la reorganización estructural. No se incluyen nuevas mecánicas de Jugar.

Un feed remoto debe anunciar v4.0.23 sólo después de publicar y verificar HTML + ZIP; clasificación `evaluacion`. La aceptación final exige pruebas físicas T01–T20 aún abiertas.
