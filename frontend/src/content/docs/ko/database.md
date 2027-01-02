---
title: 데이터베이스 구조
description: MediaDeck 라이브러리를 저장하는 SQLite 데이터베이스의 테이블 구성과 ER 다이어그램, 외부 도구로 직접 보거나 편집할 때의 주의 사항.
---

# 데이터베이스 구조

MediaDeck는 등록한 파일, 태그, 앨범, 위치 정보 등 라이브러리 정보를 하나의 SQLite 데이터베이스에 저장합니다. 이 페이지는 외부 SQLite 도구로 데이터베이스를 직접 보거나 편집하려는 고급 사용자를 위한 자료입니다.

::: note
데이터베이스를 직접 편집하는 것은 지원 대상이 아니며, 모든 책임은 사용자에게 있습니다. 무결성이 깨지면 MediaDeck가 시작되지 않거나 라이브러리 정보를 잃을 수 있습니다. 내용을 보기만 한다면 복사한 파일을 여는 것이 안전합니다.
:::

## 데이터베이스 위치

데이터베이스는 데이터 폴더 안의 `pix.db`입니다. 데이터 폴더는 설정의 **환경** &gt; **데이터**의 **데이터 폴더 열기**로 열 수 있습니다(위치를 바꾸는 방법은 [설정](/docs/settings) 참조).

같은 폴더에는 다음 파일도 있습니다.

| 파일 | 내용 |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | 기록 중인 변경 내용을 임시로 담는 파일(WAL 모드). 항상 `pix.db`와 한 묶음으로 다룹니다 |
| `pix.db.bak-v<버전>-<날짜 시간>` | 데이터베이스 백업. 업데이트 전에 자동으로 만들어지는 것 외에도 끝에 `-manual`(유지 관리 화면에서 수동 생성) 또는 `-restore`(복원 전 자동 생성)가 붙는 것이 있습니다 |

## 편집하기 전에

백업을 만들거나 복원하기만 하려면 앱 안의 **Menu** &gt; **유지 관리**([도구](/docs/tools) 참조)를 이용하세요. 외부 도구로 직접 편집할 때는 다음 순서를 따르세요.

1. MediaDeck를 종료하고 작업 관리자에서 `MediaDeck.exe`가 남아 있지 않은지 확인합니다. MediaDeck가 실행 중일 때 편집하면 MediaDeck의 기록과 충돌하여 변경 내용이 사라지거나 데이터베이스가 손상될 수 있습니다.
2. `pix.db`를 다른 위치에 복사하여 백업합니다. `pix.db-wal`과 `pix.db-shm`이 있으면 함께 복사합니다.
3. `pix.db-wal`과 `pix.db-shm`만 삭제하거나 `pix.db`만 이동하지 마세요. `-wal`에는 아직 `pix.db`에 반영되지 않은 변경 내용이 들어 있을 수 있습니다. 보통은 MediaDeck를 종료할 때 반영되고 파일이 삭제됩니다.
4. 외부 도구로 연 뒤에는 먼저 `PRAGMA foreign_keys = ON;`을 실행합니다. SQLite의 기본값에서는 외래 키 제약과 그에 연동된 삭제가 작동하지 않아 MediaDeck와 다르게 동작하며, 다른 테이블에 행이 남습니다.

## ER 다이어그램

::: diagram db-schema
alt: MediaDeck 데이터베이스의 ER 다이어그램. MediaItems를 중심으로 종류별 추가 정보(ImageFiles, VideoFiles, PdfFiles, ArchiveFiles, FolderGroupFiles), 위치 정보(Positions, PositionAddresses), 태그(Tags, TagAliases, TagCategories, MediaItemTags), 앨범(Albums, MediaItemAlbums), 열람 기록(MediaItemViewHistories), 사용자 지정 속성(CustomProperties, CustomPropertyChoices, MediaItemCustomProperties)이 연결되어 있고, DbVersions는 독립되어 있다.
caption: 데이터베이스 버전 {version}의 테이블과 관계. 다이어그램을 누르면 실제 크기로 열립니다. PK는 기본 키, FK는 외래 키, UK는 고유한 열입니다. 점선은 부모가 없어도 되는(NULL일 수 있는) 관계입니다.
:::

## 테이블

