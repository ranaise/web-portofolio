import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Game } from "@/data/games";
import { GamePreview } from "./game-preview";
import { PhotoLightbox } from "./photo-lightbox";

export function GameMedia({ game, featured = false }: { game: Game; featured?: boolean }) {
  const still = featured && game.screenshots.at(-1);
  return (
    <div className="game-media">
      <div className="game-spread" data-game={game.slug}>
        <GamePreview title={game.title} thumbnail={game.thumbnail} video={game.video} />
        {still && (
          <PhotoLightbox className="game-extra" images={[still.src]} title={game.title} description={<p>{still.caption}</p>}>
            <Image src={still.src} width={600} height={1080} alt={still.caption} sizes="(max-width: 600px) 35vw, 170px" />
          </PhotoLightbox>
        )}
      </div>
      {game.playUrl && <a className="text-action" aria-label={`Play ${game.title} on Sekai`} href={game.playUrl} target="_blank" rel="noreferrer">
        Play on Sekai <ArrowUpRight />
      </a>}
    </div>
  );
}
