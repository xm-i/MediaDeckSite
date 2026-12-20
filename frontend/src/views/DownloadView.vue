<script setup lang="ts">
import { computed } from 'vue'
import { useLocale, type Locale } from '@/i18n'
import { GITHUB_URL, PORTABLE_ZIP_URL, RELEASES_URL, STORE_URL } from '@/links'
import { formatReleaseDate, latestRelease } from '@/data/releases'

interface DownloadMessages {
  title: string
  lead: string
  latest: (version: string, date: string) => string
  changelog: string
  storeTitle: string
  storeRecommended: string
  storeButton: string
  storePoints: string[]
  portableTitle: string
  portableX64: string
  portableArm64: string
  archHint: string
  portablePoints: string[]
  smartScreenTitle: string
  smartScreenBody: string
  smartScreenSteps: string[]
  requirementsTitle: string
  requirements: { label: string; value: string }[]
  sourceTitle: string
  sourceBody: string
  sourceLink: string
  olderLink: string
}

const messages: Record<Locale, DownloadMessages> = {
  ja: {
    title: 'ダウンロード',
    lead: 'MediaDeck は無料で使えます。Microsoft Store 版とポータブル版（zip）があり、機能は同じです。',
    latest: (version, date) => `最新版 ${version}（${date} 公開）`,
    changelog: '更新履歴',
    storeTitle: 'Microsoft Store 版',
    storeRecommended: 'おすすめ',
    storeButton: 'Microsoft Store で入手',
    storePoints: [
      'Store からインストールするだけで使えます',
      '更新は Store とアプリ内の更新通知から行えます',
      'アンインストールは Windows の「設定」→「アプリ」から',
    ],
    portableTitle: 'ポータブル版（zip）',
    portableX64: 'x64 版をダウンロード',
    portableArm64: 'ARM64 版をダウンロード',
    archHint:
      'ほとんどの PC は x64 版です。Snapdragon など ARM プロセッサーを搭載した PC では ARM64 版を選んでください。',
    portablePoints: [
      'インストールは不要です。zip を展開して MediaDeck.exe を起動します',
      '新しい版が出るとアプリ内で通知され、そのまま更新できます',
      '起動時に --base オプションを付けると、ライブラリ（設定・データベース・サムネイル）の保存先を指定できます',
    ],
    smartScreenTitle: '「Windows によって PC が保護されました」と表示された場合',
    smartScreenBody:
      'ポータブル版はコード署名をしていないため、初回の起動時に Microsoft Defender SmartScreen の警告が出ることがあります。',
    smartScreenSteps: ['「詳細情報」をクリックします', '「実行」をクリックします'],
    requirementsTitle: '動作環境',
    requirements: [
      { label: 'OS', value: 'Windows 10 バージョン 1809 以降 / Windows 11' },
      { label: 'CPU', value: 'x64 または ARM64' },
      { label: '表示言語', value: '11 言語（アプリ内で切り替え、または OS に追従）' },
      { label: '料金', value: '無料（GNU GPL v3.0 のオープンソース）' },
    ],
    sourceTitle: 'ソースコード',
    sourceBody:
      'ソースコードは GitHub で公開しています。各版のソースはリリースのタグから取得できます。',
    sourceLink: 'GitHub のリポジトリ',
    olderLink: '過去のリリース',
  },
  en: {
    title: 'Download',
    lead: 'MediaDeck is free. It comes as a Microsoft Store app and as a portable zip, with the same features.',
    latest: (version, date) => `Latest version ${version} (released ${date})`,
    changelog: 'Changelog',
    storeTitle: 'Microsoft Store',
    storeRecommended: 'Recommended',
    storeButton: 'Get it from Microsoft Store',
    storePoints: [
      'Install it from the Store and start using it',
      'Update through the Store or from the update notice in the app',
      'Uninstall from Windows Settings > Apps',
    ],
    portableTitle: 'Portable (zip)',
    portableX64: 'Download for x64',
    portableArm64: 'Download for ARM64',
    archHint:
      'Most PCs need the x64 version. Choose ARM64 for PCs with an ARM processor, such as Snapdragon.',
    portablePoints: [
      'No installation needed. Extract the zip and run MediaDeck.exe',
      'When a new version is out, the app tells you and updates itself',
      'Start it with the --base option to choose where the library (settings, database, thumbnails) is kept',
    ],
    smartScreenTitle: 'If you see "Windows protected your PC"',
    smartScreenBody:
      'The portable version is not code-signed, so Microsoft Defender SmartScreen may warn you the first time you run it.',
    smartScreenSteps: ['Click "More info"', 'Click "Run anyway"'],
    requirementsTitle: 'System requirements',
    requirements: [
      { label: 'OS', value: 'Windows 10 version 1809 or later / Windows 11' },
      { label: 'CPU', value: 'x64 or ARM64' },
      { label: 'Languages', value: '11 languages (switch in the app, or follow the OS)' },
      { label: 'Price', value: 'Free (open source under the GNU GPL v3.0)' },
    ],
    sourceTitle: 'Source code',
    sourceBody:
      'The source code is on GitHub. The source of each version is available from its release tag.',
    sourceLink: 'GitHub repository',
    olderLink: 'Older releases',
  },
}

