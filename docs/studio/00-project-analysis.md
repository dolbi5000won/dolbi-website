# DOLBI STUDIO · STEP 0 프로젝트 분석

- 기준일 2026-12-10 (KST)
- 판정 **PARTIAL PASS**. 구조 분석과 로컬 기준 검증을 완료했다. Vercel 프로젝트 연결 및 운영 설정, 상담 실접수, 개별 영상 게시 권한은 확인이 남았다.
- 작업 폴더 `C:\project\dolbi-website`, 원격 `dolbi5000won/dolbi-website`
- 분석 기준 브랜치 `master` 및 로컬 추적 참조 `origin/master`, 기준 HEAD `52a55507a61ac6031a93df39e210f88e80a0be6c`. 시작 시 작업 트리는 깨끗했다. 이 값은 운영 배포 SHA를 의미하지 않는다. 기능 브랜치 생성은 STEP 2 작업이다.
- 작성 파일은 이 보고서와 [상세 구현 계획](01-implementation-plan.md) 두 건이다. 기존 추적 파일 수정·삭제 0건. 신규 패키지, 외부 유료 API, 인프라 및 추가 비용 발생 0건.

## 기술 스택과 라우팅

| 범위 | 확인 결과 |
| --- | --- |
| 런타임·패키지 | Node 25.2.1, npm 11.6.2. `package.json` 및 `package-lock.json` 기준 Next.js App Router 16.4.6, React/React DOM 19.3.0, Tailwind 및 Turbopack 플러그인 4.3.3. 설치된 TypeScript 5.9.3, ESLint 9.39.5, Zod 4.6.7 |
| 데이터·메일 | Supabase JS 2.119.2, SSR 0.12.7, Resend 6.39.0. 기존 SQL 및 적용 지침은 `supabase/`에 있다. |
| 공개 라우트 | `src/app/(site)` 아래 홈, 업무자동화, 시스템 개발, 교육과 과정 상세, 프로젝트, 인사이트와 글 상세, 회사 소개, 상담, 개인정보처리방침 |
| 공통 UI | 공개 그룹 레이아웃에서 Header, main, Footer를 구성한다. Header의 데스크톱·모바일 메뉴는 `MAIN_NAV`를 공유하고 현재 경로에 `aria-current`를 건다. Footer의 Services는 기존 경로 허용 목록을 따로 사용한다. 홈의 `<Services />` 직후에 홍보 배너를 삽입할 수 있다. |
| 스타일·리소스 | `src/app/globals.css`의 기존 Tailwind 토큰과 Pretendard를 사용한다. 공통 버튼과 홈 등장 효과를 검토했다. `public/`에는 스튜디오용 이미지나 영상이 없다. |
| 관리자 | `src/app/admin` 및 `src/proxy.ts`의 관리자 경로 보호. 공개 페이지와 레이아웃이 분리돼 있다. |
| SEO | `src/lib/seo.ts`의 메타데이터 도우미와 `PUBLIC_ROUTES`가 Sitemap 생성에 쓰인다. `NEXT_PUBLIC_SITE_URL` 미설정 시 canonical과 Sitemap 항목이 생략된다. 로봇 설정은 관리자 URL 크롤링을 제한한다. |
| 배포 | `DEPLOY.md`에 기존 Vercel 배포 절차가 있다. 저장소에 `vercel.json`, 추적된 GitHub 워크플로, 로컬 `.vercel` 연결 정보가 없다. 공개 운영 주소는 GET 200 응답을 확인했다. 실제 프로젝트 연결, Production 브랜치, 환경변수 및 배포 SHA는 확인 대기다. |
| 운영 주체 | 저장소 상수와 로컬 푸터에는 JK SYSTEMS가 Dolbi AI 운영 주체로 표시된다. DOLBI STUDIO 표기와 동일 운영 주체 적용은 관리자 확인 대상으로 둔다. |

## 기존 상담 기능

