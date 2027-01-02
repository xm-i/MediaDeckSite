---
title: データベースの構造
description: MediaDeck のライブラリを保存している SQLite データベースの ER 図・テーブル定義（全テーブル・全列・制約・インデックス）と、外部のツールで直接見る・編集するときの注意点。
---

# データベースの構造

MediaDeck は、登録したファイル・タグ・アルバム・位置情報などのライブラリの情報を、1 つの SQLite データベースに保存しています。このページは、外部の SQLite ツールでデータベースを直接見たり編集したりしたい上級者向けの資料です。

::: note
データベースの直接編集はサポートの対象外で、すべて自己責任での操作になります。整合性が崩れると MediaDeck が起動しなくなったり、ライブラリの情報を失ったりすることがあります。中身を見るだけなら、コピーしたファイルを開くのが安全です。
:::

## データベースの場所

データベースは、データフォルダの中の `pix.db` です。データフォルダは、設定の **環境** &gt; **データ** の **データフォルダを開く** で開けます（場所を変える方法は [設定](/docs/settings) を参照）。

同じフォルダには、次のファイルもあります。

| ファイル | 内容 |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | 書き込み中の変更を一時的に入れておくファイル（WAL モード）。`pix.db` と 1 組で扱います |
| `pix.db.bak-v<バージョン>-<日時>` | データベースのバックアップ。更新前に自動作成されるもののほか、末尾に `-manual`（メンテナンス画面から手動作成）や `-restore`（復元前に自動作成）が付くものもあります |

## 編集する前に

バックアップの作成と復元だけなら、**Menu** &gt; **メンテナンス**（[ツール](/docs/tools)）からアプリ内で行えます。外部のツールで直接編集する場合は、次の手順に従ってください。

1. MediaDeck を終了し、タスク マネージャーで `MediaDeck.exe` が残っていないことを確かめます。起動したまま編集すると、MediaDeck の書き込みとぶつかって変更が失われたり、データベースが壊れたりします。
2. データフォルダの `pix.db` を、`pix.db-wal` と `pix.db-shm` があればそれも一緒に、別の場所へコピーしてバックアップします。
3. `pix.db-wal` と `pix.db-shm` だけを消したり、`pix.db` だけを移動したりしないでください。`-wal` にはまだ `pix.db` に書き戻されていない変更が入っていることがあります。通常は MediaDeck を終了したときに書き戻されて消えます。
4. 外部のツールで開いたら、最初に `PRAGMA foreign_keys = ON;` を実行します。SQLite の既定では外部キーの制約と連動した削除が働かないため、MediaDeck と同じ動きにならず、ほかのテーブルに行が残ります。

## ER 図

::: diagram db-schema
alt: MediaDeck のデータベースの ER 図。MediaItems を中心に、種類ごとの追加情報（ImageFiles・VideoFiles・PdfFiles・ArchiveFiles・FolderGroupFiles）、位置情報（Positions・PositionAddresses）、タグ（Tags・TagAliases・TagCategories・MediaItemTags）、アルバム（Albums・MediaItemAlbums）、閲覧履歴（MediaItemViewHistories）、カスタムプロパティ（CustomProperties・CustomPropertyChoices・MediaItemCustomProperties）がつながり、DbVersions は独立している。
caption: データベース バージョン {version} のテーブルと関係。図を押すと実寸で開きます。PK は主キー、FK は外部キー、UK は一意の列です。点線は、親がなくてもよい（NULL にできる）関係です。
:::

ER 図にはおもな列だけを載せています。すべての列・制約・インデックスは下のテーブル定義を参照してください。

## テーブル一覧

