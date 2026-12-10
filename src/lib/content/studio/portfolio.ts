export const STUDIO_CATEGORIES = [
  ["long-form", "LONG FORM"],
  ["short-form", "SHORT FORM"],
  ["commercial", "COMMERCIAL"],
  ["corporate", "CORPORATE"],
] as const;

type Category = (typeof STUDIO_CATEGORIES)[number][0];

export interface StudioWork {
  id: string;
  title: string;
  description: string;
  category: Category;
  productionType: "original" | "sample" | "client";
  platform: "youtube" | "instagram";
  videoId?: string;
  videoUrl: string;
  thumbnail: string;
  aspectRatio: "16:9" | "9:16";
  duration?: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  publishedAt?: string;
}

// Add only works with confirmed publication and thumbnail rights.
const works: StudioWork[] = [];

// Set this to the ID of an approved public YouTube work when the showreel is ready.
export const STUDIO_SHOWREEL_ID: string | undefined = undefined;

export function youtubeVideoId(work: StudioWork): string | undefined {
  if (work.platform !== "youtube" || !work.videoId || !/^[\w-]{11}$/.test(work.videoId)) return;
  const url = new URL(work.videoUrl);
  if (url.hostname === "youtu.be" && url.pathname === "/" + work.videoId) return work.videoId;
  if (["www.youtube.com", "youtube.com"].includes(url.hostname)
    && ((url.pathname === "/watch" && url.searchParams.get("v") === work.videoId)
      || url.pathname === "/shorts/" + work.videoId)) return work.videoId;
}

export function getPublicWorks(entries: readonly StudioWork[] = works): StudioWork[] {
  const ids = new Set<string>();
  return [...entries].sort((a, b) => a.sortOrder - b.sortOrder).filter((work) => {
    if (!work.published || ids.has(work.id) || !/^\/studio\/(?:[\w-]+\/)*[\w.-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(work.thumbnail)) return false;
    try {
      const url = new URL(work.videoUrl);
      if (url.protocol !== "https:" || url.username || url.password || url.port) return false;
      const valid = work.platform === "youtube" ? Boolean(youtubeVideoId(work))
        : ["www.instagram.com", "instagram.com"].includes(url.hostname)
          && /^\/reel\/[\w-]+\/?$/.test(url.pathname);
      if (valid) ids.add(work.id);
      return valid;
    } catch {
      return false;
    }
  });
}
