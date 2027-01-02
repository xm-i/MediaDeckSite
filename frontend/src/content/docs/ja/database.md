---
title: データベースの構造
description: MediaDeck のライブラリを保存している SQLite データベースのテーブル構成・ER 図と、外部のツールで直接見る・編集するときの注意点。
---

# データベースの構造

MediaDeck は、登録したファイル・タグ・アルバム・位置情報などのライブラリの情報を、1 つの SQLite データベースに保存しています。このページは、外部の SQLite ツールでデータベースを直接見たり編集したりしたい上級者向けの資料です。

::: note
データベースの直接編集はサポートの対象外で、すべて自己責任での操作になります。整合性が崩れると MediaDeck が起動しなくなったり、ライブラリの情報を失ったりすることがあります。中身を見るだけなら、コピーしたファイルを開くのが安全です。
:::

## データベースの場所

データベースは、データフォルダの中の `pix.db` です。データフォルダは、設定の **環境** &gt; **データ** の **データフォルダを開く** で開けます（場所を変える方法は [設定](/docs/settings) を参照）。

同じフォルダには、次のファイルもあります。

| ファイル                           | 内容                                                                                               |
| ---------------------------------- | -------------------------------------------------------------------------------------------------- |
| `pix.db-wal` / `pix.db-shm`        | 書き込み中の変更を一時的に入れておくファイル（WAL モード）。`pix.db` と 1 組で扱います             |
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

## テーブル

| テーブル                                                                     | 内容                                                                                                    |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `MediaItems`                                                                 | ライブラリに登録したファイル 1 件ごとの行。パス・サイズ・解像度・日時・評価・お気に入り・説明・ハッシュ・位置など |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | 種類ごとの追加情報（`MediaItems` と 1 対 1。サムネイルに使う再生位置・ページ・中のファイル、動画の再生をやめた位置など） |
| `Positions`                                                                  | 位置（緯度と経度の組）と表示名                                                                          |
| `PositionAddresses`                                                          | 位置の住所の階層（国・都道府県・市区町村など。取得していない位置では行がありません）                      |
| `Tags`                                                                       | タグ（名前・読み・説明・カテゴリ・親タグ）                                                              |
| `TagAliases`                                                                 | タグのエイリアスと読み                                                                                  |
| `TagCategories`                                                              | タグのカテゴリ                                                                                          |
| `MediaItemTags`                                                              | どのファイルにどのタグが付いているか                                                                    |
| `Albums`                                                                     | アルバム（パス・作成日時・スマートアルバムの検索条件）                                                  |
| `MediaItemAlbums`                                                            | どのファイルがどのアルバムに入っているか（追加日時）                                                    |
| `MediaItemViewHistories`                                                     | 閲覧履歴（閲覧日時 `ViewedTime`・開いた場所 `ViewSource`）                                              |
| `CustomProperties`                                                           | カスタムプロパティの定義（名前・値の種類・複数入力の可否・数値の範囲・表示や利用可否の対象メディア種類など） |
| `CustomPropertyChoices`                                                      | 選択肢型のカスタムプロパティの選択肢                                                                    |
| `MediaItemCustomProperties`                                                  | ファイルに入れたカスタムプロパティの値（値のないファイルには行がありません）                            |
| `DbVersions`                                                                 | データベースのバージョン（1 行だけ）                                                                    |

`MediaItems` のおもな列は次のとおりです。

| 列                                                                    | 内容                                                                                          |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `MediaType`                                                           | 種類。0: 画像、1: 動画、2: PDF、3: アーカイブ、4: フォルダグループ、99: 不明                  |
| `FilePath` / `DirectoryPath`                                          | ファイルのフルパスと親フォルダ。`FilePath` は大文字と小文字を区別せずに一意です               |
| `Rate` / `IsFavorite` / `UsageCount` / `Description`                  | 評価・お気に入り（0 / 1）・使用回数・説明                                                     |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | 撮影日時・作成日時・更新日時・登録日時・最終閲覧日時                                            |
| `Latitude` / `Longitude`                                              | 位置。`Positions` の行を指します。位置がなければ NULL                                         |
| `IsExists` / `IsCloudOnly`                                            | ファイルが見つかるか（0 / 1）と、中身がクラウドにしかなく PC にダウンロードされていないか（0 / 1） |
| `HealthStatus` / `ErrorMessage`                                       | ファイルの読み込み状態（0: 正常、1: 読み込みエラー、2: 未読み込み）とエラーの内容             |
| `ThumbnailFileName` / `ThumbnailSourceFileName`                       | サムネイル画像の場所（データフォルダの `thumbs` からの相対パス）と、サムネイルに指定した元の画像の場所（データフォルダの `thumbnail-sources` からの相対パス。指定していない場合や残していない場合は NULL） |

`Tags` の `ParentTagId` は親タグの `TagId` で、いちばん上のタグでは NULL です。

`CustomProperties` の `ValueType` は値の種類（0: 文字、1: 数値、2: 日付、3: はい・いいえ、4: 選択肢）で、`InputMediaTypes` と `UnavailableMediaTypes` は対象のメディアの種類をビットの組み合わせ（1: 画像、2: 動画、4: PDF、8: アーカイブ、16: フォルダグループ）で持ちます。`MediaItemCustomProperties` では文字と日付（`yyyy-MM-dd`）を `Value`、数値とはい・いいえ（0 / 1）を `NumberValue`、選択肢を `CustomPropertyChoiceId` に入れます。

