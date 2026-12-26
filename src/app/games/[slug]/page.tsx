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
    ["How to play", game.controls],
    ["Core loop", game.loop],
    ["Design in play", game.design],
    ["Progression", game.progression],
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
          <p className="byline">I created and published this game on {creator.platform} as {creator.account}.</p>
        </div>
        <GameMedia game={game} />
      </header>
      <section className="games-row">
        <div>
          <h2>Inside the game</h2>
          <dl>
            <div><dt>Genre</dt><dd>{game.genre}</dd></div>
            <div><dt>Player mode</dt><dd>{game.mode}</dd></div>
            <div><dt>Theme</dt><dd>{game.theme}</dd></div>
            <div><dt>Mechanic</dt><dd>{game.mechanic}</dd></div>
            <div><dt>Content notes</dt><dd>{game.considerations}</dd></div>
          </dl>
        </div>
        <div>
          {notes.map(([label, body]) => body && <div className="play-note" key={label}><h3>{label}</h3><p>{body}</p></div>)}
        </div>
      </section>
      {game.screenshots.length > 0 && <section className="games-row">
        <h2>From the game</h2>
        <div className="game-stills">
          {game.screenshots.map(({ src, caption }) => (
            <figure key={src}>
              <PhotoLightbox className="still" images={[src]} title={game.title} description={<p>{caption}</p>}>
                <Image src={src} width={600} height={1080} alt={caption} sizes="(max-width: 600px) 44vw, 280px" />
              </PhotoLightbox>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>}
      <nav className="study-links" aria-label="Related games">
        {previous && <Link rel="prev" href={`/games/${previous.slug}`}><ArrowLeft /> Previous · {previous.title}</Link>}
        {next && <Link rel="next" href={`/games/${next.slug}`}>Next · {next.title} <ArrowRight /></Link>}
      </nav>
    </article>
  );
}
