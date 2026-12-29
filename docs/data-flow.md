# SHARESAFE 데이터 처리 흐름도

## 1. 전체 데이터 처리 구조

SHARESAFE는 사용자가 업로드한 CSV, TXT, JSON 파일을 브라우저에서 읽고, 파싱 및 민감정보 탐지를 진행합니다.

탐지 결과 중 사용자가 선택한 항목에만 마스킹을 적용하고, 수정된 데이터를 파일로 생성하여 다운로드합니다.

## 2. 전체 처리 흐름

```mermaid
flowchart TD
    A[사용자 파일 업로드] --> B[파일 유효성 검사]
    B -->|유효하지 않음| C[오류 메시지 표시]
    B -->|유효함| D[파일 내용 읽기]

    D --> E{파일 확장자 확인}

    E -->|TXT| F[parseTxt]
    E -->|CSV| G[parseCsv]
    E -->|JSON| H[parseJson]

    F --> I[ParserResult 반환]
    G --> I
    H --> I

    I --> J[민감정보 탐지 엔진]
    J --> K[탐지 결과 생성]
    K --> L[위험도 분류]
    L --> M[검사 결과 화면 표시]

    M --> N[사용자 마스킹 항목 선택]
    N --> O[applyMasking]
    O --> P[마스킹 결과 생성]
    P --> Q[원본과 수정 결과 비교]
    Q --> R[수정 파일 다운로드]
```

## 3. 파일 업로드 및 유효성 검사

### 관련 파일

- `src/components/FileUpload.tsx`
- `src/features/file/fileValidator.ts`
- `src/features/file/fileReader.ts`

### 처리 과정

1. 사용자가 파일을 선택하거나 드래그 앤 드롭으로 업로드합니다.
2. 파일 크기와 확장자를 검사합니다.
3. 빈 파일, 10MB 초과 파일, 지원하지 않는 확장자는 거부합니다.
4. 유효한 파일은 `file.text()`를 통해 문자열로 읽습니다.

### 유효성 검사 기준

| 검사 항목 | 기준 |
|---|---|
| 파일 크기 | 최대 10MB |
| 빈 파일 | 업로드 거부 |
| CSV | 허용 |
| TXT | 허용 |
| JSON | 허용 |
| 기타 확장자 | 업로드 거부 |

## 4. 파일 파싱

### 관련 파일

- `src/features/parser/parseTxt.ts`
- `src/features/parser/parseCsv.ts`
- `src/features/parser/parseJson.ts`
- `src/features/parser/parserTypes.ts`

파일 확장자에 따라 적절한 파서를 실행합니다.

| 파일 형식 | 파싱 방식 | 위치 정보 |
|---|---|---|
| TXT | 줄 단위 분리 | 줄 번호 |
| CSV | PapaParse 활용 | 행 번호, 열 번호 |
| JSON | JSON.parse 및 재귀 탐색 | JSONPath |

파싱 결과는 `ParserResult` 구조로 관리합니다.

```ts
export type ParserResult<T> = {
    data: T
    locations: ParserLocation[]
    errors: string[]
}
```

각 파서는 파싱된 데이터와 문자열 위치 정보를 반환합니다.

## 5. 민감정보 탐지

### 관련 파일

- `src/features/detection/detectionEngine.ts`
- `src/features/detection/emailDetector.ts`
- `src/features/detection/phoneDetector.ts`
- `src/features/detection/rrnDetector.ts`
- `src/features/detection/tokenDetector.ts`

탐지 엔진은 파서가 반환한 위치 정보를 전달받아 각 탐지기를 실행합니다.

```mermaid
flowchart TD
    A[ParserLocation 배열] --> B[detectionEngine]
    B --> C[emailDetector]
    B --> D[phoneDetector]
    B --> E[rrnDetector]
    B --> F[tokenDetector]

    C --> G[탐지 결과 통합]
    D --> G
    E --> G
    F --> G

    G --> H[DetectionResult 배열]
```

### 탐지 대상

| 유형 | 탐지 대상 |
|---|---|
| email | 이메일 주소 |
| phone | 전화번호 형식 |
| rrn | 주민등록번호 형식 |
| token | API Key 및 Token 의심 문자열 |

