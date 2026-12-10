import Link from "next/link";
import { AI_RESOURCES, AI_SERVICES, BRAND, FOOTER_LINKS, STUDIO_BRAND } from "@/lib/constants";
import { studioInquiryHref } from "@/lib/content/studio/services";

export function Footer() {
  const columns = [
    { title: STUDIO_BRAND.name, links: [
      { href: "/#portfolio", label: "포트폴리오" },
      { href: "/#services", label: "제작 서비스" },
      { href: studioInquiryHref(), label: "영상 제작 문의" },
    ] },
    { title: BRAND.name, links: [{ href: "/dolbi-ai", label: "Dolbi AI 홈" }, ...AI_SERVICES, ...AI_RESOURCES.filter(({ href }) => href !== "/about")] },
    { title: "회사", links: FOOTER_LINKS },
  ];

  return (
    <footer className="relative overflow-hidden bg-brand-ink text-white">
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Load the studio document's route-specific CSP. */}
            <a href="/" lang="en" className="text-lg font-extrabold tracking-tight">
              {STUDIO_BRAND.name}<span className="text-violet-400" aria-hidden>.</span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              {BRAND.company}가 운영하는 영상 제작 스튜디오입니다.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={`푸터 ${column.title}`}>
                <p className="font-mono text-[11px] tracking-[0.16em] text-white/65 uppercase">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      {item.href.startsWith("/#") ? (
                        <a href={item.href} className="text-sm text-white/75 transition-colors hover:text-brand-cyan">{item.label}</a>
                      ) : <Link
                        href={item.href}
                        className="text-sm text-white/75 transition-colors hover:text-brand-cyan"
                      >
                        {item.label}
                      </Link>}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <p
          aria-hidden
          className="mt-16 select-none whitespace-nowrap text-[15vw] leading-[0.85] font-bold tracking-[-0.04em] text-white/[0.05] lg:text-[9.5rem]"
        >
          {STUDIO_BRAND.name}
        </p>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {STUDIO_BRAND.name} · {BRAND.name}. Operated by {BRAND.company}.
          </p>
          <p className="font-mono tracking-wide">
            AI Automation · AI Development · AI Academy
          </p>
        </div>
      </div>
    </footer>
  );
}
