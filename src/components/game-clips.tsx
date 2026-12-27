"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { games } from "@/data/games";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const clips = games.filter(game => game.video);

export function GameClips() {
  const [active, setActive] = useState(0);
  const game = clips[active];
  if (!game) return null;

  return (
    <Dialog>
      <DialogTrigger className="text-action clips-trigger">
        <Play aria-hidden /> Watch clips
      </DialogTrigger>
      <DialogContent className="clip-viewer">
        <DialogTitle className="sr-only">Gameplay clips</DialogTitle>
        <DialogDescription className="sr-only">{game.description.join(" ")}</DialogDescription>
        <div className="clip-picker" role="group" aria-label="Choose game">
          {clips.map((item, index) => (
            <button type="button" key={item.slug} aria-pressed={index === active}
              onClick={() => setActive(index)}>
              {item.shortTitle}
            </button>
          ))}
        </div>
        <video key={game.slug} src={game.video} poster={game.screenshots[0]} autoPlay muted playsInline controls
          aria-label={`${game.title} gameplay, silent`} />
        <a className="text-action" href={game.playUrl} target="_blank" rel="noreferrer"
          aria-label={`Play ${game.title} on Sekai`}>Play on Sekai <ArrowUpRight /></a>
      </DialogContent>
    </Dialog>
  );
}
