"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Game } from "@/data/games";

export function GamePreview({ title, video, thumbnail }: Pick<Game, "title" | "video" | "thumbnail">) {
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const node = player.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        window.clearTimeout(timer.current);
        node.pause();
      }
    });
    observer.observe(node);
    return () => {
      window.clearTimeout(timer.current);
      observer.disconnect();
    };
  }, []);

  function play() {
    player.current?.play().catch(() => setPlaying(false));
  }

  const cover = <Image src={thumbnail} alt={title + " cover"} width={1080} height={1620} sizes="(max-width: 480px) 26vw, 120px" />;
  if (!video || failed) return <div className="game-print">{cover}</div>;

  return (
    <button type="button" className="game-print" aria-label={`${playing ? "Pause" : "Play"} gameplay preview of ${title}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
          timer.current = window.setTimeout(play, 420);
        }
      }}
      onPointerLeave={(event) => {
        window.clearTimeout(timer.current);
        if (event.pointerType === "mouse") player.current?.pause();
      }}
      onClick={() => {
        window.clearTimeout(timer.current);
        if (player.current?.paused) play();
        else player.current?.pause();
      }}>
      <span className="game-screen">
        {cover}
        <video aria-hidden muted playsInline preload="none" src={video} ref={player}
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setFailed(true)} className={playing ? "is-playing" : ""} />
      </span>
      <span className="print-label" aria-hidden="true">{playing ? <Pause /> : <Play />} {playing ? "Pause" : "Preview"}</span>
    </button>
  );
}
