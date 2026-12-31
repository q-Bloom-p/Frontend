<p align="center">
  <img src="./public/logo.svg" alt="Bloom Logo" width="160" />
</p>

<div align="center">

# Bloom Web

</div>

<br/>

<div>

## 🌸 Bloom : 찍어서 알아보고, 모아서 기억하고, 지도에서 찾아보는 꽃 발견 서비스

> **"Bloom = 꽃이 피다"** : 앨범에는 내가 찍은 꽃이 모이고, 지도에는 모두의 꽃 발견이 쌓여요.

</div>

<br/>

<div>

## 📌 Bloom은 이런 서비스예요

> **일상에서 만난 꽃을 찍어 이름을 알아보고 도감에 모으며, 최근 꽃이 발견된 곳까지 찾아보는 웹 서비스**

### 📷 꽃을 찍는 순간 이름까지 알기

> 구도 가이드에 맞춰 꽃을 찍으면 요정 '루미'가 이름과 꽃말을 알려줘요.

검색 앱으로 옮겨 가지 않아도 한 번의 촬영으로 지나치던 꽃을 알아볼 수 있어요.

### 📖 찍은 꽃을 바로 모아 보기

> 사진은 앨범에 꽃 종류별로 정리되고 발견한 꽃은 도감에 하나씩 채워져요.

내가 만난 꽃을 한곳에서 감상하고 아직 못 만난 꽃을 찾는 재미도 있어요.

### 🗺️ 꽃 보러 갈 곳 찾기

> 다른 사용자들이 최근에 꽃을 발견한 장소를 지도에서 볼 수 있어요.

꽃 구경 갈 곳을 쉽게 찾고, 그곳에서 찍은 꽃으로 지도를 함께 채워가요.

</div>

<br/>

<div>

## 💻 기술 스택

| **역할**             | **종류**                                                                                                                                                                                                                                                                                                                        | **선정 이유**                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Library              | <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=React&logoColor=white">                                                                                                                                                                                                                            | 컴포넌트 기반 구조로 재사용성과 유지보수성이 높아 개발 효율을 극대화 가능                                                                    |
| Programming Language | <img src="https://img.shields.io/badge/typescript-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>                                                                                                                                                                                                                 | 정적 타입을 제공하여 코드의 안정성과 가독성을 높이고, 개발 중 오류를 사전에 방지할 수 있어 유지보수에 유리                                   |
| Styling              | <img src="https://img.shields.io/badge/tailwindcss-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white">                                                                                                                                                                                                                | 유틸리티 클래스 기반의 스타일링으로 반복되는 CSS 코드 작성을 줄이고, 빠르고 일관된 UI 구현 가능                                              |
| Data Fetching        | <img src="https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=Axios&logoColor=white">                                                                                                                                                                                                                            | 직관적인 API 사용법과 자동 JSON 변환 기능으로 비동기 통신이 간편                                                                             |
| State Management     | <img src="https://img.shields.io/badge/TanStackQuery-FF4154?style=for-the-badge&logo=reactquery&logoColor=white"> <img src="https://img.shields.io/badge/Zustand-black?style=for-the-badge&logoColor=white">                                                                                                                    | 서버 상태는 TanStack Query의 캐싱과 동기화 기능을 통해 효율적으로 관리하고, 전역 상태는 Zustand를 활용해 최소한의 보일러플레이트로 관리 가능 |
| Form                 | <img src="https://img.shields.io/badge/React%20Hook%20Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white">                                                                                                                                                                                                      | 최소한의 리렌더링으로 폼 상태를 관리하고, 유효성 검사를 간편하게 처리 가능                                                                   |
| Routing              | <img src="https://img.shields.io/badge/ReactRouter-CA4245?style=for-the-badge&logo=ReactRouter&logoColor=white">                                                                                                                                                                                                                | SPA에 최적화된 라우팅 기능 제공, 선언적 방식으로 라우트를 쉽게 구성 가능                                                                     |
| Formatting           | <img src="https://img.shields.io/badge/eslint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white"> <img src="https://img.shields.io/badge/prettier-000000?style=for-the-badge&logo=prettier&logoColor=F7B93E"> <img src="https://img.shields.io/badge/stylelint-263238?style=for-the-badge&logo=stylelint&logoColor=white"> | 코드 스타일을 통일하고 잠재적인 오류를 사전에 방지하여 협업 시 효율성을 높임                                                                 |
| Git Hooks            | <img src="https://img.shields.io/badge/husky-042C60?style=for-the-badge&logo=git&logoColor=white"> <img src="https://img.shields.io/badge/lint--staged-000000?style=for-the-badge&logoColor=white">                                                                                                                             | 커밋 전 staged 파일에만 lint · format을 자동 적용해 컨벤션에 어긋난 코드가 올라가는 것을 방지                                                |
| Code Review          | <img src="https://img.shields.io/badge/CodeRabbit-FF570A?style=for-the-badge&logo=coderabbit&logoColor=white">                                                                                                                                                                                                                  | PR마다 AI 기반 자동 코드 리뷰로 일관된 코드 품질 유지                                                                                        |
| Package Manager      | <img src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white">                                                                                                                                                                                                                                | Node 기본 패키지 매니저로 별도 설치 없이 안정적으로 의존성 관리 가능                                                                         |
| Bundler              | <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=Vite&logoColor=white">                                                                                                                                                                                                                              | 빠른 서버 시작과 모듈 번들링 성능으로 개발 생산성을 향상                                                                                     |

