# Hanyoung Lee · 개인 포트폴리오

세종대학교 인공지능학과 이한영의 프로젝트와 GitHub 활동을 소개하는 웹사이트입니다. 카드에서 관심 있는 주제를 고르면 페이지를 이동하지 않고 실험 방법과 결과를 읽을 수 있습니다.

**[라이브 사이트](https://hanyoung-portfolio.vercel.app/)** · [프로젝트 모음](https://hanyoung-portfolio.vercel.app/#Projects) · [GitHub 활동](https://hanyoung-portfolio.vercel.app/#GitHub)

[![포트폴리오 첫 화면](public/portfolio-cover.png)](https://hanyoung-portfolio.vercel.app/)

## 주요 기능

- **프로젝트 탐색** — 홈에서 대표 프로젝트 5개를 보여 줍니다. [전체 보기](https://hanyoung-portfolio.vercel.app/projects)에서는 공개 저장소까지 검색하고 기술별로 필터링하거나 최근 업데이트와 스타 수로 정렬할 수 있습니다.
- **상세 보고서** — 카드를 클릭하면 소개, 사용 기술, 진행 과정, 결과와 그림이 중앙 대화상자에 나타납니다. 닫기 버튼이나 Esc로 돌아갈 수 있습니다. 카드 아래 GitHub 버튼은 저장소를 새 탭에서 엽니다.
- **반응형 레이아웃** — 넓은 화면에서는 카드를 한 줄에 3개씩 배치합니다. 850px 이하에서는 2개, 600px 이하에서는 1개씩 보여 줍니다.
- **언어와 테마** — 한국어와 영어, 밝은 테마와 어두운 테마를 지원합니다. 선택한 설정은 브라우저의 localStorage에 저장합니다.
- **프로필과 연락처** — 소개, 기술 스택, GitHub 활동, 이메일 복사 기능을 제공합니다. CAREER는 추후 경력을 추가할 수 있도록 제목만 남겨 두었습니다.

## 대표 프로젝트

| 프로젝트 | 주요 내용 | 결과 자료 |
| --- | --- | --- |
| [서울시 따릉이 수요 분석](https://hanyoung-portfolio.vercel.app/projects/bike) | 대여소 군집화가 다음 날 시간별 예측에 미치는 영향 | LSTM 시간대별 예측 그래프 |
| [웹 에이전트 행동 예측](https://hanyoung-portfolio.vercel.app/projects/agent) | 요소 선택과 행동 생성을 결합하는 세 가지 방법 | 별도 후보 검색 모델의 Recall@5 비교 |
| [딥러닝 기반 차종 분류](https://hanyoung-portfolio.vercel.app/projects/car) | 차량 탐지와 160개 차종 분류 | 목표 정확도와 검증 정확도 비교 |
| [강화학습 기반 ESS 제어](https://hanyoung-portfolio.vercel.app/projects/ess) | 세 공장의 배터리 충·방전 정책 학습 | 공장별 전기요금 절감률 |
| [개인 포트폴리오 웹사이트](https://hanyoung-portfolio.vercel.app/projects/portfolio) | 반응형 화면과 GitHub 데이터 연동 | 실제 사이트 화면과 배포 링크 |

## 기술 구성

| 구성 | 역할 |
| --- | --- |
| Next.js 16 App Router | 페이지 라우팅, 메타데이터, 사이트맵, GitHub API 중계 |
| React 19 · TypeScript | 카드와 대화상자, 언어 전환, 필터 상태, 프로젝트 데이터 타입 |
| CSS · Geist · Lucide React | 반응형 레이아웃, 테마, 글꼴과 아이콘 |
| GitHub REST API · GraphQL | 공개 저장소, 최근 이벤트, 사용 언어, 기여 기록과 고정 저장소 |
| Vercel | Next.js 빌드와 운영 사이트 호스팅 |

## 로컬에서 실행하기

Node.js 24와 npm을 사용합니다. 저장소를 처음 내려받는 경우 다음 명령을 실행합니다.

```sh
git clone https://github.com/hanyoung454/Hanyoung-portfolio.git hanyoung-portfolio
cd hanyoung-portfolio
npm ci
npm run dev
```

이미 폴더가 있다면 해당 폴더에서 npm ci부터 실행합니다. 개발 서버가 시작되면 [localhost:3000](http://localhost:3000/)을 열고, 종료할 때는 터미널에서 Ctrl+C를 누릅니다.

| 명령 | 용도 |
| --- | --- |
| npm run dev | 개발 서버 실행 |
| npx tsc --noEmit | 타입 검사 |
| npm run build | Webpack으로 운영용 빌드 생성 |
| npm start | 빌드된 사이트 실행 |

## 파일 구조와 콘텐츠 수정

| 파일 | 수정할 내용 |
| --- | --- |
| [profile.ts](profile.ts) | 프로필, 연락처, 기술 스택, 대표 카드 정보와 순서 |
| [app/studies.ts](app/studies.ts) | 프로젝트별 소개, 기술, 단계, 결과, 차트와 캡션 |
| [app/portfolio.tsx](app/portfolio.tsx) | 섹션 구성, 내비게이션, 대화상자와 검색 동작 |
| [app/style.css](app/style.css) | 반응형 스타일, 카드 음영, 섹션 색상과 테마 |
| app/[[...path]]/page.tsx | 경로와 프로젝트 식별자 검증 |
| [app/api/github/route.ts](app/api/github/route.ts) | 서버에서 GitHub 데이터를 조회하는 API |
| [snapshot.json](snapshot.json) | 연결 지연 또는 실패 시 사용할 공개 데이터 |
| [app/site-url.ts](app/site-url.ts) | 공유 링크와 사이트맵에 쓰는 기본 주소 |
| [public/](public/) | 로고, 배경, 카드 표지와 결과 이미지 |

### 프로젝트 추가

1. public 폴더에 표지와 결과 이미지를 넣습니다. 코드에서는 public을 제외한 경로를 사용합니다. 예를 들어 public/portfolio-cover.png는 /portfolio-cover.png입니다.
2. profile.ts의 projects 배열에 항목을 추가합니다. 배열 순서가 홈 카드 순서입니다. slug는 중복되지 않는 영문 식별자로, name은 GitHub 저장소 이름과 동일하게 지정합니다.
3. title과 description은 한국어, 영어 순으로 작성합니다. repository에는 저장소 주소를, demo에는 실제 서비스가 있을 때만 배포 주소를 넣습니다.
4. app/studies.ts의 studies에 동일한 slug를 키로 추가합니다. intro, steps, result, caption은 두 언어로 작성합니다. image에는 결과 이미지 경로를 지정하거나 bars에 한국어 이름, 영어 이름, 백분율 순으로 데이터를 넣습니다.
5. 홈 카드와 /projects/새로운-slug 주소에서 같은 내용이 열리는지 확인합니다. 한국어 및 영어, 모바일 레이아웃도 함께 점검합니다.

## GitHub 데이터와 환경 변수

기본 설정에서는 별도 토큰 없이 실행할 수 있습니다. 설정을 변경하려면 .env.example을 .env.local로 복사합니다. 실제 토큰이 담긴 파일은 커밋하지 않습니다.

| 변수 | 설명 |
| --- | --- |
| GITHUB_USERNAME | 조회할 GitHub 계정. 기본값은 hanyoung454입니다. |
| GITHUB_TOKEN | 선택 사항인 서버 전용 토큰. 설정하면 GraphQL을 통해 기여 기록과 고정 저장소도 조회합니다. |
| NEXT_PUBLIC_SITE_URL | 운영 주소를 직접 설정할 때 사용합니다. 생략하면 Vercel 운영 도메인 또는 로컬 주소를 사용합니다. |

페이지는 계정이 일치할 때 저장된 데이터를 먼저 보여 주고 /api/github 응답이 도착하면 교체합니다. 브라우저의 요청 제한 시간은 15초입니다. 서버는 공개 저장소 목록과 최근 활동을 조회하고, 최대 35개 저장소의 언어별 바이트 수를 합산합니다. 캐시 갱신 주기는 1시간이므로 새 커밋이 바로 보이지 않을 수 있습니다.

다른 계정의 포트폴리오로 수정할 때는 profile.ts와 snapshot.json도 함께 교체하세요. 두 파일은 브라우저로 전달되므로 공개 가능한 정보만 넣어야 합니다.

## 배포와 확인

Vercel 프로젝트의 Git 연결에서 이 저장소를 선택하고 운영 브랜치를 main으로 지정합니다. 프레임워크는 Next.js, 루트 디렉터리는 저장소 최상위입니다. 운영 환경에 localhost 주소를 설정하지 마세요.

1. 로컬에서 npm run build가 성공하는지 확인합니다.
2. 변경한 코드와 public 이미지 파일을 함께 커밋한 뒤 main에 푸시합니다.
3. Vercel의 Deployments에서 해당 커밋과 Ready 상태를 확인합니다.
4. [운영 사이트](https://hanyoung-portfolio.vercel.app/)에서 새 카드를 열고 이미지, GitHub 링크, 언어 전환을 점검합니다.

GitHub 활동이 갱신되지 않을 때는 [API 응답](https://hanyoung-portfolio.vercel.app/api/github)을 확인합니다. saved가 true이면 저장된 자료를 사용 중입니다. 배포가 실패하면 Vercel 빌드 로그에서 누락된 파일, 이미지 경로의 대소문자, 환경 변수부터 확인합니다.
