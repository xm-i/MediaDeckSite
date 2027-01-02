---
title: 数据库结构
description: 保存 MediaDeck 媒体库的 SQLite 数据库的表结构与 ER 图，以及用外部工具直接查看或编辑时的注意事项。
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

## 表

| 表 | 内容 |
| --- | --- |
| `MediaItems` | 媒体库中登记的每个文件一行。路径、大小、分辨率、日期时间、评分、收藏、说明、哈希、位置等 |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | 各类型的附加信息（与 `MediaItems` 一对一。用作缩略图的播放位置、页码、内部文件，以及视频停止播放的位置等） |
| `Positions` | 位置（纬度与经度的组合）及其显示名称 |
| `PositionAddresses` | 位置的地址层级（国家、省/市、区县等；未获取的位置没有行） |
| `Tags` | 标签（名称、读音、说明、类别、父标签） |
| `TagAliases` | 标签的别名及其读音 |
| `TagCategories` | 标签的类别 |
| `MediaItemTags` | 哪个文件带有哪个标签 |
| `Albums` | 相册（路径、创建时间、智能相册的搜索条件） |
| `MediaItemAlbums` | 哪个文件在哪个相册中（及添加时间） |
| `MediaItemViewHistories` | 浏览历史（浏览时间 `ViewedTime`、打开方式 `ViewSource`） |
| `CustomProperties` | 自定义属性的定义（名称、值类型、是否允许多个值、数值范围、显示和可用范围的媒体类型等） |
| `CustomPropertyChoices` | 选项类型自定义属性的选项 |
| `MediaItemCustomProperties` | 写入文件的自定义属性值（没有值的文件没有行） |
| `DbVersions` | 数据库版本（只有一行） |

`MediaItems` 的主要列如下。

| 列 | 内容 |
| --- | --- |
| `MediaType` | 类型。0：图片，1：视频，2：PDF，3：压缩文件，4：文件夹组，99：未知 |
| `FilePath` / `DirectoryPath` | 文件的完整路径及其父文件夹。`FilePath` 不区分大小写且唯一 |
| `Rate` / `IsFavorite` / `UsageCount` / `Description` | 评分、收藏（0 / 1）、使用次数、说明 |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | 拍摄时间、创建时间、修改时间、登记时间、最后浏览时间 |
| `Latitude` / `Longitude` | 位置。指向 `Positions` 中的行。没有位置时为 NULL |
| `IsExists` / `IsCloudOnly` | 能否找到文件（0 / 1），以及内容是否仅在云端且尚未下载到本机（0 / 1） |
| `HealthStatus` / `ErrorMessage` | 文件的读取状态（0：正常，1：读取错误，2：尚未读取）及错误内容 |
| `ThumbnailFileName` / `ThumbnailSourceFileName` | 缩略图图像的位置（相对于数据文件夹中 `thumbs` 的路径），以及指定为缩略图的原始图像的位置（相对于数据文件夹中 `thumbnail-sources` 的路径；未指定或未保留时为 NULL） |

`Tags` 中的 `ParentTagId` 是父标签的 `TagId`，顶层标签为 NULL。

`CustomProperties` 中的 `ValueType` 为值类型（0：文本，1：数字，2：日期，3：是/否，4：选项），`InputMediaTypes` 和 `UnavailableMediaTypes` 用位组合（1：图片，2：视频，4：PDF，8：压缩文件，16：文件夹组）保存目标媒体类型。`MediaItemCustomProperties` 中，文本和日期（`yyyy-MM-dd`）保存在 `Value`，数字和是/否（0 / 1）保存在 `NumberValue`，选项保存在 `CustomPropertyChoiceId`。

## 以 JSON 保存的列

| 列 | 内容 |
| --- | --- |
| `MediaItems.Metadata` | 从文件读取的元数据，形式为 `{"Entries":[{"Key":"…","Value":"…"}]}`，值全部为字符串。使用**仅更新元数据**重新读取时会被改写 |
| `MediaItems.AdditionalInfo` | 目前未使用 |
| `Albums.SmartSearchConditionJson` | 智能相册的搜索条件。为 NULL 时是普通相册。格式为 MediaDeck 内部使用，可能随版本变化，请勿编辑。智能相册在 `MediaItemAlbums` 中没有行，文件按搜索条件收集 |

## 值的格式

- 字符串比较不区分大小写（排序规则 `NOCASE`）。标签名、文件路径、相册路径、自定义属性名和选项名的唯一性也按此比较。
- 日期时间是 `2026-12-21 13:45:00.1234567` 形式的字符串。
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
