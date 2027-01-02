---
title: Estructura de la base de datos
description: Diagrama ER y definiciones de tablas (todas las tablas, columnas, restricciones e índices) de la base de datos SQLite en la que MediaDeck guarda su biblioteca, y qué tener en cuenta al verla o editarla directamente con otras herramientas.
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

El diagrama ER muestra solo las columnas principales. Consulte las definiciones de tablas a continuación para ver todas las columnas, restricciones e índices.

## Lista de tablas

| Tabla | Clave principal | Propósito |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | Información básica de cada archivo registrado en la biblioteca |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | Información adicional para archivos de imagen (no se usa por ahora) |
| [`VideoFiles`](#videofiles) | `MediaItemId` | Duración, rotación, posición de miniatura y posición de reanudación de vídeos |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | Número de página usado para la miniatura del PDF |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | Nombre de entrada usado para la miniatura del archivo comprimido |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | Ruta relativa del elemento usado para la miniatura del grupo de carpetas |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | Pares de latitud/longitud y nombres mostrados por geocodificación inversa |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | Jerarquía de dirección de una ubicación (país, región, ciudad, etc.) |
| [`Tags`](#tags) | `TagId` | Definiciones de etiquetas (categoría, etiqueta principal, nombre, pronunciación, descripción) |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | Alias de etiquetas y su pronunciación |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | Categorías para organizar etiquetas |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | Tabla intermedia que vincula archivos y etiquetas |
| [`Albums`](#albums) | `AlbumId` | Definiciones de álbumes normales y álbumes inteligentes |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | Tabla intermedia que vincula archivos y álbumes normales |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | Historial de archivos abiertos |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | Definiciones de propiedades personalizadas |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | Opciones de las propiedades personalizadas de tipo opción |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | Valores de propiedades personalizadas asignados a archivos |
| [`DbVersions`](#dbversions) | `Id` | Versión del esquema de la base de datos (una sola fila) |

## Definiciones de tablas

Notación utilizada en cada definición de tabla:

- Tipo: clase de almacenamiento de SQLite (`INTEGER` / `TEXT` / `REAL`)
- Restricciones: `PK` (clave principal), `FK` (clave externa), `UK` (índice único de columna única), `NOT NULL`, `NULL` (admite NULL), `AUTOINCREMENT`, `DEFAULT`, `NOCASE` (intercalación sin distinción entre mayúsculas y minúsculas)

### `MediaItems`

Tabla central con la información básica de cada archivo (o grupo de carpetas) registrado en la biblioteca.

- **Clave principal**: `MediaItemId`
- **Clave externa**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE NO ACTION`)
- **Índices**:
  - `IX_MediaItems_FilePath` (`UNIQUE`): `FilePath`
  - `IX_MediaItems_DirectoryPath`: `DirectoryPath`
  - `IX_MediaItems_FullHash`: `FullHash`
  - `IX_MediaItems_Latitude_Longitude`: `Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`: `PreHash`, `IsExists`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID del elemento multimedia (autoincremental) |
| `MediaType` | `INTEGER` | `NOT NULL` | Tipo de medio. `0`: imagen, `1`: vídeo, `2`: PDF, `3`: archivo comprimido, `4`: grupo de carpetas, `99`: desconocido |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | Ruta completa de la carpeta principal |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Ruta completa del archivo (o carpeta en grupos de carpetas). Único sin distinguir mayúsculas y minúsculas |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | Ruta relativa de la imagen en miniatura (relativa a `thumbs/<tamaño>/` en la carpeta de datos). `NULL` si aún no se ha creado |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | Tamaño en píxeles de la última miniatura normal creada (`0` si no hay) |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | Tamaño en píxeles de la última miniatura grande creada (en `thumbs/large/<tamaño>/`). `NULL` si aún no se ha creado |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | Ruta relativa de la copia de la imagen original asignada como miniatura (relativa a `thumbnail-sources` en la carpeta de datos). `NULL` si no se ha asignado o conservado |
| `Latitude` | `REAL` | `NULL`, `FK` | Latitud (grados). Se combina con `Longitude` para referenciar `Positions`. `NULL` si no hay ubicación |
| `Longitude` | `REAL` | `NULL`, `FK` | Longitud (grados). Se combina con `Latitude` para referenciar `Positions`. `NULL` si no hay ubicación |
| `Altitude` | `REAL` | `NULL` | Altitud (metros). `NULL` si no está disponible |
| `FileSize` | `INTEGER` | `NOT NULL` | Tamaño del archivo en bytes (`0` para grupos de carpetas) |
| `Rate` | `INTEGER` | `NOT NULL` | Clasificación. `-1` si no tiene clasificación, `1`–`5` si está clasificado |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Si es favorito (`0`: no, `1`: sí) |
| `UsageCount` | `INTEGER` | `NOT NULL` | Número de usos (total acumulado de aperturas, etc.) |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | Texto descriptivo (cadena vacía si no se ha introducido) |
| `Width` | `INTEGER` | `NOT NULL` | Ancho de resolución en píxeles (`0` si no se puede obtener) |
| `Height` | `INTEGER` | `NOT NULL` | Alto de resolución en píxeles (`0` si no se puede obtener) |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | Hash parcial para detección de duplicados (SHA-256 del primer 1 MB en hexadecimal en mayúsculas). `NULL` si no se ha calculado |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | Fecha y hora de cálculo de `PreHash` (hora local). `NULL` si no se ha calculado o está pendiente |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | Hash SHA-256 del archivo completo (hexadecimal en mayúsculas). Solo se calcula cuando coincide `PreHash`; en caso contrario `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | Fecha y hora de cálculo de `FullHash` (hora local). `NULL` si no se ha calculado |
| `CreationTime` | `TEXT` | `NOT NULL` | Fecha de creación del sistema de archivos (hora local) |
| `ModifiedTime` | `TEXT` | `NOT NULL` | Fecha de modificación del sistema de archivos (hora local) |
| `LastAccessTime` | `TEXT` | `NOT NULL` | Fecha de último acceso del sistema de archivos (hora local) |
| `RegisteredTime` | `TEXT` | `NOT NULL` | Fecha y hora de registro en la biblioteca (hora local) |
| `LastViewedTime` | `TEXT` | `NULL` | Fecha y hora de última apertura en MediaDeck (hora local). `NULL` si nunca se ha abierto |
| `TakenTime` | `TEXT` | `NULL` | Fecha de captura (EXIF en imágenes, fecha de creación del contenedor en vídeos; hora local). `NULL` si no está disponible |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | Fabricante de la cámara extraído de los metadatos. `NULL` si no está disponible |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | Modelo de la cámara extraído de los metadatos. `NULL` si no está disponible |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | Modelo del objetivo extraído de los metadatos. `NULL` si no está disponible |
| `IsExists` | `INTEGER` | `NOT NULL` | Si el archivo (o carpeta) existe en el disco (`0`: no encontrado, `1`: existe) |
| `IsInvalid` | `INTEGER` | `NOT NULL` | Indicador de archivo no válido (`0` / `1`). No se usa por ahora (siempre `0`) |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | Si la miniatura se generó automáticamente con el método predeterminado (`0`: manual, `1`: automática) |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | Si el archivo está dentro de un grupo de carpetas (`0`: no, `1`: sí). Se usa para ocultarlo en la lista normal |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Si su contenido está solo en la nube y no se ha descargado en este PC (`0`: no, `1`: sí) |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Estado de lectura del archivo. `0`: normal, `1`: error de lectura, `2`: aún sin leer (archivo solo en la nube registrado sin descargar) |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | Mensaje de error cuando falla la lectura o la descarga. `NULL` en caso contrario |
| `AdditionalInfo` | `TEXT` | `NULL` | Columna JSON reservada para futuras ampliaciones. No se usa por ahora |
| `Metadata` | `TEXT` | `NULL` | Metadatos JSON leídos del archivo (`{"Entries":[{"Key":"…","Value":"…"}]}`) |

### `ImageFiles`

Información adicional para archivos de imagen (uno a uno con `MediaItems`). Actualmente no se crean filas (reservada para uso futuro o compatibilidad).

- **Clave principal**: `MediaItemId`
- **Clave externa**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondiente |
| `Orientation` | `INTEGER` | `NULL` | Orientación de la imagen. No se usa por ahora |

### `VideoFiles`

Información adicional para archivos de vídeo (uno a uno con `MediaItems`).

- **Clave principal**: `MediaItemId`
- **Clave externa**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondiente |
| `Duration` | `REAL` | `NULL` | Duración del vídeo en segundos. `NULL` si no está disponible |
| `Rotation` | `INTEGER` | `NULL` | Ángulo de rotación del vídeo en grados. `NULL` si no consta en los metadatos |
| `ThumbnailTime` | `REAL` | `NULL` | Posición de reproducción (segundos) del fotograma usado como miniatura. `NULL` si se usa una imagen personalizada o se registró antes |
| `ResumeTime` | `REAL` | `NULL` | Posición (segundos) en la que se detuvo la reproducción en el reproductor integrado. `NULL` si no se ha reproducido, es corto o casi terminó |

### `PdfFiles`

Información adicional para archivos PDF (uno a uno con `MediaItems`).

- **Clave principal**: `MediaItemId`
- **Clave externa**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondiente |
| `ThumbnailPage` | `INTEGER` | `NULL` | Número de página usado como miniatura (empezando en `1`). `NULL` si se usa una imagen personalizada o se registró antes |

### `ArchiveFiles`

Información adicional para archivos comprimidos (uno a uno con `MediaItems`).

- **Clave principal**: `MediaItemId`
- **Clave externa**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondiente |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | Nombre de entrada de la imagen dentro del archivo comprimido usada como miniatura. `NULL` si se usa una imagen personalizada o se registró antes |

### `FolderGroupFiles`

Información adicional para grupos de carpetas (uno a uno con `MediaItems`).

- **Clave principal**: `MediaItemId`
- **Clave externa**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondiente |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | Ruta relativa (desde la carpeta del grupo) del elemento usado como miniatura. `NULL` si se usa una imagen personalizada o se registró antes |

### `Positions`

Ubicaciones identificadas por latitud y longitud junto con su nombre para mostrar obtenido por geocodificación inversa.

- **Clave principal**: (`Latitude`, `Longitude`)

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | Latitud (grados) |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | Longitud (grados) |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | Nombre para mostrar de la ubicación. `NULL` si aún no se ha consultado o no hubo coincidencias |
| `IsAcquired` | `INTEGER` | `NOT NULL` | Si se han obtenido datos de dirección (`0`: no, `1`: sí) |

### `PositionAddresses`

Jerarquía de direcciones (país, región, ciudad, etc.) de una ubicación. Las ubicaciones no consultadas no tienen filas.

- **Clave principal**: (`Latitude`, `Longitude`, `SequenceNumber`)
- **Clave externa**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE CASCADE`)

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Latitud de la ubicación (`Positions.Latitude`) |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Longitud de la ubicación (`Positions.Longitude`) |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | Orden jerárquico (ascendente desde `0`; `0` es el nivel superior como país y valores mayores son más específicos) |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | Tipo de división administrativa (por ejemplo `country`, `region`, `locality`) |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | Nombre del lugar en ese nivel |

### `Tags`

Definiciones de etiquetas usadas en la biblioteca. Pueden pertenecer a una categoría y tener una etiqueta principal.

- **Clave principal**: `TagId`
- **Claves externas**:
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`) (`ON DELETE SET NULL`)
  - `ParentTagId` → `Tags`(`TagId`) (`ON DELETE SET NULL`)
- **Índices**:
  - `IX_Tags_TagName` (`UNIQUE`): `TagName`
  - `IX_Tags_TagCategoryId`: `TagCategoryId`
  - `IX_Tags_ParentTagId`: `ParentTagId`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID de etiqueta (autoincremental) |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | `TagCategories.TagCategoryId` asignado. `NULL` si no tiene categoría |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | `Tags.TagId` de la etiqueta principal. `NULL` en etiquetas de nivel superior |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Nombre de la etiqueta. Único sin distinguir mayúsculas y minúsculas |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Pronunciación para búsqueda y autocompletado. `NULL` si no se ha configurado |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Descripción de la etiqueta (cadena vacía si no se ha introducido) |

### `TagAliases`

Alias y pronunciaciones asociados a etiquetas.

- **Clave principal**: (`TagId`, `TagAliasId`)
- **Clave externa**: `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | Número de secuencia que distingue alias dentro del mismo `TagId` (empezando en `0`) |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Tags.TagId` correspondiente |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | Nombre del alias |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Pronunciación del alias. `NULL` si no se ha configurado |

### `TagCategories`

Definiciones de categorías para agrupar etiquetas.

- **Clave principal**: `TagCategoryId`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID de categoría de etiqueta (autoincremental) |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | Nombre de la categoría |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Descripción de la categoría (cadena vacía si no se ha introducido) |

### `MediaItemTags`

Tabla intermedia que representa la relación de varios a varios entre elementos multimedia y etiquetas.

- **Clave principal**: (`MediaItemId`, `TagId`)
- **Claves externas**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)
- **Índice**:
  - `IX_MediaItemTags_TagId`: `TagId`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondiente |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Tags.TagId` asignado |

### `Albums`

Definiciones de álbumes normales y álbumes inteligentes.

- **Clave principal**: `AlbumId`
- **Índice**:
  - `IX_Albums_Path` (`UNIQUE`): `Path`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID del álbum (autoincremental) |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Ruta virtual separada por `/` (por ejemplo `Viaje/2024/Hokkaido`). Único sin distinguir mayúsculas y minúsculas |
| `CreatedTime` | `TEXT` | `NOT NULL` | Fecha de creación del álbum (UTC) |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | Última vez que se abrió el álbum (UTC; para álbumes recientes) |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | Condiciones de búsqueda JSON de un álbum inteligente (formato interno). `NULL` en álbumes normales |

### `MediaItemAlbums`

Tabla intermedia que vincula elementos multimedia con álbumes normales. Los álbumes inteligentes no tienen filas aquí.

- **Clave principal**: (`MediaItemId`, `AlbumId`)
- **Claves externas**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `AlbumId` → `Albums`(`AlbumId`) (`ON DELETE CASCADE`)
- **Índice**:
  - `IX_MediaItemAlbums_AlbumId`: `AlbumId`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondiente |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Albums.AlbumId` principal |
| `AddedTime` | `TEXT` | `NOT NULL` | Fecha en que se agregó al álbum (UTC) |

### `MediaItemViewHistories`

Registros del historial de visualización de elementos multimedia. Se agrega una fila cada vez que se abre un elemento.

- **Clave principal**: `MediaItemViewHistoryId`
- **Clave externa**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
- **Índices**:
  - `IX_MediaItemViewHistories_MediaItemId`: `MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`: `ViewedTime`, `MediaItemId`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID del historial de visualización (autoincremental) |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | `MediaItems.MediaItemId` abierto |
| `ViewedTime` | `TEXT` | `NOT NULL` | Fecha y hora en que se abrió (hora local) |
| `ViewSource` | `INTEGER` | `NOT NULL` | Origen. `1`: visor detallado (incluye pantalla completa y presentación), `2`: aplicación externa, `3`: visor web LAN |

### `CustomProperties`

Definiciones de propiedades personalizadas creadas por el usuario.

- **Clave principal**: `CustomPropertyId`
- **Índice**:
  - `IX_CustomProperties_PropertyName` (`UNIQUE`): `PropertyName`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID de propiedad personalizada (autoincremental) |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Nombre de la propiedad. Único sin distinguir mayúsculas y minúsculas |
| `ValueType` | `INTEGER` | `NOT NULL` | Tipo de valor. `0`: Texto, `1`: Número, `2`: Fecha, `3`: Sí/No, `4`: Opción |
| `IsArray` | `INTEGER` | `NOT NULL` | Si se permiten varios valores por archivo (`0`: valor único, `1`: varios valores) |
| `MinValue` | `REAL` | `NULL` | Valor numérico mínimo permitido. `NULL` si no hay límite o no es numérico |
| `MaxValue` | `REAL` | `NULL` | Valor numérico máximo permitido. `NULL` si no hay límite o no es numérico |
| `SortOrder` | `INTEGER` | `NOT NULL` | Orden de visualización (valores menores aparecen arriba) |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Tipos de medios que siempre muestran campo de entrada incluso sin valor (suma de bits: `0`: ninguno, `1`: imagen, `2`: vídeo, `4`: PDF, `8`: archivo comprimido, `16`: grupo de carpetas) |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Tipos de medios donde no se pueden introducir valores (mismas marcas de bits que `InputMediaTypes`; `0` significa disponible para todos) |

### `CustomPropertyChoices`

Opciones para propiedades personalizadas de tipo opción (`ValueType = 4`).

- **Clave principal**: `CustomPropertyChoiceId`
- **Clave externa**: `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
- **Índice**:
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName` (`UNIQUE`): `CustomPropertyId`, `ChoiceName`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID de opción (autoincremental) |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | `CustomProperties.CustomPropertyId` principal |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | Nombre de la opción. Único sin distinguir mayúsculas y minúsculas dentro del mismo `CustomPropertyId` |
| `SortOrder` | `INTEGER` | `NOT NULL` | Orden de visualización de las opciones (valores menores aparecen arriba) |

### `MediaItemCustomProperties`

Valores de propiedades personalizadas introducidos en elementos multimedia. Los archivos sin valor no tienen filas aquí.

- **Clave principal**: (`MediaItemId`, `CustomPropertyId`, `Seq`)
- **Claves externas**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`) (`ON DELETE CASCADE`)
- **Índices**:
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`: `CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`: `CustomPropertyChoiceId`, `MediaItemId`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondiente |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `CustomProperties.CustomPropertyId` correspondiente |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | Secuencia de múltiples valores dentro del mismo archivo y propiedad (puede haber huecos al eliminar opciones) |
| `Value` | `TEXT` | `NULL`, `NOCASE` | Valor para tipos Texto y Fecha (fechas en formato `yyyy-MM-dd`). `NULL` para otros tipos |
| `NumberValue` | `REAL` | `NULL` | Valor para tipos Número y Sí/No (`1` y `0` para Sí/No). `NULL` para otros tipos |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | `CustomPropertyChoices.CustomPropertyChoiceId` seleccionado para tipo Opción. `NULL` para otros tipos |

### `DbVersions`

Guarda la versión del esquema de la base de datos (normalmente una sola fila con `Id = 1`).

- **Clave principal**: `Id`

| Columna | Tipo | Restricciones | Descripción |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID del registro (usa el valor fijo `1`) |
| `Version` | `INTEGER` | `NOT NULL` | Número de versión actual de la base de datos (última: `20`) |

## Columnas guardadas como JSON

| Columna | Contenido |
| --- | --- |
| `MediaItems.Metadata` | Metadatos leídos del archivo, con la forma `{"Entries":[{"Key":"…","Value":"…"}]}`. Todos los valores son cadenas. Se reescribe al volver a leerlos con **Actualizar solo los metadatos** |
| `MediaItems.AdditionalInfo` | No se usa por ahora |
| `Albums.SmartSearchConditionJson` | Condiciones de búsqueda de un álbum inteligente. `NULL` indica un álbum normal. El formato es interno de MediaDeck y puede cambiar entre versiones, así que no lo edite. Los álbumes inteligentes no tienen filas en `MediaItemAlbums`; sus archivos se reúnen con las condiciones de búsqueda |

## Formato de los valores

- Las cadenas se comparan sin distinguir mayúsculas y minúsculas (intercalación `NOCASE`). Lo mismo se aplica a la unicidad de los nombres de etiqueta, las rutas de archivo, las rutas de álbum, los nombres de propiedades personalizadas y los nombres de opción.
- Las fechas y horas son cadenas con la forma `2026-12-21 13:45:00.1234567`.
- Las marcas de tiempo en `MediaItems` y `MediaItemViewHistories.ViewedTime` se guardan en hora local, mientras que `Albums.CreatedTime`, `Albums.LastAccessedTime` y `MediaItemAlbums.AddedTime` se guardan en UTC.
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
