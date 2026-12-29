# SHARESAFE 기술 아키텍처

## 1. 프로젝트 개요

SHARESAFE는 CSV, TXT, JSON 파일에 포함된 민감정보를 탐지하고, 사용자가 선택한 항목을 마스킹한 뒤 수정된 파일을 다운로드할 수 있도록 지원하는 웹 서비스입니다.

주요 탐지 대상은 다음과 같습니다.

- 이메일 주소
- 전화번호
- 주민등록번호 형식
- API Key 및 Token 의심 문자열

파일 분석과 마스킹은 프론트엔드에서 처리하도록 설계했습니다.

## 2. 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | React |
| Language | TypeScript |
| Build Tool | Vite |
| CSV Parser | PapaParse |
| Unit / Integration Test | Vitest |
| E2E Test | Playwright |
| Deployment | Vercel |

## 3. 시스템 구조

프로젝트는 화면을 담당하는 Presentation Layer와 실제 기능을 처리하는 Feature Layer로 구성됩니다.

### 3.1 Presentation Layer

사용자와 직접 상호작용하는 화면 및 컴포넌트입니다.

- `App.tsx`: 애플리케이션 진입 및 전체 화면 구성
- `DashboardPage.tsx`: 메인 대시보드
- `AppLayout.tsx`: 공통 레이아웃
- `Header.tsx`: 상단 영역
- `Footer.tsx`: 하단 영역
- `FileUpload.tsx`: 파일 업로드 및 검사 흐름 제어
- `FindingList.tsx`: 탐지 결과 목록
- `RiskSummaryCard.tsx`: 위험도 요약
- `MaskingPreview.tsx`: 원본 및 마스킹 결과 비교

### 3.2 Feature Layer

기능별로 디렉터리를 분리하여 핵심 로직을 관리합니다.

```text
src/
├── components/
├── features/
│   ├── detection/
│   ├── file/
│   ├── masking/
│   ├── parser/
│   └── scan/
├── pages/
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## 4. 주요 모듈 역할

### 4.1 File

파일 입력과 유효성 검사를 담당합니다.

- `fileValidator.ts`: 파일 크기 및 확장자 검사
- `fileReader.ts`: 파일 내용 읽기

현재 허용하는 확장자는 CSV, TXT, JSON이며 파일 크기는 최대 10MB입니다.

### 4.2 Parser

파일 형식에 따라 데이터를 파싱하고 민감정보 탐지에 필요한 위치 정보를 생성합니다.

- `parseTxt.ts`: TXT 파일 파싱
- `parseCsv.ts`: CSV 파일 파싱
- `parseJson.ts`: JSON 파일 파싱
- `parserTypes.ts`: 공통 파서 타입 정의

각 파서는 파싱된 데이터와 위치 정보를 반환합니다.

위치 정보는 파일 형식에 따라 다음과 같이 구분합니다.

- TXT: 줄 번호
- CSV: 행 번호, 데이터 행 인덱스, 열 번호, 헤더
- JSON: JSONPath

### 4.3 Detection

민감정보 패턴을 탐지하고 위험도를 분류합니다.

- `emailDetector.ts`: 이메일 탐지
- `phoneDetector.ts`: 전화번호 탐지
- `rrnDetector.ts`: 주민등록번호 형식 탐지
- `tokenDetector.ts`: API Key 및 Token 의심 문자열 탐지
- `detectionEngine.ts`: 탐지기 통합
- `riskRules.ts`: 탐지 유형별 위험도 규칙
- `riskClassifier.ts`: 위험도 분류 및 집계

### 4.4 Scan

파일 읽기부터 파싱, 탐지, 위험도 집계까지의 검사 과정을 통합합니다.

- `scanService.ts`: 검사 서비스
- `FindingList.tsx`: 탐지 결과 표시
- `RiskSummaryCard.tsx`: 위험도별 탐지 개수 표시

### 4.5 Masking

사용자가 선택한 탐지 항목을 마스킹하고 수정된 파일을 생성합니다.

- `maskEmail.ts`: 이메일 마스킹
- `maskPhone.ts`: 전화번호 마스킹
- `maskRrn.ts`: 주민등록번호 마스킹
- `maskToken.ts`: 토큰 마스킹
- `maskingEngine.ts`: 마스킹 함수 통합
- `applyMasking.ts`: 파싱 데이터에 선택된 마스킹 적용
- `exportMaskedFile.ts`: 수정된 파일 다운로드
- `MaskingPreview.tsx`: 마스킹 전후 결과 비교

## 5. 주요 데이터 구조

### 5.1 ParserLocation

파싱 결과에서 민감정보가 발견된 위치를 나타내는 공통 타입입니다.

```ts
export type TxtLocation = {
    type: 'txt'
    lineNumber: number
    value: string
}

