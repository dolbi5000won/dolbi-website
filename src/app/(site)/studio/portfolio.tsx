"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { STUDIO_CATEGORIES, youtubeVideoId, type StudioWork } from "@/lib/content/studio/portfolio";
import { STUDIO_CHANNEL } from "@/lib/content/studio/services";
import styles from "./studio.module.css";

const labels = { original: "자체 제작 콘텐츠", sample: "제작 샘플", client: "고객 의뢰 작품" };

function VideoDialog({ work, close }: { work: StudioWork; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const videoId = youtubeVideoId(work);
  return (
    <dialog ref={dialog} className={styles.dialog} aria-label={work.title}
      onClose={close} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
      <div className={styles.dialogBody}>
        <div className={styles.dialogHeader}>
          <h3>{work.title}</h3>
          <button type="button" className={styles.secondary} onClick={() => dialog.current?.close()}>닫기</button>
        </div>
        {videoId && (
          <iframe
            className={work.aspectRatio === "9:16" ? styles.verticalPlayer : styles.player}
            src={"https://www.youtube-nocookie.com/embed/" + videoId}
            title={work.title}
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        )}
        <a className={styles.privacy} href={work.videoUrl} target="_blank" rel="noopener noreferrer">YouTube 원본 보기 ↗</a>
      </div>
    </dialog>
  );
}

export function StudioReelButton({ work, label }: { work: StudioWork; label: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button ref={trigger} type="button" className={styles.secondary} onClick={() => setOpen(true)}>
        {label} <span aria-hidden>▷</span>
      </button>
      {open && <VideoDialog work={work} close={() => {
        setOpen(false);
        trigger.current?.focus();
      }} />}
    </>
  );
}

function WorkGrid({ works, vertical = false }: { works: StudioWork[]; vertical?: boolean }) {
  const [active, setActive] = useState<StudioWork | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  function close() {
    setActive(null);
    trigger.current?.focus();
  }

  return (
    <>
      <ul className={vertical ? styles.verticalGrid : styles.workGrid}>
        {works.map((work) => (
          <li key={work.id} className={styles.work}>
            <div className={styles.thumbnail} style={{ aspectRatio: work.aspectRatio.replace(":", "/") }}>
              <Image src={work.thumbnail} alt="" fill sizes={vertical ? "(max-width: 767px) 60vw, 25vw" : "(max-width: 767px) 90vw, 33vw"} />
            </div>
            <div className={styles.workDetails}>
              <p className={styles.eyebrow}>{STUDIO_CATEGORIES.find(([value]) => work.category === value)?.[1]}</p>
              <h3>{work.title}</h3>
              <p>{[labels[work.productionType], work.duration].filter(Boolean).join(" · ")}</p>
              <p>{work.description}</p>
              {work.platform === "youtube" ? (
                <button type="button" className={styles.secondary} aria-label={work.title + " 재생"}
                  onClick={(event) => {
                    trigger.current = event.currentTarget;
                    setActive(work);
                  }}>재생</button>
              ) : (
                <a className={styles.secondary} href={work.videoUrl} target="_blank" rel="noopener noreferrer">Instagram에서 보기 ↗</a>
              )}
            </div>
          </li>
        ))}
      </ul>
      {active && <VideoDialog work={active} close={close} />}
    </>
  );
}

export function StudioPortfolio({ works }: { works: StudioWork[] }) {
  const [category, setCategory] = useState("all");
  const filtered = category === "all" ? works : works.filter((work) => work.category === category);
  return (
    <>
      <div className={styles.filters} role="group" aria-label="포트폴리오 카테고리" lang="en">
        {([["all", "ALL"], ...STUDIO_CATEGORIES] as const).map(([value, label]) => (
          <button className={styles.secondary} key={value} type="button" aria-pressed={category === value}
            onClick={() => setCategory(value)}>{label}</button>
        ))}
      </div>
      <p role="status" className={filtered.length ? styles.result : styles.empty}>
        {filtered.length ? filtered.length + "개의 작품" : "이 카테고리에 공개된 작품이 아직 없습니다."}
      </p>
      {filtered.length > 0 && <WorkGrid works={filtered} />}
    </>
  );
}

export function StudioShorts({ works }: { works: StudioWork[] }) {
  const shorts = works.filter((work) => work.category === "short-form" && work.aspectRatio === "9:16");
  return shorts.length ? <WorkGrid works={shorts} vertical /> : (
    <div className={styles.empty}>
      <p>공개된 숏폼 작품이 아직 없습니다.</p>
      <a className={styles.privacy} href={STUDIO_CHANNEL}>돌보세 채널 방문 ↗</a>
    </div>
  );
}
