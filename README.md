# SHARESAFE

> 민감정보가 포함된 파일을 브라우저에서 검사하고, 원하는 항목만 마스킹하여 수정된 파일을 다운로드할 수 있는 웹 서비스

<https://sharesafe-kv3a93she-peaxxt.vercel.app>

## 1. 프로젝트 소개

SHARESAFE는 파일에 포함된 개인정보 및 민감정보를 탐지하고, 사용자가 선택한 항목을 마스킹할 수 있도록 지원하는 웹 서비스입니다.

CSV, TXT, JSON 파일을 업로드하면 이메일, 전화번호, 주민등록번호 형식, API Key 및 Token 패턴을 검사합니다.

탐지 결과는 위험도에 따라 분류되며, 사용자는 원하는 항목만 선택하여 마스킹한 뒤 수정된 파일을 다운로드할 수 있습니다.

**주요 목표**
- 파일에 포함된 민감정보 탐지
- 탐지된 정보의 위치와 위험도 제공
- 사용자가 선택한 항목만 개별 마스킹
- 원본 데이터를 유지하면서 수정된 파일 별도 생성
- 브라우저 내부에서 파일 처리

## 2. 주요 기능

### 파일 업로드 및 검사
- CSV, TXT, JSON 파일 지원
- 파일 확장자 및 크기 검증
- 빈 파일 업로드 방지
- 최대 파일 크기 10MB 제한
- 파일 형식에 따른 자동 파싱

### 민감정보 탐지

| 탐지 유형 | 설명 | 위험도 |
|---|---|---|
| 이메일 | 이메일 주소 패턴 | Medium |
| 전화번호 | 국내 전화번호 패턴 | Medium |
| 주민등록번호 | 주민등록번호 형식 패턴 | High |
| API Key / Token | API 키 및 토큰 의심 패턴 | High |

### 검사 결과
- 전체 탐지 건수 표시
- 위험도별 탐지 건수 표시
- 탐지 유형 및 위치 표시
- CSV 행·열 위치 표시
- JSONPath 기반 데이터 위치 표시

### 민감정보 마스킹
- 탐지 항목별 선택 및 해제
- 선택한 항목만 마스킹
- 원본 데이터와 마스킹 결과 비교
- 원본 데이터 불변성 유지

### 파일 다운로드
- 마스킹된 CSV 다운로드
- 마스킹된 TXT 다운로드
- 마스킹된 JSON 다운로드
- 원본 파일과 별도 파일 생성

## 3. 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | React |
| Language | TypeScript |
| Build Tool | Vite |
| CSV Parser | PapaParse |
| Unit / Integration Test | Vitest |
| E2E Test | Playwright |
| Deployment | Vercel |

## 4. 배포

**배포 서비스:** Vercel

**서비스 주소:**
<https://sharesafe-kv3a93she-peaxxt.vercel.app>

Vercel을 통해 배포했으며, 배포된 서비스에 직접 접속하여 주요 기능의 정상 작동을 확인했습니다.

## 5. 실행 방법

### 1) 저장소 복제

```bash
git clone https://github.com/peaxxt310/SHARESAFE.git
```

### 2) 프로젝트 폴더 이동

```bash
cd SHARESAFE
```

### 3) 패키지 설치

```bash
npm install
```

### 4) 개발 서버 실행

```bash
npm run dev
```

브라우저에서 터미널에 표시되는 로컬 주소로 접속합니다.

## 6. 테스트

### Vitest

전체 단위 및 통합 테스트 실행:

```bash
npm test -- --run
```

### Playwright

브라우저 기반 E2E 테스트 실행:

```bash
npx playwright test
```

### TypeScript 검사

```bash
npx tsc --noEmit
```

### 프로덕션 빌드

```bash
npm run build
```

### 테스트 결과

| 테스트 구분 | 결과 |
|---|---:|
| Vitest 테스트 파일 | 18개 통과 |
| Vitest 테스트 | 80개 통과 |
| Playwright E2E 테스트 | 13개 통과 |
| 전체 테스트 | 93개 통과 |

추가로 TypeScript 검사와 프로덕션 빌드를 완료했습니다.

## 7. 개인정보 보호 및 데이터 처리

SHARESAFE는 업로드된 파일을 브라우저 내부에서 처리하도록 설계했습니다.

- 파일 내용을 외부 서버로 업로드하는 기능을 구현하지 않았습니다.
- 외부 AI 분석 API를 사용하지 않습니다.
- 탐지된 실제 문자열이나 비밀키 값을 콘솔에 출력하지 않도록 설계했습니다.
- 마스킹 결과는 원본 데이터와 분리하여 생성합니다.

개발 및 테스트에는 실제 개인정보나 실제 API Key 대신 가상의 테스트 데이터를 사용하는 것을 권장합니다.

단, 정규식 기반 탐지 방식이므로 모든 민감정보를 완벽하게 탐지하거나 제거한다고 보장하지 않습니다.

## 8. 프로젝트 구조

```text
SHARESAFE/
├── docs/
│   ├── architecture.md
│   ├── data-flow.md
│   └── detection-and-masking.md
├── e2e/
│   ├── fixtures/
│   ├── home.spec.ts
│   ├── upload.spec.ts
│   └── responsive.spec.ts
├── src/
│   ├── components/
│   ├── features/
│   │   ├── detection/
│   │   ├── file/
│   │   ├── masking/
│   │   ├── parser/
│   │   └── scan/
│   ├── pages/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── playwright.config.ts
├── package.json
├── README.md
└── vite.config.ts
```

## 9. 기술 문서

프로젝트의 설계 및 주요 처리 로직은 다음 문서에 정리했습니다.

| 문서 | 설명 |
|---|---|
| [시스템 아키텍처](docs/architecture.md) | 프로젝트 구조, 기술 스택, 주요 모듈 및 데이터 구조 |
| [데이터 처리 흐름](docs/data-flow.md) | 파일 업로드부터 탐지, 마스킹, 다운로드까지의 처리 과정 |
| [탐지 및 마스킹 정책](docs/detection-and-masking.md) | 탐지 패턴, 위험도 분류, 마스킹 기준 및 한계 |

## 10. 개발 진행 현황

- [x] 프로젝트 기본 구성
- [x] 화면 및 공통 레이아웃
- [x] 파일 입력 및 유효성 검사
- [x] CSV / TXT / JSON 파서 구현
- [x] 민감정보 탐지 엔진
- [x] 검사 결과 및 위험도 분류
- [x] 민감정보 마스킹
- [x] 마스킹 파일 다운로드
- [x] 단위 및 통합 테스트
- [x] Playwright E2E 테스트
- [x] 반응형 화면 테스트
- [x] Vercel 배포 및 서비스 접속 확인
- [x] 기술 문서 작성

---

## License

개인 프로젝트