---
title: 資料庫結構
description: 儲存 MediaDeck 媒體庫的 SQLite 資料庫的 ER 圖與資料表定義（所有資料表、所有資料行、限制、索引），以及使用外部工具直接檢視或編輯時的注意事項。
---

# 資料庫結構

MediaDeck 將已登錄的檔案、標籤、相簿、位置資訊等媒體庫資訊，儲存在一個 SQLite 資料庫中。本頁是給想用外部 SQLite 工具直接檢視或編輯資料庫的進階使用者參考的資料。

::: note
直接編輯資料庫不在支援範圍內，一切後果須自行承擔。一旦資料完整性遭到破壞，MediaDeck 可能無法啟動，或遺失媒體庫的資訊。如果只是檢視內容，開啟複製出來的檔案較為安全。
:::

## 資料庫的位置

資料庫是資料資料夾中的 `pix.db`。資料資料夾可從設定的 **環境** &gt; **資料** 按一下 [開啟資料儲存位置] 來開啟（變更位置的方法請參閱[設定](/docs/settings)）。

同一資料夾中還有下列檔案。

| 檔案 | 內容 |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | 暫時存放寫入中變更的檔案（WAL 模式）。請一律與 `pix.db` 視為一組 |
| `pix.db.bak-v<版本>-<日期時間>` | 資料庫備份。除了更新前自動建立的備份外，還有末尾加上 `-manual`（於維護畫面手動建立）或 `-restore`（還原前自動建立）的備份 |

## 編輯之前

若只需要備份或還原資料庫，可直接在應用程式內從 **Menu** &gt; **維護**（請參閱[工具](/docs/tools)）操作。使用外部工具直接編輯時，請依照下列步驟進行。

1. 結束 MediaDeck，並在工作管理員中確認沒有殘留的 `MediaDeck.exe`。在 MediaDeck 執行中編輯，會與其寫入衝突，導致變更遺失或資料庫損毀。
2. 將 `pix.db` 複製到其他位置備份；若有 `pix.db-wal` 和 `pix.db-shm`，請一併複製。
3. 請勿只刪除 `pix.db-wal` 和 `pix.db-shm`，也不要只移動 `pix.db`。`-wal` 中可能還有尚未寫回 `pix.db` 的變更。通常在 MediaDeck 結束時會寫回並刪除這些檔案。
4. 在外部工具中開啟後，請先執行 `PRAGMA foreign_keys = ON;`。SQLite 預設不啟用外部索引鍵限制與連動的刪除，因此行為會與 MediaDeck 不同，其他資料表中會殘留資料列。

## ER 圖

::: diagram db-schema
alt: MediaDeck 資料庫的 ER 圖。以 MediaItems 為中心，連接各類型的附加資訊（ImageFiles、VideoFiles、PdfFiles、ArchiveFiles、FolderGroupFiles）、位置資訊（Positions、PositionAddresses）、標籤（Tags、TagAliases、TagCategories、MediaItemTags）、相簿（Albums、MediaItemAlbums）、瀏覽紀錄（MediaItemViewHistories）與自訂屬性（CustomProperties、CustomPropertyChoices、MediaItemCustomProperties），DbVersions 則獨立存在。
caption: 資料庫版本 {version} 的資料表與關聯。按一下圖即可以原始大小開啟。PK 為主索引鍵，FK 為外部索引鍵，UK 為唯一的資料行。虛線表示父項可以不存在（可為 NULL）的關聯。
:::

ER 圖僅顯示主要資料行。所有資料行、限制與索引請參閱下方的資料表定義。

## 資料表一覽

