export const STUDIO_CHANNEL = "https://www.youtube.com/@dolbose";

export const STUDIO_TOOL = {
  name: "Dolbi Studio 2",
  slug: "dolbi-studio-2",
  inquirySubject: "Dolbi Studio 2 구매 문의",
} as const;

export const STUDIO_PRODUCTION_TYPES = [
  { value: "long-form", label: "유튜브 롱폼" },
  { value: "shorts", label: "유튜브 쇼츠" },
  { value: "reels", label: "인스타그램 릴스" },
  { value: "commercial", label: "AI 광고 영상" },
  { value: "corporate", label: "기업 홍보 영상" },
  { value: "other", label: "기타 영상 제작" },
] as const;

export const STUDIO_SERVICES = [
  {
    title: "유튜브 롱폼 제작",
    description: "조사와 대본을 바탕으로 끝까지 보고 싶은 이야기를 만듭니다.",
    fields: ["역사·지식 콘텐츠", "미니 다큐멘터리", "정보 전달·교육 영상", "스토리텔링·AI 실사형 영상"],
    inquiries: [STUDIO_PRODUCTION_TYPES[0]],
  },
  {
    title: "쇼츠 및 릴스 제작",
    description: "첫 장면에서 시선을 끌고, 짧은 시간 안에 메시지를 전합니다.",
    fields: ["유튜브 쇼츠", "인스타그램 릴스", "SNS 홍보 및 제품 소개", "브랜드 숏폼"],
    inquiries: [STUDIO_PRODUCTION_TYPES[1], STUDIO_PRODUCTION_TYPES[2]],
  },
  {
    title: "AI 광고 영상",
    description: "제품의 특징과 브랜드의 메시지를 한 편의 영상으로 전달합니다.",
    fields: ["제품 광고", "브랜드 캠페인", "AI 시네마틱 영상", "신제품 소개·온라인 마케팅"],
    inquiries: [STUDIO_PRODUCTION_TYPES[3]],
  },
  {
    title: "기업 홍보 영상",
    description: "기업의 기술과 현장을 고객과 지원자가 이해하기 쉽게 보여줍니다.",
    fields: ["기업 소개·제조기업 홍보", "제품 및 기술 설명", "생산 공정 소개", "채용 홍보·사내 교육"],
    inquiries: [STUDIO_PRODUCTION_TYPES[4]],
  },
] as const;

export function studioInquiryHref(productionType?: string) {
  const query = new URLSearchParams({ type: "video_production" });
  if (productionType) query.set("productionType", productionType);
  return "/contact?" + query.toString() + "#inquiry";
}
