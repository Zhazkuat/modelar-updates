# Expediente MODELAR v4.0.47

Estado: PARCIAL · actualización estable local.
Base: v4.0.46.

La .45 todavía podía dejar pendiente la reconexión cuando se abría el proyecto físico con un handle perdido: recoverProjectFromFile generaba una revisión nueva solo en IndexedDB y el enlace posterior no restauraba la revisión física. Este parche registra de nuevo el registro físico verificado, limpia dirtyEditor y conserva el saveId del archivo sin sobrescribirlo. También conserva la comparación por contenido equivalente y la solicitud de permiso readwrite en guardados manuales.

