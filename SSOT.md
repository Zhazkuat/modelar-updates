# SSOT MODELAR v4.0.28 — Fase 01 acumulada

**Estado:** canal oficial de EVALUACIÓN, no estable. **Ejecutable único:** Modelar.html. **Reversión:** v4.0.27 en `versiones/Modelar_v4_0_27.html`.

Se incluyen solo 01A (reconexión protegida y exportaciones F9), 01B (reconciliación explícita, exportación doble y respaldo previo) y 01C (comprobación de huella completa `expectedDigest`). Se preserva `saveId` y el contrato anterior de escritura con tres argumentos.

**Invariantes:** Biblioteca única; ninguna migración o reescritura de datos personales; sin fusión automática; CARBEN conserva descarga segura SHA-256; recuperación y rollback no desactivados. No incluye las fases 02-05.

**Evidencia:** 12/12 tests simulados 01C consignados, sintaxis JS, IDs y ZIP verificados en preparación. Pruebas físicas Edge/Windows y reversión real pendientes. Riesgo TOCTOU no atómico explícito. La aprobación de evaluación no certifica estabilidad.