| 테이블 | 내용 |
| --- | --- |
| `MediaItems` | 라이브러리에 등록한 파일 1개당 1행. 경로, 크기, 해상도, 날짜, 등급, 즐겨찾기, 설명, 해시, 위치 등 |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | 종류별 추가 정보(`MediaItems`와 1:1. 썸네일에 쓰는 재생 위치, 페이지, 내부 파일, 동영상 재생을 멈춘 위치 등) |
| `Positions` | 위치(위도와 경도의 쌍)와 표시 이름 |
| `PositionAddresses` | 위치의 주소 계층(국가, 시/도, 시/군/구 등. 가져오지 않은 위치에는 행이 없음) |
| `Tags` | 태그(이름, 발음, 설명, 범주, 상위 태그) |
| `TagAliases` | 태그의 별칭과 발음 |
| `TagCategories` | 태그의 범주 |
| `MediaItemTags` | 어떤 파일에 어떤 태그가 붙어 있는지 |
| `Albums` | 앨범(경로, 만든 날짜, 스마트 앨범의 검색 조건) |
| `MediaItemAlbums` | 어떤 파일이 어떤 앨범에 들어 있는지(추가한 날짜) |
| `MediaItemViewHistories` | 열람 기록(열람 일시 `ViewedTime`, 연 위치 `ViewSource`) |
| `CustomProperties` | 사용자 지정 속성 정의(이름, 값 유형, 여러 값 허용 여부, 숫자 범위, 표시 및 사용 가능 대상 미디어 종류 등) |
| `CustomPropertyChoices` | 선택 항목형 사용자 지정 속성의 선택 항목 |
| `MediaItemCustomProperties` | 파일에 입력한 사용자 지정 속성 값(값이 없는 파일에는 행이 없음) |
| `DbVersions` | 데이터베이스 버전(1행만) |

`MediaItems`의 주요 열은 다음과 같습니다.

| 열 | 내용 |
| --- | --- |
| `MediaType` | 종류. 0: 이미지, 1: 동영상, 2: PDF, 3: 압축 파일, 4: 폴더 그룹, 99: 알 수 없음 |
| `FilePath` / `DirectoryPath` | 파일의 전체 경로와 상위 폴더. `FilePath`는 대소문자를 구분하지 않고 고유합니다 |
| `Rate` / `IsFavorite` / `UsageCount` / `Description` | 등급, 즐겨찾기(0 / 1), 사용 횟수, 설명 |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | 촬영 날짜, 만든 날짜, 수정한 날짜, 등록한 날짜, 마지막 열람 날짜 |
| `Latitude` / `Longitude` | 위치. `Positions`의 행을 가리킵니다. 위치가 없으면 NULL |
| `IsExists` / `IsCloudOnly` | 파일을 찾을 수 있는지 여부(0 / 1)와 내용이 클라우드에만 있고 이 PC에 다운로드되지 않았는지 여부(0 / 1) |
| `HealthStatus` / `ErrorMessage` | 파일 읽기 상태(0: 정상, 1: 읽기 오류, 2: 아직 읽지 않음)와 오류 내용 |
| `ThumbnailFileName` / `ThumbnailSourceFileName` | 썸네일 이미지의 위치(데이터 폴더의 `thumbs`에서의 상대 경로)와 썸네일로 지정한 원본 이미지의 위치(데이터 폴더의 `thumbnail-sources`에서의 상대 경로. 지정하지 않았거나 보관하지 않은 경우 NULL) |

`Tags`의 `ParentTagId`는 상위 태그의 `TagId`이며, 최상위 태그는 NULL입니다.

`CustomProperties`의 `ValueType`은 값 유형(0: 텍스트, 1: 숫자, 2: 날짜, 3: 예/아니요, 4: 선택 항목)이며, `InputMediaTypes`와 `UnavailableMediaTypes`는 대상 미디어 종류를 비트 조합(1: 이미지, 2: 동영상, 4: PDF, 8: 압축 파일, 16: 폴더 그룹)으로 저장합니다. `MediaItemCustomProperties`에서는 텍스트와 날짜(`yyyy-MM-dd`)를 `Value`에, 숫자와 예/아니요(0 / 1)를 `NumberValue`에, 선택 항목을 `CustomPropertyChoiceId`에 넣습니다.

## JSON으로 저장하는 열

| 열 | 내용 |
| --- | --- |
| `MediaItems.Metadata` | 파일에서 읽은 메타데이터. `{"Entries":[{"Key":"…","Value":"…"}]}` 형식이며 값은 모두 문자열입니다. **메타데이터만 업데이트**로 다시 읽으면 덮어씁니다 |
| `MediaItems.AdditionalInfo` | 현재는 사용하지 않습니다 |
| `Albums.SmartSearchConditionJson` | 스마트 앨범의 검색 조건. NULL이면 일반 앨범입니다. 형식은 MediaDeck 내부용이며 버전에 따라 바뀔 수 있으므로 편집하지 마세요. 스마트 앨범에는 `MediaItemAlbums`의 행이 없으며, 파일은 검색 조건으로 모읍니다 |

## 값의 형식