const { locale } = useLocale()
const t = computed(() => messages[locale.value])
const latestText = computed(() =>
  latestRelease
    ? t.value.latest(latestRelease.tag, formatReleaseDate(latestRelease.publishedAt))
    : '',
)
</script>

<template>
  <main id="main" class="page container">
    <h1 class="page-title">{{ t.title }}</h1>
    <p class="page-lead">
      {{ t.lead }}
      <template v-if="latestText">
        <br />
        <span class="latest">{{ latestText }}</span>
        ・<a
          :href="latestRelease?.url"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
          >{{ t.changelog }}</a
        >
      </template>
    </p>

    <div class="options">
      <section class="option" aria-labelledby="store-title">
        <h2 id="store-title" class="option-title">
          {{ t.storeTitle }}
          <span class="badge">{{ t.storeRecommended }}</span>
        </h2>
        <a
          :href="STORE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-lg"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d="M3 3h8.5v8.5H3zM12.5 3H21v8.5h-8.5zM3 12.5h8.5V21H3zM12.5 12.5H21V21h-8.5z" />
          </svg>
          {{ t.storeButton }}
        </a>
        <ul class="points">
          <li v-for="point in t.storePoints" :key="point">{{ point }}</li>
        </ul>
      </section>

      <section class="option" aria-labelledby="portable-title">
        <h2 id="portable-title" class="option-title">{{ t.portableTitle }}</h2>
        <div class="buttons">
          <a :href="PORTABLE_ZIP_URL.x64" class="btn btn-secondary btn-lg">{{ t.portableX64 }}</a>
          <a :href="PORTABLE_ZIP_URL.arm64" class="btn btn-secondary btn-lg">{{
            t.portableArm64
          }}</a>
        </div>
        <p class="hint">{{ t.archHint }}</p>
        <ul class="points">
          <li v-for="point in t.portablePoints" :key="point">{{ point }}</li>
        </ul>
      </section>
    </div>

    <div class="prose details">
      <h2>{{ t.smartScreenTitle }}</h2>
      <p>{{ t.smartScreenBody }}</p>
      <ol>
        <li v-for="step in t.smartScreenSteps" :key="step">{{ step }}</li>
      </ol>

      <h2>{{ t.requirementsTitle }}</h2>
      <table>
        <tbody>
          <tr v-for="row in t.requirements" :key="row.label">
            <th scope="row">{{ row.label }}</th>
            <td>{{ row.value }}</td>
          </tr>
        </tbody>
      </table>

      <h2>{{ t.sourceTitle }}</h2>
      <p>{{ t.sourceBody }}</p>
      <p>
        <a :href="GITHUB_URL" target="_blank" rel="noopener noreferrer">{{ t.sourceLink }}</a>
        ・
        <a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer">{{ t.olderLink }}</a>
      </p>
    </div>
  </main>
</template>

<style scoped>
.latest {
  color: var(--text-primary);
}

.text-link {
  color: var(--accent-text);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
}

.option {
  padding: var(--space-8);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
}

.option-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  font-size: var(--text-subtitle);
  margin-bottom: var(--space-6);
}

.badge {
  font-size: var(--text-caption);
  font-weight: 600;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  color: var(--accent-text);
  background-color: var(--accent-subtle);
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hint {
  margin-top: var(--space-3);
  font-size: var(--text-small);
  color: var(--text-muted);
}

.points {
  margin-top: var(--space-6);
  padding-left: 1.25em;
  color: var(--text-secondary);
}

.points li + li {
  margin-top: var(--space-1);
}

.details {
  margin-top: var(--space-4);
}

@media (max-width: 860px) {
  .options {
    grid-template-columns: minmax(0, 1fr);
  }

  .option {
    padding: var(--space-6);
  }
}
</style>
