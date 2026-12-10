export const BRAND = {
  name: "Dolbi AI",
  company: "JK SYSTEMS",
  sloganEn: "Make AI Work.",
  sloganKo: "AI로 일하는 방식의 새로운 기준.",
} as const;

export const STUDIO_BRAND = {
  name: "DOLBI STUDIO",
  description: "유튜브 롱폼부터 쇼츠, 릴스, 브랜드 광고, 기업 홍보까지. 돌비스튜디오는 AI 기술과 스토리텔링을 결합해 영상을 제작합니다.",
} as const;

export const COLORS = {
  navy: "#101D35",
  blue: "#2878E5",
  cyan: "#65C7F3",
} as const;

export type NavItem = {
  href: string;
  label: string;
};

export const STUDIO_NAV: NavItem[] = [
  { href: "/#portfolio", label: "포트폴리오" },
  { href: "/#services", label: "제작 서비스" },
  { href: "/#studio-tool", label: "제작 도구" },
  { href: "/dolbi-ai", label: BRAND.name },
];

export const AI_SERVICES: NavItem[] = [
  { href: "/automation", label: "AI 업무자동화" },
  { href: "/development", label: "AI 시스템 개발" },
  { href: "/academy", label: "AI 교육" },
];

export const AI_RESOURCES: NavItem[] = [
  { href: "/project", label: "PROJECT" },
  { href: "/insight", label: "INSIGHT" },
  { href: "/about", label: "ABOUT" },
];

export const FOOTER_LINKS: NavItem[] = [
  { href: "/about", label: "회사 소개" },
  { href: "/contact", label: "상담 문의" },
  { href: "/academy", label: "교육 신청" },
  { href: "/privacy", label: "개인정보처리방침" },
];
