---
title: Panel de detalles y clasificación
description: Información mostrada en el panel de detalles, edición de clasificación y descripción, fecha de captura y cámara, y errores de lectura.
---

# Panel de detalles y clasificación

El panel de detalles de la derecha muestra la información de los archivos seleccionados. Aquí se editan la clasificación, la descripción y las etiquetas.

## Información mostrada

::: figure docs-detail-pane
alt: Panel de detalles con información del archivo, clasificación, descripción y etiquetas. A la derecha, el mismo panel con los metadatos expandidos
caption: 'Panel de detalles (derecha: con los metadatos expandidos)'
items:
  - Clasificación
  - Archivo
  - 'Propiedades (fecha de captura, cámara, etc.)'
  - Metadatos
  - Descripción
  - Etiquetas
:::

| Elemento           | Descripción                                                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| **Clasificación**  | Haga clic para asignarla                                                                                                          |
| **Archivo**        | Nombre y ubicación del archivo                                                                                                    |
| **Número de usos** | Cuántas veces se ha abierto el archivo desde MediaDeck                                                                            |
| **Propiedades**    | Fechas de creación, modificación, último acceso, registro y captura; cámara, objetivo, tamaño de archivo y resolución             |
| **Metadatos**      | Al expandirlo muestra EXIF, formato, códecs y duración de vídeos, número de páginas de PDF y más                                  |
| **Descripción**    | Nota libre. Puede buscarla con `prop.Description`                                                                                 |
| **Etiquetas**      | Consulte [Etiquetas](/docs/tags)                                                                                                  |

Los cambios se guardan al instante. Al seleccionar varios archivos puede editar su clasificación y sus etiquetas a la vez (la descripción solo se puede editar con un único archivo seleccionado). Los datos que difieren se muestran como total, intervalo o número de archivos por valor.

En las vistas de cuadrícula, lista, detalles (incluidas pantalla completa y presentación) y comparación en paralelo también puede asignar clasificaciones rápidamente con las teclas numéricas (<kbd>1</kbd>–<kbd>5</kbd> para clasificar, <kbd>0</kbd> para quitar la clasificación; también con el teclado numérico). En las vistas de cuadrícula y lista se aplica a todos los archivos seleccionados; en el visor de detalles solo al archivo mostrado actualmente y en la comparación en paralelo solo a la imagen activa. Active **Pasar al archivo siguiente después de clasificar** en Configuración &gt; **Interfaz** &gt; **Clasificación** para avanzar automáticamente tras pulsar una tecla numérica en el visor de detalles o a pantalla completa (no avanza durante una presentación).

## Fecha de captura y cámara

- La fecha de captura se lee de EXIF en imágenes y de la fecha de creación guardada en el archivo en vídeos.
- Si el archivo no tiene este dato, el campo permanece vacío (no se rellena con otras fechas del archivo).
- Puede ordenar, agrupar y buscar por fecha de captura, cámara y objetivo (por ejemplo, `prop.TakenTime` o `prop.CameraModel`).

## Volver a leer los metadatos

Después de editar un archivo, elija **Actualizar solo los metadatos** en su menú contextual para volver a leer la información. La ubicación establecida manualmente en el mapa se conserva.

## Errores de lectura

Los archivos dañados y los archivos comprimidos cuyo contenido no se puede leer se registran sin miniatura y se muestra una notificación. En el panel de detalles aparece **Error de lectura** con estos botones:

- **Volver a analizar**: intenta leer el archivo de nuevo, por ejemplo tras actualizar a una versión con mejor compatibilidad.
- **Abrir carpeta**: muestra el archivo en el Explorador.

Puede buscar archivos con errores de lectura mediante `prop.HealthStatus`.
