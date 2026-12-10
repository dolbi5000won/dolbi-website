# DOLBI STUDIO · STEP 3 영상 포트폴리오

**PARTIAL PASS · 필터와 안전한 재생 구조 구현, 승인 영상 실재생 BLOCKED**

- `src/lib/content/studio/portfolio.ts`에 YouTube·Instagram 작품 모델, 공개 여부, 제작 유형, 순서, 카테고리, 비율과 URL 검증을 구현했다. 승인 작품만 목록에 입력한다.
- `src/app/(site)/studio/portfolio.tsx`에서 전체와 네 카테고리 전환, 빈 상태, 작품 카드, 9:16 숏폼 스크롤, 영상 모달을 제공한다. 모달에 브라우저 기본 초점 관리와 ESC 종료를 사용하고, 닫기 버튼·배경 클릭 시 iframe을 제거하고 초점을 되돌리도록 구현했다.
- iframe은 클릭 후 YouTube 개인정보 보호 강화 주소로 생성한다. 기본 화면에는 iframe이 없으며 CSP에서 `/studio`에만 해당 호스트를 허용한다. 원본·Instagram 링크는 검증된 주소에서 열린다.
- `npm run test:validation`으로 비공개·중복 작품, 비정상 영상 ID·주소·썸네일, 정렬, Instagram 주소를 검사했다. 브라우저에서 다섯 필터 선택 상태 전환과 빈 상태를 확인했다.
- 승인된 작품 0건. 영상 재생, 재생 중 ESC·배경·포커스 동작, 모바일 iframe 및 종료 후 정지는 검증 대기다. 쇼릴과 대표 영상은 승인 자료 등록 후 표시한다.
- 현재 변경 범위는 스튜디오와 스튜디오 경로의 CSP다. 외부 유료 API 및 별도 비용 0건.
