import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { getPublicWorks, STUDIO_SHOWREEL_ID } from "@/lib/content/studio/portfolio";
import { STUDIO_CHANNEL, STUDIO_PRODUCTION_TYPES, STUDIO_SERVICES, STUDIO_TOOL, studioInquiryHref } from "@/lib/content/studio/services";
import { buildPageMetadata } from "@/lib/seo";
import { STUDIO_BRAND } from "@/lib/constants";
import { StudioPortfolio, StudioReelButton, StudioShorts } from "./studio/portfolio";
import styles from "./studio/studio.module.css";

const title = "DOLBI STUDIO | AI 영상 제작";
const studioMetadata = buildPageMetadata({
  title,
  description: STUDIO_BRAND.description,
  path: "/",
  keywords: ["돌비스튜디오", "AI 영상 제작", "유튜브 영상 제작", "기업 홍보 영상"],
});
export const metadata = {
  ...studioMetadata,
  title: { absolute: title },
  openGraph: { ...studioMetadata.openGraph, title, siteName: STUDIO_BRAND.name },
  twitter: { ...studioMetadata.twitter, title },
};

const values = ["Creative Storytelling", "AI Powered Production", "Visual Excellence", "Customized Content"];

const steps = [
  ["CONSULTING", "고객 상담 및 요구사항 분석", "💬"],
  ["PLANNING", "콘텐츠 기획 및 방향 설정", "◎"],
  ["SCRIPT", "대본 및 스토리보드 작성", "≡"],
  ["PRODUCTION", "AI 이미지·영상·음성 제작", "▷"],
  ["EDITING", "편집, 자막, 사운드 및 검수", "✦"],
  ["DELIVERY", "최종 영상 납품", "✓"],
];

const workflow = [
  "AI Research", "Script Generation", "AI Image Generation", "AI Video Production",
  "AI Voice & Sound", "Editing & Rendering", "Quality Control",
];

