import type { Locale } from '@/i18n'

/**
 * アプリの画面写真（`src/assets/screenshots/*.png`）。ビルド時に幅違いの WebP（srcset）へ変換される。
 *
 * ファイル名の規則（どれも省略可。見つかったものを使う）:
 * - `<name>.png` … 基本の画像（日本語 UI・ライトテーマで撮る）
 * - `<name>.en.png` … 英語ページ用（英語 UI）
 * - `<name>.dark.png` / `<name>.en.dark.png` … OS がダークテーマのときに使う画像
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

/** 表示言語に合う画像を探す。基本の画像（`<name>.png` か `<name>.<locale>.png`）がなければ undefined */
export const findScreenshot = (name: string, locale: Locale): ScreenshotSet | undefined => {
  const light = find(`${name}.${locale}`) ?? find(name)
  if (!light) return undefined
  const dark = find(`${name}.${locale}.dark`) ?? find(`${name}.dark`)
  return { light, dark }
}
