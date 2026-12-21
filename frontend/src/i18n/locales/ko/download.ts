import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: '다운로드',
  lead: 'MediaDeck은 무료로 사용할 수 있습니다. Microsoft Store 버전과 포터블 버전(zip)이 있으며 기능은 동일합니다.',
  latest: (version, date) => `최신 버전 ${version}(${date} 공개)`,
  changelog: '변경 로그',
  storeTitle: 'Microsoft Store 버전',
  storeRecommended: '권장',
  storeButton: 'Microsoft Store에서 받기',
  storePoints: [
    'Store에서 설치하기만 하면 바로 사용할 수 있습니다',
    'Store와 앱 내 업데이트 알림을 통해 업데이트할 수 있습니다',
    "제거는 Windows의 '설정' → '앱'에서 진행하세요",
  ],
  portableTitle: '포터블 버전(zip)',
  portableX64: 'x64 버전 다운로드',
  portableArm64: 'ARM64 버전 다운로드',
  archHint:
    '대부분의 PC는 x64 버전입니다. Snapdragon 등 ARM 프로세서가 탑재된 PC는 ARM64 버전을 선택하세요.',
  portablePoints: [
    '설치가 필요 없습니다. zip 압축을 풀고 MediaDeck.exe를 실행하세요',
    '새 버전이 출시되면 앱 안에서 알려 주며 바로 업데이트할 수 있습니다',
    '시작 시 --base 옵션을 지정하면 라이브러리(설정, 데이터베이스, 썸네일)의 저장 위치를 변경할 수 있습니다',
  ],
  smartScreenTitle: "'Windows의 PC 보호'가 표시된 경우",
  smartScreenBody:
    '포터블 버전은 코드 서명이 되어 있지 않아 처음 실행할 때 Microsoft Defender SmartScreen 경고가 표시될 수 있습니다.',
  smartScreenSteps: ['[추가 정보]를 클릭합니다', '[실행]을 클릭합니다'],
  requirementsTitle: '시스템 요구 사항',
  requirements: [
    { label: 'OS', value: 'Windows 10 버전 1809 이상 / Windows 11' },
    { label: 'CPU', value: 'x64 또는 ARM64' },
    { label: '표시 언어', value: '11개 언어(앱 내에서 전환하거나 OS 설정 사용)' },
    { label: '가격', value: '무료(GNU GPL v3.0 오픈 소스)' },
  ],
  sourceTitle: '소스 코드',
  sourceBody:
    '소스 코드는 GitHub에 공개되어 있습니다. 각 버전의 소스 코드는 릴리스 태그에서 받을 수 있습니다.',
  sourceLink: 'GitHub 리포지토리',
  olderLink: '이전 릴리스',
}

export default download
