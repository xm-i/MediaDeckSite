---
title: 数据库结构
description: 保存 MediaDeck 媒体库的 SQLite 数据库的 ER 图与表定义（所有表、所有列、约束、索引），以及用外部工具直接查看或编辑时的注意事项。
---

# 数据库结构

MediaDeck 将已登记的文件、标签、相册、位置信息等媒体库信息保存在一个 SQLite 数据库中。本页面向希望用外部 SQLite 工具直接查看或编辑数据库的高级用户。

::: note
直接编辑数据库不在支持范围内，一切后果需自行承担。一旦数据完整性被破坏，MediaDeck 可能无法启动，或丢失媒体库信息。如果只是查看内容，打开复制出来的文件更安全。
:::

## 数据库的位置

数据库是数据文件夹中的 `pix.db`。数据文件夹可通过设置的**环境** &gt; **数据**中的**打开数据文件夹**打开（更改位置的方法请参阅[设置](/docs/settings)）。

同一文件夹中还有以下文件。

| 文件 | 内容 |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | 临时存放正在写入的更改的文件（WAL 模式）。请始终与 `pix.db` 作为一组对待 |
| `pix.db.bak-v<版本>-<日期时间>` | 数据库备份。除更新前自动创建的备份外，还有末尾带 `-manual`（在维护界面手动创建）或 `-restore`（还原前自动创建）的备份 |

## 编辑之前

如果只需要备份或还原数据库，可直接通过应用内的 **Menu** &gt; **维护**（参阅[工具](/docs/tools)）完成。使用外部工具直接编辑时，请按以下步骤操作。

1. 退出 MediaDeck，并在任务管理器中确认没有残留的 `MediaDeck.exe`。在 MediaDeck 运行时编辑，会与其写入冲突，导致更改丢失或数据库损坏。
2. 将 `pix.db` 复制到其他位置作为备份；如果有 `pix.db-wal` 和 `pix.db-shm`，请一并复制。
3. 不要只删除 `pix.db-wal` 和 `pix.db-shm`，也不要只移动 `pix.db`。`-wal` 中可能还有尚未写回 `pix.db` 的更改。通常在 MediaDeck 退出时会写回并删除这些文件。
4. 在外部工具中打开后，请先执行 `PRAGMA foreign_keys = ON;`。SQLite 默认不启用外键约束及与之联动的删除，因此行为会与 MediaDeck 不同，其他表中会残留行。

## ER 图

::: diagram db-schema
alt: MediaDeck 数据库的 ER 图。以 MediaItems 为中心，连接各类型的附加信息（ImageFiles、VideoFiles、PdfFiles、ArchiveFiles、FolderGroupFiles）、位置信息（Positions、PositionAddresses）、标签（Tags、TagAliases、TagCategories、MediaItemTags）、相册（Albums、MediaItemAlbums）、浏览历史（MediaItemViewHistories）和自定义属性（CustomProperties、CustomPropertyChoices、MediaItemCustomProperties），DbVersions 独立存在。
caption: 数据库版本 {version} 的表与关系。点击图可按原始尺寸打开。PK 为主键，FK 为外键，UK 为唯一列。虚线表示父项可以不存在（可为 NULL）的关系。
:::

ER 图仅显示主要列。所有列、约束和索引请参阅下方的表定义。

## 表一览

