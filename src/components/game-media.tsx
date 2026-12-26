import { ArrowUpRight } from "lucide-react";
import type { Game } from "@/data/games";
import { GamePreview } from "./game-preview";

export function GameMedia({ game }: { game: Game }) {
  return (
    <div className="game-media">
      <GamePreview title={game.title} thumbnail={game.thumbnail} video={game.video} />
      {game.playUrl && <a className="text-action" aria-label={`Play ${game.title} on Sekai`} href={game.playUrl} target="_blank" rel="noreferrer">
        Play on Sekai <ArrowUpRight />
      </a>}
    </div>
  );
}