export type CsvLocation = {
    type: 'csv'
    row: number
    dataRowIndex: number
    column: number
    header: string | null
    value: string
}

export type JsonLocation = {
    type: 'json'
    path: string
    value: string
}

export type ParserLocation =
    | TxtLocation
    | CsvLocation
    | JsonLocation
```

### 5.2 DetectionResult

민감정보 탐지 결과를 나타내는 타입입니다.

```ts
export type DetectionType =
    | 'email'
    | 'phone'
    | 'rrn'
    | 'token'

export type RiskLevel =
    | 'high'
    | 'medium'
    | 'low'

export type DetectionResult = {
    id: string
    type: DetectionType
    value: string
    preview: string
    location: ParserLocation
    start: number
    end: number
    riskLevel: RiskLevel
}
```

`start`와 `end`는 해당 문자열에서 탐지된 값의 시작 및 종료 인덱스를 나타냅니다.

### 5.3 ScanResult

검사 서비스가 반환하는 결과입니다.

```ts
{
    fileName: string
    fileType: 'csv' | 'txt' | 'json'
    parsedData: unknown
    detections: DetectionResult[]
    summary: {
        total: number
        high: number
        medium: number
        low: number
    }
}
```

## 6. 데이터 처리 흐름

SHARESAFE의 전체 검사 및 마스킹 과정은 다음과 같습니다.

1. 사용자가 파일을 업로드합니다.
2. 파일의 크기와 확장자 등을 검사합니다.
3. 파일 내용을 읽습니다.
4. 파일 확장자에 맞는 파서를 실행합니다.
5. 파싱 결과에서 문자열과 위치 정보를 추출합니다.
6. 민감정보 탐지 엔진이 각 패턴을 검사합니다.
7. 탐지 결과에 위험도를 분류합니다.
8. 검사 결과를 화면에 표시합니다.
9. 사용자가 마스킹할 항목을 선택합니다.
10. 선택된 항목에 마스킹을 적용합니다.
11. 원본 데이터와 수정 데이터를 비교합니다.
12. 수정된 파일을 다운로드합니다.

## 7. 데이터 보호 설계

### 7.1 원본 데이터 보존

마스킹 과정에서 원본 데이터를 직접 수정하지 않습니다.

`applyMasking.ts`에서는 `structuredClone()`을 사용하여 파싱된 데이터를 복제한 뒤, 복제된 데이터에 마스킹을 적용합니다.

따라서 원본 데이터와 수정된 데이터는 별도로 관리됩니다.

### 7.2 선택 항목 기반 마스킹

사용자가 선택한 탐지 항목의 ID를 기준으로 마스킹을 적용합니다.

선택하지 않은 항목은 원래 값을 유지합니다.

### 7.3 파일 다운로드

마스킹된 데이터는 원래 파일 형식에 맞춰 다시 생성합니다.

- CSV: PapaParse의 `unparse()` 사용
- TXT: 문자열을 줄바꿈으로 결합
- JSON: `JSON.stringify()` 사용

생성된 파일은 Blob 객체를 이용해 다운로드합니다.

파일명에는 `_masked`를 추가합니다.

## 8. 테스트 구조

기능별 단위 테스트와 통합 테스트, 브라우저 기반 E2E 테스트를 구성했습니다.

### 8.1 Vitest

- 파일 유효성 검사
- TXT, CSV, JSON 파싱
- 민감정보 탐지
- 위험도 분류
- 마스킹 로직
- 파일 검사 서비스
- 통합 마스킹 처리

### 8.2 Playwright

- 메인 화면 표시
- 파일 업로드
- 민감정보 탐지 결과 확인
- 마스킹 및 다운로드
- 잘못된 파일 처리
- 다양한 화면 크기에서 반응형 확인

## 9. 설계 고려 사항

### 9.1 기능별 책임 분리

파일 처리, 파싱, 탐지, 위험도 분류, 마스킹 기능을 별도 모듈로 분리했습니다.

이를 통해 각 기능을 독립적으로 테스트하고 수정할 수 있도록 구성했습니다.

### 9.2 파일 형식별 위치 정보 통합

CSV, TXT, JSON은 데이터 구조가 서로 다르기 때문에 위치 정보도 다르게 관리합니다.

`ParserLocation`이라는 공통 타입을 사용하여 탐지 엔진에서 파일 형식에 관계없이 탐지 결과를 처리할 수 있도록 설계했습니다.

### 9.3 원본 데이터와 수정 데이터 분리

마스킹 결과가 원본 데이터에 영향을 주지 않도록 복제된 데이터에만 수정 작업을 적용합니다.

이를 통해 사용자가 마스킹 전후 데이터를 비교하고 수정된 파일을 별도로 다운로드할 수 있도록 구성했습니다.