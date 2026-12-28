"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./YouTubeFacade.module.css";
import { youTubeEmbedSrc, type YouTubeVideo } from "../../lib/videos";
import type { Locale } from "../../lib/i18n/locale";

const COPY = {
  pt: { play: "Reproduzir vídeo", meta: (duration: string) => `Vídeo · ${duration}` },
  en: { play: "Play video", meta: (duration: string) => `Video · ${duration} · in Portuguese` },
} as const;

/**
 * Fachada de vídeo do YouTube: miniatura + botão. O iframe (pesado) só existe
 * depois do clique, então nada toca — nem carrega — sozinho.
 */
export default function YouTubeFacade({ video, locale }: { video: YouTubeVideo; locale: Locale }) {
  const t = COPY[locale];
  const title = video.title[locale];
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  // O botão some ao tocar: o foco segue para o player.
  useEffect(() => {
    if (playing) frameRef.current?.focus();
  }, [playing]);

  return (
    <figure className={styles.root}>
      <div className={styles.frame}>
        {playing ? (
          <iframe
            ref={frameRef}
            src={youTubeEmbedSrc(video.id, locale)}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className={styles.trigger} onClick={() => setPlaying(true)} aria-label={`${t.play}: ${title}`}>
            <img src={video.poster} alt="" width="1280" height="720" loading="lazy" decoding="async" />
            <span className={styles.play} aria-hidden="true" />
          </button>
        )}
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.title}>{title}</span>
        <span className={styles.meta}>{t.meta(video.duration)}</span>
      </figcaption>
    </figure>
  );
}
