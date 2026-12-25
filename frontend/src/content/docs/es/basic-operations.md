---
title: Ventana principal y uso básico
description: Partes de la ventana principal, pestañas y ventanas, las cuatro vistas y cómo abrir, copiar, renombrar, mover o quitar archivos.
---

# Ventana principal y uso básico

## Partes de la ventana principal

::: figure docs-main-window
alt: 'Ventana principal de MediaDeck: lista de carpetas a la izquierda, cuadrícula de miniaturas en el centro y panel de detalles a la derecha'
items:
  - Pestañas
  - Menu
  - 'Panel izquierdo (carpetas, álbumes, etiquetas)'
  - 'Barra de herramientas (barra de búsqueda, Ordenar, Agrupar, Filtro)'
  - Visor
  - Panel de detalles
  - 'Barra de estado (cambio de vista, tamaño de las miniaturas)'
:::

| Área                    | Contenido                                                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Barra de título**     | Pestañas, avisos de **Cambios en archivos (N)** y **Actualización** (solo cuando corresponde), y el botón **Menu**                |
| **Panel izquierdo**     | Listas de **carpetas**, **álbumes** y **etiquetas**. Lo que seleccione define el alcance mostrado                                 |
| **Barra de herramientas** | Barra de búsqueda, **Ordenar**, **Agrupar** y **Filtro**                                                                        |
| **Visor**               | Resultados de la búsqueda en cuatro vistas: cuadrícula, lista, detalles y mapa                                                    |
| **Panel de detalles**   | Información de los archivos seleccionados, clasificación, descripción y etiquetas                                                 |
| **Barra de estado**     | Recuento y tiempo de búsqueda, cambio de vista, tamaño de las miniaturas, **Ver** (datos superpuestos) y tareas en segundo plano |

Puede arrastrar los bordes entre paneles para cambiar su ancho. Puede ocultar o mostrar el panel izquierdo y el panel de detalles con el botón situado en la parte superior de cada panel o con <kbd>Ctrl</kbd>+<kbd>B</kbd> (panel izquierdo) y <kbd>Ctrl</kbd>+<kbd>Mayús</kbd>+<kbd>B</kbd> (panel de detalles). Cuando están ocultos, puede volver a abrirlos con los botones de los bordes de la ventana. En Configuración &gt; **Interfaz** &gt; **Barra de herramientas** puede mover Ordenar, Agrupar y Filtro al panel izquierdo.

En **Menu** encontrará Administrador de etiquetas, Administrador de carpetas, Buscar archivos duplicados, Estadísticas, Visor web, Mantenimiento, Configuración / Settings, Ayuda (Acerca de MediaDeck, Información de licencia, Enviar comentarios, Consola de registro) y Salir.

## Pestañas y ventanas

- Pulse <kbd>Ctrl</kbd>+<kbd>T</kbd> para abrir una pestaña nueva y <kbd>Ctrl</kbd>+<kbd>W</kbd> para cerrarla. La pestaña nueva hereda el estado de la última pestaña usada.
- Cada pestaña guarda sus condiciones de búsqueda, ordenación, filtros, agrupación, vista, ancho de paneles y árboles desplegados, y los recupera al volver a abrir la aplicación. La posición y el tamaño de la ventana también se recuerdan y se restauran en el siguiente inicio.
- Arrastre las pestañas para reordenarlas, moverlas a la barra de pestañas de otra ventana o sacarlas fuera de la ventana para separarlas en una ventana nueva.
- Para cambiar el nombre de una pestaña, además de hacer clic con el botón derecho y elegir **Cambiar nombre de la pestaña**, puede hacer doble clic en ella o pulsar <kbd>F2</kbd> con la pestaña seleccionada.
- Al hacer clic con el botón derecho en una pestaña puede elegir **Cambiar nombre de la pestaña**, **Mover la pestaña a una ventana nueva**, **Mover la pestaña a otra ventana** o **Cerrar pestaña**.
- Al cerrar una ventana que aún tiene pestañas abiertas, puede moverlas a otra ventana o cerrarlas directamente.
- Para evitar cerrar pestañas por error, puede ocultar el botón Cerrar en Configuración &gt; **Interfaz** &gt; **Pestañas** (seguirá pudiendo cerrarlas desde el menú contextual).

