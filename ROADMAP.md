# SHARESAFE 프로젝트 로드맵

## 개발 진행 현황

- [x] DAY 01–02. Vite + React + TypeScript 프로젝트 구성 및 GitHub 연결
- [x] DAY 03–05. 화면 골격 및 파일 업로드 UI 구현
- [x] DAY 06. File API를 활용한 TXT 파일 읽기 및 줄 단위 파싱

## 다음 개발 작업

### DAY 07. CSV 파일 파싱 기초 구현

**목표:** CSV 데이터의 구조를 이해하고, PapaParse를 활용해 행과 열 단위로 데이터를 파싱한다.

- [ ] CSV 파일의 기본 구조와 행·열 개념 이해
- [ ] 쉼표, 따옴표, 줄바꿈 등 CSV 문법의 특징 학습
- [ ] 문자열 `split()`만으로 CSV를 처리하기 어려운 이유 이해
- [ ] PapaParse 라이브러리의 역할과 기본 사용법 학습
- [ ] PapaParse 설치
- [ ] `src/features/parser/parseCsv.ts` 생성
- [ ] CSV 파싱 함수 직접 구현
- [ ] 헤더 포함 데이터와 일반 데이터 파싱 확인
- [ ] 빈 데이터 및 잘못된 CSV 입력 예외 처리
- [ ] `npm run build`로 빌드 확인
- [ ] Git 커밋 및 GitHub 푸시

**완료 기준:** CSV 파일을 행·열 구조로 파싱하고, 파싱 결과와 오류 상황을 테스트로 확인한다.

## 이후 개발 순서

1. DAY 08. JSON 파일 파싱 기초 구현 (`parseJson.ts`)
2. DAY 09. TXT·CSV·JSON 파싱 결과의 공통 데이터 구조 설계 (`parserTypes.ts`)
3. DAY 10 이후. 민감정보 탐지 엔진 구현

> 실제 작업량과 학습 진행 상황에 따라 일자별 계획은 조정한다.