1. `/contact#inquiry`의 `InquiryForm`이 `submitInquiry` 서버 액션을 호출한다. 폼은 기본 유형을 받을 수 있으나 현재 상담 라우트에서 전달하지 않는다. 별도 REST 문의 라우트는 없다.
2. Zod 검증과 허니팟, IP·이메일 조합 기준 프로세스당 10분 5회 제한, 같은 이메일·유형의 최근 10분 접수 조회를 거친다. 접수 중 폼 버튼 상태와 성공·실패 메시지가 있다.
3. 서버 전용 Supabase 서비스 역할 클라이언트로 `inquiries`에 저장한 후 Resend로 관리자 알림과 신청자 확인 메일을 보낸다. 메일 전송 상태와 DB 접수 성공은 별도다. 관리자 목록은 기존 문의 유형 라벨을 공유한다.
4. SQL과 Zod가 기존 네 유형을 제한한다. 전화번호와 제목은 현재 필수이고 제작 유형·예산·납기·참고 URL 전용 필드는 없다. 영상 문의의 정확한 요구사항을 지원하려면 기존 테이블의 호환 마이그레이션과 서버 검증이 필요하다.
5. 기존 SQL은 문의 RLS를 켜고 익명 직접 접근을 제한한다. 담당자용 관리자 접근은 기존 관리자 정책을 사용한다. 로컬 환경에서 관련 환경변수 존재 여부만 확인했고 모두 미설정이었다. 이메일 주소, 전화번호 및 운영 알림 수신처는 별도 확인이 필요하다.

## 보안과 영향도

- YouTube iframe은 현재 CSP의 `default-src 'self'`에 걸린다. 스튜디오 경로 범위에 YouTube 개인정보 보호 강화 호스트만 허용하고 나머지 헤더를 보존하는 방안을 STEP 3에서 확인한다.
- 현행 폼의 제목은 관리자 메일 제목에 들어간다. 서버에서 제목 내 제어 문자를 차단하고 영상 문의 제목은 검증된 유형으로 생성하는 방안을 계획에 포함했다. 예외·메일 오류 로그의 개인정보 포함 여부도 점검한다.
- 프로세스별 제한 및 조회 후 저장 방식에는 다중 인스턴스·동시 제출 한계가 있다. 기존 중복 기준을 보존하면서 동시 접수를 제어하는 방안을 계획했다.
- 공통 헤더·푸터와 홈은 링크·배너 추가의 영향을 받고, 상담은 폼·서버 액션·저장소·관리자 화면까지 영향이 있다. 문의 정책도 신규 필드 수집 범위에 맞춰 검토한다.

## 기준 테스트

| 확인 | 결과 |
| --- | --- |
| `npm.cmd run lint` | PASS, 종료 코드 0 |
| `npm.cmd run typecheck` | PASS, 종료 코드 0 |
| `npm.cmd run test:validation` | PASS, 정상 입력·오류 입력·허니팟 3건 |
| `npm.cmd run test:security` | PASS, 기존 정적 스캔 범위 |
| `npm.cmd run build` | PASS, 프로덕션 빌드에서 정적 페이지 생성 39/39 |
| 로컬 GET | PASS. `/`, `/automation`, `/development`, `/academy`, `/project`, `/insight`, `/about`, `/contact`, `/privacy`, `/robots.txt`, `/sitemap.xml` 200. `/admin`은 로그인으로 307. `/studio`는 구현 전 예상 결과인 404 |
| 브라우저 | 로컬 홈의 접근성 트리에서 상단 메뉴, 홈 콘텐츠와 3대 서비스, 푸터 및 JK SYSTEMS 운영 표기 확인. 다중 뷰포트와 성능 측정은 NOT RUN |
| 공개 URL | 운영 홈페이지 및 제공된 돌보세 채널 URL의 GET 200 확인. 영상별 공개·임베드·상업적 사용 권한은 미확인 |
| 상담 실접수·이메일·운영 관리 | NOT RUN. DB 쓰기·메일 발송 없이 소스 점검, 오프라인 스크립트와 GET 기준 검증만 수행 |

확인한 공개 주소는 [기존 홈페이지](https://hagi-project.vercel.app/)와 [돌보세 유튜브](https://www.youtube.com/@dolbose)다. URL 응답은 영상 등록 승인이나 운영 데이터 연동의 증거로 사용하지 않는다.

다음 단계 진입에는 STEP 0 보고서와 구현 계획에 대한 관리자 승인이 필요하다.
