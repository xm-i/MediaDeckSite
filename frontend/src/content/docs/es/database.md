---
title: Estructura de la base de datos
description: Tablas y diagrama ER de la base de datos SQLite en la que MediaDeck guarda su biblioteca, y qué tener en cuenta al verla o editarla directamente con otras herramientas.
---

# Estructura de la base de datos

MediaDeck guarda la información de su biblioteca, como los archivos registrados, las etiquetas, los álbumes y la ubicación, en una sola base de datos SQLite. Esta página es una referencia para usuarios avanzados que quieran ver o editar esa base de datos directamente con una herramienta SQLite externa.

::: note
La edición directa de la base de datos no tiene soporte y se hace bajo su propia responsabilidad. Si se rompe la integridad, es posible que MediaDeck no se inicie o que se pierda información de la biblioteca. Si solo quiere ver el contenido, es más seguro abrir una copia del archivo.
:::

## Dónde está la base de datos

La base de datos es `pix.db`, en la carpeta de datos. Puede abrir la carpeta de datos con **Abrir carpeta de datos** en Configuración &gt; **Entorno** &gt; **Datos** (para usar otra ubicación, consulte [Configuración](/docs/settings)).

En la misma carpeta también están estos archivos.

| Archivo | Contenido |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | Archivos temporales con los cambios que se están escribiendo (modo WAL). Trátelos siempre como un conjunto con `pix.db` |
| `pix.db.bak-v<versión>-<fecha>` | Copia de seguridad de la base de datos. Además de las automáticas previas a una actualización, hay copias acabadas en `-manual` (creadas desde Mantenimiento) o `-restore` (creadas automáticamente antes de restaurar) |

## Antes de editar

Si solo necesita crear o restaurar copias de seguridad de la base de datos, puede hacerlo dentro de la aplicación desde **Menu** &gt; **Mantenimiento** (consulte [Herramientas](/docs/tools)). Para editarla directamente con una herramienta externa, siga estos pasos.

1. Cierre MediaDeck y compruebe en el Administrador de tareas que no quede ningún `MediaDeck.exe` en ejecución. Si edita con MediaDeck abierto, puede chocar con sus escrituras, perder cambios o dañar la base de datos.
2. Haga una copia de seguridad de `pix.db` copiándolo a otro lugar, junto con `pix.db-wal` y `pix.db-shm` si existen.
3. No elimine solo `pix.db-wal` y `pix.db-shm` ni mueva solo `pix.db`. El archivo `-wal` puede contener cambios que aún no se han escrito en `pix.db`. Normalmente se escriben y los archivos se eliminan al cerrar MediaDeck.
4. Después de abrir la base de datos en una herramienta externa, ejecute primero `PRAGMA foreign_keys = ON;`. De forma predeterminada, SQLite no aplica las claves externas ni las eliminaciones vinculadas a ellas, por lo que no se comportaría como MediaDeck y quedarían filas en otras tablas.

## Diagrama ER

::: diagram db-schema
alt: Diagrama ER de la base de datos de MediaDeck. MediaItems está en el centro y se conecta con la información adicional de cada tipo (ImageFiles, VideoFiles, PdfFiles, ArchiveFiles, FolderGroupFiles), las ubicaciones (Positions, PositionAddresses), las etiquetas (Tags, TagAliases, TagCategories, MediaItemTags), los álbumes (Albums, MediaItemAlbums), el historial de visualización (MediaItemViewHistories) y las propiedades personalizadas (CustomProperties, CustomPropertyChoices, MediaItemCustomProperties). DbVersions está aparte.
caption: Tablas y relaciones de la versión {version} de la base de datos. Haga clic en el diagrama para abrirlo a tamaño completo. PK es una clave principal, FK una clave externa y UK una columna única. Las líneas discontinuas son relaciones en las que el elemento principal es opcional (puede ser NULL).
:::

## Tablas

