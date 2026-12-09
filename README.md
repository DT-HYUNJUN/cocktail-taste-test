# 🍸 Cocktail Taste Test | 칵테일 취향 테스트

**취향을 발견하고, 나에게 맞는 칵테일을 찾다.**

<p align="center">
  <a href="https://www.cocktailtaste.site/">
    <img src="docs/assets/readme/optimized/hero.webp" alt="Cocktail Taste Test 프로젝트 대표 배너" width="100%" />
  </a>
</p>

<p align="center">
  <a href="https://www.cocktailtaste.site/"><strong>🌐 서비스 바로가기</strong></a>
</p>

8개의 취향 질문을 통해 사용자의 맛과 향에 대한 선호도를 분석하고, 결정론적 추천 알고리즘을 기반으로 개인화된 칵테일과 추천 이유를 제공하는 웹 서비스입니다.

## 목차

- [프로젝트 개요](#1-프로젝트-개요)
- [주요 기능](#2-주요-기능)
- [기술 스택](#3-기술-스택)
- [시스템 아키텍처](#4-시스템-아키텍처)
- [핵심 기술적 의사결정](#5-핵심-기술적-의사결정)
- [Harness Engineering 및 품질 관리](#6-harness-engineering-및-품질-관리)
- [프로젝트 구조 및 실행 방법](#7-프로젝트-구조-및-실행-방법)
- [프로젝트 회고](#8-프로젝트-회고)

## 1. 프로젝트 개요

| 항목        | 내용                                                   |
| ----------- | ------------------------------------------------------ |
| 개발 기간   | 2026.09 ~ 2026.11                                      |
| 개발 인원   | 1인                                                    |
| 담당 범위   | 기획, 도메인 설계, Frontend, Backend, Database, DevOps |
| 개발 방법론 | Harness Engineering 기반 AI 협업 개발                  |
| 서비스 주소 | https://www.cocktailtaste.site/                        |

### 기획 배경

칵테일에 익숙하지 않은 사용자는 칵테일의 이름이나 재료만으로 자신의 취향에 맞는 메뉴를 선택하기 어렵습니다.

전문적인 주류 지식 없이도 일상적인 맛과 향에 대한 선호도를 기반으로 자신에게 어울리는 칵테일을 발견할 수 있도록 서비스를 기획했습니다.

단순한 인기순 추천이나 무작위 추천이 아닌, 사용자의 취향을 분석하고 추천 근거를 함께 제공하는 것을 핵심 가치로 설정했습니다.

### 개발 목적

AI 활용 개발 경험을 요구하는 채용 공고가 증가하는 환경에서, 단순한 코드 생성을 넘어 AI와 체계적으로 협업하는 개발 방식을 경험하고자 시작한 프로젝트입니다.

AI를 활용하여 프론트엔드뿐만 아니라 백엔드, 데이터베이스, 클라우드 인프라까지 개발 범위를 확장하고, 서비스의 기획부터 배포 및 운영까지 전체 생명주기를 이해하는 것을 목표로 했습니다.

### 프로젝트 하이라이트

- **Recommendation Domain** — 5개 맛 지표와 범주형 취향 정보를 활용한 결정론적 추천 알고리즘 설계
- **Frontend Architecture** — Zustand와 TanStack Query의 책임 분리, 상태 복구 및 API 경계 설계
- **Harness Engineering** — AGENTS.md, 도메인 불변 조건, 아키텍처 검증 및 자동화된 Quality Gate 구축
- **Full-stack Deployment** — AWS 서버리스 기반 서비스 배포, 모니터링 및 암호화 백업 환경 구성

## 2. 주요 기능

### 취향 테스트

회원가입 없이 8개의 질문을 통해 사용자의 맛과 향에 대한 선호도를 분석합니다.

<table>
  <tr>
    <th>단일 선택 질문</th>
    <th>다중 선택 질문</th>
  </tr>
  <tr>
    <td align="center" valign="top">
      <img src="docs/assets/readme/optimized/assessment-single.webp" width="260" alt="단일 선택 취향 질문 화면" />
    </td>
    <td align="center" valign="top">
      <img src="docs/assets/readme/optimized/assessment-multiple.webp" width="260" alt="다중 선택 향미 질문 화면" />
    </td>
  </tr>
</table>

- 질문 유형에 따른 단일·다중 선택 인터랙션
- 진행률 표시 및 이전 답변 수정
- 선택 개수 및 답변 유효성 검증
- 새로고침 이후 테스트 진행 상태 복구

### 취향 분석 및 맞춤형 추천

5개의 핵심 맛 지표와 선호·비선호 향미, 베이스 주종을 분석하여 사용자에게 어울리는 칵테일을 추천합니다.

<p align="center">
  <img src="docs/assets/readme/optimized/result-desktop.webp" width="900" alt="칵테일 추천 및 취향 분석 결과 화면" />
</p>

- Taste Profile을 레이더 차트와 수치로 시각화
- 사용자 취향에 기반한 칵테일 추천
- 추천 결과와 함께 실제 일치 근거 제공
- 추천 결과 새로고침 복구 및 테스트 재시작

### 결과 공유

추천 결과를 공개 URL 또는 이미지 형태로 공유할 수 있습니다.

<p align="center">
  <img src="docs/assets/readme/optimized/share-image.webp" width="600" alt="Canvas API를 활용해 생성한 칵테일 추천 공유 이미지" />
</p>

- Canvas API 기반 결과 이미지 생성
- 공개 결과 URL을 통한 추천 결과 조회
- 서버에서 검증된 추천 결과 스냅샷 저장
- 원본 Assessment 답변을 저장하지 않는 공유 정책

관련 코드: [Result Image Generation](apps/web/src/features/recommendation/lib/create-result-image.ts) · [Shared Results API](apps/api/src/shared-results)

관련 문서: [Shared Recommendation Results](docs/architecture/shared-results.md)

> 상단 Hero는 서비스 디자인을 기반으로 제작한 AI 목업이며, 주요 기능에 사용된 UI 이미지는 Playwright로 촬영한 실제 서비스 화면입니다.

## 3. 기술 스택

| 분류             | 기술                                                      |
| ---------------- | --------------------------------------------------------- |
| Frontend         | Next.js 16, React 19, TypeScript, Tailwind CSS            |
| State Management | TanStack Query, Zustand                                   |
| Backend          | NestJS, TypeORM                                           |
| Database         | PostgreSQL, Neon                                          |
| Infrastructure   | AWS Amplify, API Gateway, AWS Lambda, SSM Parameter Store |
| Testing          | Vitest, React Testing Library, Playwright, Supertest      |
| Monitoring       | Sentry                                                    |
| CI               | GitHub Actions                                            |
| Monorepo         | pnpm Workspace, Turborepo                                 |
| AI Development   | OpenAI Codex                                              |

### 주요 기술 선택 이유

| 기술               | 선택 이유                                             |
| ------------------ | ----------------------------------------------------- |
| Next.js App Router | Server/Client Component 분리 및 서버 측 API 경계 구성 |
| Zustand            | 테스트 답변 및 질문 진행 상태 관리                    |
| TanStack Query     | 추천 요청의 비동기 상태 및 Mutation 관리              |
| NestJS             | API, 서비스, 데이터 접근 계층의 책임 분리             |
| PostgreSQL         | 칵테일 데이터 및 공유 결과의 영속성 관리              |
| Turborepo          | Web, API, 공통 패키지의 통합 관리 및 작업 실행        |
| AWS Serverless     | 1인 서비스의 운영 비용과 인프라 관리 부담 고려        |

## 4. 시스템 아키텍처

```mermaid
flowchart TD
    U[Browser]

    subgraph WEB["AWS Amplify Hosting"]
        N[Next.js App Router]
        Z[Zustand]
        Q[TanStack Query]
        R[Route Handler]

        N --> Z
        N --> Q
        Q --> R
    end

    subgraph API["AWS Serverless"]
        G[API Gateway]
        L[AWS Lambda / NestJS]
        D[Recommendation Domain]
        T[TypeORM]

        G --> L
        L --> D
        L --> T
    end

    DB[(Neon PostgreSQL)]
    C[Shared HTTP Contracts]
    S[AWS SSM Parameter Store]
    M[Sentry]

    U --> N
    R -->|HTTPS / HMAC| G
    T --> DB
    N -.-> C
    L -.-> C
    R -. HMAC 비밀값 .-> S
    L -. HMAC 비밀값 및 DB 비밀번호 .-> S
    N -.-> M
    L -.-> M
```

### 아키텍처 설계 원칙

- Frontend와 Backend 간 책임을 분리하고 공통 HTTP Contract를 통해 통신
- 추천 알고리즘을 프레임워크에 독립적인 Domain Package로 분리
- Next.js Route Handler를 통해 서버 측 API 통신 및 인증 정보 관리
- 서버리스 인프라를 활용하여 상시 운영 비용과 유지보수 부담 고려

### 배포 및 운영

기능 개발뿐만 아니라 실제 서비스 운영에 필요한 환경과 절차를 구성했습니다.

| 영역              | 구성                                     |
| ----------------- | ---------------------------------------- |
| Web Hosting       | AWS Amplify                              |
| API Runtime       | API Gateway + AWS Lambda                 |
| Database          | Neon PostgreSQL                          |
| Secret Management | AWS SSM Parameter Store                  |
| Error Monitoring  | Sentry                                   |
| Schema Management | TypeORM Migration                        |
| Database Backup   | pg_dump, age 암호화, SHA-256 무결성 검증 |

관련 문서: [Architecture](docs/architecture/overview.md) · [Deployment Environments](docs/deployment/environments.md) · [Database Backup](docs/deployment/database-backup.md) · [Database Restore](docs/deployment/database-restore.md)

## 5. 핵심 기술적 의사결정

### Case 01. 결정론적이고 설명 가능한 추천 알고리즘

#### Problem

프로젝트의 가장 근본적인 과제는 사용자의 취향 질문에 대한 응답을 어떻게 실제 칵테일 추천으로 연결할 것인가였습니다.

특히 단맛이나 신맛과 같은 수치형 맛 정보와 선호 향미, 비선호 향미, 베이스 주종과 같은 범주형 정보를 비교할 때 어떤 정보를 우선해야 하는지 정의해야 했습니다.

단순한 가중치 기반 점수 합산은 임의의 가중치에 따라 추천 순위가 달라질 수 있고, 핵심적인 맛 취향이 부가적인 선호 조건에 의해 무시될 가능성이 있습니다.

#### Alternatives

| 비교 항목 | 가중치 기반 점수 합산          | Core 우선 + Pareto 비교                |
| --------- | ------------------------------ | -------------------------------------- |
| 비교 방식 | 모든 정보를 하나의 점수로 환산 | 취향 정보별 비교 근거 유지             |
| 장점      | 구현과 정렬이 단순함           | 핵심 맛의 우선순위 및 데이터 의미 보존 |
| 단점      | 가중치에 따라 결과가 달라짐    | 비교 정책과 검증 복잡성 증가           |
| 최종 선택 |                                | 채택                                   |

#### Decision

취향 정보를 Core와 Secondary Evidence로 구분했습니다.

| 구분      | 비교 요소                                |
| --------- | ---------------------------------------- |
| Core      | 단맛, 신맛, 쓴맛, 알코올감, 청량감       |
| Secondary | 선호 향미, 비선호 향미, 선호 베이스 주종 |

Core Distance는 사용자의 맛 점수와 칵테일의 맛 점수 간 절대 거리의 합으로 계산합니다.

```text
Core Distance = Σ |User Score - Cocktail Score|
```

미응답 항목은 중립값으로 간주하지 않고 계산에서 제외합니다.

추천 순위는 다음 정책을 따릅니다.

1. Core Distance 차이가 1을 초과하면 핵심 맛 특성이 더 잘 맞는 후보를 우선합니다.
2. 차이가 1 이하인 후보는 Core와 Secondary Evidence를 Pareto 방식으로 비교합니다.
3. 비지배 후보를 순차적으로 분리하여 의미적 순위 계층을 구성합니다.
4. 동일 계층에서는 Core Distance와 고유 칵테일 ID를 기준으로 표시 순서를 결정합니다.

의미적인 추천 우열과 기술적인 표시 순서를 분리하여, 서로 다른 취향 정보를 임의의 가중치로 환산하지 않도록 설계했습니다.

```mermaid
flowchart TD
    A[Assessment Answers] --> B[User Taste Profile]
    C[Cocktail Profiles] --> D[Recommendation Match]
    B --> D
    D --> E[Semantic Ranking]
    E --> F[Deterministic Ordering]
    D --> G[Reason Builder]
    F --> H[Recommendation Result]
    G --> H
```

#### Result

<table>
  <tr>
    <th>사용자 취향 프로필</th>
    <th>추천 칵테일</th>
  </tr>
  <tr>
    <td align="center" valign="top">
      <img src="docs/assets/readme/optimized/taste-profile.webp" width="260" alt="사용자의 5개 핵심 맛 지표" />
    </td>
    <td align="center" valign="top">
      <img src="docs/assets/readme/optimized/recommendation.webp" width="260" alt="사용자 취향에 따라 추천된 모히토" />
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/assets/readme/optimized/recommendation-reasons.webp" width="400" alt="사용자 취향과 칵테일의 일치 근거를 보여주는 추천 이유" />
</p>

- 동일한 입력과 데이터에 대한 결정론적 추천 결과
- 핵심 맛 특성과 부가적인 취향 정보의 의미 보존
- 실제 긍정적 일치 근거에 기반한 추천 이유 생성
- Golden Case, 경계 조건, 입력 순서 독립성 검증

단일 점수 기반 정렬보다 구현과 테스트가 복잡해지지만, 추천 정책의 의미를 명확하게 유지하고 결과를 설명할 수 있습니다.

**관련 문서**

[Recommendation Policy](docs/domain/recommendation.md) · [Reason Builder](docs/domain/reason-builder.md) · [Golden Cases](docs/domain/golden-cases.md)

**구현 코드**

[Recommendation Domain](packages/domain) · [Ranking Policy](packages/domain/src/ranking-policy) · [Reason Builder](packages/domain/src/reason-builder)

---

### Case 02. 상태의 생명주기를 고려한 상태 관리

#### Problem

사용자의 테스트 진행 상태와 서버에서 반환되는 추천 결과는 서로 다른 생명주기를 가집니다.

두 상태를 하나의 전역 Store에서 관리하면 사용자 입력과 API 요청 상태가 결합되고, 새로고침이나 재시도 과정에서 이전 결과가 새로운 답변과 혼합될 수 있습니다.

#### Decision

상태의 소유권과 생명주기를 기준으로 관리 책임을 분리했습니다.

| 관리 대상                | 관리 방식                        |
| ------------------------ | -------------------------------- |
| 사용자 답변 및 질문 이동 | Zustand                          |
| 추천 API 요청 상태       | TanStack Query useMutation       |
| 테스트 진행 상태 복구    | Zustand persist + sessionStorage |
| 추천 결과 복구           | 버전이 포함된 별도 결과 스냅샷   |

```mermaid
flowchart TD
    U[User Interaction] --> Z[Zustand Assessment Store]
    Z <-->|Persist / Hydration| S[(sessionStorage)]
    Z -->|Submit Answers| M[TanStack Query Mutation]
    M --> A[Recommendation API]
    A --> M
    M -->|Success| R[Result Snapshot]
    R <--> P[(sessionStorage)]
    R --> V[Result Page]
    M -->|Error| E[Keep Answers / Retry]
    E --> M
```

저장된 데이터는 런타임 검증과 버전 확인을 거친 후 복구합니다.

Hydration 완료 여부를 관리하여 초기 상태와 저장 상태의 충돌을 방지하고, sessionStorage 접근에 실패하는 환경에서는 메모리 기반 Fallback을 적용했습니다.

#### Result

<table>
  <tr>
    <th>추천 요청 진행 중</th>
    <th>추천 요청 실패 및 재시도</th>
  </tr>
  <tr>
    <td align="center" valign="top">
      <img src="docs/assets/readme/optimized/loading.webp" width="250" alt="추천 결과 요청 중 로딩 화면" />
    </td>
    <td align="center" valign="top">
      <img src="docs/assets/readme/optimized/error-retry.webp" width="250" alt="추천 요청 실패 후 재시도 화면" />
    </td>
  </tr>
</table>

_로딩 및 오류 화면은 네트워크 응답을 제어한 테스트 환경에서 촬영했습니다._

- 사용자 입력 상태와 API 요청 상태의 책임 분리
- 새로고침 이후 테스트 진행 상태 및 추천 결과 복구
- API 요청 실패 시 기존 답변 유지 및 재시도
- 잘못된 저장 데이터에 대한 검증
- 새 테스트 시작 시 이전 결과 초기화

단일 Store보다 상태 복구 로직이 복잡해지지만 각 상태의 책임이 명확해집니다. sessionStorage는 동일 탭의 페이지 세션 내 복구를 지원하지만 장기적인 데이터 보존은 보장하지 않습니다.

**구현 코드**

[Assessment Store](apps/web/src/features/assessment/model/assessment-store.ts) · [Recommendation Mutation](apps/web/src/features/recommendation/api/use-create-recommendation.ts) · [Result Model](apps/web/src/features/recommendation/model)

---

### Case 03. 프론트엔드 아키텍처 및 API 경계 설계

#### Problem

기능 확장 과정에서 모듈 간 의존성이 복잡해지거나, 추천 비즈니스 로직이 Frontend와 Backend에 중복 구현되는 문제를 예방하고자 했습니다.

#### Decision

Feature-Sliced Design의 의존성 원칙을 참고하여 Next.js App Router에 적합한 Feature 중심 구조를 설계했습니다.

현재는 app, features, shared 레이어를 중심으로 구성하고 있으며, 독립적인 도메인 표현이 필요한 경우 entities 레이어를 도입할 수 있도록 의존성 규칙을 정의했습니다.

```text
app
 ↓
features
 ↓
entities
 ↓
shared
```

| 레이어   | 책임                          |
| -------- | ----------------------------- |
| app      | 라우팅 및 페이지 구성         |
| features | 취향 테스트, 추천, 결과 공유  |
| entities | 도메인 표현 및 관련 모델      |
| shared   | 공통 UI, API 유틸리티 및 설정 |

- 상위 레이어에서 하위 레이어로만 의존
- Server Component를 기본으로 사용
- 사용자 입력과 브라우저 상태가 필요한 영역을 Client Component로 분리
- ESLint 및 Architecture Check를 통한 의존성 경계 검증

API 통신은 Next.js Route Handler를 경유하도록 구성했습니다.

```mermaid
flowchart LR
    A[Browser] --> B[Next.js Route Handler]
    B -->|HTTPS / HMAC| C[NestJS API]
    C --> D[Recommendation Domain]
    C --> E[(PostgreSQL)]
```

공통 HTTP Contract, 서버 간 HMAC 인증, Timeout 및 제한적인 재시도 정책을 적용하고 Backend를 추천 결과의 Source of Truth로 유지했습니다.

#### Result

- 프론트엔드 기능별 책임과 의존성 방향 명확화
- Frontend와 Backend 간 추천 로직 중복 방지
- 서버 인증 정보와 API 통신 로직의 브라우저 분리
- 공통 Contract를 통한 데이터 경계 검증

Route Handler를 경유하는 추가적인 통신 구간과 서버 관리 비용이 발생하지만, 서버 간 인증 정보 보호와 API 오류 처리 정책의 중앙화가 가능합니다.

**관련 문서**

[Frontend Architecture](docs/architecture/frontend.md) · [Backend Architecture](docs/architecture/backend.md)

**구현 코드**

[Route Handler](apps/web/src/app/api/recommendations/route.ts) · [Shared Contracts](packages/contracts) · [Architecture Check](scripts/check-architecture.ts)

## 6. Harness Engineering 및 품질 관리

### AI 협업 개발 방식

AI를 활용한 개발에서 코드 생성 속도만큼 중요한 것은 생성된 코드가 프로젝트의 요구사항과 설계 원칙을 일관되게 준수하는 것입니다.

OpenAI Codex를 활용하여 개발을 진행하면서 AI가 참고해야 하는 문서, 작업 규칙, 검증 기준을 함께 구성하는 Harness Engineering 방식을 적용했습니다.

```mermaid
flowchart TD
    A[요구사항 및 문제 정의]
    B[도메인과 아키텍처 설계]
    C[작업 범위 및 검증 기준 정의]
    D[Codex 구현 및 테스트 작성]
    E[자동화된 Quality Gate]
    F[개발자 검토]
    G[변경사항 반영]

    A --> B --> C --> D --> E --> F
    E -->|검증 실패| D
    F -->|보완 필요| C
    F -->|검토 완료| G
```

### 개발자와 AI의 역할

| 개발자                            | AI                            |
| --------------------------------- | ----------------------------- |
| 서비스 목표 및 요구사항 정의      | 저장소 및 관련 문서 조사 지원 |
| 도메인 정책과 설계 대안 검토      | 기술적 대안 및 설계 제안      |
| 기술적 의사결정 및 검증 기준 설정 | 정의된 작업 범위 내 코드 구현 |
| 구현 결과와 검증 결과 검토        | 테스트 작성 및 오류 수정 지원 |
| 변경사항 승인                     | 변경 내역 및 검증 결과 보고   |

개발자가 모든 코드를 직접 작성하는 방식이 아닌, AI와 함께 설계와 구현을 반복하면서 주요 기술적 의사결정과 검증 기준을 개발자가 관리하는 방식으로 진행했습니다.

### Machine-enforced Harness

| 구성 요소                  | 역할                               |
| -------------------------- | ---------------------------------- |
| AGENTS.md                  | Coding Agent의 작업 원칙 및 절차   |
| Domain Documentation       | 비즈니스 규칙과 불변 조건 정의     |
| Architecture Documentation | 시스템별 책임과 의존성 방향 정의   |
| ESLint                     | 코드 규칙 및 정적 분석             |
| TypeScript                 | 타입 검증                          |
| Architecture Check         | 패키지 및 레이어 간 의존성 검증    |
| Golden Cases               | 추천 정책 및 핵심 도메인 회귀 검증 |
| GitHub Actions             | Pull Request 단위 자동 검증        |

중요한 규칙을 문서로 전달하는 데 그치지 않고, 자동화 가능한 규칙은 위반 시 검증에 실패하도록 구성했습니다.

**관련 문서**

[AGENTS.md](AGENTS.md) · [Machine-enforced Harness](docs/development/harness.md) · [Codex Working Rules](docs/development/codex-working-rules.md)

### 테스트 전략

테스트 계층별 목적을 분리하여 핵심 비즈니스 로직과 사용자 경험을 검증합니다.

| 테스트 계층        | 검증 대상                                             |
| ------------------ | ----------------------------------------------------- |
| Unit / Domain Test | 개별 함수 및 도메인 규칙                              |
| Golden Case        | 대표 사용자와 칵테일 간 추천 정책                     |
| Component Test     | UI 렌더링 및 사용자 인터랙션                          |
| Contract Test      | Web과 API 간 데이터 계약                              |
| Architecture Test  | 모듈 및 레이어 간 의존성                              |
| Integration Test   | 실제 NestJS와 PostgreSQL 연동                         |
| Browser E2E        | 테스트 진행, 상태 복구, 오류 대응 및 접근성 관련 동작 |

### Quality Gate

```bash
pnpm check
```

```text
Lint
  ↓
Type Check
  ↓
Unit / Domain / Component / Contract Tests
  ↓
Architecture Check
  ↓
Production Build
```

빠른 개발 피드백을 위한 기본 검증과 브라우저 및 데이터베이스 검증을 분리했습니다.

```bash
pnpm test:e2e:web
pnpm test:integration
```

Playwright 브라우저 테스트는 결정론적인 HTTP Fixture를 사용해 사용자 흐름을 검증합니다. 실제 PostgreSQL 연결 및 NestJS HTTP 동작은 별도의 통합 테스트와 API E2E 테스트에서 검증합니다.

GitHub Actions를 통해 Pull Request 및 main 브랜치 Push 시 Quality Gate, 브라우저 E2E, PostgreSQL 통합 테스트, API E2E 테스트를 자동으로 실행하도록 구성했습니다.

**관련 문서**

[Testing Strategy](docs/testing/strategy.md) · [Frontend Integration and E2E](docs/testing/frontend-e2e.md) · [CI Workflow](.github/workflows/ci.yml)

## 7. 프로젝트 구조 및 실행 방법

### Monorepo

pnpm Workspace와 Turborepo를 기반으로 Web, API 및 공통 패키지를 관리합니다.

```text
cocktail-taste-test/
├── apps/
│   ├── web/                  # Next.js Frontend
│   └── api/                  # NestJS Backend
├── packages/
│   ├── contracts/            # Shared HTTP Contracts
│   ├── domain/               # Recommendation Domain
│   ├── eslint-config/        # Shared ESLint Config
│   └── typescript-config/    # Shared TypeScript Config
├── docs/
│   ├── product/
│   ├── domain/
│   ├── architecture/
│   ├── development/
│   ├── deployment/
│   ├── testing/
│   └── assets/readme/
├── infrastructure/           # AWS Infrastructure
├── scripts/                  # Architecture / Operation Tools
├── tests/
├── .github/workflows/
└── AGENTS.md
```

### Requirements

- Node.js 22
- pnpm 11.0.9
- Docker

### Installation

```bash
git clone https://github.com/DT-HYUNJUN/cocktail-taste-test.git
cd cocktail-taste-test
pnpm install --frozen-lockfile
```

### Local Development

로컬 실행 전 각 애플리케이션의 환경 변수 예시 파일을 참고하여 환경을 구성합니다.

- [API 환경 변수 예시](apps/api/.env.example)
- [Web 환경 변수 예시](apps/web/.env.example)

Web과 API의 `API_HMAC_SECRET`은 동일한 값을 사용해야 하며, 실제 운영 환경의 인증 정보는 사용하지 않습니다.

```bash
docker compose up -d postgres
pnpm --filter api db:migrate
pnpm --filter api db:seed
```

NestJS API를 3001 포트에서 실행합니다.

```powershell
$env:PORT = "3001"
pnpm --filter api start:dev
```

`apps/web/.env.local`에 API 주소 및 필요한 서버 인증 설정을 구성합니다.

```dotenv
API_BASE_URL=http://localhost:3001
```

별도 터미널에서 Next.js 애플리케이션을 실행합니다.

```bash
pnpm --filter web dev
```

데이터 활성화 정책에 따라 Seed 데이터는 기본적으로 비활성 상태로 생성됩니다. 정상적인 로컬 추천 테스트를 위해서는 관련 데이터 정책과 환경 설정을 확인해야 합니다.

상세 실행 방법은 [Frontend Integration and E2E](docs/testing/frontend-e2e.md) 및 [Deployment Environments](docs/deployment/environments.md)를 참고해 주세요.

### Portfolio Assets

포트폴리오에 사용되는 서비스 스크린샷의 반복 생성과 이미지 최적화 환경을 구성했습니다.

```bash
pnpm screenshots
pnpm screenshots:optimize
```

- Playwright 기반 Desktop 및 Mobile 화면 자동 촬영
- 고정된 Viewport와 Assessment 답변 사용
- 실제 서비스 화면과 제어된 오류·로딩 시나리오 구분
- PNG 원본 보존 및 README용 WebP 생성

관련 문서: [Portfolio Screenshots](docs/development/portfolio-screenshots.md)

## 8. 프로젝트 회고

### AI 협업 개발

AI를 활용한 개발은 단순히 코드 작성을 위임하는 것이 아니라, 문제를 정의하고 설계 원칙과 검증 기준을 명확하게 만드는 과정이라는 점을 경험했습니다.

특히 AI의 결과물을 일관되게 관리하기 위해서는 프롬프트뿐만 아니라 저장소 구조, 도메인 문서, 아키텍처 규칙, 테스트 환경까지 함께 설계해야 한다는 점에 집중했습니다.

### 도메인 설계

추천 알고리즘을 설계하면서 가장 어려웠던 부분은 코드 구현 자체보다 사용자의 취향 정보를 어떻게 표현하고 비교할 것인지 정의하는 과정이었습니다.

가중치 기반 점수 합산과 의미적 비교 방식의 차이를 검토하며 데이터의 의미와 비즈니스 규칙을 구현에 앞서 정의하는 것의 중요성을 경험했습니다.

### 서비스 전체 생명주기

프론트엔드 개발을 중심으로 백엔드, 데이터베이스, 클라우드 배포 및 운영 환경까지 구성하면서 각각의 기술이 하나의 서비스 안에서 어떻게 연결되는지 이해할 수 있었습니다.

### 향후 개선 방향

- 실제 사용자 피드백을 활용한 추천 정책 검증
- 칵테일 데이터셋 확장 및 맛 프로필 보정
- 서버리스 환경의 Cold Start 및 응답 지연 측정
- 웹 성능 및 접근성에 대한 정량적 검증
- AI 협업 개발 환경과 자동화된 검증 체계 개선

---

**Cocktail Taste Test**

Designed, developed and deployed as a solo project with AI-assisted development and Harness Engineering.

[서비스 바로가기](https://www.cocktailtaste.site/)