탐지된 문자열은 `DetectionResult`에 저장됩니다.

주요 속성은 다음과 같습니다.

- `id`: 탐지 결과 식별자
- `type`: 탐지 유형
- `value`: 탐지된 문자열
- `preview`: 화면 표시용 미리보기
- `location`: 파일 내 위치
- `start`: 탐지 문자열 시작 인덱스
- `end`: 탐지 문자열 종료 인덱스
- `riskLevel`: 위험도

## 6. 위험도 분류

### 관련 파일

- `src/features/detection/riskRules.ts`
- `src/features/detection/riskClassifier.ts`

탐지 유형에 따라 위험도를 분류합니다.

| 탐지 유형 | 위험도 |
|---|---|
| 이메일 | Medium |
| 전화번호 | Medium |
| 주민등록번호 | High |
| API Key / Token | High |

분류 결과는 전체 탐지 개수와 위험도별 개수로 집계합니다.

```ts
{
    total: number
    high: number
    medium: number
    low: number
}
```

## 7. 마스킹 처리

### 관련 파일

- `src/features/masking/maskingEngine.ts`
- `src/features/masking/applyMasking.ts`
- `src/features/masking/maskEmail.ts`
- `src/features/masking/maskPhone.ts`
- `src/features/masking/maskRrn.ts`
- `src/features/masking/maskToken.ts`

사용자가 선택한 탐지 결과의 ID를 기준으로 마스킹을 적용합니다.

```mermaid
flowchart TD
    A[파싱된 원본 데이터] --> B[structuredClone으로 복제]
    B --> C[선택된 탐지 ID 확인]
    C --> D[파일 내 위치 확인]
    D --> E[탐지된 문자열 교체]
    E --> F[마스킹 데이터 반환]
    A --> G[원본 데이터 유지]
```

### 마스킹 예시

| 유형 | 원본 예시 | 마스킹 결과 |
|---|---|---|
| 이메일 | user@example.com | u**r@example.com |
| 전화번호 | 010-1234-5678 | 010-****-5678 |
| 주민등록번호 | 900101-1234567 | 900101-1****** |
| Token | 테스트용 토큰 문자열 | [REDACTED_TOKEN] |

선택하지 않은 항목은 원래 값을 유지합니다.

## 8. 파일 내보내기

### 관련 파일

- `src/features/masking/exportMaskedFile.ts`
- `src/features/masking/components/MaskingPreview.tsx`

마스킹된 데이터는 원본 파일 형식에 맞춰 다시 생성합니다.

| 파일 형식 | 내보내기 방식 |
|---|---|
| CSV | PapaParse `unparse()` |
| TXT | `join('\n')` |
| JSON | `JSON.stringify()` |

생성한 데이터는 Blob 객체로 변환하고 브라우저 다운로드를 실행합니다.

다운로드 파일명에는 `_masked`가 추가됩니다.

예시:

```text
sample.csv
sample_masked.csv
```

## 9. 주요 데이터 흐름 요약

| 단계 | 담당 모듈 | 입력 | 출력 |
|---|---|---|---|
| 파일 검사 | fileValidator | File | 유효성 검사 결과 |
| 파일 읽기 | fileReader | File | 문자열 |
| 파일 파싱 | parser | 문자열 | ParserResult |
| 민감정보 탐지 | detectionEngine | ParserLocation[] | DetectionResult[] |
| 위험도 분류 | riskClassifier | DetectionResult[] | 위험도 및 집계 |
| 마스킹 | applyMasking | 원본 데이터, 탐지 결과, 선택 ID | 수정 데이터 |
| 파일 생성 | exportMaskedFile | 수정 데이터 | 다운로드 파일 |

## 10. 데이터 처리 설계의 핵심

1. 파일 형식별 파싱 로직을 분리합니다.
2. 공통 위치 타입을 사용하여 탐지 엔진의 재사용성을 높입니다.
3. 탐지 로직과 마스킹 로직을 별도 모듈로 관리합니다.
4. 사용자가 선택한 항목에만 마스킹을 적용합니다.
5. 원본 데이터와 수정 데이터를 분리하여 원본을 보존합니다.
6. 수정된 데이터를 원래 파일 형식에 맞춰 다운로드합니다.