# 이한영 포트폴리오

Next.js App Router, TypeScript, React, CSS, Lucide, Geist, Marked로 만든 한영 포트폴리오입니다. 첫 방문은 흰색 테마이며 선택한 언어와 테마는 브라우저에 저장됩니다.

## 실행

Node.js 24에서 프로젝트 폴더를 열고 아래 명령을 실행합니다.

```sh
npm ci
npm run dev
```

http://localhost:3000 에서 확인합니다. 운영용은 npm run build 후 npm start로 실행합니다. 프록시 환경에서는 Node 24에서 NODE_USE_ENV_PROXY=1을 설정합니다.

## 편집

- profile.ts의 profile에서 소개, 학력 및 경력(history), 기술, 연락처를 수정합니다. 문구 배열은 한국어, 영어 순입니다. 이력서는 public/resume.pdf에 넣고 resume을 "/resume.pdf"로 설정합니다.
- projects 배열에서 항목을 복사하거나 삭제합니다. 앞 6개가 홈에 노출됩니다. slug는 고유한 영문 경로이며 name은 GitHub 저장소명과 정확히 맞춥니다. public에 표지 파일을 넣고 image에 /파일명으로 입력합니다.
- period, role(한영 배열), demo, gallery(이미지 경로 배열), markdown(한영 Markdown 본문 배열)에 기간, 역할, 서비스 링크, 화면, 아키텍처·문제 해결·성과·회고를 넣습니다. Markdown은 HTML을 허용하므로 직접 작성한 자료만 사용합니다.
- app/portfolio.tsx에서 화면과 필터를, app/style.css에서 테마를 관리합니다. app/api/github/route.ts는 공개 정보만 반환합니다. 조회 실패 시 snapshot.json에 저장된 hanyoung454 공개 자료가 표시됩니다. 다른 계정으로 변경하면 이 파일도 교체하세요.
- 프로젝트 표지는 Unsplash의 주제별 사진입니다. 원본 ID는 순서대로 1473341304170-971dccb5ac1e, 1485965120184-e220f721d03e, 1461749280684-dccba630e2f6, 1503376780353-7e6692767b70 입니다.

## GitHub 및 배포

.env.example을 .env.local로 복사합니다. GITHUB_USERNAME 기본값은 hanyoung454입니다. 공개 REST 데이터는 토큰 없이도 조회합니다. 언어 비중은 최대 35개 저장소에서 응답한 코드 바이트 기준입니다. 연도 선택은 최근 1년 달력 안의 해당 연도를 표시합니다. 캐시는 한 시간입니다.

GraphQL 고정 저장소와 기여 기록을 사용하려면 GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens에서 만료일과 Public repositories (read-only)를 선택해 발급합니다. GITHUB_TOKEN에만 저장합니다. 토큰이 없으면 GitHub 공개 기여 달력을 읽습니다. .env.local은 커밋하지 않습니다.

GitHub에서 빈 저장소를 만들고 압축 해제 폴더에서 실행합니다. YOUR_REPO_URL은 생성한 저장소 주소로 바꿉니다.

```sh
git init
git add .
git commit -m "Create portfolio"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```

Vercel의 Add New Project에서 저장소를 가져와 Next.js 설정을 선택하고 환경변수를 등록합니다. NEXT_PUBLIC_SITE_URL은 실제 https 주소로 지정하고 다시 배포합니다. 이후 main에 push하면 자동 배포됩니다. 도메인 구매 후 Settings → Domains에서 주소를 추가하고 등록기관에 안내된 DNS 값을 입력합니다. HTTPS 적용 후 사이트 URL도 갱신합니다.
