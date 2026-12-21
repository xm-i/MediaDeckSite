// データベースのページ（ER 図）が MediaDeck 本体のデータベースに追いついているかを確かめるスクリプト
// （npm run check:db-schema / CI で実行）。Issue #15。
// - src/docs/db-schema/version.ts の DB_SCHEMA_VERSION と、本体の DatabaseMigrationRegistry.LatestVersion
// - src/docs/db-schema/schema.mmd のテーブルと、本体の MediaDeckDbContext の DbSet
// が一致しなければ失敗する。本体のソースを取得できないとき（ネットワークなし等）は、
// CI（環境変数 CI がある）では失敗、それ以外では警告だけで成功にする。
// MEDIADECK_REPO_DIR に本体リポジトリのパスを渡すと、GitHub ではなくそのファイルを読む。
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = 'xm-i/MediaDeck'
const REGISTRY_PATH = 'MediaDeck.Composition/Database/Migrations/DatabaseMigrationRegistry.cs'
const DB_CONTEXT_PATH = 'MediaDeck.Composition/Database/MediaDeckDbContext.cs'

const rootDir = fileURLToPath(new URL('..', import.meta.url))
const schemaDir = path.join(rootDir, 'src', 'docs', 'db-schema')

/** 本体のソースファイルを読む（MEDIADECK_REPO_DIR があればローカル、なければ GitHub の既定ブランチ） */
async function loadAppSource(filePath) {
  if (process.env.MEDIADECK_REPO_DIR) {
    return readFileSync(path.join(process.env.MEDIADECK_REPO_DIR, filePath), 'utf8')
  }
  const headers = {
    Accept: 'application/vnd.github.raw+json',
    'User-Agent': 'mediadeck-site-build',
  }
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }
  const response = await fetch(`https://api.github.com/repos/${REPO}/contents/${filePath}`, {
    headers,
  })
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} ${response.statusText} (${filePath})`)
  }
  return response.text()
}

function siteVersion() {
  const source = readFileSync(path.join(schemaDir, 'version.ts'), 'utf8')
  const match = /export const DB_SCHEMA_VERSION = (\d+)/.exec(source)
  if (!match?.[1]) throw new Error('DB_SCHEMA_VERSION not found in src/docs/db-schema/version.ts')
  return Number(match[1])
}

function siteTables() {
  const source = readFileSync(path.join(schemaDir, 'schema.mmd'), 'utf8')
  return new Set([...source.matchAll(/^\s*([A-Za-z][A-Za-z0-9]*)\s*\{\s*$/gm)].map((m) => m[1]))
}

function appVersion(source) {
  const match = /const int LatestVersion = (\d+);/.exec(source)
  if (!match?.[1]) throw new Error(`LatestVersion not found in ${REGISTRY_PATH}`)
  return Number(match[1])
}

function appTables(source) {
  return new Set([...source.matchAll(/public DbSet<\w+> (\w+)\s*\{/g)].map((m) => m[1]))
}

async function main() {
  let registrySource
  let dbContextSource
  try {
    registrySource = await loadAppSource(REGISTRY_PATH)
    dbContextSource = await loadAppSource(DB_CONTEXT_PATH)
  } catch (error) {
    if (process.env.CI) {
      console.error(`[check-db-schema] could not read the MediaDeck source (${error.message})`)
      process.exit(1)
    }
    console.warn(
      `[check-db-schema] skipped: could not read the MediaDeck source (${error.message})`,
    )
    return
  }

  const errors = []
  const expectedVersion = appVersion(registrySource)
  const currentVersion = siteVersion()
  if (expectedVersion !== currentVersion) {
    errors.push(
      `database version is ${currentVersion} in src/docs/db-schema/version.ts, but MediaDeck is at ${expectedVersion}`,
    )
  }

  const expectedTables = appTables(dbContextSource)
  const currentTables = siteTables()
  for (const table of expectedTables) {
    if (!currentTables.has(table)) errors.push(`table "${table}" is missing from schema.mmd`)
  }
  for (const table of currentTables) {
    if (!expectedTables.has(table))
      errors.push(`table "${table}" in schema.mmd is not in MediaDeck`)
  }

  if (errors.length > 0) {
    console.error(`[check-db-schema] ${errors.length} error(s) found:`)
    for (const error of errors) console.error(`  - ${error}`)
    console.error(
      '  Update src/docs/db-schema/schema.mmd, the database pages (src/content/docs/<locale>/database.md) and version.ts.',
    )
    process.exit(1)
  }
  console.log(
    `[check-db-schema] OK (version ${currentVersion}, ${currentTables.size} tables match MediaDeck)`,
  )
}

await main()
