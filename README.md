# MODELAR — Canal oficial de actualizaciones

MODELAR utiliza un único archivo ejecutable `Modelar.html` con actualizador animado dentro de Herramientas.

**Versión disponible: v4.0.21.17 (EVALUACIÓN)**. Esta build corrige el defecto crítico ESC-002: el editor 3D desaparecía después de pulsar Modelar y perder la selección. La hoja de estilos reservaba solo dos columnas para una interfaz de tres columnas. No se borraron escenas en las pruebas.

- [Descargar la aplicación HTML completa](./Modelar.html)
- [Consultar el manifiesto de actualización](./release.json)

## Configuración en la v4.0.21.16

Si aún no guardaste el canal, pega esta URL en Herramientas → Actualizaciones:

```text
https://raw.githubusercontent.com/Zhazkuat/modelar-updates/main/release.json
```

Pulsa **Buscar actualización**. Debe ofrecer la **4.0.21.17** y el mecánico del actualizador debe solicitar confirmación para instalar. Si no funciona, utiliza la opción **Elegir archivo local** con el ZIP correctivo facilitado por el chat; no reemplaces el JSON de proyecto.

**Reglas de seguridad:** hacer respaldo del HTML y de `Modelar_proyecto.modelar.json`; publicar primero el nuevo HTML, verificar hash del archivo remoto y por último actualizar `release.json`; cada instalación requiere autorización antes de escribir. El HTML publicado está verificado byte a byte contra el paquete suministrado.

**Limitaciones:** v4.0.21.17 sigue en evaluación. La hoja CSS y los controladores simulados pasaron las regresiones automatizadas, pero falta certificar escenas y persistencia en Windows con Three.js/Rapier reales. MODELAR v4.0.22 estable no se ha publicado.