- 문자열은 대소문자를 구분하지 않고 비교합니다(데이터 정렬 `NOCASE`). 태그 이름, 파일 경로, 앨범 경로, 사용자 지정 속성 이름, 선택 항목 이름의 고유성도 이 방식으로 비교합니다.
- 날짜와 시간은 `2026-12-21 13:45:00.1234567` 형식의 문자열입니다.
- 참/거짓 값은 0과 1입니다.

## 무결성을 유지하려면

- 파일과 태그는 되도록 MediaDeck에서 삭제하세요. 외래 키를 켠 상태에서 `MediaItems`의 행을 삭제하면 태그·앨범·사용자 지정 속성·열람 기록과의 연결과 종류별 추가 정보 행도 함께 삭제되지만, `thumbs` 안의 썸네일 이미지와 `thumbnail-sources` 안의 원본 이미지는 남습니다.
- `DbVersions`의 `Version`은 바꾸지 마세요. MediaDeck는 시작할 때마다 이 값을 보고 데이터베이스 구조를 업데이트할지 결정합니다.
- 편집을 마치면 `PRAGMA integrity_check;`가 `ok`를 반환하고 `PRAGMA foreign_key_check;`가 아무것도 반환하지 않는지 확인합니다.
- MediaDeck가 시작되지 않으면 MediaDeck를 종료한 상태로 두고, 데이터 폴더의 `pix.db`, `pix.db-wal`, `pix.db-shm`을 삭제한 뒤 백업해 둔 파일로 되돌립니다. 시작 오류의 자세한 내용은 데이터 폴더의 `log`에 기록됩니다.

## MediaDeck 업데이트와 데이터베이스 버전

MediaDeck를 업데이트하면 테이블이나 열이 늘어날 수 있습니다. 이때 MediaDeck는 시작할 때 이전 구조의 백업(`pix.db.bak-v<버전>-<날짜 시간>`)을 먼저 만든 뒤 구조를 업데이트합니다. 현재 버전은 `SELECT Version FROM DbVersions;`로 확인할 수 있습니다. 데이터를 보호하기 위해, 새 MediaDeck로 업데이트한 데이터베이스는 이전 MediaDeck에서 열 수 없습니다.

| 버전 | 변경 |
| --- | --- |
| 2 | `MediaItems`에 폴더와 해시로 찾기 위한 인덱스 추가 |
| 3 | `MediaItems`에 큰 썸네일 크기(`LargeThumbnailSize`) 추가 |
| 4 | 중복된 태그 이름을 통합하고 `Tags`의 태그 이름을 고유하게 변경 |
| 5 | `MediaItems`에 촬영 정보 열(`TakenTime` 등) 추가 |
| 6 | `Tags`에 상위 태그(`ParentTagId`) 추가 |
| 7 | `Albums`에 스마트 앨범의 검색 조건(`SmartSearchConditionJson`) 추가 |
| 8 | `MediaItems`에 파일 읽기 상태(`HealthStatus`, `ErrorMessage`) 추가 |
| 9 | `VideoFiles`에 썸네일의 재생 위치(`ThumbnailTime`) 추가 |
| 10 | `PdfFiles`와 `ArchiveFiles` 추가 |
| 11 | `FolderGroupFiles` 추가 |
| 12 | `VideoFiles`에 재생을 멈춘 위치(`ResumeTime`) 추가 |
| 13 | `MediaItems`에 마지막 열람 날짜(`LastViewedTime`) 추가 및 열람 기록 테이블(`MediaItemViewHistories`) 추가 |
| 14 | `MediaItems`에 즐겨찾기(`IsFavorite`) 추가 |
| 15 | 사용자 지정 속성 테이블(`CustomProperties`, `CustomPropertyChoices`, `MediaItemCustomProperties`) 추가 |
| 16 | `PositionNameDetails`와 `Positions`의 `BoundingBox*` 열을 삭제하고, `PositionAddresses`의 기본 키를 `SequenceNumber`를 사용하는 구성으로 변경 |
| 17 | `CustomProperties`에 값이 없어도 입력란을 표시할 미디어 종류(`InputMediaTypes`) 추가 |
| 18 | `MediaItems`에 썸네일로 지정한 원본 이미지의 상대 경로(`ThumbnailSourceFileName`) 추가 |
| 19 | `CustomProperties`에 값을 입력할 수 없는 미디어 종류(`UnavailableMediaTypes`) 추가 |
| 20 | `MediaItems`에 클라우드에만 있음 상태(`IsCloudOnly`) 추가 |

이전 버전에서 업데이트한 데이터베이스는 새로 만든 데이터베이스와 비교해 제약 조건과 인덱스의 세부 정의가 조금 다를 수 있습니다. 정확한 정의는 `SELECT sql FROM sqlite_master;`로 확인하세요.
