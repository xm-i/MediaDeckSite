---
title: 데이터베이스 구조
description: MediaDeck 라이브러리를 저장하는 SQLite 데이터베이스의 ER 다이어그램 및 테이블 정의(전체 테이블, 전체 열, 제약 조건, 인덱스)와 외부 도구로 직접 보거나 편집할 때의 주의 사항.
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

ER 다이어그램에는 주요 열만 표시되어 있습니다. 모든 열, 제약 조건 및 인덱스는 아래 테이블 정의를 참조하세요.

## 테이블 목록

| 테이블 | 기본 키 | 역할 |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | 라이브러리에 등록한 파일 1개당 기본 정보 |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | 이미지 파일의 추가 정보(현재 미사용) |
| [`VideoFiles`](#videofiles) | `MediaItemId` | 동영상 길이, 회전, 썸네일 위치 및 이어 보기 위치 |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | PDF 썸네일에 사용한 페이지 번호 |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | 압축 파일 썸네일에 사용한 항목 이름 |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | 폴더 그룹 썸네일에 사용한 항목의 상대 경로 |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | 위도/경도 쌍 및 역지오코딩 표시 이름 |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | 위치의 주소 계층(국가, 시/도, 시/군/구 등) |
| [`Tags`](#tags) | `TagId` | 태그 정의(범주, 상위 태그, 이름, 발음, 설명) |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | 태그 별칭과 발음 |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | 태그를 분류하는 범주 |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | 파일과 태그의 연결(중간 테이블) |
| [`Albums`](#albums) | `AlbumId` | 일반 앨범 및 스마트 앨범 정의 |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | 파일과 일반 앨범의 소속 관계(중간 테이블) |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | 파일을 연 열람 기록 |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | 사용자 지정 속성 정의 |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | 선택 항목형 사용자 지정 속성의 선택 항목 |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | 파일에 입력한 사용자 지정 속성 값 |
| [`DbVersions`](#dbversions) | `Id` | 데이터베이스 스키마 버전(1행만) |

## 테이블 정의

각 테이블 정의의 표기는 다음과 같습니다.

- 유형: SQLite 저장소 클래스(`INTEGER` / `TEXT` / `REAL`)
- 제약 조건: `PK`(기본 키), `FK`(외래 키), `UK`(단일 열 고유 인덱스), `NOT NULL`(NULL 불가), `NULL`(NULL 허용), `AUTOINCREMENT`(자동 증가), `DEFAULT`(기본값), `NOCASE`(대소문자 구분 없음 정렬)

### `MediaItems`

라이브러리에 등록한 파일(또는 폴더 그룹) 1개당 기본 정보를 저장하는 중심 테이블입니다.

- **기본 키**: `MediaItemId`
- **외래 키**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE NO ACTION`)
- **인덱스**:
  - `IX_MediaItems_FilePath` (`UNIQUE`): `FilePath`
  - `IX_MediaItems_DirectoryPath`: `DirectoryPath`
  - `IX_MediaItems_FullHash`: `FullHash`
  - `IX_MediaItems_Latitude_Longitude`: `Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`: `PreHash`, `IsExists`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 미디어 항목 ID(자동 증가) |
| `MediaType` | `INTEGER` | `NOT NULL` | 미디어 종류. `0`: 이미지, `1`: 동영상, `2`: PDF, `3`: 압축 파일, `4`: 폴더 그룹, `99`: 알 수 없음 |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | 상위 폴더의 전체 경로 |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 파일(폴더 그룹의 경우 폴더)의 전체 경로. 대소문자를 구분하지 않고 고유 |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | 썸네일 이미지의 상대 경로(데이터 폴더의 `thumbs/<크기>/` 기준). 아직 생성되지 않았으면 `NULL` |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | 마지막으로 생성한 일반 썸네일 크기(픽셀). 생성되지 않았으면 `0` |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | 마지막으로 생성한 큰 썸네일 크기(픽셀, `thumbs/large/<크기>/` 대응). 생성되지 않았으면 `NULL` |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | 썸네일로 지정한 원본 이미지 사본의 상대 경로(데이터 폴더의 `thumbnail-sources` 기준). 지정하지 않았거나 보관하지 않으면 `NULL` |
| `Latitude` | `REAL` | `NULL`, `FK` | 위도(도). `Longitude`와 쌍으로 `Positions` 참조. 위치가 없으면 `NULL` |
| `Longitude` | `REAL` | `NULL`, `FK` | 경도(도). `Latitude`와 쌍으로 `Positions` 참조. 위치가 없으면 `NULL` |
| `Altitude` | `REAL` | `NULL` | 고도(미터). 정보가 없으면 `NULL` |
| `FileSize` | `INTEGER` | `NOT NULL` | 파일 크기(바이트). 폴더 그룹은 `0` |
| `Rate` | `INTEGER` | `NOT NULL` | 등급. 미평가는 `-1`, 평가는 `1`~`5` |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 즐겨찾기 여부(`0`: 아니요, `1`: 예) |
| `UsageCount` | `INTEGER` | `NOT NULL` | 사용 횟수(파일을 연 누적 횟수 등) |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | 설명 텍스트(미입력 시 빈 문자열) |
| `Width` | `INTEGER` | `NOT NULL` | 해상도 너비(픽셀). 가져올 수 없으면 `0` |
| `Height` | `INTEGER` | `NOT NULL` | 해상도 높이(픽셀). 가져올 수 없으면 `0` |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | 중복 검사용 부분 해시(앞 1 MB의 SHA-256, 대문자 16진수 문자열). 미계산 시 `NULL` |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | `PreHash` 계산 일시(로컬 시각). 미계산 또는 재계산 대기 시 `NULL` |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | 파일 전체의 SHA-256 해시(대문자 16진수 문자열). `PreHash`가 중복될 때만 계산되며, 그렇지 않으면 `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | `FullHash` 계산 일시(로컬 시각). 미계산 시 `NULL` |
| `CreationTime` | `TEXT` | `NOT NULL` | 파일 시스템 생성 일시(로컬 시각) |
| `ModifiedTime` | `TEXT` | `NOT NULL` | 파일 시스템 수정 일시(로컬 시각) |
| `LastAccessTime` | `TEXT` | `NOT NULL` | 파일 시스템 마지막 액세스 일시(로컬 시각) |
| `RegisteredTime` | `TEXT` | `NOT NULL` | 라이브러리에 등록한 일시(로컬 시각) |
| `LastViewedTime` | `TEXT` | `NULL` | MediaDeck에서 마지막으로 연 일시(로컬 시각). 열람 기록이 없으면 `NULL` |
| `TakenTime` | `TEXT` | `NULL` | 촬영 일시(이미지는 EXIF, 동영상은 컨테이너 생성 시간; 로컬 시각). 정보가 없으면 `NULL` |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | 메타데이터에서 추출한 카메라 제조사. 정보가 없으면 `NULL` |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | 메타데이터에서 추출한 카메라 모델. 정보가 없으면 `NULL` |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | 메타데이터에서 추출한 렌즈 모델. 정보가 없으면 `NULL` |
| `IsExists` | `INTEGER` | `NOT NULL` | 디스크에서 파일(또는 폴더)을 찾을 수 있는지 여부(`0`: 없음, `1`: 있음) |
| `IsInvalid` | `INTEGER` | `NOT NULL` | 잘못된 파일 플래그(`0` / `1`). 현재 미사용(항상 `0`) |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | 썸네일이 기본 방식으로 자동 생성되었는지 여부(`0`: 수동 지정, `1`: 자동 생성) |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | 폴더 그룹 내부 파일인지 여부(`0`: 아니요, `1`: 예). 일반 목록에서 숨기는 데 사용 |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 내용이 클라우드에만 있고 이 PC에 다운로드되지 않았는지 여부(`0`: 아니요, `1`: 예) |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 파일 읽기 상태. `0`: 정상, `1`: 읽기 오류, `2`: 아직 읽지 않음(다운로드하지 않고 등록한 클라우드 전용 파일) |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | 읽기 또는 다운로드 실패 시 오류 메시지. 실패하지 않았으면 `NULL` |
| `AdditionalInfo` | `TEXT` | `NULL` | 향후 확장용 JSON 열. 현재 미사용 |
| `Metadata` | `TEXT` | `NULL` | 파일에서 읽은 메타데이터 JSON(`{"Entries":[{"Key":"…","Value":"…"}]}` 형식) |

### `ImageFiles`

이미지 파일의 추가 정보(`MediaItems`와 1:1)입니다. 현재 행을 생성하지 않습니다(향후/호환용).

- **기본 키**: `MediaItemId`
- **외래 키**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `MediaItems.MediaItemId` |
| `Orientation` | `INTEGER` | `NULL` | 이미지 방향. 현재 미사용 |

### `VideoFiles`

동영상 파일의 추가 정보(`MediaItems`와 1:1)입니다.

- **기본 키**: `MediaItemId`
- **외래 키**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `MediaItems.MediaItemId` |
| `Duration` | `REAL` | `NULL` | 동영상 재생 시간(초). 가져올 수 없으면 `NULL` |
| `Rotation` | `INTEGER` | `NULL` | 동영상 회전 각도(도). 메타데이터에 회전 정보가 없으면 `NULL` |
| `ThumbnailTime` | `REAL` | `NULL` | 썸네일에 사용한 프레임의 재생 위치(초). 외부 이미지를 사용하거나 기록 전에 등록한 경우 `NULL` |
| `ResumeTime` | `REAL` | `NULL` | 내장 플레이어에서 재생을 멈춘 위치(초). 미재생, 짧은 동영상, 거의 끝까지 본 경우 `NULL` |

### `PdfFiles`

PDF 파일의 추가 정보(`MediaItems`와 1:1)입니다.

- **기본 키**: `MediaItemId`
- **외래 키**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `MediaItems.MediaItemId` |
| `ThumbnailPage` | `INTEGER` | `NULL` | 썸네일에 사용한 페이지 번호(`1`부터 시작). 외부 이미지를 사용하거나 기록 전에 등록한 경우 `NULL` |

### `ArchiveFiles`

압축 파일의 추가 정보(`MediaItems`와 1:1)입니다.

- **기본 키**: `MediaItemId`
- **외래 키**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `MediaItems.MediaItemId` |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | 썸네일에 사용한 압축 파일 내부 이미지의 항목 이름. 외부 이미지를 사용하거나 기록 전에 등록한 경우 `NULL` |

### `FolderGroupFiles`

폴더 그룹의 추가 정보(`MediaItems`와 1:1)입니다.

- **기본 키**: `MediaItemId`
- **외래 키**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `MediaItems.MediaItemId` |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | 썸네일에 사용한 폴더 내 항목의 상대 경로(폴더 그룹 폴더 기준). 외부 이미지를 사용하거나 기록 전에 등록한 경우 `NULL` |

### `Positions`

위도/경도 쌍별 위치 정보와 역지오코딩으로 얻은 표시 이름입니다.

- **기본 키**: (`Latitude`, `Longitude`)

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | 위도(도) |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | 경도(도) |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | 표시용 위치 이름. 아직 가져오지 않았거나 일치 항목이 없으면 `NULL` |
| `IsAcquired` | `INTEGER` | `NOT NULL` | 주소 정보를 가져왔는지 여부(`0`: 미취득, `1`: 취득 완료) |

### `PositionAddresses`

위치의 주소 계층 목록(국가, 시/도, 시/군/구 등)입니다. 가져오지 않은 위치에는 행이 없습니다.

- **기본 키**: (`Latitude`, `Longitude`, `SequenceNumber`)
- **외래 키**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE CASCADE`)

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | 대상 위치의 위도(`Positions.Latitude`) |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | 대상 위치의 경도(`Positions.Longitude`) |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | 계층 순서(`0`부터 오름차순. `0`이 국가 등 최상위이며 값이 클수록 세부 계층) |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | 행정 구역 등의 종류(예: `country`, `region`, `locality`) |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | 해당 계층의 지명 |

### `Tags`

라이브러리에서 사용하는 태그 정의입니다. 범주와 상위 태그를 지정할 수 있습니다.

- **기본 키**: `TagId`
- **외래 키**:
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`) (`ON DELETE SET NULL`)
  - `ParentTagId` → `Tags`(`TagId`) (`ON DELETE SET NULL`)
- **인덱스**:
  - `IX_Tags_TagName` (`UNIQUE`): `TagName`
  - `IX_Tags_TagCategoryId`: `TagCategoryId`
  - `IX_Tags_ParentTagId`: `ParentTagId`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 태그 ID(자동 증가) |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | 소속된 `TagCategories.TagCategoryId`. 미분류 시 `NULL` |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | 상위 태그의 `Tags.TagId`. 최상위 태그는 `NULL` |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 태그 이름. 대소문자를 구분하지 않고 고유 |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | 발음(검색 및 입력 자동 완성용). 미설정 시 `NULL` |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | 태그 설명(미입력 시 빈 문자열) |

### `TagAliases`

태그에 연결된 별칭과 발음입니다.

- **기본 키**: (`TagId`, `TagAliasId`)
- **외래 키**: `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | 같은 `TagId` 내에서 별칭을 구분하는 순번(`0`부터 시작) |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `Tags.TagId` |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | 별칭 |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | 별칭의 발음. 미설정 시 `NULL` |

### `TagCategories`

태그를 분류하는 범주 정의입니다.

- **기본 키**: `TagCategoryId`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 태그 범주 ID(자동 증가) |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | 범주 이름 |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | 범주 설명(미입력 시 빈 문자열) |

### `MediaItemTags`

미디어 항목과 태그의 다대다 관계를 나타내는 중간 테이블입니다.

- **기본 키**: (`MediaItemId`, `TagId`)
- **외래 키**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)
- **인덱스**:
  - `IX_MediaItemTags_TagId`: `TagId`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `MediaItems.MediaItemId` |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 연결된 `Tags.TagId` |

### `Albums`

일반 앨범 및 스마트 앨범 정의입니다.

- **기본 키**: `AlbumId`
- **인덱스**:
  - `IX_Albums_Path` (`UNIQUE`): `Path`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 앨범 ID(자동 증가) |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | `/`로 구분되는 가상 경로(예: `여행/2024/홋카이도`). 대소문자를 구분하지 않고 고유 |
| `CreatedTime` | `TEXT` | `NOT NULL` | 앨범 생성 시각(UTC) |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | 마지막으로 앨범을 연 시각(UTC, 최근 사용한 앨범 표시용) |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | 스마트 앨범의 검색 조건 JSON(내부 형식). 일반 앨범은 `NULL` |

### `MediaItemAlbums`

미디어 항목과 일반 앨범의 소속 관계를 나타내는 중간 테이블입니다. 스마트 앨범은 여기에 행을 갖지 않습니다.

- **기본 키**: (`MediaItemId`, `AlbumId`)
- **외래 키**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `AlbumId` → `Albums`(`AlbumId`) (`ON DELETE CASCADE`)
- **인덱스**:
  - `IX_MediaItemAlbums_AlbumId`: `AlbumId`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `MediaItems.MediaItemId` |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 소속된 `Albums.AlbumId` |
| `AddedTime` | `TEXT` | `NOT NULL` | 앨범에 추가한 시각(UTC) |

### `MediaItemViewHistories`

미디어 항목의 열람 기록입니다. 열 때마다 1행이 추가됩니다.

- **기본 키**: `MediaItemViewHistoryId`
- **외래 키**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
- **인덱스**:
  - `IX_MediaItemViewHistories_MediaItemId`: `MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`: `ViewedTime`, `MediaItemId`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 열람 기록 ID(자동 증가) |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | 연 대상 `MediaItems.MediaItemId` |
| `ViewedTime` | `TEXT` | `NOT NULL` | 연 일시(로컬 시각) |
| `ViewSource` | `INTEGER` | `NOT NULL` | 연 위치. `1`: 상세 뷰어(전체 화면 및 슬라이드 쇼 포함), `2`: 외부 앱, `3`: LAN 웹 뷰어 |

### `CustomProperties`

사용자가 만드는 사용자 지정 속성 정의입니다.

- **기본 키**: `CustomPropertyId`
- **인덱스**:
  - `IX_CustomProperties_PropertyName` (`UNIQUE`): `PropertyName`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 사용자 지정 속성 ID(자동 증가) |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | 속성 이름. 대소문자를 구분하지 않고 고유 |
| `ValueType` | `INTEGER` | `NOT NULL` | 값 유형. `0`: 텍스트, `1`: 숫자, `2`: 날짜, `3`: 예/아니요, `4`: 선택 항목 |
| `IsArray` | `INTEGER` | `NOT NULL` | 파일 하나에 여러 값을 허용할지 여부(`0`: 단일 값, `1`: 여러 값) |
| `MinValue` | `REAL` | `NULL` | 숫자 유형의 최솟값. 제한하지 않거나 숫자 유형이 아닌 경우 `NULL` |
| `MaxValue` | `REAL` | `NULL` | 숫자 유형의 최댓값. 제한하지 않거나 숫자 유형이 아닌 경우 `NULL` |
| `SortOrder` | `INTEGER` | `NOT NULL` | 표시 순서(작은 값이 위) |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 값이 없어도 입력란을 표시할 미디어 종류(비트 플래그 합계: `0`: 없음, `1`: 이미지, `2`: 동영상, `4`: PDF, `8`: 압축 파일, `16`: 폴더 그룹) |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | 값을 입력할 수 없는 미디어 종류(`InputMediaTypes`와 같은 비트 플래그. `0`이면 모든 종류에서 사용 가능) |

### `CustomPropertyChoices`

선택 항목형(`ValueType = 4`) 사용자 지정 속성의 선택 항목 목록입니다.

- **기본 키**: `CustomPropertyChoiceId`
- **외래 키**: `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
- **인덱스**:
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName` (`UNIQUE`): `CustomPropertyId`, `ChoiceName`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 선택 항목 ID(자동 증가) |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | 상위 `CustomProperties.CustomPropertyId` |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | 선택 항목 이름. 같은 `CustomPropertyId` 내에서 대소문자를 구분하지 않고 고유 |
| `SortOrder` | `INTEGER` | `NOT NULL` | 선택 항목 표시 순서(작은 값이 위) |

### `MediaItemCustomProperties`

미디어 항목에 입력한 사용자 지정 속성 값입니다. 값이 없는 파일에는 행을 만들지 않습니다.

- **기본 키**: (`MediaItemId`, `CustomPropertyId`, `Seq`)
- **외래 키**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`) (`ON DELETE CASCADE`)
- **인덱스**:
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`: `CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`: `CustomPropertyChoiceId`, `MediaItemId`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `MediaItems.MediaItemId` |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | 대상 `CustomProperties.CustomPropertyId` |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | 같은 파일 및 속성 내 여러 값의 순번(선택 항목 삭제 시 번호가 빌 수 있음) |
| `Value` | `TEXT` | `NULL`, `NOCASE` | 텍스트 및 날짜 유형의 값(날짜는 `yyyy-MM-dd` 형식). 다른 유형은 `NULL` |
| `NumberValue` | `REAL` | `NULL` | 숫자 및 예/아니요 유형의 값(예/아니요는 `1`과 `0`). 다른 유형은 `NULL` |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | 선택 항목형에서 선택한 `CustomPropertyChoices.CustomPropertyChoiceId`. 다른 유형은 `NULL` |

### `DbVersions`

데이터베이스 스키마 버전을 저장하는 테이블입니다(일반적으로 `Id = 1`인 1행만 있음).

- **기본 키**: `Id`

| 열 | 유형 | 제약 조건 | 설명 |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | 레코드 ID(고정값 `1` 사용) |
| `Version` | `INTEGER` | `NOT NULL` | 현재 데이터베이스 버전 번호(최신은 `20`) |

## JSON으로 저장하는 열

| 열 | 내용 |
| --- | --- |
| `MediaItems.Metadata` | 파일에서 읽은 메타데이터. `{"Entries":[{"Key":"…","Value":"…"}]}` 형식이며 값은 모두 문자열입니다. **메타데이터만 업데이트**로 다시 읽으면 덮어씁니다 |
| `MediaItems.AdditionalInfo` | 현재는 사용하지 않습니다 |
| `Albums.SmartSearchConditionJson` | 스마트 앨범의 검색 조건. `NULL`이면 일반 앨범입니다. 형식은 MediaDeck 내부용이며 버전에 따라 바뀔 수 있으므로 편집하지 마세요. 스마트 앨범에는 `MediaItemAlbums`의 행이 없으며, 파일은 검색 조건으로 모읍니다 |

## 값의 형식

- 문자열은 대소문자를 구분하지 않고 비교합니다(데이터 정렬 `NOCASE`). 태그 이름, 파일 경로, 앨범 경로, 사용자 지정 속성 이름, 선택 항목 이름의 고유성도 이 방식으로 비교합니다.
- 날짜와 시간은 `2026-12-21 13:45:00.1234567` 형식의 문자열입니다.
- `MediaItems`의 각 날짜/시간과 `MediaItemViewHistories.ViewedTime`은 로컬 시각으로 저장되며, `Albums.CreatedTime`, `Albums.LastAccessedTime`, `MediaItemAlbums.AddedTime`은 UTC로 저장됩니다.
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
