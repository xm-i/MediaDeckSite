---
title: 資料庫結構
description: 儲存 MediaDeck 媒體庫的 SQLite 資料庫的資料表結構與 ER 圖，以及使用外部工具直接檢視或編輯時的注意事項。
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

## 資料表

| 資料表 | 內容 |
| --- | --- |
| `MediaItems` | 媒體庫中登錄的每個檔案一列。路徑、大小、解析度、日期時間、評等、我的最愛、描述、雜湊、位置等 |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | 各類型的附加資訊（與 `MediaItems` 一對一。用於縮圖的播放位置、頁碼、內部檔案，以及影片停止播放的位置等） |
| `Positions` | 位置（緯度與經度的組合）及其顯示名稱 |
| `PositionAddresses` | 位置的地址階層（國家、縣市、鄉鎮市區等；尚未取得的位置沒有資料列） |
| `Tags` | 標籤（名稱、讀音、描述、類別、上層標籤） |
| `TagAliases` | 標籤的別名及其讀音 |
| `TagCategories` | 標籤的類別 |
| `MediaItemTags` | 哪個檔案加上了哪個標籤 |
| `Albums` | 相簿（路徑、建立時間、智慧相簿的搜尋條件） |
| `MediaItemAlbums` | 哪個檔案在哪個相簿中（及加入時間） |
| `MediaItemViewHistories` | 瀏覽紀錄（瀏覽日期 `ViewedTime`、開啟位置 `ViewSource`） |
| `CustomProperties` | 自訂屬性的定義（名稱、值類型、是否允許多個值、數值範圍、顯示與可用範圍的媒體類型等） |
| `CustomPropertyChoices` | 選項類型自訂屬性的選項 |
| `MediaItemCustomProperties` | 寫入檔案的自訂屬性值（沒有值的檔案沒有資料列） |
| `DbVersions` | 資料庫版本（只有一列） |

`MediaItems` 的主要資料行如下。

| 資料行 | 內容 |
| --- | --- |
| `MediaType` | 類型。0：圖片，1：影片，2：PDF，3：封存檔，4：資料夾群組，99：未知 |
| `FilePath` / `DirectoryPath` | 檔案的完整路徑及其上層資料夾。`FilePath` 不分大小寫且唯一 |
| `Rate` / `IsFavorite` / `UsageCount` / `Description` | 評等、我的最愛（0 / 1）、使用次數、描述 |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | 拍攝日期、建立日期、修改日期、登錄日期、最後瀏覽日期 |
| `Latitude` / `Longitude` | 位置。指向 `Positions` 中的資料列。沒有位置時為 NULL |
| `IsExists` / `IsCloudOnly` | 是否能找到檔案（0 / 1），以及內容是否僅在雲端且尚未下載至這台電腦（0 / 1） |
| `HealthStatus` / `ErrorMessage` | 檔案的讀取狀態（0：正常，1：讀取錯誤，2：尚未讀取）及錯誤內容 |
| `ThumbnailFileName` / `ThumbnailSourceFileName` | 縮圖圖片的位置（相對於資料資料夾中 `thumbs` 的路徑），以及指定為縮圖的原始圖片位置（相對於資料資料夾中 `thumbnail-sources` 的路徑；未指定或未保留時為 NULL） |

`Tags` 中的 `ParentTagId` 是上層標籤的 `TagId`，最上層的標籤為 NULL。

`CustomProperties` 中的 `ValueType` 為值類型（0：文字，1：數字，2：日期，3：是/否，4：選項），`InputMediaTypes` 與 `UnavailableMediaTypes` 以位元組合（1：圖片，2：影片，4：PDF，8：封存檔，16：資料夾群組）儲存目標媒體類型。`MediaItemCustomProperties` 中，文字與日期（`yyyy-MM-dd`）儲存在 `Value`，數字與是/否（0 / 1）儲存在 `NumberValue`，選項儲存在 `CustomPropertyChoiceId`。

## 以 JSON 儲存的資料行

| 資料行 | 內容 |
| --- | --- |
| `MediaItems.Metadata` | 從檔案讀取的中繼資料，形式為 `{"Entries":[{"Key":"…","Value":"…"}]}`，值全部是字串。使用 **僅更新中繼資料** 重新讀取時會被改寫 |
| `MediaItems.AdditionalInfo` | 目前未使用 |
| `Albums.SmartSearchConditionJson` | 智慧相簿的搜尋條件。為 NULL 時是一般相簿。格式為 MediaDeck 內部使用，可能隨版本改變，請勿編輯。智慧相簿在 `MediaItemAlbums` 中沒有資料列，檔案依搜尋條件收集 |

## 值的格式

- 字串比較不分大小寫（定序 `NOCASE`）。標籤名稱、檔案路徑、相簿路徑、自訂屬性名稱與選項名稱的唯一性也依此比較。
- 日期時間是 `2026-12-21 13:45:00.1234567` 形式的字串。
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
