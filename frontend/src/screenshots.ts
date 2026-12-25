import type { Locale } from '@/i18n'

/**
 * アプリの画面写真（`src/assets/screenshots/*.png`）。ビルド時に幅違いの WebP（srcset）へ変換される。
 *
 * ファイル名の規則（どれも省略可。見つかったものを使う）:
 * - `<name>.<locale>.png` … 該当言語 UI の画像（例: `<name>.ja.png`）
 * - `<name>.en.png` … 英語 UI（他言語の共通フォールバック）
 * - `<name>.png` … 基本の画像（現行の英語 UI）
 * - それぞれの `.dark.png` … OS がダークテーマのときに使う画像
 */
export interface Picture {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

export interface ScreenshotSet {
  light: Picture
  dark?: Picture
}

const pictures = import.meta.glob<Picture>('./assets/screenshots/*.png', {
  query: '?w=480;800;1200;1600;2400&format=webp&withoutEnlargement&as=picture',
  import: 'default',
  eager: true,
})

const find = (file: string): Picture | undefined => pictures[`./assets/screenshots/${file}.png`]

/**
 * 表示言語に合う画像を探す。
 * 優先順: `<name>.<locale>` → (`locale !== 'en'` なら `<name>.en`) → `<name>`
 */
export const findScreenshot = (name: string, locale: Locale): ScreenshotSet | undefined => {
  const light =
    find(`${name}.${locale}`) ?? (locale !== 'en' ? find(`${name}.en`) : undefined) ?? find(name)
  if (!light) return undefined
  const dark =
    find(`${name}.${locale}.dark`) ??
    (locale !== 'en' ? find(`${name}.en.dark`) : undefined) ??
    find(`${name}.dark`)
  return { light, dark }
}