| テーブル | 主キー | 役割 |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | ライブラリに登録したファイル 1 件ごとの基本情報 |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | 画像ファイル固有の追加情報（現在は未使用） |
| [`VideoFiles`](#videofiles) | `MediaItemId` | 動画ファイルの再生時間・回転・サムネイル位置・続き再生位置 |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | PDF のサムネイルに使ったページ番号 |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | アーカイブのサムネイルに使ったエントリ名 |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | フォルダグループのサムネイルに使ったアイテムの相対パス |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | 緯度・経度の組と逆ジオコーディングの表示名 |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | 位置の住所階層（国・都道府県・市区町村など） |
| [`Tags`](#tags) | `TagId` | タグの定義（カテゴリ・親タグ・名前・読み・説明） |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | タグの別名（エイリアス）と読み仮名 |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | タグを分類するカテゴリ |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | ファイルとタグの対応（中間テーブル） |
| [`Albums`](#albums) | `AlbumId` | 通常アルバムおよびスマートアルバムの定義 |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | ファイルと通常アルバムの所属関係（中間テーブル） |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | ファイルを開いた閲覧履歴 |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | カスタムプロパティの定義 |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | 選択肢型カスタムプロパティの選択肢 |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | ファイルに入力されたカスタムプロパティの値 |
| [`DbVersions`](#dbversions) | `Id` | データベースのスキーマバージョン（1 行のみ） |

## テーブル定義

各テーブル定義の表記は次のとおりです。

- 型: SQLite の記憶クラス（`INTEGER` / `TEXT` / `REAL`）
- 制約: `PK`（主キー）、`FK`（外部キー）、`UK`（単一列の一意インデックスあり）、`NOT NULL`（NULL 不可）、`NULL`（NULL 可）、`AUTOINCREMENT`（自動採番）、`DEFAULT`（既定値）、`NOCASE`（大文字・小文字を区別しない照合順序）

### `MediaItems`

ライブラリに登録したファイル（またはフォルダグループ）1 件ごとの基本情報を保持する中心テーブルです。

- **主キー**: `MediaItemId`
- **外部キー**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`)（`ON DELETE NO ACTION`）
- **インデックス**:
  - `IX_MediaItems_FilePath`（`UNIQUE`）: `FilePath`
  - `IX_MediaItems_DirectoryPath`: `DirectoryPath`
  - `IX_MediaItems_FullHash`: `FullHash`
  - `IX_MediaItems_Latitude_Longitude`: `Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`: `PreHash`, `IsExists`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | メディアアイテム ID（自動採番） |
| `MediaType` | `INTEGER` | `NOT NULL` | メディアの種類。`0`: 画像、`1`: 動画、`2`: PDF、`3`: アーカイブ、`4`: フォルダグループ、`99`: 不明 |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | 親フォルダのフルパス |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | ファイル（フォルダグループの場合はフォルダ）のフルパス。大文字・小文字を区別せずに一意 |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | サムネイル画像の相対パス（データフォルダの `thumbs/<サイズ>/` からの相対パス）。未作成の場合は `NULL` |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | 最後に作成した通常サムネイルのサイズ（ピクセル）。未作成の場合は `0` |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | 最後に作成した大きいサムネイルのサイズ（ピクセル、`thumbs/large/<サイズ>/` に対応）。未作成の場合は `NULL` |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | サムネイルに指定した元画像のコピーの相対パス（データフォルダの `thumbnail-sources` からの相対パス）。別画像を指定していない場合や元画像を残していない場合は `NULL` |
| `Latitude` | `REAL` | `NULL`, `FK` | 緯度（度）。`Longitude` と組で `Positions` を参照。位置情報がなければ `NULL` |
| `Longitude` | `REAL` | `NULL`, `FK` | 経度（度）。`Latitude` と組で `Positions` を参照。位置情報がなければ `NULL` |
| `Altitude` | `REAL` | `NULL` | 高度（メートル）。情報がなければ `NULL` |
| `FileSize` | `INTEGER` | `NOT NULL` | ファイルサイズ（バイト）。フォルダグループの場合は `0` |
| `Rate` | `INTEGER` | `NOT NULL` | 評価。未評価は `-1`、評価済みは `1`〜`5` |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | お気に入りか（`0`: いいえ、`1`: はい） |
| `UsageCount` | `INTEGER` | `NOT NULL` | 使用回数（ファイルを開いた回数などの累計） |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | 説明文（未入力のときは空文字） |
| `Width` | `INTEGER` | `NOT NULL` | 解像度の幅（ピクセル）。取得できない場合は `0` |
| `Height` | `INTEGER` | `NOT NULL` | 解像度の高さ（ピクセル）。取得できない場合は `0` |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | 重複検出用の部分ハッシュ（先頭 1 MB の SHA-256、大文字 16 進文字列）。未計算の場合は `NULL` |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | `PreHash` を計算した日時（ローカル時刻）。未計算・再計算待ちの場合は `NULL` |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | ファイル全体の SHA-256 ハッシュ（大文字 16 進文字列）。`PreHash` が重複するファイルにのみ計算され、重複がなければ `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | `FullHash` を計算した日時（ローカル時刻）。未計算の場合は `NULL` |
| `CreationTime` | `TEXT` | `NOT NULL` | ファイルシステム上の作成日時（ローカル時刻） |
| `ModifiedTime` | `TEXT` | `NOT NULL` | ファイルシステム上の更新日時（ローカル時刻） |
| `LastAccessTime` | `TEXT` | `NOT NULL` | ファイルシステム上の最終アクセス日時（ローカル時刻） |
| `RegisteredTime` | `TEXT` | `NOT NULL` | ライブラリへ登録した日時（ローカル時刻） |
| `LastViewedTime` | `TEXT` | `NULL` | MediaDeck で最後に開いた日時（ローカル時刻）。閲覧記録がなければ `NULL` |
| `TakenTime` | `TEXT` | `NULL` | 撮影日時（画像は EXIF、動画はコンテナの作成日時。ローカル時刻）。情報がなければ `NULL` |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | カメラのメーカー名（メタデータから抽出）。情報がなければ `NULL` |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | カメラの機種名（メタデータから抽出）。情報がなければ `NULL` |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | レンズの機種名（メタデータから抽出）。情報がなければ `NULL` |
| `IsExists` | `INTEGER` | `NOT NULL` | ディスク上にファイル（またはフォルダ）が見つかるか（`0`: 見つからない、`1`: 存在する） |
| `IsInvalid` | `INTEGER` | `NOT NULL` | 不正ファイルフラグ（`0` / `1`）。現在は未使用（常に `0`） |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | サムネイルが既定の方法で自動生成されたか（`0`: 手動指定、`1`: 自動生成） |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | フォルダグループ配下のファイルか（`0`: いいえ、`1`: はい）。通常の一覧から隠す判定に使用 |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 中身がクラウドにしかなく、PC にダウンロードされていないか（`0`: いいえ、`1`: はい） |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | ファイルの読み込み状態。`0`: 正常、`1`: 読み込みエラー、`2`: 未読み込み（クラウドのみのファイルをダウンロードせず登録した状態） |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | 読み込みやダウンロードに失敗したときのエラーメッセージ。失敗していなければ `NULL` |
| `AdditionalInfo` | `TEXT` | `NULL` | 将来の拡張用 JSON 列。現在は未使用 |
| `Metadata` | `TEXT` | `NULL` | ファイルから読み取ったメタデータ JSON（`{"Entries":[{"Key":"…","Value":"…"}]}` 形式） |

### `ImageFiles`

画像ファイル固有の追加情報（`MediaItems` と 1 対 1）です。現在は行を作成していません（将来・互換用）。

- **主キー**: `MediaItemId`
- **外部キー**: `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `MediaItems.MediaItemId` |
| `Orientation` | `INTEGER` | `NULL` | 画像の向き。現在は未使用 |

### `VideoFiles`

動画ファイル固有の追加情報（`MediaItems` と 1 対 1）です。

- **主キー**: `MediaItemId`
- **外部キー**: `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `MediaItems.MediaItemId` |
| `Duration` | `REAL` | `NULL` | 動画の再生時間（秒）。取得できない場合は `NULL` |
| `Rotation` | `INTEGER` | `NULL` | 動画の回転角度（度）。メタデータに回転情報がなければ `NULL` |
| `ThumbnailTime` | `REAL` | `NULL` | サムネイルに使ったフレームの再生位置（秒）。別画像をサムネイルにした場合や記録前の登録では `NULL` |
| `ResumeTime` | `REAL` | `NULL` | 内蔵プレイヤーで再生をやめた位置（秒）。未再生・短い動画・ほぼ最後まで見た動画では `NULL` |

### `PdfFiles`

PDF ファイル固有の追加情報（`MediaItems` と 1 対 1）です。

- **主キー**: `MediaItemId`
- **外部キー**: `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `MediaItems.MediaItemId` |
| `ThumbnailPage` | `INTEGER` | `NULL` | サムネイルに使ったページ番号（`1` 始まり）。別画像をサムネイルにした場合や記録前の登録では `NULL` |

### `ArchiveFiles`

アーカイブファイル固有の追加情報（`MediaItems` と 1 対 1）です。

- **主キー**: `MediaItemId`
- **外部キー**: `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `MediaItems.MediaItemId` |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | サムネイルに使ったアーカイブ内画像のエントリ名。別画像をサムネイルにした場合や記録前の登録では `NULL` |

### `FolderGroupFiles`

フォルダグループ固有の追加情報（`MediaItems` と 1 対 1）です。

- **主キー**: `MediaItemId`
- **外部キー**: `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `MediaItems.MediaItemId` |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | サムネイルに使ったフォルダ内アイテムの相対パス（フォルダグループのフォルダ基準）。別画像をサムネイルにした場合や記録前の登録では `NULL` |

### `Positions`

緯度・経度の組ごとの位置情報と、逆ジオコーディングで得た表示名です。

- **主キー**: (`Latitude`, `Longitude`)

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | 緯度（度） |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | 経度（度） |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | 表示用の場所名。未取得または該当なしの場合は `NULL` |
| `IsAcquired` | `INTEGER` | `NOT NULL` | 住所情報を取得済みか（`0`: 未取得、`1`: 取得済み） |

### `PositionAddresses`

位置に対する住所の階層一覧（国・地域・市区町村など）です。未取得の位置には行がありません。

- **主キー**: (`Latitude`, `Longitude`, `SequenceNumber`)
- **外部キー**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`)（`ON DELETE CASCADE`）

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | 対象位置の緯度（`Positions.Latitude`） |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | 対象位置の経度（`Positions.Longitude`） |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | 階層の順番（`0` 始まりの昇順。`0` が国などの最上位、大きいほど詳細な階層） |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | 行政区分などの種類（例: `country`、`region`、`locality` など） |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | その階層の地名 |

### `Tags`

ライブラリで使うタグの定義です。カテゴリと親タグを持てます。

- **主キー**: `TagId`
- **外部キー**:
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`)（`ON DELETE SET NULL`）
  - `ParentTagId` → `Tags`(`TagId`)（`ON DELETE SET NULL`）
- **インデックス**:
  - `IX_Tags_TagName`（`UNIQUE`）: `TagName`
  - `IX_Tags_TagCategoryId`: `TagCategoryId`
  - `IX_Tags_ParentTagId`: `ParentTagId`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | タグ ID（自動採番） |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | 所属する `TagCategories.TagCategoryId`。未分類の場合は `NULL` |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | 親タグの `Tags.TagId`。最上位のタグは `NULL` |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | タグ名。大文字・小文字を区別せずに一意 |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | 読み仮名（検索・入力補完用）。未設定の場合は `NULL` |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | タグの説明（未入力のときは空文字） |

### `TagAliases`

タグに紐づく別名（エイリアス）と読み仮名です。

- **主キー**: (`TagId`, `TagAliasId`)
- **外部キー**: `TagId` → `Tags`(`TagId`)（`ON DELETE CASCADE`）

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | 同じ `TagId` 内でエイリアスを区別する連番（`0` 始まり） |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `Tags.TagId` |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | 別名（エイリアス） |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | 別名の読み仮名。未設定の場合は `NULL` |

### `TagCategories`

タグを分類するカテゴリの定義です。

- **主キー**: `TagCategoryId`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | タグカテゴリ ID（自動採番） |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | カテゴリ名 |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | カテゴリの説明（未入力のときは空文字） |

### `MediaItemTags`

メディアアイテムとタグの多対多の対応を表す中間テーブルです。

- **主キー**: (`MediaItemId`, `TagId`)
- **外部キー**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
  - `TagId` → `Tags`(`TagId`)（`ON DELETE CASCADE`）
- **インデックス**:
  - `IX_MediaItemTags_TagId`: `TagId`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `MediaItems.MediaItemId` |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 付けられた `Tags.TagId` |

### `Albums`

通常アルバムおよびスマートアルバムの定義です。

- **主キー**: `AlbumId`
- **インデックス**:
  - `IX_Albums_Path`（`UNIQUE`）: `Path`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | アルバム ID（自動採番） |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | `/` 区切りの仮想パス（例: `旅行/2024/北海道`）。大文字・小文字を区別せずに一意 |
| `CreatedTime` | `TEXT` | `NOT NULL` | アルバムの作成日時（UTC） |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | 最後にアルバムを開いた日時（UTC。最近使ったアルバムの表示用） |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | スマートアルバムの検索条件 JSON（内部形式）。通常アルバムでは `NULL` |

### `MediaItemAlbums`

メディアアイテムと通常アルバムの所属関係を表す中間テーブルです。スマートアルバムには行を持ちません。

- **主キー**: (`MediaItemId`, `AlbumId`)
- **外部キー**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
  - `AlbumId` → `Albums`(`AlbumId`)（`ON DELETE CASCADE`）
- **インデックス**:
  - `IX_MediaItemAlbums_AlbumId`: `AlbumId`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `MediaItems.MediaItemId` |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 所属先の `Albums.AlbumId` |
| `AddedTime` | `TEXT` | `NOT NULL` | アルバムへ追加した日時（UTC） |

### `MediaItemViewHistories`

メディアアイテムを開いた閲覧履歴です。開くたびに 1 行追加されます。

- **主キー**: `MediaItemViewHistoryId`
- **外部キー**: `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
- **インデックス**:
  - `IX_MediaItemViewHistories_MediaItemId`: `MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`: `ViewedTime`, `MediaItemId`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 閲覧履歴 ID（自動採番） |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | 開いた対象の `MediaItems.MediaItemId` |
| `ViewedTime` | `TEXT` | `NOT NULL` | 開いた日時（ローカル時刻） |
| `ViewSource` | `INTEGER` | `NOT NULL` | 開いた場所。`1`: 詳細ビューア（全画面表示・スライドショーを含む）、`2`: 外部のアプリ、`3`: LAN 内 Web ビューア |

### `CustomProperties`

利用者が作成するカスタムプロパティの定義です。

- **主キー**: `CustomPropertyId`
- **インデックス**:
  - `IX_CustomProperties_PropertyName`（`UNIQUE`）: `PropertyName`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | カスタムプロパティ ID（自動採番） |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | プロパティ名。大文字・小文字を区別せずに一意 |
| `ValueType` | `INTEGER` | `NOT NULL` | 値の種類。`0`: 文字、`1`: 数値、`2`: 日付、`3`: はい・いいえ、`4`: 選択肢 |
| `IsArray` | `INTEGER` | `NOT NULL` | 1 つのファイルに複数の値を入れられるか（`0`: 単一値、`1`: 複数値） |
| `MinValue` | `REAL` | `NULL` | 数値型の最小値。制限しない場合や数値型以外では `NULL` |
| `MaxValue` | `REAL` | `NULL` | 数値型の最大値。制限しない場合や数値型以外では `NULL` |
| `SortOrder` | `INTEGER` | `NOT NULL` | 表示順（小さい値が上） |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 値がなくても入力欄を表示するメディアの種類（ビットフラグの合計。`0`: なし、`1`: 画像、`2`: 動画、`4`: PDF、`8`: アーカイブ、`16`: フォルダグループ） |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 値を入力できないメディアの種類（`InputMediaTypes` と同じビットフラグ。`0` ですべての種類で利用可能） |

### `CustomPropertyChoices`

選択肢型（`ValueType = 4`）のカスタムプロパティの選択肢一覧です。

- **主キー**: `CustomPropertyChoiceId`
- **外部キー**: `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`)（`ON DELETE CASCADE`）
- **インデックス**:
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName`（`UNIQUE`）: `CustomPropertyId`, `ChoiceName`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 選択肢 ID（自動採番） |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | 親の `CustomProperties.CustomPropertyId` |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | 選択肢の名前。同じ `CustomPropertyId` 内で大文字・小文字を区別せずに一意 |
| `SortOrder` | `INTEGER` | `NOT NULL` | 選択肢の表示順（小さい値が上） |

### `MediaItemCustomProperties`

メディアアイテムに入力されたカスタムプロパティの値です。値のないファイルには行を作りません。

- **主キー**: (`MediaItemId`, `CustomPropertyId`, `Seq`)
- **外部キー**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`)（`ON DELETE CASCADE`）
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`)（`ON DELETE CASCADE`）
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`)（`ON DELETE CASCADE`）
- **インデックス**:
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`: `CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`: `CustomPropertyChoiceId`, `MediaItemId`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `MediaItems.MediaItemId` |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 対象の `CustomProperties.CustomPropertyId` |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | 同じファイル・プロパティ内の複数値の連番（選択肢を削除すると番号が抜けることがある） |
| `Value` | `TEXT` | `NULL`, `NOCASE` | 文字型・日付型の値（日付は `yyyy-MM-dd` 形式）。それ以外の型では `NULL` |
| `NumberValue` | `REAL` | `NULL` | 数値型・はい/いいえ型の値（はい/いいえは `1` と `0`）。それ以外の型では `NULL` |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | 選択肢型で選んだ `CustomPropertyChoices.CustomPropertyChoiceId`。選択肢型以外では `NULL` |

### `DbVersions`

データベースのスキーマバージョンを保持するテーブルです（通常は `Id = 1` の 1 行のみ）。

- **主キー**: `Id`

| 列 | 型 | 制約 | 説明 |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | レコード ID（固定値 `1` を使用） |
| `Version` | `INTEGER` | `NOT NULL` | 現在のデータベースバージョン番号（最新は `20`） |

## JSON で持っている列

| 列 | 内容 |
| --- | --- |
| `MediaItems.Metadata` | ファイルから読み取ったメタデータ。`{"Entries":[{"Key":"…","Value":"…"}]}` の形で、値はすべて文字列です。**メタデータのみ更新** で読み直すと書き換わります |
| `MediaItems.AdditionalInfo` | 今は使っていません |
| `Albums.SmartSearchConditionJson` | スマートアルバムの検索条件。`NULL` なら通常のアルバムです。形式は MediaDeck の内部用で、バージョンによって変わるため編集しないでください。スマートアルバムには `MediaItemAlbums` の行はなく、ファイルは検索条件で集めます |

## 値の形式

- 文字列は大文字と小文字を区別せずに比べます（照合順序 `NOCASE`）。タグ名・ファイルパス・アルバムのパス・カスタムプロパティ名・選択肢名の一意性もこの比べ方です。
- 日時は `2026-12-21 13:45:00.1234567` の形の文字列です。
- `MediaItems` の各日時と `MediaItemViewHistories.ViewedTime` はローカル時刻、`Albums.CreatedTime`・`Albums.LastAccessedTime`・`MediaItemAlbums.AddedTime` は UTC で保存されます。
- 真偽値は 0 と 1 です。

## 整合性を保つために

- ファイルやタグの削除は、できるだけ MediaDeck から行ってください。外部キーを有効にして `MediaItems` の行を消すと、タグ・アルバム・カスタムプロパティ・閲覧履歴との対応や種類ごとの追加情報の行も一緒に消えますが、`thumbs` のサムネイル画像や `thumbnail-sources` の元画像は残ります。
- `DbVersions` の `Version` は変えないでください。MediaDeck は起動のたびにこの値を見て、データベースの構造を更新するかどうかを決めます。
- 編集が終わったら、`PRAGMA integrity_check;` が `ok` を返し、`PRAGMA foreign_key_check;` が何も返さないことを確かめます。
- MediaDeck が起動しなくなったときは、MediaDeck を終了したまま、データフォルダの `pix.db`・`pix.db-wal`・`pix.db-shm` を消して、バックアップしておいたファイルに戻します。起動時のエラーの詳細は、データフォルダの `log` に記録されます。

## MediaDeck の更新とデータベースのバージョン

MediaDeck を更新すると、テーブルや列が増えることがあります。そのときは、起動時に古い構造のバックアップ（`pix.db.bak-v<バージョン>-<日時>`）を作ってから構造を更新します。今のバージョンは `SELECT Version FROM DbVersions;` で確かめられます。新しい MediaDeck で更新したデータベースは、データを守るため古い MediaDeck では開けません。

| バージョン | 変更 |
| --- | --- |
| 2 | `MediaItems` にフォルダとハッシュで探すためのインデックスを追加 |
| 3 | `MediaItems` に大きいサムネイルのサイズ（`LargeThumbnailSize`）を追加 |
| 4 | 重複したタグ名を統合し、`Tags` のタグ名を一意に |
| 5 | `MediaItems` に撮影情報（`TakenTime` など）の列を追加 |
| 6 | `Tags` に親タグ（`ParentTagId`）を追加 |
| 7 | `Albums` にスマートアルバムの検索条件（`SmartSearchConditionJson`）を追加 |
| 8 | `MediaItems` にファイルの読み込み状態（`HealthStatus`・`ErrorMessage`）を追加 |
| 9 | `VideoFiles` にサムネイルの再生位置（`ThumbnailTime`）を追加 |
| 10 | `PdfFiles` と `ArchiveFiles` を追加 |
| 11 | `FolderGroupFiles` を追加 |
| 12 | `VideoFiles` に再生をやめた位置（`ResumeTime`）を追加 |
| 13 | `MediaItems` に最終閲覧日時（`LastViewedTime`）を追加し、閲覧履歴テーブル（`MediaItemViewHistories`）を追加 |
| 14 | `MediaItems` にお気に入り（`IsFavorite`）を追加 |
| 15 | カスタムプロパティのテーブル（`CustomProperties`・`CustomPropertyChoices`・`MediaItemCustomProperties`）を追加 |
| 16 | `PositionNameDetails` と `Positions` の `BoundingBox*` 列を削除し、`PositionAddresses` の主キーを `SequenceNumber` を使う構成に変更 |
| 17 | `CustomProperties` に値がなくても入力欄を表示するメディアの種類（`InputMediaTypes`）を追加 |
| 18 | `MediaItems` にサムネイルに指定した元の画像の相対パス（`ThumbnailSourceFileName`）を追加 |
| 19 | `CustomProperties` に値を入れられないメディアの種類（`UnavailableMediaTypes`）を追加 |
| 20 | `MediaItems` にクラウドのみの状態（`IsCloudOnly`）を追加 |

古いバージョンから更新したデータベースでは、新しく作ったデータベースと比べて、制約やインデックスの細かい定義が少し違うことがあります。正確な定義は `SELECT sql FROM sqlite_master;` で確かめてください。