</div>

<br/>

<div>

## 🧩 Package Manager

- **Node 버전**
  - v22.20.0

- **npm 명령어 예시**

```
npm install            # 전체 설치
npm install 라이브러리   # 라이브러리 설치
npm run dev            # 개발 서버 실행
npm run build          # 타입 체크 + 프로덕션 빌드
npm run preview        # 빌드 결과 로컬 미리보기
npm run lint           # ESLint 검사
```

</div>

<br/>

<div>

## 🔗 Git Convention

### 📌 Git Flow

```
  develop ← 작업 브랜치
```

- `main branch` : 배포 브랜치
- `develop branch` : 개발 브랜치, feature 브랜치가 merge됨
- `feature / chore / refactor branch` : 개발 브랜치

  <br/>

### ✨ Flow

- 이슈 생성
- 이슈 번호에 맞게 `develop` 브랜치에서 새로운 브랜치 생성
- 작업 완료 후 커밋 컨벤션에 맞게 커밋
- PR 생성
- 코드 리뷰 후 `develop` 브랜치로 병합
  - 최소 1명 승인 후 `develop` 브랜치로 머지

  <br/>

### 🌿 Branch Naming Convention

- **구조**: `브랜치종류/#이슈번호-기능설명`
- **구분자**: 하이픈(`-`) 사용

| Prefix     | 설명               |
| ---------- | ------------------ |
| `init`     | 초기 프로젝트 세팅 |
| `feat`     | 새로운 기능 추가   |
| `fix`      | 버그 수정          |
| `docs`     | 문서 변경          |
| `style`    | UI 수정            |
| `refactor` | 코드 리팩토링      |
| `test`     | 테스트 코드 관련   |
| `chore`    | 설정 파일 변경     |
| `hotfix`   | 긴급한 버그 수정   |
| `deploy`   | 배포 관련 작업     |

  <br/>

### 🔥 Commit Message Convention

- **구조**: `prefix: 상세설명 (#이슈번호)`
- **예시**
  - `init: 프로젝트 초기 세팅 (#1)`
  - `feat: 로그인 페이지 개발 (#2)`

| Prefix     | 설명               |
| ---------- | ------------------ |
| `init`     | 초기 프로젝트 세팅 |
| `feat`     | 새로운 기능 추가   |
| `fix`      | 버그 수정          |
| `docs`     | 문서 변경          |
| `style`    | UI 수정            |
| `refactor` | 코드 리팩토링      |
| `test`     | 테스트 코드 관련   |
| `chore`    | 설정 파일 변경     |
| `hotfix`   | 긴급한 버그 수정   |
| `deploy`   | 배포 관련 작업     |

  <br/>

<div>

## 📂 프로젝트 구조

```
📦 Bloom
┣ 📂 .github                    # 이슈 · PR 템플릿
┣ 📂 .husky                     # 커밋 훅 (lint-staged)
┣ 📂 public                     # 파비콘 등 정적 파일
┣ 📂 src
┃ ┣ 📂 apis                     # axios 인스턴스, API 함수
┃ ┣ 📂 components
┃ ┃ ┗ 📂 common                 # 공통 컴포넌트
┃ ┣ 📂 constants                # 상수
┃ ┣ 📂 hooks                    # 커스텀 훅
┃ ┣ 📂 layouts                  # 공통 레이아웃
┃ ┣ 📂 pages                    # 도메인별 라우팅 페이지
┃ ┃ ┣ 📂 album                  # 앨범 (목록 / 사진 상세 / 꽃다발)
┃ ┃ ┣ 📂 auth                   # 로그인 · 약관 동의
┃ ┃ ┣ 📂 collection             # 도감 (목록 / 꽃 상세)
┃ ┃ ┣ 📂 home                   # 홈 (카메라)
┃ ┃ ┣ 📂 map                    # 꽃 지도
┃ ┃ ┗ 📂 mypage                 # 마이페이지 · 설정
┃ ┣ 📂 routes                   # 라우팅 정의
┃ ┣ 📂 stores                   # Zustand 전역 상태
┃ ┣ 📂 types                    # TypeScript 타입
┃ ┣ 📂 utils                    # 유틸 함수
┃ ┗ 📜 index.css                # 디자인 토큰 (색상 · 글꼴)
┗ 📜 설정 파일                   # .coderabbit.yaml, .prettierrc, .stylelintrc, eslint.config.js, tsconfig.*, vite.config.ts
```

</div>