| 資料表 | 主索引鍵 | 用途 |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | 媒體庫中登錄的每個檔案的基本資訊 |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | 圖片檔案的附加資訊（目前未使用） |
| [`VideoFiles`](#videofiles) | `MediaItemId` | 影片的長度、旋轉、縮圖位置與繼續播放位置 |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | 用於 PDF 縮圖的頁碼 |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | 用於封存檔縮圖的項目名稱 |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | 用於資料夾群組縮圖的項目相對路徑 |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | 緯度/經度組合及逆地理編碼的顯示名稱 |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | 位置的地址階層（國家、縣市、鄉鎮市區等） |
| [`Tags`](#tags) | `TagId` | 標籤定義（類別、上層標籤、名稱、讀音、描述） |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | 標籤別名及其讀音 |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | 用於分類標籤的類別 |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | 檔案與標籤的關聯（中繼資料表） |
| [`Albums`](#albums) | `AlbumId` | 一般相簿與智慧相簿的定義 |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | 檔案與一般相簿的所屬關係（中繼資料表） |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | 開啟檔案的瀏覽紀錄 |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | 自訂屬性定義 |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | 選項類型自訂屬性的選項 |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | 寫入檔案的自訂屬性值 |
| [`DbVersions`](#dbversions) | `Id` | 資料庫結構版本（僅一列） |

## 資料表定義

各資料表定義的標記說明如下：

- 類型：SQLite 儲存類別（`INTEGER` / `TEXT` / `REAL`）
- 限制：`PK`（主索引鍵）、`FK`（外部索引鍵）、`UK`（單一資料行唯一索引）、`NOT NULL`（不可為 NULL）、`NULL`（可為 NULL）、`AUTOINCREMENT`（自動遞增）、`DEFAULT`（預設值）、`NOCASE`（不分大小寫定序）

### `MediaItems`

儲存媒體庫中登錄的每個檔案（或資料夾群組）基本資訊的中心資料表。

- **主索引鍵**：`MediaItemId`
- **外部索引鍵**：(`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`)（`ON DELETE NO ACTION`）
- **索引**：
  - `IX_MediaItems_FilePath`（`UNIQUE`）：`FilePath`
  - `IX_MediaItems_DirectoryPath`：`DirectoryPath`
  - `IX_MediaItems_FullHash`：`FullHash`
  - `IX_MediaItems_Latitude_Longitude`：`Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`：`PreHash`, `IsExists`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 媒體項目 ID（自動遞增） |
| `MediaType` | `INTEGER` | `NOT NULL` | 媒體類型。`0`：圖片，`1`：影片，`2`：PDF，`3`：封存檔，`4`：資料夾群組，`99`：未知 |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | 上層資料夾的完整路徑 |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 檔案（資料夾群組為資料夾）的完整路徑。不分大小寫且唯一 |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | 縮圖圖片的相對路徑（相對於資料資料夾中的 `thumbs/<大小>/`）。尚未建立時為 `NULL` |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | 最後建立的一般縮圖大小（像素）。尚未建立時為 `0` |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | 最後建立的大縮圖大小（像素，對應 `thumbs/large/<大小>/`）。尚未建立時為 `NULL` |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | 指定為縮圖的原始圖片複本的相對路徑（相對於資料資料夾中的 `thumbnail-sources`）。未指定或未保留時為 `NULL` |
| `Latitude` | `REAL` | `NULL`, `FK` | 緯度（度）。與 `Longitude` 組合參照 `Positions`。沒有位置時為 `NULL` |
| `Longitude` | `REAL` | `NULL`, `FK` | 經度（度）。與 `Latitude` 組合參照 `Positions`。沒有位置時為 `NULL` |
| `Altitude` | `REAL` | `NULL` | 高度（公尺）。無資訊時為 `NULL` |
| `FileSize` | `INTEGER` | `NOT NULL` | 檔案大小（位元組）。資料夾群組為 `0` |
| `Rate` | `INTEGER` | `NOT NULL` | 評等。未評等為 `-1`，已評等為 `1`～`5` |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 是否為我的最愛（`0`：否，`1`：是） |
| `UsageCount` | `INTEGER` | `NOT NULL` | 使用次數（開啟檔案等的累計次數） |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | 描述文字（未輸入時為空字串） |
| `Width` | `INTEGER` | `NOT NULL` | 解析度寬度（像素）。無法取得時為 `0` |
| `Height` | `INTEGER` | `NOT NULL` | 解析度高度（像素）。無法取得時為 `0` |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | 用於重複偵測的部分雜湊（前 1 MB 的 SHA-256，大寫十六進位字串）。未計算時為 `NULL` |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | 計算 `PreHash` 的日期時間（當地時間）。未計算或等待重算時為 `NULL` |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | 整個檔案的 SHA-256 雜湊（大寫十六進位字串）。僅在 `PreHash` 重複時計算，否則為 `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | 計算 `FullHash` 的日期時間（當地時間）。未計算時為 `NULL` |
| `CreationTime` | `TEXT` | `NOT NULL` | 檔案系統建立日期時間（當地時間） |
| `ModifiedTime` | `TEXT` | `NOT NULL` | 檔案系統修改日期時間（當地時間） |
| `LastAccessTime` | `TEXT` | `NOT NULL` | 檔案系統最後存取日期時間（當地時間） |
| `RegisteredTime` | `TEXT` | `NOT NULL` | 登錄至媒體庫的日期時間（當地時間） |
| `LastViewedTime` | `TEXT` | `NULL` | 在 MediaDeck 中最後開啟的日期時間（當地時間）。無瀏覽紀錄時為 `NULL` |
| `TakenTime` | `TEXT` | `NULL` | 拍攝日期時間（圖片為 EXIF，影片為容器建立時間；當地時間）。無資訊時為 `NULL` |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | 從中繼資料擷取的相機製造商。無資訊時為 `NULL` |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | 從中繼資料擷取的相機型號。無資訊時為 `NULL` |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | 從中繼資料擷取的鏡頭型號。無資訊時為 `NULL` |
| `IsExists` | `INTEGER` | `NOT NULL` | 磁碟上能否找到檔案（或資料夾）（`0`：找不到，`1`：存在） |
| `IsInvalid` | `INTEGER` | `NOT NULL` | 無效檔案旗標（`0` / `1`）。目前未使用（始終為 `0`） |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | 縮圖是否以預設方式自動產生（`0`：手動指定，`1`：自動產生） |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | 是否位於資料夾群組內（`0`：否，`1`：是）。用於從一般清單中隱藏 |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 檔案內容是否僅在雲端且尚未下載至這台電腦（`0`：否，`1`：是） |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 檔案的讀取狀態。`0`：正常，`1`：讀取錯誤，`2`：尚未讀取（未下載即登錄的僅在雲端檔案） |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | 讀取或下載失敗時的錯誤訊息。未失敗時為 `NULL` |
| `AdditionalInfo` | `TEXT` | `NULL` | 預留供將來擴充的 JSON 資料行。目前未使用 |
| `Metadata` | `TEXT` | `NULL` | 從檔案讀取的中繼資料 JSON（`{"Entries":[{"Key":"…","Value":"…"}]}` 形式） |

### `ImageFiles`

圖片檔案的附加資訊（與 `MediaItems` 一對一）。目前不建立資料列（預留供將來或相容使用）。

- **主索引鍵**：`MediaItemId`
- **外部索引鍵**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `MediaItems.MediaItemId` |
| `Orientation` | `INTEGER` | `NULL` | 圖片方向。目前未使用 |

### `VideoFiles`

影片檔案的附加資訊（與 `MediaItems` 一對一）。

- **主索引鍵**：`MediaItemId`
- **外部索引鍵**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `MediaItems.MediaItemId` |
| `Duration` | `REAL` | `NULL` | 影片長度（秒）。無法取得時為 `NULL` |
| `Rotation` | `INTEGER` | `NULL` | 影片旋轉角度（度）。中繼資料無旋轉資訊時為 `NULL` |
| `ThumbnailTime` | `REAL` | `NULL` | 用於縮圖的影格播放位置（秒）。使用外部圖片或記錄前登錄時為 `NULL` |
| `ResumeTime` | `REAL` | `NULL` | 內建播放器停止播放的位置（秒）。未播放、短影片或接近播完時為 `NULL` |

### `PdfFiles`

PDF 檔案的附加資訊（與 `MediaItems` 一對一）。

- **主索引鍵**：`MediaItemId`
- **外部索引鍵**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `MediaItems.MediaItemId` |
| `ThumbnailPage` | `INTEGER` | `NULL` | 用於縮圖的頁碼（從 `1` 開始）。使用外部圖片或記錄前登錄時為 `NULL` |

### `ArchiveFiles`

封存檔的附加資訊（與 `MediaItems` 一對一）。

- **主索引鍵**：`MediaItemId`
- **外部索引鍵**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `MediaItems.MediaItemId` |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | 用於縮圖的封存檔內圖片項目名稱。使用外部圖片或記錄前登錄時為 `NULL` |

### `FolderGroupFiles`

資料夾群組的附加資訊（與 `MediaItems` 一對一）。

- **主索引鍵**：`MediaItemId`
- **外部索引鍵**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `MediaItems.MediaItemId` |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | 用於縮圖的資料夾內項目相對路徑（相對於資料夾群組目錄）。使用外部圖片或記錄前登錄時為 `NULL` |

### `Positions`

依緯度/經度組合儲存的位置資訊及其逆地理編碼顯示名稱。

- **主索引鍵**：(`Latitude`, `Longitude`)

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | 緯度（度） |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | 經度（度） |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | 顯示用位置名稱。尚未取得或無符合結果時為 `NULL` |
| `IsAcquired` | `INTEGER` | `NOT NULL` | 是否已取得地址資訊（`0`：尚未取得，`1`：已取得） |

### `PositionAddresses`

位置的地址階層清單（國家、縣市、鄉鎮市區等）。尚未取得的位置沒有資料列。

- **主索引鍵**：(`Latitude`, `Longitude`, `SequenceNumber`)
- **外部索引鍵**：(`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`)（`ON DELETE CASCADE`）

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | 目標位置的緯度（`Positions.Latitude`） |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | 目標位置的經度（`Positions.Longitude`） |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | 階層順序（從 `0` 開始遞增；`0` 為國家等最上層，數值越大越詳細） |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | 行政區劃等類型（例如 `country`、`region`、`locality`） |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | 該階層的地名 |

### `Tags`

媒體庫中使用的標籤定義，可指定類別與上層標籤。

- **主索引鍵**：`TagId`
- **外部索引鍵**：
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`)（`ON DELETE SET NULL`）
  - `ParentTagId` → `Tags`(`TagId`)（`ON DELETE SET NULL`）
- **索引**：
  - `IX_Tags_TagName`（`UNIQUE`）：`TagName`
  - `IX_Tags_TagCategoryId`：`TagCategoryId`
  - `IX_Tags_ParentTagId`：`ParentTagId`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 標籤 ID（自動遞增） |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | 所屬的 `TagCategories.TagCategoryId`。未分類時為 `NULL` |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | 上層標籤的 `Tags.TagId`。最上層標籤為 `NULL` |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 標籤名稱。不分大小寫且唯一 |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | 讀音（用於搜尋與輸入補完）。未設定時為 `NULL` |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | 標籤描述（未輸入時為空字串） |

### `TagAliases`

標籤關聯的別名及其讀音。

- **主索引鍵**：(`TagId`, `TagAliasId`)
- **外部索引鍵**：`TagId` → `Tags`(`TagId`)（`ON DELETE CASCADE`）

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | 在同一 `TagId` 內區分各別名的序號（從 `0` 開始） |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `Tags.TagId` |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | 別名 |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | 別名的讀音。未設定時為 `NULL` |

### `TagCategories`

用於分類標籤的類別定義。

- **主索引鍵**：`TagCategoryId`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 標籤類別 ID（自動遞增） |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | 類別名稱 |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | 類別描述（未輸入時為空字串） |

### `MediaItemTags`

表示媒體項目與標籤多對多關聯的中繼資料表。

- **主索引鍵**：(`MediaItemId`, `TagId`)
- **外部索引鍵**：
  - `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
  - `TagId` → `Tags`(`TagId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_MediaItemTags_TagId`：`TagId`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `MediaItems.MediaItemId` |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 附加的 `Tags.TagId` |

### `Albums`

一般相簿與智慧相簿的定義。

- **主索引鍵**：`AlbumId`
- **索引**：
  - `IX_Albums_Path`（`UNIQUE`）：`Path`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 相簿 ID（自動遞增） |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 以 `/` 分隔的虛擬路徑（例如 `旅遊/2024/北海道`）。不分大小寫且唯一 |
| `CreatedTime` | `TEXT` | `NOT NULL` | 相簿建立時間（UTC） |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | 最後開啟相簿的時間（UTC，用於顯示最近使用的相簿） |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | 智慧相簿的搜尋條件 JSON（內部格式）。一般相簿為 `NULL` |

### `MediaItemAlbums`

表示媒體項目與一般相簿所屬關係的中繼資料表。智慧相簿在此資料表中沒有資料列。

- **主索引鍵**：(`MediaItemId`, `AlbumId`)
- **外部索引鍵**：
  - `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
  - `AlbumId` → `Albums`(`AlbumId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_MediaItemAlbums_AlbumId`：`AlbumId`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `MediaItems.MediaItemId` |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 所屬的 `Albums.AlbumId` |
| `AddedTime` | `TEXT` | `NOT NULL` | 加入相簿的時間（UTC） |

### `MediaItemViewHistories`

媒體項目的瀏覽紀錄。每次開啟都會新增一列。

- **主索引鍵**：`MediaItemViewHistoryId`
- **外部索引鍵**：`MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_MediaItemViewHistories_MediaItemId`：`MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`：`ViewedTime`, `MediaItemId`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 瀏覽紀錄 ID（自動遞增） |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | 開啟的 `MediaItems.MediaItemId` |
| `ViewedTime` | `TEXT` | `NOT NULL` | 開啟時間（當地時間） |
| `ViewSource` | `INTEGER` | `NOT NULL` | 開啟位置。`1`：詳細資料檢視器（含全螢幕顯示與投影片播放），`2`：外部應用程式，`3`：區域網路 Web 檢視器 |

### `CustomProperties`

使用者建立的自訂屬性定義。

- **主索引鍵**：`CustomPropertyId`
- **索引**：
  - `IX_CustomProperties_PropertyName`（`UNIQUE`）：`PropertyName`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 自訂屬性 ID（自動遞增） |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 屬性名稱。不分大小寫且唯一 |
| `ValueType` | `INTEGER` | `NOT NULL` | 值類型。`0`：文字，`1`：數字，`2`：日期，`3`：是/否，`4`：選項 |
| `IsArray` | `INTEGER` | `NOT NULL` | 每個檔案是否允許多個值（`0`：單一值，`1`：多個值） |
| `MinValue` | `REAL` | `NULL` | 數字類型的最小值。不限制或非數字類型時為 `NULL` |
| `MaxValue` | `REAL` | `NULL` | 數字類型的最大值。不限制或非數字類型時為 `NULL` |
| `SortOrder` | `INTEGER` | `NOT NULL` | 顯示順序（數值越小越靠前） |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 即使沒有值也會顯示輸入欄位的媒體類型（位元旗標總和：`0`：無，`1`：圖片，`2`：影片，`4`：PDF，`8`：封存檔，`16`：資料夾群組） |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 無法輸入值的媒體類型（與 `InputMediaTypes` 相同的位元旗標；`0` 表示所有類型皆可用） |

### `CustomPropertyChoices`

選項類型（`ValueType = 4`）自訂屬性的選項清單。

- **主索引鍵**：`CustomPropertyChoiceId`
- **外部索引鍵**：`CustomPropertyId` → `CustomProperties`(`CustomPropertyId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName`（`UNIQUE`）：`CustomPropertyId`, `ChoiceName`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 選項 ID（自動遞增） |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | 所屬的 `CustomProperties.CustomPropertyId` |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | 選項名稱。在同一 `CustomPropertyId` 內不分大小寫且唯一 |
| `SortOrder` | `INTEGER` | `NOT NULL` | 選項顯示順序（數值越小越靠前） |

### `MediaItemCustomProperties`

寫入媒體項目的自訂屬性值。沒有值的檔案在此資料表中沒有資料列。

- **主索引鍵**：(`MediaItemId`, `CustomPropertyId`, `Seq`)
- **外部索引鍵**：
  - `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`)（`ON DELETE CASCADE`）
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`)（`ON DELETE CASCADE`）
- **索引**：
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`：`CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`：`CustomPropertyChoiceId`, `MediaItemId`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `MediaItems.MediaItemId` |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 對應的 `CustomProperties.CustomPropertyId` |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | 同一檔案與屬性下多個值的序號（刪除選項後可能出現跳號） |
| `Value` | `TEXT` | `NULL`, `NOCASE` | 文字與日期類型的值（日期格式為 `yyyy-MM-dd`）。其他類型為 `NULL` |
| `NumberValue` | `REAL` | `NULL` | 數字與是/否類型的值（是/否為 `1` 和 `0`）。其他類型為 `NULL` |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | 選項類型所選的 `CustomPropertyChoices.CustomPropertyChoiceId`。其他類型為 `NULL` |

### `DbVersions`

儲存資料庫結構版本的資料表（通常只有 `Id = 1` 的一列）。

- **主索引鍵**：`Id`

| 資料行 | 類型 | 限制 | 說明 |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 資料列 ID（使用固定值 `1`） |
| `Version` | `INTEGER` | `NOT NULL` | 目前的資料庫版本號（最新為 `20`） |

## 以 JSON 儲存的資料行

| 資料行 | 內容 |
| --- | --- |
| `MediaItems.Metadata` | 從檔案讀取的中繼資料，形式為 `{"Entries":[{"Key":"…","Value":"…"}]}`，值全部是字串。使用 **僅更新中繼資料** 重新讀取時會被改寫 |
| `MediaItems.AdditionalInfo` | 目前未使用 |
| `Albums.SmartSearchConditionJson` | 智慧相簿的搜尋條件。為 `NULL` 時是一般相簿。格式為 MediaDeck 內部使用，可能隨版本改變，請勿編輯。智慧相簿在 `MediaItemAlbums` 中沒有資料列，檔案依搜尋條件收集 |

## 值的格式

- 字串比較不分大小寫（定序 `NOCASE`）。標籤名稱、檔案路徑、相簿路徑、自訂屬性名稱與選項名稱的唯一性也依此比較。
- 日期時間是 `2026-12-21 13:45:00.1234567` 形式的字串。
- `MediaItems` 的各日期時間與 `MediaItemViewHistories.ViewedTime` 以當地時間儲存，而 `Albums.CreatedTime`、`Albums.LastAccessedTime` 與 `MediaItemAlbums.AddedTime` 以 UTC 儲存。
- 布林值為 0 和 1。

## 保持資料一致

- 請盡量在 MediaDeck 中刪除檔案與標籤。在啟用外部索引鍵的狀態下刪除 `MediaItems` 的資料列時，與標籤、相簿、自訂屬性與瀏覽紀錄的對應以及各類型的附加資訊也會一併刪除，但 `thumbs` 中的縮圖圖片與 `thumbnail-sources` 中的原始圖片會保留。
- 請勿變更 `DbVersions` 中的 `Version`。MediaDeck 每次啟動時都會讀取此值，以決定是否更新資料庫結構。
- 編輯完成後，請確認 `PRAGMA integrity_check;` 傳回 `ok`，且 `PRAGMA foreign_key_check;` 不傳回任何內容。
- 如果 MediaDeck 無法啟動，請保持結束狀態，刪除資料資料夾中的 `pix.db`、`pix.db-wal` 和 `pix.db-shm`，再放回備份的檔案。啟動錯誤的詳細資訊會記錄在資料資料夾的 `log` 中。

## MediaDeck 的更新與資料庫版本

更新 MediaDeck 後，可能會增加資料表或資料行。此時 MediaDeck 會在啟動時先建立舊結構的備份（`pix.db.bak-v<版本>-<日期時間>`），再更新結構。目前的版本可用 `SELECT Version FROM DbVersions;` 確認。為了保護資料，由新版 MediaDeck 更新過的資料庫無法在舊版 MediaDeck 中開啟。

| 版本 | 變更 |
| --- | --- |
| 2 | 為 `MediaItems` 新增依資料夾與雜湊尋找用的索引 |
| 3 | 為 `MediaItems` 新增大縮圖的大小（`LargeThumbnailSize`） |
| 4 | 合併重複的標籤名稱，並使 `Tags` 的標籤名稱唯一 |
| 5 | 為 `MediaItems` 新增拍攝資訊的資料行（`TakenTime` 等） |
| 6 | 為 `Tags` 新增上層標籤（`ParentTagId`） |
| 7 | 為 `Albums` 新增智慧相簿的搜尋條件（`SmartSearchConditionJson`） |
| 8 | 為 `MediaItems` 新增檔案的讀取狀態（`HealthStatus`、`ErrorMessage`） |
| 9 | 為 `VideoFiles` 新增縮圖的播放位置（`ThumbnailTime`） |
| 10 | 新增 `PdfFiles` 與 `ArchiveFiles` |
| 11 | 新增 `FolderGroupFiles` |
| 12 | 為 `VideoFiles` 新增停止播放的位置（`ResumeTime`） |
| 13 | 為 `MediaItems` 新增最後瀏覽日期（`LastViewedTime`），並新增瀏覽紀錄資料表（`MediaItemViewHistories`） |
| 14 | 為 `MediaItems` 新增我的最愛（`IsFavorite`） |
| 15 | 新增自訂屬性資料表（`CustomProperties`、`CustomPropertyChoices`、`MediaItemCustomProperties`） |
| 16 | 刪除 `PositionNameDetails` 與 `Positions` 的 `BoundingBox*` 資料行，並將 `PositionAddresses` 的主索引鍵改為使用 `SequenceNumber` |
| 17 | 為 `CustomProperties` 新增即使沒有值也會顯示輸入欄位的媒體類型（`InputMediaTypes`） |
| 18 | 為 `MediaItems` 新增指定為縮圖的原始圖片相對路徑（`ThumbnailSourceFileName`） |
| 19 | 為 `CustomProperties` 新增無法輸入值的媒體類型（`UnavailableMediaTypes`） |
| 20 | 為 `MediaItems` 新增僅在雲端狀態（`IsCloudOnly`） |

從舊版本更新而來的資料庫，與新建立的資料庫相比，限制與索引的細節定義可能略有不同。準確的定義請用 `SELECT sql FROM sqlite_master;` 確認。
