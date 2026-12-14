# Tarea app-notas UX
 
Registro de notas rediseñado aplicando principios de UX/UI.
 
Pagina publicada: https://ericDeveloper-Tecsup.github.io/taller-ux/docs/
 
## Cambios aplicados
 
| Heuristica | Principio  |Cambio |
|-----------|--------|------------|
| Visibilidad del estado | El usuario agregaba o eliminaba una nota sin recibir retroalimentación inmediata sobre el resultado de su acción. |Se implementaron mensajes visibles de confirmación como "✅ Nota agregada" y "✅ Acción deshecha" para mantener informado al usuario sobre el estado del sistema.|
| Prevencion de errores |El sistema permitía ingresar valores vacíos o fuera del rango esperado, generando registros incorrectos. |Se restringió el ingreso a valores entre 0 y 20 mediante validación preventiva y deshabilitación automática del botón cuando el dato es inválido.|
| Control y libertad |Al eliminar una nota, la acción era permanente y no existía manera de recuperarla.|Se incorporó la opción "Deshacer", permitiendo revertir una eliminación accidental y otorgando mayor control al usuario.|
| Ley de Fitts |Los botones tenían un área de interacción reducida, dificultando su selección en algunos dispositivos. |Se aumentó el tamaño de los botones a una altura mínima de 44 px para facilitar la interacción y reducir errores de pulsación.|
| Ley de Hick | La interfaz carecía de una guía clara sobre la acción principal y podía generar dudas sobre qué hacer primero. |Se simplificó el flujo de trabajo destacando únicamente las acciones esenciales: ingresar una nota, agregarla y eliminarla cuando sea necesario.|
| Accesibilidad |El campo de entrada no disponía de etiquetas descriptivas y la navegación por teclado no estaba optimizada.|Se añadieron labels, indicadores de foco visibles, contraste adecuado y una estructura más accesible para usuarios con diferentes necesidades.|