| Tabla | Contenido |
| --- | --- |
| `MediaItems` | Una fila por cada archivo registrado en la biblioteca: ruta, tamaño, resolución, fechas, clasificación, favorito, descripción, hashes, ubicación y más |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | Información adicional por tipo (uno a uno con `MediaItems`, como la posición de reproducción, la página o el archivo interno usado para la miniatura, y la posición en la que se detuvo la reproducción del vídeo) |
| `Positions` | Ubicaciones (un par de latitud y longitud) y su nombre para mostrar |
| `PositionAddresses` | Jerarquía de dirección de una ubicación (país, provincia/estado, ciudad, etc.; las ubicaciones que no se han consultado no tienen filas) |
| `Tags` | Etiquetas (nombre, pronunciación, descripción, categoría, etiqueta principal) |
| `TagAliases` | Alias de las etiquetas y su pronunciación |
| `TagCategories` | Categorías de etiquetas |
| `MediaItemTags` | Qué etiquetas tiene cada archivo |
| `Albums` | Álbumes (ruta, fecha de creación y condiciones de búsqueda de los álbumes inteligentes) |
| `MediaItemAlbums` | Qué archivos están en cada álbum (con la fecha en que se agregaron) |
| `MediaItemViewHistories` | Historial de visualización (fecha `ViewedTime` y origen `ViewSource`) |
| `CustomProperties` | Definiciones de propiedades personalizadas (nombre, tipo de valor, si se permiten varios valores, rango numérico, tipos de medios de destino para visualización y disponibilidad, etc.) |
| `CustomPropertyChoices` | Opciones de las propiedades personalizadas de tipo opción |
| `MediaItemCustomProperties` | Valores de propiedades personalizadas asignados a archivos (los archivos sin valor no tienen filas) |
| `DbVersions` | La versión de la base de datos (una sola fila) |

Las columnas principales de `MediaItems` son las siguientes.

| Columna | Contenido |
| --- | --- |
| `MediaType` | Tipo. 0: imagen, 1: vídeo, 2: PDF, 3: archivo comprimido, 4: grupo de carpetas, 99: desconocido |
| `FilePath` / `DirectoryPath` | Ruta completa del archivo y su carpeta principal. `FilePath` es único sin distinguir mayúsculas y minúsculas |
| `Rate` / `IsFavorite` / `UsageCount` / `Description` | Clasificación, favorito (0 / 1), número de usos y descripción |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | Fecha de captura, de creación, de modificación, de registro y de última visualización |
| `Latitude` / `Longitude` | Ubicación. Apunta a una fila de `Positions`. NULL si no hay ubicación |
| `IsExists` / `IsCloudOnly` | Si se encuentra el archivo (0 / 1) y si su contenido está solo en la nube y no se ha descargado en este PC (0 / 1) |
| `HealthStatus` / `ErrorMessage` | Si se pudo leer el archivo (0: normal, 1: error de lectura, 2: aún sin leer) y el detalle del error |
| `ThumbnailFileName` / `ThumbnailSourceFileName` | Dónde está la imagen de la miniatura (una ruta relativa a `thumbs` en la carpeta de datos) y dónde está la imagen original asignada como miniatura (una ruta relativa a `thumbnail-sources` en la carpeta de datos; NULL si no se ha asignado o no se conserva) |

En `Tags`, `ParentTagId` es el `TagId` de la etiqueta principal, o NULL en una etiqueta de nivel superior.

En `CustomProperties`, `ValueType` es el tipo de valor (0: Texto, 1: Número, 2: Fecha, 3: Sí/No, 4: Opción), e `InputMediaTypes` y `UnavailableMediaTypes` guardan los tipos de medios de destino como combinación de bits (1: imagen, 2: vídeo, 4: PDF, 8: archivo comprimido, 16: grupo de carpetas). En `MediaItemCustomProperties`, el texto y las fechas (`yyyy-MM-dd`) se guardan en `Value`, los números y Sí/No (0 / 1) en `NumberValue`, y las opciones en `CustomPropertyChoiceId`.

## Columnas guardadas como JSON

| Columna | Contenido |
| --- | --- |
| `MediaItems.Metadata` | Metadatos leídos del archivo, con la forma `{"Entries":[{"Key":"…","Value":"…"}]}`. Todos los valores son cadenas. Se reescribe al volver a leerlos con **Actualizar solo los metadatos** |
| `MediaItems.AdditionalInfo` | No se usa por ahora |
| `Albums.SmartSearchConditionJson` | Condiciones de búsqueda de un álbum inteligente. NULL indica un álbum normal. El formato es interno de MediaDeck y puede cambiar entre versiones, así que no lo edite. Los álbumes inteligentes no tienen filas en `MediaItemAlbums`; sus archivos se reúnen con las condiciones de búsqueda |

## Formato de los valores