## Las cuatro vistas

Cambie de vista con los botones de la barra de estado.

| Vista        | Contenido                                                                                                         |
| ------------ | ----------------------------------------------------------------------------------------------------------------- |
| **Cuadrícula** | Muestra miniaturas. Ajuste su tamaño en la barra de estado y use **Ver** para mostrar superposición o información detallada |
| **Lista**    | Tabla con nombre de archivo, resolución, tamaño, fecha de creación y clasificación                                |
| **Detalles** | Vista previa grande con una tira de miniaturas debajo. Consulte [Visor de detalles](/docs/viewer)                 |
| **Mapa**     | Muestra en un mapa los archivos con datos de ubicación. Consulte [Mapa](/docs/map)                                |

En la vista de cuadrícula, al pasar el ratón brevemente sobre un vídeo se reproduce una vista previa sin sonido desde la posición de la miniatura. Mueva el cursor a izquierda o derecha para cambiar la posición y apártelo para detenerla (se puede desactivar en Configuración &gt; **Interfaz** &gt; **Reproducción de vídeo**).

Cuando hay muchos elementos, se cargan por partes. Haga clic en **Cargar más** al final de la lista para ver el resto (el número de elementos por lote se configura en Configuración &gt; **Búsqueda**).

## Abrir archivos

- Pulse <kbd>Enter</kbd> o haga doble clic para abrir el archivo con el programa externo predeterminado configurado para ese tipo multimedia; si no hay ninguno configurado, se abre con la aplicación asociada en Windows (los grupos de carpetas abren su carpeta dentro de MediaDeck).
- Para ver archivos dentro de MediaDeck, cambie a la vista [Detalles](/docs/viewer).
- Otras aplicaciones registradas en [Programas externos](/docs/settings) aparecen directamente en el menú contextual como **Abrir con &lt;nombre de herramienta&gt;** (o **Abrir con un programa externo** si no se ha definido un nombre de herramienta).
- Los vídeos cuentan con **Reproducir desde la posición de la miniatura** y los PDF y archivos comprimidos con **Mostrar desde la página de la miniatura**, para abrirlos en el punto usado como miniatura.

## Operaciones con archivos

Haga clic con el botón derecho en un archivo (o en varios seleccionados a la vez) para realizar estas acciones:

| Acción                                           | Descripción                                                                                                                       |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| **Abrir carpeta**                                | Abre el Explorador con el archivo seleccionado                                                                                    |
| **Copiar ruta de archivo**, **Copiar archivo**   | Permite pegar en otras aplicaciones                                                                                               |
| **Copiar imagen**                                | Copia la imagen directamente al portapapeles                                                                                      |
| **Cambiar nombre...** (<kbd>F2</kbd>)            | Cambia el nombre del archivo conservando su clasificación y sus etiquetas                                                         |
| **Mover a...**                                   | Permite elegir una carpeta de destino del árbol de carpetas registradas (solo dentro de la biblioteca)                            |
| **Mover a la papelera de reciclaje**             | Envía el archivo a la papelera de reciclaje de Windows. Puede restaurarlo, pero se perderán las etiquetas y demás datos en MediaDeck |
| **Quitar de la biblioteca** (<kbd>Supr</kbd>)    | Quita el archivo de la biblioteca sin borrar el archivo original                                                                  |

También dispone de **Agregar al álbum**, **Comparar en paralelo** (al seleccionar de 2 a 4 imágenes; consulte [Visor de detalles](/docs/viewer)), **Regenerar miniatura...**, **Actualizar solo los metadatos** y **Volver a analizar**. Puede arrastrar archivos al Explorador u otras aplicaciones para copiarlos.

::: figure docs-context-menu
alt: Menú contextual de un archivo
caption: Menú contextual de un archivo
:::

## Arrastrar archivos para registrarlos

Arrastre archivos o carpetas desde el Explorador al visor para registrarlos. Si están fuera de las carpetas registradas, MediaDeck le preguntará si desea agregar esa carpeta (o la carpeta que contiene el archivo) a la biblioteca antes de agregarla y escanearla.

## Atrás y adelante

Cada cambio en la búsqueda se guarda en el historial. Use <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> o los botones atrás/adelante del ratón para desplazarse por el historial.
