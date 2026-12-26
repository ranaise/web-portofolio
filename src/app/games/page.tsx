import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BotanicalDecoration } from "@/components/botanical-decoration";
import { Contact } from "@/components/contact";
import { GameLibrary } from "@/components/game-library";
import { GameMedia } from "@/components/game-media";
import { PhotoLightbox } from "@/components/photo-lightbox";
import { projectDetails } from "@/data";
import { library } from "@/data/game-library";
import { creator, games } from "@/data/games";
import { collections, reviews } from "@/data/editorial";

const starpatch = games.find(game => game.slug === "starpatch");
const title = "Games & Playables";
const description = "Play Starpatch and Frostbite on Sekai, browse my game library and see how I test interactive worlds.";
const images = games.map(game => ({ url: game.thumbnail, alt: game.title, width: 1080, height: 1620 }));

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/games" },
  openGraph: { title, description, url: "/games", images },
  twitter: { card: "summary", title, description, images },
};

function Kicker({ number, children }: { number: string; children: string }) {
  return <p className="section-kicker"><span>{number}</span><span>{children}</span></p>;
}

function Simulator() {
  const simulator = projectDetails["medusa-simulator-2026"];
  const frames = simulator.gallery.web?.flatMap(scene => scene.images) ?? [simulator.image];
  return (
    <section className="simulator-notes">
      <Kicker number="06">Testing &amp; QA</Kicker>
      <h2>Playtesting at Medusa</h2>
      <PhotoLightbox images={frames} title="MEDUSA Algorithm Simulator" className="simulator-print"
        description={<p>The monitor and six scenes from the simulator I built and tested at Medusa Technology.</p>}>
        <Image src={simulator.image} width={1600} height={814} sizes="(max-width: 760px) 92vw, 510px" alt={simulator.alt} />
      </PhotoLightbox>
      <p>I built and playtested 12 coding challenges across six 3D scenes. I checked that the animation matched the student’s output and reported bugs.</p>
      <details>
        <summary>Sample test · River crossing</summary>
        <ol>
          <li>Run a valid sequence of boat trips and save the program output.</li>
          <li>Check that each passenger boards and leaves on the expected bank, in order.</li>
          <li>If something differs, log the run ID and first mismatch. Reset the scene and rerun the same input after the fix.</li>
        </ol>
      </details>
      <div className="game-actions">
        <Link className="text-action" href="/projects/medusa-simulator-2026">View simulator <ArrowUpRight /></Link>
        <Link className="text-action" href="/projects/ai-moderator-2026#review">AI moderation tests <ArrowUpRight /></Link>
      </div>
    </section>
  );
}

export default function GamesPage() {
  return (
    <>
      <div className="games-wrap">
        <header className="games-intro">
          <div>
            <Kicker number="01">Games &amp; Playables</Kicker>
            <h1>My game <em>shelf</em></h1>
            <p>I play every day and make small games on Sekai. Here are two of mine, plus a few I’d recommend to friends.</p>
            <div className="game-actions">
              <a className="text-action" href="#featured">My games <ArrowDown /></a>
              <a className="text-action" href="#library">Browse library <ArrowDown /></a>
            </div>
          </div>
          <div className="desk-print">
            <BotanicalDecoration className="games-sprig" />
            <Image src="/games/art/desk.webp" width={760} height={504} alt="Illustration of a handheld console and a sleeping cat by a sunny window" sizes="(max-width: 760px) 88vw, 500px" preload />
          </div>
        </header>

        <section id="featured">
          <header className="games-heading">
            <div><Kicker number="02">Featured games</Kicker><h2>Made on Sekai</h2></div>
            <p>{creator.account}</p>
          </header>
          <div className="game-pair">
            {games.map(game => (
              <article key={game.slug}>
                <GameMedia game={game} featured />
                <div className="game-blurb">
                  <p className="chapter-label">{game.gameplay}</p>
                  <h3><Link href={`/games/${game.slug}`}>{game.title}</Link></h3>
                  <p>{game.description.join(" ")}</p>
                </div>
                <Link className="text-action detail-link" href={`/games/${game.slug}`} aria-label={`Game details for ${game.title}`}>Game details <ArrowUpRight /></Link>
              </article>
            ))}
          </div>
        </section>

        <section id="library">
          <Kicker number="03">Game library</Kicker>
          <h2>Currently playing</h2>
          <ul className="current-games">
            {library.filter(game => game.current).map(game => (
              <li key={game.title}>
                {game.illustration && <Image src={game.illustration} width={240} height={240} sizes="100px" alt="" />}
                <div><h3>{game.title}</h3><p>{game.note}</p></div>
              </li>
            ))}
          </ul>
          <details className="library-drawer">
            <summary>Browse all {library.length} titles</summary>
            <GameLibrary />
          </details>
        </section>

        <section>
          <Kicker number="04">Collections</Kicker>
          <h2>My picks</h2>
          <div className="collections">
            {collections.map(collection => (
              <details key={collection.title}>
                <summary>
                  <Image src={collection.image} width={760} height={504} sizes="(max-width: 600px) 92vw, 355px" alt="" />
                  <span>{collection.title}</span>
                  <small>{collection.intro}</small>
                </summary>
                <dl>{collection.picks.map(([name, note]) => <div key={name}><dt>{name}</dt><dd>{note}</dd></div>)}</dl>
              </details>
            ))}
          </div>
        </section>

        <div className="game-notebook">
          <section>
            <Kicker number="05">Content review</Kicker>
            <h2>Behind the tags</h2>
            <p>These are my own notes on how I’d label a game and what I’d want to know before playing.</p>
            {reviews.map(review => (
              <details key={review.title} className="review">
                <summary>
                  <Image src={review.image} width={240} height={240} sizes="80px" alt="" />
                  <span>{review.title}<small>{review.genre}</small></span>
                </summary>
                <p>{review.rationale}</p>
                <dl>
                  <div><dt>Mechanic</dt><dd>{review.mechanic}</dd></div>
                  <div><dt>Theme</dt><dd>{review.theme}</dd></div>
                  <div><dt>Players</dt><dd>{review.mode}</dd></div>
                  <div><dt>Audience</dt><dd>{review.audience}</dd></div>
                </dl>
              </details>
            ))}
            {starpatch && <details className="review">
              <summary>
                <Image src={starpatch.screenshots.at(-1)?.src ?? starpatch.thumbnail} width={600} height={1080} sizes="80px" alt="" />
                <span>Starpatch<small>Sample listing edit</small></span>
              </summary>
              <dl>
                <div><dt>Before</dt><dd>Action · Fight space bugs with cats.</dd></div>
                <div><dt>After</dt><dd>Strategy · Spend energy to place cats in lanes and stop bugs from reaching your ship.</dd></div>
              </dl>
              <p>The cats fire on their own. Your job is deciding where to put them and when to spend energy.</p>
            </details>}
          </section>
          <Simulator />
        </div>

        <section className="offscreen-note">
          <Image src="/games/art/headphones.webp" width={480} height={480} sizes="(max-width: 600px) 105px, 195px" alt="" />
          <div>
            <Kicker number="07">Internet culture</Kicker>
            <h2>Between matches</h2>
            <p>I rate anime on MyAnimeList, catch up on WEBTOON and follow gaming memes from TikTok to Discord. I also make social posts of my own.</p>
          </div>
        </section>
      </div>
      <Contact number="08" message="I’m open to work in games, software and content." />
    </>
  );
}
