---
title: Visor de detalles
description: Zoom, pantalla completa, presentación, controles de vídeo y reanudación, paso de páginas en PDF y archivos comprimidos, comparación en paralelo y apertura con programas externos.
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
- Gire la rueda del ratón sobre la imagen para hacer zoom y arrastre para desplazarse mientras está ampliada. Haga doble clic para alternar entre ajuste a la ventana y tamaño real (o 2× si la imagen es menor que el área). Gire la rueda del ratón sobre la tira de miniaturas para cambiar de archivo.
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
| **Reproducir desde el principio**                        | Reproduce desde el inicio aunque haya una posición de reanudación guardada      |
| **Retroceder 10 segundos** / **Avanzar 10 segundos**     | Con <kbd>Mayús</kbd>+<kbd>←</kbd> / <kbd>Mayús</kbd>+<kbd>→</kbd> son 5 segundos |
| **Velocidad de reproducción**, **Silenciar**             | El volumen y el silencio se mantienen al pasar al siguiente vídeo               |

En los vídeos de 5 minutos o más, MediaDeck recuerda dónde los dejó y reanuda desde ese punto la próxima vez (los que se detuvieron en los primeros 10 segundos o cerca del final empiezan desde el principio). La posición se comparte con el Visor web y puede desactivarse en Configuración &gt; **Interfaz** &gt; **Reproducción de vídeo**.

En el menú **Más opciones** (...) encontrará estas funciones:

::: figure docs-video-controls
alt: 'Barra de controles de vídeo y menú Más opciones'
:::

- **Reproducción en bucle** y repetición A-B (**Establecer punto A** / **Establecer punto B**)
- Cambio de **Pista de audio** y **Subtítulos**
- **Establecer el fotograma actual como miniatura**
- **Guardar imagen fija** (se guarda en PNG en la carpeta `Imágenes\MediaDeck`)

## PDF y archivos comprimidos

- Puede ver página a página las páginas de un PDF y las imágenes dentro de archivos ZIP, 7z y RAR. Use <kbd>PageUp</kbd> / <kbd>PageDown</kbd> o la rueda del ratón para pasarlas (<kbd>←</kbd> / <kbd>→</kbd> siguen cambiando de archivo). El número de página actual se muestra abajo a la derecha.
- Con **Mostrar desde la página de la miniatura** en el menú contextual puede abrir el archivo en la página usada para su miniatura.

## Comparar en paralelo

Seleccione de 2 a 4 imágenes en la vista de cuadrícula o lista, haga clic con el botón derecho y elija **Comparar en paralelo** para examinarlas juntas.

- Debajo de cada imagen se muestran el nombre de archivo, la resolución, el tamaño, la clasificación y la fecha de captura, destacando la resolución y el tamaño mayores.
- De forma predeterminada, **Sincronizar zoom y desplazamiento** está activado: al hacer zoom (rueda o doble clic) o arrastrar una imagen, las demás se mueven al unísono. Desactívelo para moverlas por separado; al volver a activarlo se conserva el desplazamiento relativo.
- Haga clic en una imagen o pulse <kbd>←</kbd> / <kbd>→</kbd> para cambiar la imagen activa, clasifíquela con las teclas numéricas (<kbd>1</kbd>–<kbd>5</kbd>, <kbd>0</kbd>) o edite sus etiquetas y descripción en el panel de detalles.
- Use **Quitar de la comparación** en cada imagen para ir descartando candidatas (el archivo no se elimina). Quite la última imagen, pulse <kbd>Esc</kbd> o haga clic en **Cerrar** arriba a la derecha para terminar.

## Abrir con programas externos

También puede abrir archivos con las aplicaciones registradas en **Programas externos** dentro de Configuración. Si la aplicación tiene configurados **Argumentos con posición**, aparecerá **Abrir con &lt;nombre de herramienta&gt; desde la posición de la miniatura** o **Abrir con &lt;nombre de herramienta&gt; desde la página de la miniatura** (o «Abrir con un programa externo...» si no hay nombre de herramienta) para abrir el vídeo en ese instante o el PDF o archivo comprimido en esa página (consulte [Configuración](/docs/settings)).
