---
title: Búsqueda
description: Elementos de la barra de búsqueda, filas OR y exclusiones, condiciones prop. y meta., e historial de búsqueda.
---

# Búsqueda

Al escribir en la barra de búsqueda aparecen sugerencias. Cada condición elegida se convierte en un elemento que puede combinar con otros. Pulse <kbd>Ctrl</kbd>+<kbd>F</kbd> para ir a la barra de búsqueda.

## Tipos de condiciones

| Tipo                         | Descripción                                                                                                                                                            |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Palabra clave**            | Archivos cuya ruta contiene el texto. Confirmar el texto sin elegir sugerencia crea una palabra clave. Puede separar varias con «,»                                    |
| **Etiqueta**                 | Sugerencias por nombre, pronunciación o alias. Al elegir una etiqueta principal también se incluyen los archivos de sus secundarias                                     |
| **Carpeta** / **Álbum**      | Sugerencias por nombre de carpeta o álbum                                                                                                                              |
| **Propiedad** (`prop.`)      | Compara resolución, tamaño de archivo, clasificación, fechas y más. Consulte la lista de abajo                                                                         |
| **Metadatos** (`meta.`)      | Busca en claves y valores de EXIF y otros metadatos. Deje la clave vacía para buscar en todas las claves. Examina todos los elementos y puede tardar en bibliotecas grandes |
| **Área del mapa**            | Se agrega desde **Ver esta área en lista** en el mapa (consulte [Mapa](/docs/map))                                                                                     |

## AND y OR

- Todas las condiciones de una misma fila deben cumplirse (AND).
- Agregue una fila con **+ OR** para mostrar los archivos que coincidan con cualquiera de las filas (OR). Las filas vacías se quitan automáticamente.
- La carpeta o el álbum elegidos en el panel izquierdo y los filtros activos se aplican a todas las filas.

Ejemplo: una fila con la etiqueta «Gato» y `prop.Rate >= 4`, y otra fila con la etiqueta «Perro» → fotos de gatos con clasificación 4 o superior, o cualquier foto de perro.

::: figure docs-search-rows
alt: 'Dos filas de condiciones en la barra de búsqueda: la palabra «bird» con clasificación 4 o superior y la carpeta Mammals'
items:
  - Guardar como álbum inteligente
  - Elementos de búsqueda (palabra clave y propiedad)
  - '«+ OR» (agrega una fila)'
  - Fila agregada (elemento de carpeta)
:::

## Excluir

Haga clic con el botón derecho en un elemento y elija **Excluir** para buscar los archivos que no coincidan. También puede escribir una palabra precedida de `-` (por ejemplo, `-draft`). Se pueden excluir palabras clave, etiquetas, propiedades, metadatos y áreas del mapa.

## Propiedades (`prop.`)

Escriba `prop.` para ver la lista de propiedades. Al elegir una se abre un cuadro de diálogo donde puede indicar el operador y el valor. Los números y fechas usan `>` `>=` `=` `<=` `<`; los textos permiten coincidencia exacta o «Contiene».

::: figure docs-prop-dialog
alt: Cuadro de diálogo de condición de comparación de propiedad
:::

Ejemplos: `prop.Width >= 3840`, `prop.Rate > 3`, `prop.TagCount = 0` (sin etiquetas)

| Propiedad                  | Descripción                                                |
| -------------------------- | ---------------------------------------------------------- |
| `Rate`                     | Clasificación                                              |
| `Width`                    | Ancho                                                      |
| `Height`                   | Alto                                                       |
| `UsageCount`               | Número de usos                                             |
| `TagCount`                 | Número de etiquetas                                        |
| `AlbumCount`               | Número de álbumes                                          |
| `AspectRatio`              | Relación de aspecto (ancho ÷ alto; mayor que 1 es horizontal) |
| `FileSize`                 | Tamaño de archivo (ej.: 400MB; 1,5GB)                      |
| `Duration`                 | Duración (ej.: 600; 10:00; 10m; 1h30m)                     |
| `CreationTime`             | Fecha de creación                                          |
| `ModifiedTime`             | Fecha de modificación                                      |
| `LastAccessTime`           | Fecha de último acceso                                     |
| `RegisteredTime`           | Fecha de registro                                          |
| `TakenTime`                | Fecha de captura                                           |
| `MediaType`                | Tipo multimedia                                            |
| `HealthStatus`             | Estado de lectura                                          |
| `IsExists`                 | Archivo existente                                          |
| `IsInvalid`                | Archivo no válido                                          |
| `IsAutoGeneratedThumbnail` | Miniatura generada automáticamente                         |
| `IsUnderFolderGroup`       | Dentro de un grupo de carpetas                             |
| `Description`              | Descripción                                                |
| `DirectoryPath`            | Ruta de la carpeta                                         |
| `FilePath`                 | Ruta de archivo                                            |
| `CameraMake`               | Fabricante de la cámara                                    |
| `CameraModel`              | Modelo de cámara                                           |
| `LensModel`                | Objetivo                                                   |

## Guardar una búsqueda

Puede guardar una búsqueda frecuente como [álbum inteligente](/docs/repository) con el botón Guardar situado a la izquierda de la barra de búsqueda. Las combinaciones de ordenación y filtros se guardan como ajustes preestablecidos (consulte [Ordenación, filtros y agrupación](/docs/sort-filter-group)).

## Historial

Cada cambio en la búsqueda se guarda en el historial. Desplácese con <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> o con los botones atrás y adelante del ratón.
