# DOLBI STUDIO · STEP 6 통합 테스트

**PARTIAL PASS · 로컬 자동 검사와 주요 브라우저 흐름 통과**

| 확인 | 판정 | 근거 |
| --- | --- | --- |
| ESLint, TypeScript | PASS | `npm run lint`, `npm run typecheck` |
| 검증·정적 보안 스캔 | PASS | `npm run test:validation`, `npm run test:security`. 기존 네 유형, 영상 분류와 선택 필드, 허니팟·동의·제어 문자, 작품 공개·정렬·URL을 실제 앱 스키마와 데이터 함수로 검사 |
| 프로덕션 빌드 | PASS | `npm run build`. 41/41 정적 생성, 스튜디오 및 OG 이미지 라우트 포함 |
| 기존 공개 경로 | PASS | 홈, 업무자동화, 시스템 개발, 교육/과정 상세, 프로젝트, 인사이트/상세, 소개, 상담, 개인정보 안내, robots 및 sitemap HTTP 200 |
| 관리자 | PASS · 공개 접근 차단 | `/admin`은 미로그인 요청을 `/admin/login`으로 307 리디렉션. 실제 관리자 로그인 및 데이터 조회는 NOT RUN |
| 신규 화면 | PASS | /studio HTTP 200, 9개 섹션, 360/390/768/1024/1280/1920px 가로 넘침 0px, 데스크톱 메뉴와 CTA 간 겹침 없음. 최종 로컬 브라우저에서 콘솔 오류 0건 |
| 주요 동선 | PASS | 홈 배너, 모바일·데스크톱 활성 메뉴, 자사 채널 링크와 푸터, 전체 5개 필터 선택, 롱폼 문의 사전 선택, 기존 문의 초기값·필수 필드, 개인정보 미동의 오류 확인 |
| OG·canonical·sitemap·보안 헤더 | PASS | 로컬 프로덕션 GET에서 PNG, canonical, XML의 /studio, 기존 JSON-LD 존재 확인. CSP 프레임 허용 경로 제한 및 초기 iframe 없음 확인 |
| 실제 영상과 모달 플레이어 | BLOCKED | 승인 자료 미제공. 실제 재생·모바일 재생·종료 동작 미검증 |
| 실제 문의·메일·DB 마이그레이션 | BLOCKED | 승인된 테스트 저장소 및 메일 설정 미제공. 운영 쓰기 및 메일 발송 미실행 |
| 운영 배포 | NOT RUN | 명시 승인 및 나머지 점검 필요 |

기존 페이지 소스 변경은 연동 범위에 국한했다. 비밀키를 추가하거나 운영 환경변수를 변경하지 않았다. 성능 측정은 [SEO와 성능](07-seo-performance-report.md)에 기록했다. 추가 외부 서비스 도입 및 비용 0건.
