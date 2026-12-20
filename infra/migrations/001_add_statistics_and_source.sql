-- MediaDeckSite 既存 DB マイグレーション (Issue #16, #10)
-- feedbacks テーブルに送信元区分 (source) とライブラリ統計情報 (statistics_info) を追加する。
-- 注意: 新バージョンのデプロイ（サービス再起動）より前に実行すること。

SET ROLE mediadeck;

ALTER TABLE feedbacks
    ADD COLUMN IF NOT EXISTS source VARCHAR(16) NOT NULL DEFAULT 'app';

ALTER TABLE feedbacks
    ADD COLUMN IF NOT EXISTS statistics_info TEXT;

CREATE INDEX IF NOT EXISTS ix_feedbacks_source ON feedbacks (source);

RESET ROLE;
