export const CONTACT_PAGE = {
  eyebrow: "CONTACT",
  title: "상담 · 교육 문의",
  description:
    "기업 도입, 개발 프로젝트, 교육 문의 목적에 맞게 상담을 신청해 주세요.",
  types: [
    {
      title: "영상 콘텐츠 제작",
      description: "롱폼, 쇼츠, 릴스, AI 광고와 기업 홍보 영상 제작을 상담합니다.",
      href: "/contact?type=video_production#inquiry",
    },
    {
      title: "기업 도입 상담",
      description:
        "AI 업무자동화 도입 범위, 우선순위, 파일럿 설계를 상담합니다.",
      href: "/contact#inquiry",
    },
    {
      title: "개발 프로젝트 상담",
      description:
        "업무관리, 그룹웨어, 문서관리, 사내 웹앱·에이전트 구축을 상담합니다.",
      href: "/contact#inquiry",
    },
    {
      title: "교육 문의",
      description:
        "기업 맞춤 교육, 방문 교육, 팀 단위 실습 과정을 상담합니다.",
      href: "/academy",
    },
    {
      title: "개인 교육 신청",
      description:
        "공개 과정과 실습 프로그램 신청은 교육 페이지에서 과정을 선택한 뒤 진행합니다.",
      href: "/academy",
    },
  ],
} as const;
