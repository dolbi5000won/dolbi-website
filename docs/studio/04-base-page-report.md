# DOLBI STUDIO · STEP 2 기본 페이지

**PASS · 로컬 기본 화면 구현 및 검증**

- `feature/dolbi-studio`를 STEP 1의 `1eed9be`에서 생성했다.
- 공개 레이아웃 안에 `/studio`와 Hero, About, Services, Portfolio, Shorts, Process, Technology, Media, Contact의 아홉 섹션을 추가했다.
- 서비스 네 종류, 단계 여섯 개, AI 제작 흐름, 돌보세 채널 방문·구독, 상담 CTA와 개인정보처리방침을 연결했다.
- 대표 이미지가 제공되기 전에는 시네마틱 컬러 배경을 적용한다. 승인된 쇼릴을 등록하면 버튼이 표시된다.
- 주요 파일은 `src/app/(site)/studio/page.tsx`, `studio.module.css`, `src/lib/content/studio/services.ts`다. 앱 공통 레이아웃은 기존 헤더와 푸터를 그대로 사용한다. Turbopack Tailwind 로더는 `globals.css`에만 적용해 스튜디오 CSS 모듈의 클래스 매핑을 보존했다.
- 로컬 개발 및 프로덕션 `/studio` HTTP 200. 브라우저에서 모든 지정 너비 및 1024px 경계의 섹션 9개와 가로 넘침 0px을 확인했다. 최종 모바일 히어로, 공통 헤더 활성 상태 및 콘솔 오류 0건을 확인했다.
- 전체 자동 테스트와 운영 영향은 [통합 검증](08-test-report.md)과 [릴리스 체크리스트](09-release-checklist.md)에 기록했다. 추가 인프라와 비용 발생 0건.
