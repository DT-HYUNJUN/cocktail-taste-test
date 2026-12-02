# Portfolio Screenshot Automation

## 목적

배포된 Cocktail Taste Test의 주요 사용자 흐름과 제어된 오류·로딩 상태를 README 및 포트폴리오용 PNG로 반복 생성한다. 이 작업은 기존 Web E2E suite와 별도 Playwright 설정을 사용하며 CI에 포함되지 않는다.

## 사전 요구사항

- 저장소가 요구하는 Node.js 및 pnpm 버전
- 네트워크에서 촬영 대상 Web URL에 접근 가능할 것
- Playwright Chromium 설치

```powershell
pnpm --filter web exec playwright install chromium
```

기본 URL은 `https://www.cocktailtaste.site`이다. 다른 배포 또는 로컬 Web을 촬영하려면 실행 전에 `PORTFOLIO_BASE_URL`을 지정한다.

```powershell
$env:PORTFOLIO_BASE_URL = "http://localhost:3000"
pnpm screenshots
```

## 실행 명령어

Repository Root에서 실행한다.

```powershell
# Production 정상 흐름과 Controlled 상태를 모두 촬영
pnpm screenshots

# Production 정상 흐름만 촬영 (SS-01~SS-09, SS-13)
pnpm screenshots:production

# HTTP interception을 사용하는 상태만 촬영 (SS-10~SS-12)
pnpm screenshots:controlled

# 같은 추천 결과에서 칵테일 정보와 취향 포인트만 촬영 (SS-08, SS-13)
pnpm screenshots:recommendation
```

실패한 실행은 기존 `docs/assets/readme` 파일을 갱신하지 않는다. 실행 중 파일은 `apps/web/test-results/portfolio-staging`에 만들고, 해당 실행의 모든 촬영이 성공하면 고정 파일명으로 복사한다. Playwright trace와 실패 스크린샷은 `apps/web/portfolio/test-results/portfolio`에 남는다.

`pnpm screenshots:recommendation`이 성공하면 추천 관련 PNG 두 장만 갱신한다. 나머지 11장도 갱신하려면 전체 촬영 명령을 사용한다.

## Production과 Controlled 환경

Production 촬영은 실제 UI와 정상 사용자 인터랙션만 사용한다. Assessment 결과 요청은 실제 서비스로 전송하지만 DB 직접 접근, migration, seed 또는 공개 공유 결과 생성은 수행하지 않는다.

Controlled 촬영은 배포된 UI 또는 `PORTFOLIO_BASE_URL`로 지정한 UI를 사용하되 다음 HTTP 응답만 Playwright에서 가로챈다.

- SS-10: 공유 결과 GET 응답 fixture
- SS-11: 추천 API의 HTTP 502 응답
- SS-12: 완료되지 않는 추천 응답

따라서 `pnpm screenshots`와 `pnpm screenshots:controlled`은 Production에 공유 결과를 쓰지 않는다. 실제 공개 공유 URL 생성은 이 자동화의 범위 밖이며 별도 명시적 작업으로만 수행해야 한다.

## 고정 Assessment 답변

| 질문 | 답변 |
| --- | --- |
| Sweet | medium |
| Sour | high |
| Bitter | low |
| Alcohol Intensity | low |
| Refreshing | very-high |
| Preferred Flavors | citrus, herbal |
| Avoided Flavors | smoky |
| Preferred Base Spirits | rum, gin |

정상 흐름은 Zustand 또는 sessionStorage를 주입하지 않고 실제 폼 control을 선택한다. Production dataset과 추천 알고리즘이 변경되면 같은 답변에서도 추천 내용은 달라질 수 있다.

## Viewport와 출력 해상도

| 환경 | Viewport | Device scale factor | 예상 viewport PNG |
| --- | --- | --- | --- |
| Desktop | 1440 × 900 | 2 | 2880 × 1800 |
| Mobile | 390 × 844 | 2 | 780 × 1688 |

두 환경 모두 Chromium, Light color scheme, `ko-KR`, `Asia/Seoul`을 사용한다. Mobile은 mobile context와 touch를 활성화한다. Full-page 및 locator 스크린샷의 높이는 실제 콘텐츠 크기에 따라 달라진다.

## 결과 목록

전체 촬영은 PNG 13장을 `docs/assets/readme/`에 저장한다.

| ID | 파일 | 실행 환경 | 촬영 방식 |
| --- | --- | --- | --- |
| SS-01 | `landing-desktop.png` | Production Desktop | Viewport |
| SS-02 | `landing-mobile.png` | Production Mobile | Viewport |
| SS-03 | `assessment-single.png` | Production Mobile | Viewport |
| SS-04 | `assessment-multiple.png` | Production Mobile | Viewport |
| SS-05 | `result-desktop.png` | Production Desktop | Full page |
| SS-06 | `result-mobile.png` | Production Mobile | Full page |
| SS-07 | `taste-profile.png` | Production Mobile | 취향 프로필 region |
| SS-08 | `recommendation.png` | Production Mobile | 칵테일 이름이 접근성 이름인 영역. 이미지, 이름, 설명, 향미 및 베이스 주종 태그를 담는다. |
| SS-09 | `share-image.png` | Production client | 실제 Canvas 다운로드, 1600 × 1200 |
| SS-10 | `shared-result.png` | Controlled Mobile | Full page |
| SS-11 | `error-retry.png` | Controlled Mobile | Viewport |
| SS-12 | `loading.png` | Controlled Mobile | Viewport |
| SS-13 | `recommendation-reasons.png` | Production Mobile | ‘취향 포인트’ 영역. 추천 이유, 체크 아이콘과 카드 내부 여백을 담는다. |

