---
title: Структура базы данных
description: ER-диаграмма и определения таблиц (все таблицы, столбцы, ограничения и индексы) базы данных SQLite, в которой MediaDeck хранит библиотеку, и на что обратить внимание при просмотре или редактировании её напрямую другими программами.
---

# Структура базы данных

MediaDeck хранит сведения о библиотеке, такие как зарегистрированные файлы, теги, альбомы и местоположения, в одной базе данных SQLite. Эта страница предназначена для опытных пользователей, которые хотят просматривать или редактировать базу данных напрямую во внешней программе для SQLite.

::: note
Прямое редактирование базы данных не поддерживается и выполняется полностью на ваш страх и риск. Если нарушить её целостность, MediaDeck может перестать запускаться или сведения библиотеки могут быть потеряны. Если нужно только посмотреть содержимое, безопаснее открыть копию файла.
:::

## Где находится база данных

База данных — это файл `pix.db` в папке данных. Папку данных можно открыть кнопкой **Открыть папку данных** в разделе **Среда** &gt; **Данные** в окне **Параметры** (как изменить её расположение, см. [Параметры](/docs/settings)).

В той же папке есть и такие файлы.

| Файл | Содержимое |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | Временные файлы с изменениями, которые сейчас записываются (режим WAL). Всегда обращайтесь с ними как с одним набором вместе с `pix.db` |
| `pix.db.bak-v<версия>-<дата>` | Резервная копия базы данных. Помимо копий, автоматически создаваемых перед изменением структуры при обновлении, встречаются копии с суффиксом `-manual` (созданы вручную в окне «Обслуживание») и `-restore` (автоматически созданы перед восстановлением) |

## Перед редактированием

Если нужно только создать или восстановить резервную копию, это можно сделать прямо в приложении через **Menu** &gt; **Обслуживание** ([Инструменты](/docs/tools)). Для прямого редактирования во внешней программе следуйте шагам ниже.

1. Закройте MediaDeck и проверьте в диспетчере задач, что `MediaDeck.exe` больше не выполняется. Если редактировать базу при запущенном MediaDeck, изменения могут столкнуться с его записью, потеряться или повредить базу данных.
2. Сделайте резервную копию `pix.db`, скопировав его в другое место вместе с `pix.db-wal` и `pix.db-shm`, если они есть.
3. Не удаляйте только `pix.db-wal` и `pix.db-shm` и не перемещайте только `pix.db`. В файле `-wal` могут быть изменения, ещё не записанные в `pix.db`. Обычно при закрытии MediaDeck они записываются, а файлы удаляются.
4. Открыв базу данных во внешней программе, сначала выполните `PRAGMA foreign_keys = ON;`. По умолчанию SQLite не проверяет внешние ключи и не выполняет связанные с ними удаления, поэтому программа будет работать не так, как MediaDeck, и в других таблицах останутся строки.

## ER-диаграмма

::: diagram db-schema
alt: ER-диаграмма базы данных MediaDeck. В центре находится MediaItems, к нему подключены дополнительные сведения по типам (ImageFiles, VideoFiles, PdfFiles, ArchiveFiles, FolderGroupFiles), местоположения (Positions, PositionAddresses), теги (Tags, TagAliases, TagCategories, MediaItemTags), альбомы (Albums, MediaItemAlbums), история просмотра (MediaItemViewHistories) и пользовательские свойства (CustomProperties, CustomPropertyChoices, MediaItemCustomProperties). DbVersions стоит отдельно.
caption: Таблицы и связи базы данных версии {version}. Нажмите на диаграмму, чтобы открыть её в полном размере. PK — первичный ключ, FK — внешний ключ, UK — уникальный столбец. Пунктирные линии — связи, в которых родитель необязателен (может быть NULL).
:::

На ER-диаграмме показаны только основные столбцы. Все столбцы, ограничения и индексы приведены в определениях таблиц ниже.

## Список таблиц

