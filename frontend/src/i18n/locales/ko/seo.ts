import type { SeoMessages } from '../../types'

const seo: SeoMessages = {
  pages: {
    '/': {
      title: 'MediaDeck | Windows용 미디어 관리 앱',
      description:
        'MediaDeck은 Windows용 무료 오픈 소스 미디어 관리 앱입니다. 사진, 동영상, PDF, 압축 파일을 하나의 라이브러리에서 관리하고 태그와 조건 검색으로 수만 개 중에서 바로 찾을 수 있습니다.',
    },
    '/download': {
      title: '다운로드',
      description:
        'MediaDeck을 Microsoft Store 또는 포터블 버전(zip)으로 다운로드하세요. Windows 10(1809) 이상 / Windows 11, x64 및 ARM64 지원, 무료.',
    },
    '/faq': {
      title: '자주 묻는 질문',
      description:
        'MediaDeck 자주 묻는 질문: 가격, Store 버전과 포터블 버전의 차이, 라이브러리 저장 위치와 백업, 지원 형식 등.',
    },
    '/changelog': {
      title: '변경 로그',
      description: 'MediaDeck 각 버전에서 추가되거나 변경된 내용.',
    },
    '/feedback': {
      title: '피드백',
      description: '버그 신고, 기능 요청, 도입 전 질문을 MediaDeck 개발자에게 보낼 수 있습니다.',
    },
  },
  notFound: {
    title: '페이지를 찾을 수 없습니다',
    description:
      'MediaDeck은 Windows용 무료 오픈 소스 미디어 관리 앱입니다. 사진, 동영상, PDF, 압축 파일을 하나의 라이브러리에서 관리하고 태그와 조건 검색으로 수만 개 중에서 바로 찾을 수 있습니다.',
  },
  docsTitleSuffix: '문서',
}

export default seo
