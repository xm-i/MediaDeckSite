/**
 * `schema.mmd` とデータベースのページが対応している MediaDeck のデータベースバージョン
 * （アプリ本体の `DatabaseMigrationRegistry.LatestVersion`）。
 * アプリにマイグレーションが追加されたら、図（`schema.mmd`）とページを直してからこの値を上げる。
 * `npm run check:db-schema` がアプリ本体の値・テーブル一覧と比べる。
 */
export const DB_SCHEMA_VERSION = 11