| Таблица | Первичный ключ | Назначение |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | Основные сведения о каждом файле в библиотеке |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | Дополнительные сведения об изображениях (сейчас не используется) |
| [`VideoFiles`](#videofiles) | `MediaItemId` | Длительность, поворот, позиция эскиза и позиция продолжения видео |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | Номер страницы, использованной для эскиза PDF |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | Имя элемента архива, использованного для эскиза |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | Относительный путь элемента, использованного для эскиза группы папок |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | Пары широты/долготы и отображаемые названия по обратному геокодированию |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | Иерархия адресов местоположения (страна, регион, город и т. д.) |
| [`Tags`](#tags) | `TagId` | Определения тегов (категория, родительский тег, название, произношение, описание) |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | Псевдонимы тегов и их произношение |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | Категории для группировки тегов |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | Таблица связи между файлами и тегами |
| [`Albums`](#albums) | `AlbumId` | Определения обычных и смарт-альбомов |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | Таблица связи между файлами и обычными альбомами |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | История открытых файлов |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | Определения пользовательских свойств |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | Варианты для пользовательских свойств типа «Вариант» |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | Значения пользовательских свойств, заданные для файлов |
| [`DbVersions`](#dbversions) | `Id` | Версия схемы базы данных (одна строка) |

## Определения таблиц

Обозначения в определениях таблиц:

- Тип: класс хранения SQLite (`INTEGER` / `TEXT` / `REAL`)
- Ограничения: `PK` (первичный ключ), `FK` (внешний ключ), `UK` (уникальный индекс по одному столбцу), `NOT NULL`, `NULL` (допускает NULL), `AUTOINCREMENT`, `DEFAULT`, `NOCASE` (сравнение без учёта регистра)

### `MediaItems`

Основная таблица с базовыми сведениями о каждом файле (или группе папок), зарегистрированном в библиотеке.

- **Первичный ключ**: `MediaItemId`
- **Внешний ключ**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE NO ACTION`)
- **Индексы**:
  - `IX_MediaItems_FilePath` (`UNIQUE`): `FilePath`
  - `IX_MediaItems_DirectoryPath`: `DirectoryPath`
  - `IX_MediaItems_FullHash`: `FullHash`
  - `IX_MediaItems_Latitude_Longitude`: `Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`: `PreHash`, `IsExists`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Идентификатор медиаэлемента (автоувеличение) |
| `MediaType` | `INTEGER` | `NOT NULL` | Тип медиа. `0`: изображение, `1`: видео, `2`: PDF, `3`: архив, `4`: группа папок, `99`: неизвестно |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | Полный путь к родительской папке |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Полный путь к файлу (или папке для группы папок). Уникален без учёта регистра |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | Относительный путь к изображению эскиза (относительно `thumbs/<размер>/` в папке данных). `NULL`, если не создан |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | Размер последнего созданного обычного эскиза в пикселях (`0`, если не создан) |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | Размер последнего созданного большого эскиза в пикселях (в `thumbs/large/<размер>/`). `NULL`, если не создан |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | Относительный путь к копии исходного изображения, выбранного как эскиз (относительно `thumbnail-sources` в папке данных). `NULL`, если не задано или не сохранено |
| `Latitude` | `REAL` | `NULL`, `FK` | Широта (градусы). В паре с `Longitude` ссылается на `Positions`. `NULL`, если нет координат |
| `Longitude` | `REAL` | `NULL`, `FK` | Долгота (градусы). В паре с `Latitude` ссылается на `Positions`. `NULL`, если нет координат |
| `Altitude` | `REAL` | `NULL` | Высота (метры). `NULL`, если недоступна |
| `FileSize` | `INTEGER` | `NOT NULL` | Размер файла в байтах (`0` для групп папок) |
| `Rate` | `INTEGER` | `NOT NULL` | Оценка. `-1`, если не оценено, `1`–`5`, если оценено |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | В избранном ли (`0`: нет, `1`: да) |
| `UsageCount` | `INTEGER` | `NOT NULL` | Число использований (накопленное количество открытий и т. д.) |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | Текст описания (пустая строка, если не заполнено) |
| `Width` | `INTEGER` | `NOT NULL` | Ширина в пикселях (`0`, если недоступна) |
| `Height` | `INTEGER` | `NOT NULL` | Высота в пикселях (`0`, если недоступна) |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | Частичный хеш для поиска дубликатов (SHA-256 первого 1 МБ в верхнем регистре hex). `NULL`, если не вычислен |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | Дата и время вычисления `PreHash` (местное время). `NULL`, если не вычислен или ожидает пересчёта |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | Хеш SHA-256 всего файла (верхний регистр hex). Вычисляется только при совпадении `PreHash`; иначе `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | Дата и время вычисления `FullHash` (местное время). `NULL`, если не вычислен |
| `CreationTime` | `TEXT` | `NOT NULL` | Дата создания в файловой системе (местное время) |
| `ModifiedTime` | `TEXT` | `NOT NULL` | Дата изменения в файловой системе (местное время) |
| `LastAccessTime` | `TEXT` | `NOT NULL` | Дата последнего доступа в файловой системе (местное время) |
| `RegisteredTime` | `TEXT` | `NOT NULL` | Дата и время регистрации в библиотеке (местное время) |
| `LastViewedTime` | `TEXT` | `NULL` | Дата и время последнего открытия в MediaDeck (местное время). `NULL`, если не открывался |
| `TakenTime` | `TEXT` | `NULL` | Дата съёмки (EXIF для изображений, дата создания контейнера для видео; местное время). `NULL`, если недоступна |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | Производитель камеры из метаданных. `NULL`, если недоступен |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | Модель камеры из метаданных. `NULL`, если недоступна |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | Модель объектива из метаданных. `NULL`, если недоступна |
| `IsExists` | `INTEGER` | `NOT NULL` | Найден ли файл (или папка) на диске (`0`: отсутствует, `1`: существует) |
| `IsInvalid` | `INTEGER` | `NOT NULL` | Флаг недопустимого файла (`0` / `1`). Сейчас не используется (всегда `0`) |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | Создан ли эскиз автоматически способом по умолчанию (`0`: вручную, `1`: автоматически) |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | Находится ли файл внутри группы папок (`0`: нет, `1`: да). Используется для скрытия из обычного списка |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Находится ли содержимое только в облаке без загрузки на этот ПК (`0`: нет, `1`: да) |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Состояние чтения файла. `0`: нормальное, `1`: ошибка чтения, `2`: еще не прочитан (облачный файл, зарегистрированный без загрузки) |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | Сообщение об ошибке при сбое чтения или загрузки. Иначе `NULL` |
| `AdditionalInfo` | `TEXT` | `NULL` | Столбец JSON, зарезервированный для будущего расширения. Сейчас не используется |
| `Metadata` | `TEXT` | `NULL` | Метаданные JSON, прочитанные из файла (`{"Entries":[{"Key":"…","Value":"…"}]}`) |

### `ImageFiles`

Дополнительные сведения для изображений (один к одному с `MediaItems`). Сейчас строки не создаются (для будущего расширения/совместимости).

- **Первичный ключ**: `MediaItemId`
- **Внешний ключ**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевой `MediaItems.MediaItemId` |
| `Orientation` | `INTEGER` | `NULL` | Ориентация изображения. Сейчас не используется |

### `VideoFiles`

Дополнительные сведения для видеофайлов (один к одному с `MediaItems`).

- **Первичный ключ**: `MediaItemId`
- **Внешний ключ**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевой `MediaItems.MediaItemId` |
| `Duration` | `REAL` | `NULL` | Длительность видео в секундах. `NULL`, если недоступна |
| `Rotation` | `INTEGER` | `NULL` | Угол поворота видео в градусах. `NULL`, если отсутствует в метаданных |
| `ThumbnailTime` | `REAL` | `NULL` | Позиция воспроизведения (секунды) кадра для эскиза. `NULL` при своём изображении или более ранней регистрации |
| `ResumeTime` | `REAL` | `NULL` | Позиция (секунды), на которой остановилось воспроизведение во встроенном проигрывателе. `NULL`, если не воспроизводилось, короткое видео или просмотрено почти до конца |

### `PdfFiles`

Дополнительные сведения для файлов PDF (один к одному с `MediaItems`).

- **Первичный ключ**: `MediaItemId`
- **Внешний ключ**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевой `MediaItems.MediaItemId` |
| `ThumbnailPage` | `INTEGER` | `NULL` | Номер страницы для эскиза (начиная с `1`). `NULL` при своём изображении или более ранней регистрации |

### `ArchiveFiles`

Дополнительные сведения для архивов (один к одному с `MediaItems`).

- **Первичный ключ**: `MediaItemId`
- **Внешний ключ**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевой `MediaItems.MediaItemId` |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | Имя элемента изображения внутри архива, использованного для эскиза. `NULL` при своём изображении или более ранней регистрации |

### `FolderGroupFiles`

Дополнительные сведения для групп папок (один к одному с `MediaItems`).

- **Первичный ключ**: `MediaItemId`
- **Внешний ключ**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевой `MediaItems.MediaItemId` |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | Относительный путь (от папки группы) элемента, использованного для эскиза. `NULL` при своём изображении или более ранней регистрации |

### `Positions`

Местоположения по парам широты и долготы и их отображаемое название, полученное обратным геокодированием.

- **Первичный ключ**: (`Latitude`, `Longitude`)

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | Широта (градусы) |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | Долгота (градусы) |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | Отображаемое название места. `NULL`, если ещё не получено или нет совпадений |
| `IsAcquired` | `INTEGER` | `NOT NULL` | Получены ли сведения об адресе (`0`: нет, `1`: да) |

### `PositionAddresses`

Иерархия адресов (страна, регион, город и т. д.) для местоположения. Для местоположений без запроса строк нет.

- **Первичный ключ**: (`Latitude`, `Longitude`, `SequenceNumber`)
- **Внешний ключ**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE CASCADE`)

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Широта места (`Positions.Latitude`) |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Долгота места (`Positions.Longitude`) |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | Порядок иерархии (по возрастанию с `0`; `0` — верхний уровень, например страна, большие значения детальнее) |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | Тип административного деления (например, `country`, `region`, `locality`) |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | Название места на этом уровне |

### `Tags`

Определения тегов, используемых в библиотеке. Теги могут относиться к категории и иметь родительский тег.

- **Первичный ключ**: `TagId`
- **Внешние ключи**:
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`) (`ON DELETE SET NULL`)
  - `ParentTagId` → `Tags`(`TagId`) (`ON DELETE SET NULL`)
- **Индексы**:
  - `IX_Tags_TagName` (`UNIQUE`): `TagName`
  - `IX_Tags_TagCategoryId`: `TagCategoryId`
  - `IX_Tags_ParentTagId`: `ParentTagId`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Идентификатор тега (автоувеличение) |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | Назначенная `TagCategories.TagCategoryId`. `NULL`, если без категории |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | `Tags.TagId` родительского тега. `NULL` для тегов верхнего уровня |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Название тега. Уникально без учёта регистра |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Произношение для поиска и автодополнения. `NULL`, если не задано |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Описание тега (пустая строка, если не заполнено) |

### `TagAliases`

Псевдонимы и их произношение, связанные с тегами.

- **Первичный ключ**: (`TagId`, `TagAliasId`)
- **Внешний ключ**: `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | Порядковый номер для различения псевдонимов внутри одного `TagId` (начиная с `0`) |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевой `Tags.TagId` |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | Псевдоним |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Произношение псевдонима. `NULL`, если не задано |

### `TagCategories`

Определения категорий для группировки тегов.

- **Первичный ключ**: `TagCategoryId`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Идентификатор категории тегов (автоувеличение) |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | Название категории |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Описание категории (пустая строка, если не заполнено) |

### `MediaItemTags`

Промежуточная таблица связи «многие ко многим» между медиаэлементами и тегами.

- **Первичный ключ**: (`MediaItemId`, `TagId`)
- **Внешние ключи**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)
- **Индекс**:
  - `IX_MediaItemTags_TagId`: `TagId`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевой `MediaItems.MediaItemId` |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Назначенный `Tags.TagId` |

### `Albums`

Определения обычных альбомов и смарт-альбомов.

- **Первичный ключ**: `AlbumId`
- **Индекс**:
  - `IX_Albums_Path` (`UNIQUE`): `Path`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Идентификатор альбома (автоувеличение) |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Виртуальный путь через `/` (например, `Путешествие/2024/Хоккайдо`). Уникален без учёта регистра |
| `CreatedTime` | `TEXT` | `NOT NULL` | Дата создания альбома (UTC) |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | Время последнего открытия альбома (UTC; для недавних альбомов) |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | Условия поиска смарт-альбома в формате JSON (внутренний формат). `NULL` для обычных альбомов |

### `MediaItemAlbums`

Промежуточная таблица связи медиаэлементов с обычными альбомами. У смарт-альбомов здесь нет строк.

- **Первичный ключ**: (`MediaItemId`, `AlbumId`)
- **Внешние ключи**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `AlbumId` → `Albums`(`AlbumId`) (`ON DELETE CASCADE`)
- **Индекс**:
  - `IX_MediaItemAlbums_AlbumId`: `AlbumId`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевой `MediaItems.MediaItemId` |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Родительский `Albums.AlbumId` |
| `AddedTime` | `TEXT` | `NOT NULL` | Время добавления элемента в альбом (UTC) |

### `MediaItemViewHistories`

Записи истории просмотра медиаэлементов. При каждом открытии добавляется строка.

- **Первичный ключ**: `MediaItemViewHistoryId`
- **Внешний ключ**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
- **Индексы**:
  - `IX_MediaItemViewHistories_MediaItemId`: `MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`: `ViewedTime`, `MediaItemId`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Идентификатор истории просмотра (автоувеличение) |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | Открытый `MediaItems.MediaItemId` |
| `ViewedTime` | `TEXT` | `NOT NULL` | Время открытия (местное время) |
| `ViewSource` | `INTEGER` | `NOT NULL` | Источник. `1`: подробный просмотр (включая полный экран и слайд-шоу), `2`: внешнее приложение, `3`: веб-просмотрщик в локальной сети |

### `CustomProperties`

Определения пользовательских свойств, создаваемых пользователем.

- **Первичный ключ**: `CustomPropertyId`
- **Индекс**:
  - `IX_CustomProperties_PropertyName` (`UNIQUE`): `PropertyName`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Идентификатор пользовательского свойства (автоувеличение) |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Название свойства. Уникально без учёта регистра |
| `ValueType` | `INTEGER` | `NOT NULL` | Тип значения. `0`: Текст, `1`: Число, `2`: Дата, `3`: Да/Нет, `4`: Вариант |
| `IsArray` | `INTEGER` | `NOT NULL` | Разрешено ли несколько значений для одного файла (`0`: одно значение, `1`: несколько значений) |
| `MinValue` | `REAL` | `NULL` | Минимальное допустимое числовое значение. `NULL`, если без ограничения или не числовой тип |
| `MaxValue` | `REAL` | `NULL` | Максимальное допустимое числовое значение. `NULL`, если без ограничения или не числовой тип |
| `SortOrder` | `INTEGER` | `NOT NULL` | Порядок отображения (меньшие значения выше) |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Типы медиа, для которых поле ввода показывается даже без значения (сумма битовых флагов: `0`: нет, `1`: изображение, `2`: видео, `4`: PDF, `8`: архив, `16`: группа папок) |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Типы медиа, для которых нельзя вводить значения (те же битовые флаги, что и `InputMediaTypes`; `0` означает доступно для всех типов) |

### `CustomPropertyChoices`

Варианты для пользовательских свойств типа «Вариант» (`ValueType = 4`).

- **Первичный ключ**: `CustomPropertyChoiceId`
- **Внешний ключ**: `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
- **Индекс**:
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName` (`UNIQUE`): `CustomPropertyId`, `ChoiceName`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Идентификатор варианта (автоувеличение) |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | Родительское `CustomProperties.CustomPropertyId` |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | Название варианта. Уникально без учёта регистра внутри одного `CustomPropertyId` |
| `SortOrder` | `INTEGER` | `NOT NULL` | Порядок отображения вариантов (меньшие значения выше) |

### `MediaItemCustomProperties`

Значения пользовательских свойств, введённые для медиаэлементов. Для файлов без значений строк здесь нет.

- **Первичный ключ**: (`MediaItemId`, `CustomPropertyId`, `Seq`)
- **Внешние ключи**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`) (`ON DELETE CASCADE`)
- **Индексы**:
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`: `CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`: `CustomPropertyChoiceId`, `MediaItemId`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевой `MediaItems.MediaItemId` |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Целевое `CustomProperties.CustomPropertyId` |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | Порядковый номер нескольких значений для одного файла и свойства (после удаления вариантов могут быть пропуски) |
| `Value` | `TEXT` | `NULL`, `NOCASE` | Значение для типов Текст и Дата (даты в формате `yyyy-MM-dd`). `NULL` для других типов |
| `NumberValue` | `REAL` | `NULL` | Значение для типов Число и Да/Нет (`1` и `0` для Да/Нет). `NULL` для других типов |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | Выбранный `CustomPropertyChoices.CustomPropertyChoiceId` для типа Вариант. `NULL` для других типов |

### `DbVersions`

Хранит версию схемы базы данных (обычно одна строка с `Id = 1`).

- **Первичный ключ**: `Id`

| Столбец | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Идентификатор записи (используется фиксированное значение `1`) |
| `Version` | `INTEGER` | `NOT NULL` | Номер текущей версии базы данных (актуальная: `20`) |

## Столбцы в формате JSON

| Столбец | Содержимое |
| --- | --- |
| `MediaItems.Metadata` | Метаданные, прочитанные из файла, в виде `{"Entries":[{"Key":"…","Value":"…"}]}`. Все значения — строки. Перезаписываются, когда вы перечитываете их кнопкой **Обновить только метаданные** |
| `MediaItems.AdditionalInfo` | Сейчас не используется |
| `Albums.SmartSearchConditionJson` | Условия поиска смарт-альбома. `NULL` означает обычный альбом. Формат внутренний для MediaDeck и может меняться от версии к версии, поэтому не редактируйте его. У смарт-альбомов нет строк в `MediaItemAlbums`: их файлы собираются по условиям поиска |

## Формат значений

- Строки сравниваются без учёта регистра (правило сортировки `NOCASE`). Так же проверяется уникальность названий тегов, путей к файлам, путей альбомов, названий пользовательских свойств и названий вариантов.
- Дата и время хранятся строками вида `2026-12-21 13:45:00.1234567`.
- Временные метки в `MediaItems` и `MediaItemViewHistories.ViewedTime` хранятся в местном времени, а `Albums.CreatedTime`, `Albums.LastAccessedTime` и `MediaItemAlbums.AddedTime` — в UTC.
- Логические значения — 0 и 1.

## Как сохранить целостность данных

- По возможности удаляйте файлы и теги в MediaDeck. Если удалить строку из `MediaItems` при включённых внешних ключах, вместе с ней удалятся её связи с тегами, альбомами, пользовательскими свойствами и историей просмотра и строки сведений по типу, но изображения эскизов в `thumbs` и исходные изображения в `thumbnail-sources` останутся.
- Не изменяйте `Version` в `DbVersions`. MediaDeck читает это значение при каждом запуске, чтобы решить, нужно ли обновить структуру базы данных.
- Закончив редактирование, проверьте, что `PRAGMA integrity_check;` возвращает `ok`, а `PRAGMA foreign_key_check;` ничего не возвращает.
- Если MediaDeck перестал запускаться, не открывайте его, удалите `pix.db`, `pix.db-wal` и `pix.db-shm` из папки данных и верните файлы из резервной копии. Подробности ошибок запуска записываются в `log` в папке данных.

## Обновления MediaDeck и версия базы данных

При обновлении MediaDeck могут добавляться таблицы и столбцы. В этом случае при запуске MediaDeck сначала создаёт резервную копию старой структуры (`pix.db.bak-v<версия>-<дата>`), а затем обновляет структуру. Текущую версию можно узнать командой `SELECT Version FROM DbVersions;`. Чтобы защитить данные, базу данных, обновлённую более новым MediaDeck, нельзя открыть в более старом MediaDeck.

| Версия | Изменение |
| --- | --- |
| 2 | В `MediaItems` добавлены индексы для поиска по папке и хешу |
| 3 | В `MediaItems` добавлен размер большого эскиза (`LargeThumbnailSize`) |
| 4 | Повторяющиеся названия тегов объединены, названия в `Tags` сделаны уникальными |
| 5 | В `MediaItems` добавлены столбцы сведений о съёмке (например, `TakenTime`) |
| 6 | В `Tags` добавлен родительский тег (`ParentTagId`) |
| 7 | В `Albums` добавлены условия поиска смарт-альбомов (`SmartSearchConditionJson`) |
| 8 | В `MediaItems` добавлено состояние чтения файла (`HealthStatus`, `ErrorMessage`) |
| 9 | В `VideoFiles` добавлена позиция воспроизведения для эскиза (`ThumbnailTime`) |
| 10 | Добавлены `PdfFiles` и `ArchiveFiles` |
| 11 | Добавлена `FolderGroupFiles` |
| 12 | В `VideoFiles` добавлено место остановки воспроизведения (`ResumeTime`) |
| 13 | В `MediaItems` добавлена дата последнего просмотра (`LastViewedTime`) и добавлена таблица истории просмотра (`MediaItemViewHistories`) |
| 14 | В `MediaItems` добавлено избранное (`IsFavorite`) |
| 15 | Добавлены таблицы пользовательских свойств (`CustomProperties`, `CustomPropertyChoices`, `MediaItemCustomProperties`) |
| 16 | Удалены `PositionNameDetails` и столбцы `BoundingBox*` из `Positions`, а первичный ключ `PositionAddresses` изменён на схему с `SequenceNumber` |
| 17 | В `CustomProperties` добавлены типы медиа (`InputMediaTypes`), для которых поле ввода отображается даже без значения |
| 18 | В `MediaItems` добавлен относительный путь исходного изображения, выбранного как эскиз (`ThumbnailSourceFileName`) |
| 19 | В `CustomProperties` добавлены типы медиа (`UnavailableMediaTypes`), для которых нельзя вводить значения |
| 20 | В `MediaItems` добавлен признак «Только в облаке» (`IsCloudOnly`) |

База данных, обновлённая со старой версии, может немного отличаться от вновь созданной в деталях ограничений и индексов. Точные определения можно посмотреть командой `SELECT sql FROM sqlite_master;`.