## JSON で持っている列

| 列                                 | 内容                                                                                                                                                                                                  |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MediaItems.Metadata`              | ファイルから読み取ったメタデータ。`{"Entries":[{"Key":"…","Value":"…"}]}` の形で、値はすべて文字列です。**メタデータのみ更新** で読み直すと書き換わります                                              |
| `MediaItems.AdditionalInfo`        | 今は使っていません                                                                                                                                                                                    |
| `Albums.SmartSearchConditionJson`  | スマートアルバムの検索条件。NULL なら通常のアルバムです。形式は MediaDeck の内部用で、バージョンによって変わるため編集しないでください。スマートアルバムには `MediaItemAlbums` の行はなく、ファイルは検索条件で集めます |

## 値の形式

- 文字列は大文字と小文字を区別せずに比べます（照合順序 `NOCASE`）。タグ名・ファイルパス・アルバムのパス・カスタムプロパティ名・選択肢名の一意性もこの比べ方です。
- 日時は `2026-12-21 13:45:00.1234567` の形の文字列です。
- 真偽値は 0 と 1 です。

## 整合性を保つために

- ファイルやタグの削除は、できるだけ MediaDeck から行ってください。外部キーを有効にして `MediaItems` の行を消すと、タグ・アルバム・カスタムプロパティ・閲覧履歴との対応や種類ごとの追加情報の行も一緒に消えますが、`thumbs` のサムネイル画像や `thumbnail-sources` の元画像は残ります。
- `DbVersions` の `Version` は変えないでください。MediaDeck は起動のたびにこの値を見て、データベースの構造を更新するかどうかを決めます。
- 編集が終わったら、`PRAGMA integrity_check;` が `ok` を返し、`PRAGMA foreign_key_check;` が何も返さないことを確かめます。
- MediaDeck が起動しなくなったときは、MediaDeck を終了したまま、データフォルダの `pix.db`・`pix.db-wal`・`pix.db-shm` を消して、バックアップしておいたファイルに戻します。起動時のエラーの詳細は、データフォルダの `log` に記録されます。

## MediaDeck の更新とデータベースのバージョン

MediaDeck を更新すると、テーブルや列が増えることがあります。そのときは、起動時に古い構造のバックアップ（`pix.db.bak-v<バージョン>-<日時>`）を作ってから構造を更新します。今のバージョンは `SELECT Version FROM DbVersions;` で確かめられます。新しい MediaDeck で更新したデータベースは、データを守るため古い MediaDeck では開けません。

| バージョン | 変更                                                                                    |
| ---------- | --------------------------------------------------------------------------------------- |
| 2          | `MediaItems` にフォルダとハッシュで探すためのインデックスを追加                         |
| 3          | `MediaItems` に大きいサムネイルのサイズ（`LargeThumbnailSize`）を追加                   |
| 4          | 重複したタグ名を統合し、`Tags` のタグ名を一意に                                         |
| 5          | `MediaItems` に撮影情報（`TakenTime` など）の列を追加                                   |
| 6          | `Tags` に親タグ（`ParentTagId`）を追加                                                  |
| 7          | `Albums` にスマートアルバムの検索条件（`SmartSearchConditionJson`）を追加               |
| 8          | `MediaItems` にファイルの読み込み状態（`HealthStatus`・`ErrorMessage`）を追加           |
| 9          | `VideoFiles` にサムネイルの再生位置（`ThumbnailTime`）を追加                            |
| 10         | `PdfFiles` と `ArchiveFiles` を追加                                                     |
| 11         | `FolderGroupFiles` を追加                                                               |
| 12         | `VideoFiles` に再生をやめた位置（`ResumeTime`）を追加                                   |
| 13         | `MediaItems` に最終閲覧日時（`LastViewedTime`）を追加し、閲覧履歴テーブル（`MediaItemViewHistories`）を追加 |
| 14         | `MediaItems` にお気に入り（`IsFavorite`）を追加                                         |
| 15         | カスタムプロパティのテーブル（`CustomProperties`・`CustomPropertyChoices`・`MediaItemCustomProperties`）を追加 |
| 16         | `PositionNameDetails` と `Positions` の `BoundingBox*` 列を削除し、`PositionAddresses` の主キーを `SequenceNumber` を使う構成に変更 |
| 17         | `CustomProperties` に値がなくても入力欄を表示するメディアの種類（`InputMediaTypes`）を追加 |
| 18         | `MediaItems` にサムネイルに指定した元の画像の相対パス（`ThumbnailSourceFileName`）を追加 |
| 19         | `CustomProperties` に値を入れられないメディアの種類（`UnavailableMediaTypes`）を追加    |
| 20         | `MediaItems` にクラウドのみの状態（`IsCloudOnly`）を追加                                |

古いバージョンから更新したデータベースでは、新しく作ったデータベースと比べて、制約やインデックスの細かい定義が少し違うことがあります。正確な定義は `SELECT sql FROM sqlite_master;` で確かめてください。
