import dbSchema from './db-schema/schema.mmd?er-diagram'
import { DB_SCHEMA_VERSION } from './db-schema/version'

export interface DocDiagram {
  /** ビルド時に SVG 化した図の URL（`plugins/vite-plugin-er-diagram.ts`） */
  readonly src: string
  readonly width: number
  readonly height: number
  /** キャプションの `{version}` に入れる値 */
  readonly version?: number
}

/**
 * ドキュメントの図（Mermaid から作る SVG）。全言語で共用する。
 * Markdown からは `::: diagram <name>` で参照し、翻訳が必要な alt / caption だけを書く。
 */
export const docDiagrams = {
  'db-schema': { ...dbSchema, version: DB_SCHEMA_VERSION },
} as const satisfies Record<string, DocDiagram>

export type DocDiagramName = keyof typeof docDiagrams
