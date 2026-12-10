import type { Metadata } from "next";
import { AcademyTeaser } from "@/components/home/AcademyTeaser";
import { AudienceEntry } from "@/components/home/AudienceEntry";
import { Differentiators } from "@/components/home/Differentiators";
import { Hero } from "@/components/home/Hero";
import { HomeCta } from "@/components/home/HomeCta";
import { ProjectsTeaser } from "@/components/home/ProjectsTeaser";
import { Services } from "@/components/home/Services";
import { BRAND } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: `${BRAND.name} — ${BRAND.sloganEn}`,
    description:
      "기업 AI 업무자동화, AI 네이티브 시스템 개발, 바이브 코딩·Cursor·Claude Code 교육을 제공하는 DOLBI입니다.",
    path: "/dolbi-ai",
  }),
  title: {
    absolute: `${BRAND.name} — ${BRAND.sloganEn}`,
  },
};

export default function DolbiAiPage() {
  return (
    <>
      <Hero />
      <AudienceEntry />
      <Services />
      <section aria-labelledby="home-studio-title" className="bg-[#111218] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#22d3ee]" lang="en">NEW CREATIVE SERVICE</p>
            <h2 id="home-studio-title" className="mt-2 text-3xl font-bold sm:text-4xl" lang="en">DOLBI STUDIO</h2>
            <p className="mt-3 leading-7 text-white/85">AI 기술과 스토리텔링으로 새로운 영상 콘텐츠를 제작합니다.</p>
            <p className="text-sm leading-7 text-white/75">유튜브 롱폼부터 쇼츠, 릴스, 브랜드 광고, 기업 홍보 영상까지.</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Load the studio document's route-specific CSP. */}
          <a href="/" className="inline-flex h-11 shrink-0 items-center rounded-full bg-white px-5 text-sm font-semibold text-brand-navy hover:bg-brand-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">돌비스튜디오 둘러보기</a>
        </div>
      </section>
      <ProjectsTeaser />
      <AcademyTeaser />
      <Differentiators />
      <HomeCta />
    </>
  );
}