function Section({ id, title, children, split = false }: {
  id: string;
  title: string;
  children: ReactNode;
  split?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={id + "-title"} className={styles.section}>
      <div className={split ? styles.split : styles.container}>
        <h2 id={id + "-title"} className={styles.heading} lang="en">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function StudioPage() {
  const works = getPublicWorks();
  const showreel = works.find((work) => work.id === STUDIO_SHOWREEL_ID && work.platform === "youtube");
  const channelFeature = works.find((work) =>
    work.featured && work.platform === "youtube" && work.productionType === "original");
  return (
    <div className={styles.studio}>
      <section aria-labelledby="studio-title" className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow} lang="en">AI POWERED CREATIVE STUDIO</p>
          <h1 id="studio-title" lang="en">DOLBI STUDIO<span>.</span></h1>
          <p className={styles.tagline} lang="en">Technology Meets Creativity.</p>
          <p className={styles.koreanTagline}>상상을 영상으로, 이야기를 가치로.</p>
          <p className={styles.heroCopy}>AI 기술과 스토리텔링을 결합하여 유튜브 콘텐츠부터 브랜드 광고까지 새로운 영상 콘텐츠를 제작합니다.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={studioInquiryHref()}>영상 제작 문의 <span aria-hidden>↗</span></Link>
            <a className={styles.secondary} href="#portfolio">포트폴리오 보기 <span aria-hidden>↓</span></a>
            {showreel && <StudioReelButton work={showreel} label="쇼릴 재생" />}
          </div>
        </div>
      </section>

      <Section id="about-studio" title="Technology Meets Creativity." split>
        <div className={styles.copy}>
          <p>돌비스튜디오는 AI 기술과 콘텐츠 기획을 결합한 크리에이티브 영상 제작 스튜디오입니다.</p>
          <p>콘텐츠 조사, 스토리텔링, 대본 작성, AI 영상 제작, 음성 및 편집 기술을 활용하여 기업과 크리에이터의 이야기를 영상으로 전달합니다.</p>
        </div>
        <ul className={styles.values} lang="en">{values.map((value) => <li key={value}>{value}</li>)}</ul>
      </Section>

      <Section id="services" title="What We Create.">
        <ul className={styles.services}>
          {STUDIO_SERVICES.map((service) => (
            <li key={service.title} className={styles.card}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className={styles.fields}>{service.fields.map((field) => <li key={field}>{field}</li>)}</ul>
              <div className={styles.serviceActions}>
                {service.inquiries.map(({ value, label }) => (
                  <Link key={value} href={studioInquiryHref(value)}>{label} 문의 <span aria-hidden>↗</span></Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <section id="studio-tool" aria-labelledby="studio-tool-title" className={styles.section}>
        <div className={styles.product}>
          <div>
            <p className={styles.eyebrow}>AI 동영상 제작·편집 도구</p>
            <h2 id="studio-tool-title" className={styles.heading} lang="en">{STUDIO_TOOL.name}</h2>
            <p className={styles.copy}>유튜브 가로형 영상과 세로형 쇼츠를 만드는 AI 제작 도구입니다. 주제를 입력한 뒤 조사 결과를 확인하고, 장면별로 대본과 이미지를 편집해 영상으로 내보낼 수 있습니다.</p>
            <ul className={styles.productFeatures}>
              <li><strong>자료 조사</strong> · 뉴스·일반 웹·공식 자료를 검색하고 원문 링크를 확인합니다.</li>
              <li><strong>장면 편집</strong> · 나레이션과 자막을 고치고, 장면 이미지를 개별 재생성하거나 내 이미지로 교체합니다.</li>
              <li><strong>음성·자막</strong> · 목소리와 말하기 속도를 설정하고, 실제 나레이션 길이에 맞춰 자막을 만듭니다.</li>
              <li><strong>영상 내보내기</strong> · 장면 전환과 배경음악을 적용한 결과를 미리 보고, 가로 1920×1080 또는 세로 1080×1920 MP4로 저장합니다.</li>
            </ul>
            <p className={styles.productRequirements}>PC 설치형 도구이며, AI 기능을 사용하려면 API 키 설정이 필요합니다.</p>
            <Link className={styles.primary} href={`/contact?product=${STUDIO_TOOL.slug}#inquiry`}>
              Dolbi Studio 2 구매 문의 <span aria-hidden>↗</span>
            </Link>
          </div>
          <figure className={styles.productPreview}>
            <Image
              src="/studio/dolbi-studio-2.png"
              alt="Dolbi Studio 2의 영상 제작 옵션, 대본 생성 설정과 결과 미리보기 화면"
              width={1590}
              height={722}
              sizes="(min-width: 1280px) 650px, (min-width: 1024px) 55vw, 95vw"
            />
          </figure>
        </div>
      </section>

      <Section id="portfolio" title="Our Portfolio."><StudioPortfolio works={works} /></Section>
      <Section id="shorts" title="Small Screen. Big Impact."><StudioShorts works={works} /></Section>

      <Section id="process" title="From Idea to Screen.">
        <ol className={styles.steps}>
          {steps.map(([name, description, icon], index) => (
            <li key={name}>
              <span className={styles.stepIndex} aria-hidden>{String(index + 1).padStart(2, "0")} <span>{icon}</span></span>
              <h3 lang="en">{name}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="technology" title="Powered by AI." split>
        <ul className={styles.values} lang="en">{workflow.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className={styles.review}>최종 콘텐츠는 사람이 검수하고 품질을 확인합니다.</p>
      </Section>

      <Section id="media" title="Our Own Media." split>
        <h3 className={styles.mediaTitle}>돌보세</h3>
        <p className={styles.copy}>돌비스튜디오 자체 콘텐츠 제작 채널입니다.</p>
        <div className={styles.actions}>
          <a className={styles.secondary} href={STUDIO_CHANNEL}>유튜브 채널 방문 <span aria-hidden>↗</span></a>
          <a className={styles.secondary} href={STUDIO_CHANNEL + "?sub_confirmation=1"}>구독 페이지 <span aria-hidden>↗</span></a>
          {channelFeature && <StudioReelButton work={channelFeature} label="대표 영상 재생" />}
        </div>
      </Section>

      <Section id="studio-contact" title="Let’s Create Together.">
        <p className={styles.copy}>당신의 이야기를 영상으로 만들어 드립니다.</p>
        <ul className={styles.contactTypes} aria-label="제작 유형별 상담">
          {STUDIO_PRODUCTION_TYPES.map(({ value, label }) => (
            <li key={value}><Link className={styles.secondary} href={studioInquiryHref(value)}>{label} <span aria-hidden>↗</span></Link></li>
          ))}
        </ul>
        <div className={styles.actions}>
          <Link className={styles.primary} href={studioInquiryHref()}>영상 제작 상담 신청 <span aria-hidden>↗</span></Link>
          <Link className={styles.privacy} href="/privacy">개인정보처리방침</Link>
        </div>
      </Section>
    </div>
  );
}
