/**
 * トップページ（ヒーロー）背後に敷く壁紙アセットの単一参照ポイント。
 *
 * 任意の CC0 / パブリックドメインの風景写真へ差し替える手順:
 * 1. 横長（推奨: 幅 1920px 以上、16:9 付近）の写真を `frontend/src/images/` 配下に配置する
 *    （例: `hero-wallpaper.webp` または `hero-wallpaper.jpg`）。
 * 2. 下の import 先を配置したファイルへ変更する。
 * 3. `frontend/` で `npm run build` を実行して表示を確認する。
 *
 * 現在は軽量な仮アセット（`hero-wallpaper.svg`）を参照しています。
 */
import heroWallpaperAsset from './hero-wallpaper.svg'

export const heroWallpaperUrl: string = heroWallpaperAsset