SS-08과 SS-13은 고정 답변으로 얻은 같은 추천 결과 페이지에서 각각 locator로 촬영한다. 두 영역의 높이는 실제 콘텐츠에 따라 결정된다.

촬영 전 `document.fonts.ready`와 현재 문서 이미지의 load/error 완료를 기다린다. 일반 스크린샷에서는 animation과 transition을 비활성화한다.

## 기존 E2E와의 차이

- 기존 E2E: `apps/web/playwright.config.ts`, `apps/web/e2e`, `pnpm test:e2e:web`
- 포트폴리오 촬영: `apps/web/portfolio/playwright.config.ts`, `apps/web/portfolio`, `pnpm screenshots`

각 설정의 `testDir`과 `testMatch`가 분리되어 있어 서로의 test discovery에 포함되지 않는다. 포트폴리오 작업은 pixel snapshot assertion이 아니라 촬영 대상 UI가 표시되었음을 검증한 후 PNG를 생성한다.

## 실패 진단

1. Chromium 미설치 오류면 위 설치 명령을 실행한다.
2. Production 접근 오류면 브라우저와 PowerShell에서 `PORTFOLIO_BASE_URL` 접근 가능 여부를 확인한다.
3. UI locator 오류면 배포 버전과 현재 저장소 UI label이 같은지 확인한다.
4. 추천 결과 오류면 실제 Production API 상태를 확인하고 무제한 재시도하지 않는다.
5. `apps/web/portfolio/test-results/portfolio`의 trace와 실패 스크린샷을 확인한다.

## 알려진 제약 조건

- Production UI, dataset, 이미지 또는 추천 알고리즘 변경에 따라 출력 픽셀과 콘텐츠가 달라질 수 있다.
- SS-10은 Production 쓰기를 피하기 위해 실제 공유 생성이 아닌 제어된 GET fixture를 사용한다.
- Production 정상 흐름은 네트워크와 서비스 가용성에 의존한다.
- 공유 이미지의 외부 이미지가 CORS를 허용하지 않으면 서비스 구현과 동일하게 해당 이미지를 생략할 수 있다.

## README 이미지 최적화

고해상도 PNG는 `docs/assets/readme/`에 보관한다. PDF 포트폴리오에는 이 PNG를 원본으로 삽입하고, 문서 편집기에서 종횡비를 잠근 채 표시 크기를 조정한다. README에는 같은 이름의 `docs/assets/readme/optimized/*.webp`를 사용한다. 예를 들어 `![모바일 추천 결과](docs/assets/readme/optimized/result-mobile.webp)`로 참조할 수 있다.

별도로 제작한 배너는 PNG 형식으로 내보내 `docs/assets/readme/hero.png`에 저장한다. 저장소 루트에서 다음 명령을 실행하면 Sharp가 기존 PNG를 읽어 WebP를 생성한다. 이 명령에는 브라우저나 네트워크가 필요하지 않다.

```powershell
pnpm.cmd screenshots:optimize
```

출력은 WebP 품질 90과 알파 품질 100을 사용하며 색상은 sRGB로 유지한다. 일반 스크린샷은 아래 너비를 넘을 때만 축소하고 원본 비율을 픽셀 단위 반올림 범위에서 유지한다.

| WebP 파일 | 최대 너비 |
| --- | ---: |
| `hero.webp` | 1600 px |
| `landing-desktop.webp`, `result-desktop.webp` | 1800 px |
| `share-image.webp` | 1200 px |
| `landing-mobile.webp`, `assessment-single.webp`, `assessment-multiple.webp`, `result-mobile.webp`, `shared-result.webp`, `error-retry.webp`, `loading.webp` | 780 px |
| `taste-profile.webp`, `recommendation.webp`, `recommendation-reasons.webp` | 700 px |

Hero는 콘텐츠를 1600 × 900 이내에 맞추고 투명 여백으로 16:9를 만든다. 작은 Hero는 콘텐츠를 확대하지 않으며, 정확한 16:9를 만들 수 있는 가장 작은 캔버스를 사용한다. 보고서에 실제 해상도가 표시된다.

터미널 보고서에서 각 파일의 해상도, 용량, 감소율, 상태와 PNG SHA-256 검증 결과를 확인할 수 있다. 비교 가능한 총 감소율은 해당 실행에 성공한 PNG와 WebP 쌍으로 계산한다. 보고서를 파일로 보관하려면 명령 출력에 `| Tee-Object -FilePath portfolio-optimization-report.txt`를 덧붙인다.

변환 직후 임시 WebP를 디코딩하고 원본 SHA-256이 일치하는지 확인한 뒤 성공한 파일만 교체한다. 누락된 Hero는 `SKIP`으로 보고하므로 먼저 스크린샷 13장을 처리할 수 있다. 필수 스크린샷 누락이나 잘못된 PNG는 `FAIL`과 종료 코드 1로 보고한다. 이미 생성된 WebP 파일이 있어도 이번 실행에서 실패한 항목은 보고서에 실패로 남는다. 누락 또는 손상된 PNG를 준비한 뒤 같은 명령을 다시 실행한다.
