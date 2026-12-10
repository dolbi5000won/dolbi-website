# DOLBI STUDIO · STEP 4 홈페이지와 상담 연동

**PARTIAL PASS · 로컬 화면·입력 검증 PASS, DB 적용·실접수·메일 BLOCKED**

- `src/lib/constants.ts`, `src/components/layout/Footer.tsx`, `src/app/(site)/page.tsx`에 기존 공통 메뉴·푸터·홈 서비스 아래 스튜디오 진입점을 추가했다.
- 기존 상담 페이지·폼·콘텐츠 및 개인정보 안내에 영상 제작 문의를 추가했다. CTA의 허용된 세부 유형을 사전 선택한다. 영상 문의에서 연락처를 선택 항목으로 두며, 기존 문의의 제목·연락처 필수 규칙을 유지했다.
- `src/lib/validation/inquiry.ts`, `src/app/actions/inquiry.ts`, `src/lib/supabase/types.ts`, 관리자 문의 목록과 메일 경로를 확장했다. 영상 문의 제목은 서버에서 만든다. 메일 제목 제어 문자, 허니팟, 동의, 선택 예산·납기·URL, 제출 중복을 점검했다. 참고 URL은 자동 요청하지 않으며, 관리자 목록에는 텍스트로 표시한다.
- Supabase CLI로 `supabase/migrations/20261210011237_studio_video_inquiry.sql`을 생성했다. 기존 행과 앱의 일반 문의 입력과 호환되도록 컬럼과 조건부 제약을 추가한다. 동시 영상 문의는 트랜잭션 잠금으로 중복을 제어하도록 설계했다. 로컬 접수 제한은 기존 인스턴스 단위 정책을 유지한다. [Supabase 마이그레이션 가이드](https://supabase.com/docs/guides/deployment/database-migrations)
- 브라우저에서 홈 배너 이동, 데스크톱·모바일 메뉴 활성, 푸터 링크, 롱폼 사전 선택, 영상 문의 전화 선택, 일반 문의 전화·제목 필수, 미동의 오류를 확인했다. 프로덕션 로컬 기존 경로의 GET 검증과 오프라인 스키마 테스트를 통과했다.
- 승인된 테스트 DB와 메일 설정이 제공되면 마이그레이션 실행·RLS·동시 접수·모두/일부 발송 실패·관리자 목록·기존 문의 실접수를 검증한다. 이 단계에서는 마이그레이션을 적용하거나 데이터를 쓰거나 메일을 보내지 않았다. 추가 서비스 및 비용 0건.
