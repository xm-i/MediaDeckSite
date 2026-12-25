---
title: Visor de detalles
description: Zoom, pantalla completa, presentación, controles de vídeo, paso de páginas en PDF y archivos comprimidos, y apertura con programas externos.
---

# Visor de detalles

Cambie a **Detalles** en la barra de estado para ver el archivo seleccionado en grande, con una tira de miniaturas debajo.

## Operaciones básicas

::: figure docs-detail-viewer
alt: Vista de detalles con la vista previa grande y la tira de miniaturas debajo
items:
  - Vista previa
  - Tira de miniaturas
  - Presentación
:::

- Pulse <kbd>←</kbd> / <kbd>→</kbd> para ir al archivo anterior o siguiente.
- Gire la rueda del ratón sobre la imagen para hacer zoom o sobre la tira de miniaturas para cambiar de archivo.
- Pulse <kbd>F11</kbd> para mostrar solo la vista previa a pantalla completa (se ocultan la barra lateral y la barra de búsqueda). Pulse <kbd>F11</kbd> o <kbd>Esc</kbd> para salir.

## Presentación

Haga clic en el botón de presentación o pulse <kbd>F5</kbd> para iniciar una presentación a pantalla completa desde el archivo actual.

- Mueva el ratón para mostrar la barra de controles. Puede elegir el intervalo (en segundos) y el orden aleatorio; su elección se recuerda para la próxima vez.
- Pulse <kbd>Space</kbd> para pausar o reanudar y <kbd>Esc</kbd> para finalizar.

## Vídeos

Debajo del vídeo encontrará una barra con los controles más frecuentes.

| Control                                                  | Notas                                                                           |
| -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **Reproducir / Pausar**                                  |                                                                                 |
| **Retroceder 10 segundos** / **Avanzar 10 segundos**     | Con <kbd>Mayús</kbd>+<kbd>←</kbd> / <kbd>Mayús</kbd>+<kbd>→</kbd> son 5 segundos |
| **Velocidad de reproducción**, **Silenciar**             | El volumen y el silencio se mantienen al pasar al siguiente vídeo               |

En el menú **Más opciones** (...) encontrará estas funciones:

::: figure docs-video-controls
alt: 'Barra de controles de vídeo y menú Más opciones'
:::

- **Reproducción en bucle** y repetición A-B (**Establecer punto A** / **Establecer punto B**)
- Cambio de **Pista de audio** y **Subtítulos**
- **Establecer el fotograma actual como miniatura**
- **Guardar imagen fija** (se guarda en PNG en la carpeta `Imágenes\MediaDeck`)

## PDF y archivos comprimidos

- Los archivos ZIP, 7z y RAR muestran las imágenes interiores como páginas. Use <kbd>PageUp</kbd> / <kbd>PageDown</kbd> o la rueda del ratón para pasarlas (<kbd>←</kbd> / <kbd>→</kbd> siguen cambiando de archivo).
- Con **Mostrar desde la página de la miniatura** en el menú contextual puede abrir el archivo en la página usada para su miniatura.

## Abrir con programas externos

También puede abrir archivos con las aplicaciones registradas en **Programas externos** dentro de Configuración. Si la aplicación tiene configurados **Argumentos con posición**, aparecerá **Abrir con &lt;nombre de herramienta&gt; desde la posición de la miniatura** o **Abrir con &lt;nombre de herramienta&gt; desde la página de la miniatura** (o «Abrir con un programa externo...» si no hay nombre de herramienta) para abrir el vídeo en ese instante o el PDF o archivo comprimido en esa página (consulte [Configuración](/docs/settings)).
