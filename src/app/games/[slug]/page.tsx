import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { games, creator } from "@/data/games";
import { GameMedia } from "@/components/game-media";
import { PhotoLightbox } from "@/components/photo-lightbox";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = games.find(item => item.slug === slug);
  if (!game) notFound();
  const url = `/games/${slug}`;
  const title = game.title;
  const description = game.description.join(" ");
  const images = [{ url: game.thumbnail, width: 1080, height: 1620, alt: title }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images },
    twitter: { card: "summary", title, description, images },
  };
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const index = games.findIndex(item => item.slug === slug);
  const game = games[index];
  if (!game) notFound();
  const previous = games[index - 1];
  const next = games[index + 1];

  const notes = [
    ["Controls", game.controls],
    ["How to play", game.loop],
    ["A detail to watch", game.design],
    ["As you play", game.progression],
    ["Iteration", game.iteration],
    ["Testing", game.testing],
  ];

  return (
    <article className="games-wrap game-study">
      <Link className="text-action" href="/games#featured"><ArrowLeft /> All games</Link>
      <header className="game-overview">
        <div>
          <p className="section-kicker"><span>{creator.platform}</span><span>{game.gameplay}</span></p>
          <h1>{game.title}</h1>
          <p>{game.description.join(" ")}</p>
          <p className="byline">Created by Nai · {creator.platform} {creator.account}</p>
        </div>
        <GameMedia game={game} />
      </header>
      <section className="games-row" aria-label="Gameplay">
        <div>
          {game.screenshots.length > 0 && <div className="game-stills">
          {game.screenshots.map(({ src, caption }) => (
            <figure key={src}>
              <PhotoLightbox className="still" images={[src]} title={game.title} description={<p>{caption}</p>}>
                <Image src={src} width={600} height={1080} alt={caption} sizes="(max-width: 600px) 44vw, 280px" />
              </PhotoLightbox>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
          </div>}
        </div>
        <div>
          {notes.map(([label, body]) => body && <div className="play-note" key={label}><h2>{label}</h2><p>{body}</p></div>)}
          <details>
            <summary>Game details &amp; content notes</summary>
          <dl>
            <div><dt>Genre</dt><dd>{game.genre}</dd></div>
            <div><dt>Player mode</dt><dd>{game.mode}</dd></div>
            <div><dt>Theme</dt><dd>{game.theme}</dd></div>
            <div><dt>Mechanic</dt><dd>{game.mechanic}</dd></div>
            <div><dt>Content notes</dt><dd>{game.considerations}</dd></div>
          </dl>
          </details>
        </div>
      </section>
      <nav className="study-links" aria-label="Related games">
        {previous && <Link rel="prev" href={`/games/${previous.slug}`}><ArrowLeft /> Previous · {previous.title}</Link>}
        {next && <Link rel="next" href={`/games/${next.slug}`}>Next · {next.title} <ArrowRight /></Link>}
      </nav>
    </article>
  );
}