- Las cadenas se comparan sin distinguir mayúsculas y minúsculas (intercalación `NOCASE`). Lo mismo se aplica a la unicidad de los nombres de etiqueta, las rutas de archivo, las rutas de álbum, los nombres de propiedades personalizadas y los nombres de opción.
- Las fechas y horas son cadenas con la forma `2026-12-21 13:45:00.1234567`.
- Los valores booleanos son 0 y 1.

## Mantener la coherencia de los datos

- Siempre que pueda, elimine archivos y etiquetas desde MediaDeck. Si elimina una fila de `MediaItems` con las claves externas activadas, también se eliminan sus vínculos con etiquetas, álbumes, propiedades personalizadas e historial de visualización y sus filas de cada tipo, pero las imágenes de miniatura de `thumbs` y las imágenes originales de `thumbnail-sources` permanecen.
- No cambie `Version` en `DbVersions`. MediaDeck lee este valor en cada inicio para decidir si debe actualizar la estructura de la base de datos.
- Al terminar de editar, compruebe que `PRAGMA integrity_check;` devuelve `ok` y que `PRAGMA foreign_key_check;` no devuelve nada.
- Si MediaDeck deja de iniciarse, manténgalo cerrado, elimine `pix.db`, `pix.db-wal` y `pix.db-shm` de la carpeta de datos y vuelva a colocar los archivos de su copia de seguridad. Los detalles de los errores de inicio se registran en `log`, en la carpeta de datos.

## Actualizaciones de MediaDeck y versión de la base de datos

Al actualizar MediaDeck pueden agregarse tablas o columnas. En ese caso, MediaDeck crea primero una copia de seguridad de la estructura anterior (`pix.db.bak-v<versión>-<fecha>`) al iniciarse y después actualiza la estructura. Puede consultar la versión actual con `SELECT Version FROM DbVersions;`. Para proteger sus datos, una base de datos actualizada por un MediaDeck más nuevo no se puede abrir con un MediaDeck más antiguo.

| Versión | Cambio |
| --- | --- |
| 2 | Se agregaron a `MediaItems` índices para buscar por carpeta y hash |
| 3 | Se agregó a `MediaItems` el tamaño de la miniatura grande (`LargeThumbnailSize`) |
| 4 | Se unificaron los nombres de etiqueta duplicados y los nombres de `Tags` pasaron a ser únicos |
| 5 | Se agregaron a `MediaItems` columnas de información de captura (como `TakenTime`) |
| 6 | Se agregó a `Tags` la etiqueta principal (`ParentTagId`) |
| 7 | Se agregaron a `Albums` las condiciones de búsqueda de los álbumes inteligentes (`SmartSearchConditionJson`) |
| 8 | Se agregó a `MediaItems` el estado de lectura del archivo (`HealthStatus`, `ErrorMessage`) |
| 9 | Se agregó a `VideoFiles` la posición de reproducción de la miniatura (`ThumbnailTime`) |
| 10 | Se agregaron `PdfFiles` y `ArchiveFiles` |
| 11 | Se agregó `FolderGroupFiles` |
| 12 | Se agregó a `VideoFiles` la posición en la que se detuvo la reproducción (`ResumeTime`) |
| 13 | Se agregó la fecha de última visualización (`LastViewedTime`) a `MediaItems` y la tabla de historial de visualización (`MediaItemViewHistories`) |
| 14 | Se agregó favorito (`IsFavorite`) a `MediaItems` |
| 15 | Se agregaron las tablas de propiedades personalizadas (`CustomProperties`, `CustomPropertyChoices`, `MediaItemCustomProperties`) |
| 16 | Se eliminaron `PositionNameDetails` y las columnas `BoundingBox*` de `Positions`, y se cambió la clave principal de `PositionAddresses` para usar `SequenceNumber` |
| 17 | Se agregó `InputMediaTypes` a `CustomProperties` para los tipos de medios que muestran un campo de entrada incluso sin valor |
| 18 | Se agregó a `MediaItems` la ruta relativa de la imagen original asignada como miniatura (`ThumbnailSourceFileName`) |
| 19 | Se agregó `UnavailableMediaTypes` a `CustomProperties` para los tipos de medios en los que no se pueden introducir valores |
| 20 | Se agregó a `MediaItems` el estado solo en la nube (`IsCloudOnly`) |

Una base de datos actualizada desde una versión anterior puede diferir ligeramente de una recién creada en los detalles de restricciones e índices. Consulte las definiciones exactas con `SELECT sql FROM sqlite_master;`.