| 表 | 主键 | 用途 |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | 媒体库中登记的每个文件的基本信息 |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | 图片文件的附加信息（目前未使用） |
| [`VideoFiles`](#videofiles) | `MediaItemId` | 视频的时长、旋转、缩略图位置和继续播放位置 |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | 用作 PDF 缩略图的页码 |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | 用作压缩文件缩略图的条目名 |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | 用作文件夹组缩略图的项目的相对路径 |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | 纬度/经度组合及逆地理编码的显示名称 |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | 位置的地址层级（国家、省/市、区县等） |
| [`Tags`](#tags) | `TagId` | 标签定义（类别、父标签、名称、读音、说明） |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | 标签别名及其读音 |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | 用于分类标签的类别 |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | 文件与标签的关联（中间表） |
| [`Albums`](#albums) | `AlbumId` | 普通相册和智能相册的定义 |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | 文件与普通相册的归属关系（中间表） |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | 打开文件的浏览历史 |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | 自定义属性定义 |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | 选项类型自定义属性的选项 |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | 写入文件的自定义属性值 |
| [`DbVersions`](#dbversions) | `Id` | 数据库结构版本（仅一行） |

## 表定义

各表定义的标记说明如下：

- 类型：SQLite 存储类（`INTEGER` / `TEXT` / `REAL`）
- 约束：`PK`（主键）、`FK`（外键）、`UK`（单列唯一索引）、`NOT NULL`（不可为 NULL）、`NULL`（可为 NULL）、`AUTOINCREMENT`（自增）、`DEFAULT`（默认值）、`NOCASE`（不区分大小写排序规则）

### `MediaItems`

保存媒体库中登记的每个文件（或文件夹组）基本信息的中心表。

- **主键**：`MediaItemId`
- **外键**：(`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`)（`ON DELETE NO ACTION`）
- **索引**：
  - `IX_MediaItems_FilePath`（`UNIQUE`）：`FilePath`
  - `IX_MediaItems_DirectoryPath`：`DirectoryPath`
  - `IX_MediaItems_FullHash`：`FullHash`
  - `IX_MediaItems_Latitude_Longitude`：`Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`：`PreHash`, `IsExists`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 媒体项目 ID（自增） |
| `MediaType` | `INTEGER` | `NOT NULL` | 媒体类型。`0`：图片，`1`：视频，`2`：PDF，`3`：压缩文件，`4`：文件夹组，`99`：未知 |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | 父文件夹的完整路径 |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 文件（文件夹组为文件夹）的完整路径。不区分大小写且唯一 |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | 缩略图图像的相对路径（相对于数据文件夹中的 `thumbs/<尺寸>/`）。尚未创建时为 `NULL` |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | 最后创建的普通缩略图尺寸（像素）。尚未创建时为 `0` |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | 最后创建的大缩略图尺寸（像素，对应 `thumbs/large/<尺寸>/`）。尚未创建时为 `NULL` |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | 指定为缩略图的原始图像副本的相对路径（相对于数据文件夹中的 `thumbnail-sources`）。未指定或未保留时为 `NULL` |
| `Latitude` | `REAL` | `NULL`, `FK` | 纬度（度）。与 `Longitude` 组合引用 `Positions`。没有位置时为 `NULL` |
| `Longitude` | `REAL` | `NULL`, `FK` | 经度（度）。与 `Latitude` 组合引用 `Positions`。没有位置时为 `NULL` |
| `Altitude` | `REAL` | `NULL` | 海拔（米）。无信息时为 `NULL` |
| `FileSize` | `INTEGER` | `NOT NULL` | 文件大小（字节）。文件夹组为 `0` |
| `Rate` | `INTEGER` | `NOT NULL` | 评分。未评分为 `-1`，已评分为 `1`～`5` |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 是否收藏（`0`：否，`1`：是） |
| `UsageCount` | `INTEGER` | `NOT NULL` | 使用次数（打开文件等的累计次数） |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | 说明文本（未输入时为空字符串） |
| `Width` | `INTEGER` | `NOT NULL` | 分辨率宽度（像素）。无法获取时为 `0` |
| `Height` | `INTEGER` | `NOT NULL` | 分辨率高度（像素）。无法获取时为 `0` |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | 用于重复检测的部分哈希（前 1 MB 的 SHA-256，大写十六进制字符串）。未计算时为 `NULL` |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | 计算 `PreHash` 的日期时间（本地时间）。未计算或等待重算时为 `NULL` |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | 整个文件的 SHA-256 哈希（大写十六进制字符串）。仅在 `PreHash` 重复时计算，否则为 `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | 计算 `FullHash` 的日期时间（本地时间）。未计算时为 `NULL` |
| `CreationTime` | `TEXT` | `NOT NULL` | 文件系统创建时间（本地时间） |
| `ModifiedTime` | `TEXT` | `NOT NULL` | 文件系统修改时间（本地时间） |
| `LastAccessTime` | `TEXT` | `NOT NULL` | 文件系统最后访问时间（本地时间） |
| `RegisteredTime` | `TEXT` | `NOT NULL` | 登记到媒体库的日期时间（本地时间） |
| `LastViewedTime` | `TEXT` | `NULL` | 在 MediaDeck 中最后打开的日期时间（本地时间）。无浏览记录时为 `NULL` |
| `TakenTime` | `TEXT` | `NULL` | 拍摄时间（图片为 EXIF，视频为容器创建时间；本地时间）。无信息时为 `NULL` |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | 从元数据提取的相机厂商。无信息时为 `NULL` |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | 从元数据提取的相机型号。无信息时为 `NULL` |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | 从元数据提取的镜头型号。无信息时为 `NULL` |
| `IsExists` | `INTEGER` | `NOT NULL` | 磁盘上能否找到文件（或文件夹）（`0`：未找到，`1`：存在） |
| `IsInvalid` | `INTEGER` | `NOT NULL` | 无效文件标志（`0` / `1`）。目前未使用（始终为 `0`） |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | 缩略图是否以默认方式自动生成（`0`：手动指定，`1`：自动生成） |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | 是否位于文件夹组内（`0`：否，`1`：是）。用于从普通列表中隐藏 |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 文件内容是否仅在云端且尚未下载到本机（`0`：否，`1`：是） |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 文件的读取状态。`0`：正常，`1`：读取错误，`2`：尚未读取（未下载即登记的仅云端文件） |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | 读取或下载失败时的错误信息。未失败时为 `NULL` |
| `AdditionalInfo` | `TEXT` | `NULL` | 预留用于将来扩展的 JSON 列。目前未使用 |
| `Metadata` | `TEXT` | `NULL` | 从文件读取的元数据 JSON（`{"Entries":[{"Key":"…","Value":"…"}]}` 形式） |

### `ImageFiles`

图片文件的附加信息（与 `MediaItems` 一对一）。目前不创建行（预留供将来或兼容使用）。

- **主键**：`MediaItemId`
- **外键**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `MediaItems.MediaItemId` |
| `Orientation` | `INTEGER` | `NULL` | 图片方向。目前未使用 |

### `VideoFiles`

视频文件的附加信息（与 `MediaItems` 一对一）。

- **主键**：`MediaItemId`
- **外键**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `MediaItems.MediaItemId` |
| `Duration` | `REAL` | `NULL` | 视频时长（秒）。无法获取时为 `NULL` |
| `Rotation` | `INTEGER` | `NULL` | 视频旋转角度（度）。元数据无旋转信息时为 `NULL` |
| `ThumbnailTime` | `REAL` | `NULL` | 用作缩略图的帧的播放位置（秒）。使用外部图片或记录前登记时为 `NULL` |
| `ResumeTime` | `REAL` | `NULL` | 内置播放器停止播放的位置（秒）。未播放、短视频或接近播完时为 `NULL` |

### `PdfFiles`

PDF 文件的附加信息（与 `MediaItems` 一对一）。

- **主键**：`MediaItemId`
- **外键**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `MediaItems.MediaItemId` |
| `ThumbnailPage` | `INTEGER` | `NULL` | 用作缩略图的页码（从 `1` 开始）。使用外部图片或记录前登记时为 `NULL` |

### `ArchiveFiles`

压缩文件的附加信息（与 `MediaItems` 一对一）。

- **主键**：`MediaItemId`
- **外键**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `MediaItems.MediaItemId` |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | 用作缩略图的压缩包内图片条目名。使用外部图片或记录前登记时为 `NULL` |

### `FolderGroupFiles`

文件夹组的附加信息（与 `MediaItems` 一对一）。

- **主键**：`MediaItemId`
- **外键**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `MediaItems.MediaItemId` |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | 用作缩略图的文件夹内项目相对路径（相对于文件夹组目录）。使用外部图片或记录前登记时为 `NULL` |

### `Positions`

按纬度/经度组合保存的位置信息及其逆地理编码显示名称。

- **主键**：(`Latitude`, `Longitude`)

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | 纬度（度） |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | 经度（度） |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | 显示用位置名称。未获取或无匹配时为 `NULL` |
| `IsAcquired` | `INTEGER` | `NOT NULL` | 是否已获取地址信息（`0`：未获取，`1`：已获取） |

### `PositionAddresses`

位置的地址层级列表（国家、省/市、区县等）。未获取的位置没有行。

- **主键**：(`Latitude`, `Longitude`, `SequenceNumber`)
- **外键**：(`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`)（`ON DELETE CASCADE`）

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | 目标位置的纬度（`Positions.Latitude`） |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | 目标位置的经度（`Positions.Longitude`） |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | 层级顺序（从 `0` 开始升序；`0` 为国家等最顶层，数值越大越详细） |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | 行政区划等类型（例如 `country`、`region`、`locality`） |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | 该层级的地名 |

### `Tags`

媒体库中使用的标签定义，可指定类别和父标签。

- **主键**：`TagId`
- **外键**：
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`)（`ON DELETE SET NULL`）
  - `ParentTagId` → `Tags`(`TagId`)（`ON DELETE SET NULL`）
- **索引**：
  - `IX_Tags_TagName`（`UNIQUE`）：`TagName`
  - `IX_Tags_TagCategoryId`：`TagCategoryId`
  - `IX_Tags_ParentTagId`：`ParentTagId`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 标签 ID（自增） |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | 所属的 `TagCategories.TagCategoryId`。未分类时为 `NULL` |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | 父标签的 `Tags.TagId`。顶层标签为 `NULL` |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 标签名称。不区分大小写且唯一 |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | 读音（用于搜索和输入补全）。未设置时为 `NULL` |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | 标签说明（未输入时为空字符串） |

### `TagAliases`

标签关联的别名及其读音。

- **主键**：(`TagId`, `TagAliasId`)
- **外键**：`TagId` → `Tags`(`TagId`)（`ON DELETE CASCADE`）

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | 在同一 `TagId` 内区分各别名的序号（从 `0` 开始） |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `Tags.TagId` |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | 别名 |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | 别名的读音。未设置时为 `NULL` |

### `TagCategories`

用于分类标签的类别定义。

- **主键**：`TagCategoryId`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 标签类别 ID（自增） |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | 类别名称 |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | 类别说明（未输入时为空字符串） |

### `MediaItemTags`

表示媒体项目与标签多对多关系的中间表。

- **主键**：(`MediaItemId`, `TagId`)
- **外键**：
  - `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
  - `TagId` → `Tags`(`TagId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_MediaItemTags_TagId`：`TagId`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `MediaItems.MediaItemId` |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 附加的 `Tags.TagId` |

### `Albums`

普通相册和智能相册的定义。

- **主键**：`AlbumId`
- **索引**：
  - `IX_Albums_Path`（`UNIQUE`）：`Path`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 相册 ID（自增） |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 以 `/` 分隔的虚拟路径（例如 `旅行/2024/北海道`）。不区分大小写且唯一 |
| `CreatedTime` | `TEXT` | `NOT NULL` | 相册创建时间（UTC） |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | 最后打开相册的时间（UTC，用于显示最近使用的相册） |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | 智能相册的搜索条件 JSON（内部格式）。普通相册为 `NULL` |

### `MediaItemAlbums`

表示媒体项目与普通相册归属关系的中间表。智能相册在此表中没有行。

- **主键**：(`MediaItemId`, `AlbumId`)
- **外键**：
  - `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
  - `AlbumId` → `Albums`(`AlbumId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_MediaItemAlbums_AlbumId`：`AlbumId`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `MediaItems.MediaItemId` |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 所属的 `Albums.AlbumId` |
| `AddedTime` | `TEXT` | `NOT NULL` | 添加到相册的时间（UTC） |

### `MediaItemViewHistories`

媒体项目的浏览历史记录。每次打开都会追加一行。

- **主键**：`MediaItemViewHistoryId`
- **外键**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_MediaItemViewHistories_MediaItemId`：`MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`：`ViewedTime`, `MediaItemId`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 浏览历史 ID（自增） |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | 打开的 `MediaItems.MediaItemId` |
| `ViewedTime` | `TEXT` | `NOT NULL` | 打开时间（本地时间） |
| `ViewSource` | `INTEGER` | `NOT NULL` | 打开位置。`1`：详情查看器（含全屏显示和幻灯片播放），`2`：外部应用，`3`：局域网 Web 查看器 |

### `CustomProperties`

用户创建的自定义属性定义。

- **主键**：`CustomPropertyId`
- **索引**：
  - `IX_CustomProperties_PropertyName`（`UNIQUE`）：`PropertyName`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 自定义属性 ID（自增） |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 属性名称。不区分大小写且唯一 |
| `ValueType` | `INTEGER` | `NOT NULL` | 值类型。`0`：文本，`1`：数字，`2`：日期，`3`：是/否，`4`：选项 |
| `IsArray` | `INTEGER` | `NOT NULL` | 每个文件是否允许多个值（`0`：单值，`1`：多值） |
| `MinValue` | `REAL` | `NULL` | 数字类型的最小值。不限制或非数字类型时为 `NULL` |
| `MaxValue` | `REAL` | `NULL` | 数字类型的最大值。不限制或非数字类型时为 `NULL` |
| `SortOrder` | `INTEGER` | `NOT NULL` | 显示顺序（数值越小越靠前） |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 即使没有值也显示输入框的媒体类型（位标志之和：`0`：无，`1`：图片，`2`：视频，`4`：PDF，`8`：压缩文件，`16`：文件夹组） |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 不可输入值的媒体类型（与 `InputMediaTypes` 相同的位标志；`0` 表示所有类型可用） |

### `CustomPropertyChoices`

选项类型（`ValueType = 4`）自定义属性的选项列表。

- **主键**：`CustomPropertyChoiceId`
- **外键**：`CustomPropertyId` → `CustomProperties`(`CustomPropertyId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName`（`UNIQUE`）：`CustomPropertyId`, `ChoiceName`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 选项 ID（自增） |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | 所属的 `CustomProperties.CustomPropertyId` |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | 选项名称。在同一 `CustomPropertyId` 内不区分大小写且唯一 |
| `SortOrder` | `INTEGER` | `NOT NULL` | 选项显示顺序（数值越小越靠前） |

### `MediaItemCustomProperties`

写入媒体项目的自定义属性值。没有值的文件在此表中没有行。

- **主键**：(`MediaItemId`, `CustomPropertyId`, `Seq`)
- **外键**：
  - `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`)（`ON DELETE CASCADE`）
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`：`CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`：`CustomPropertyChoiceId`, `MediaItemId`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `MediaItems.MediaItemId` |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 对应的 `CustomProperties.CustomPropertyId` |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | 同一文件与属性下多个值的序号（删除选项后可能出现空号） |
| `Value` | `TEXT` | `NULL`, `NOCASE` | 文本和日期类型的值（日期格式为 `yyyy-MM-dd`）。其他类型为 `NULL` |
| `NumberValue` | `REAL` | `NULL` | 数字和是/否类型的值（是/否为 `1` 和 `0`）。其他类型为 `NULL` |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | 选项类型所选的 `CustomPropertyChoices.CustomPropertyChoiceId`。其他类型为 `NULL` |

### `DbVersions`

保存数据库结构版本的表（通常只有 `Id = 1` 的一行）。

- **主键**：`Id`

| 列 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 记录 ID（使用固定值 `1`） |
| `Version` | `INTEGER` | `NOT NULL` | 当前数据库版本号（最新为 `20`） |

## 以 JSON 保存的列

| 列 | 内容 |
| --- | --- |
| `MediaItems.Metadata` | 从文件读取的元数据，形式为 `{"Entries":[{"Key":"…","Value":"…"}]}`，值全部为字符串。使用**仅更新元数据**重新读取时会被改写 |
| `MediaItems.AdditionalInfo` | 目前未使用 |
| `Albums.SmartSearchConditionJson` | 智能相册的搜索条件。为 `NULL` 时是普通相册。格式为 MediaDeck 内部使用，可能随版本变化，请勿编辑。智能相册在 `MediaItemAlbums` 中没有行，文件按搜索条件收集 |

## 值的格式

- 字符串比较不区分大小写（排序规则 `NOCASE`）。标签名、文件路径、相册路径、自定义属性名和选项名的唯一性也按此比较。
- 日期时间是 `2026-12-21 13:45:00.1234567` 形式的字符串。
- `MediaItems` 的各日期时间和 `MediaItemViewHistories.ViewedTime` 使用本地时间保存，而 `Albums.CreatedTime`、`Albums.LastAccessedTime` 和 `MediaItemAlbums.AddedTime` 使用 UTC 保存。
- 布尔值为 0 和 1。

## 保持数据一致

- 请尽量在 MediaDeck 中删除文件和标签。在启用外键的状态下删除 `MediaItems` 的行时，与标签、相册、自定义属性和浏览历史的对应关系以及各类型的附加信息行也会一并删除，但 `thumbs` 中的缩略图图像和 `thumbnail-sources` 中的原始图像会保留。
- 请勿更改 `DbVersions` 中的 `Version`。MediaDeck 每次启动时都会读取此值，以决定是否更新数据库结构。
- 编辑完成后，请确认 `PRAGMA integrity_check;` 返回 `ok`，且 `PRAGMA foreign_key_check;` 不返回任何内容。
- 如果 MediaDeck 无法启动，请保持其退出状态，删除数据文件夹中的 `pix.db`、`pix.db-wal` 和 `pix.db-shm`，再放回备份的文件。启动错误的详细信息记录在数据文件夹的 `log` 中。

## MediaDeck 的更新与数据库版本

更新 MediaDeck 后，可能会增加表或列。此时 MediaDeck 会在启动时先创建旧结构的备份（`pix.db.bak-v<版本>-<日期时间>`），然后更新结构。当前版本可通过 `SELECT Version FROM DbVersions;` 查看。为保护数据，由新版 MediaDeck 更新过的数据库无法在旧版 MediaDeck 中打开。

| 版本 | 更改 |
| --- | --- |
| 2 | 为 `MediaItems` 添加按文件夹和哈希查找用的索引 |
| 3 | 为 `MediaItems` 添加大缩略图尺寸（`LargeThumbnailSize`） |
| 4 | 合并重复的标签名，并使 `Tags` 的标签名唯一 |
| 5 | 为 `MediaItems` 添加拍摄信息列（`TakenTime` 等） |
| 6 | 为 `Tags` 添加父标签（`ParentTagId`） |
| 7 | 为 `Albums` 添加智能相册的搜索条件（`SmartSearchConditionJson`） |
| 8 | 为 `MediaItems` 添加文件的读取状态（`HealthStatus`、`ErrorMessage`） |
| 9 | 为 `VideoFiles` 添加缩略图的播放位置（`ThumbnailTime`） |
| 10 | 添加 `PdfFiles` 和 `ArchiveFiles` |
| 11 | 添加 `FolderGroupFiles` |
| 12 | 为 `VideoFiles` 添加停止播放的位置（`ResumeTime`） |
| 13 | 为 `MediaItems` 添加最后浏览时间（`LastViewedTime`），并添加浏览历史表（`MediaItemViewHistories`） |
| 14 | 为 `MediaItems` 添加收藏（`IsFavorite`） |
| 15 | 添加自定义属性表（`CustomProperties`、`CustomPropertyChoices`、`MediaItemCustomProperties`） |
| 16 | 删除 `PositionNameDetails` 和 `Positions` 的 `BoundingBox*` 列，并将 `PositionAddresses` 的主键改为使用 `SequenceNumber` |
| 17 | 为 `CustomProperties` 添加即使没有值也显示输入框的媒体类型（`InputMediaTypes`） |
| 18 | 为 `MediaItems` 添加指定为缩略图的原始图像的相对路径（`ThumbnailSourceFileName`） |
| 19 | 为 `CustomProperties` 添加不可输入值的媒体类型（`UnavailableMediaTypes`） |
| 20 | 为 `MediaItems` 添加仅在云端的状态（`IsCloudOnly`） |

从旧版本更新而来的数据库，与新建的数据库相比，约束和索引的细节定义可能略有不同。准确的定义请用 `SELECT sql FROM sqlite_master;` 查看。
