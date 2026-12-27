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
import { currentGames, library } from "@/data/game-library";
import { creator, games } from "@/data/games";
import { collections, reviews } from "@/data/editorial";

const { mobileLegends, sekai, roblox } = currentGames;
const starpatch = games.find(game => game.slug === "starpatch");
const title = "Games & Playables";
const description = "Try the two games I published on Sekai, Starpatch and Frostbite, and browse the games I play and recommend.";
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
      <p>At Medusa Technology, I built and playtested 12 coding challenges across six 3D scenes. I checked the animations against each program’s output and reported bugs.</p>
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
            <h1>What I make <em>&amp; play</em></h1>
          </div>
          <div className="game-actions">
            <a className="text-action" href="#featured">My games <ArrowDown /></a>
            <a className="text-action" href="#library">Game library <ArrowDown /></a>
          </div>
        </header>

        <section id="featured">
          <header className="games-heading">
            <h2 className="section-kicker"><span>02</span><span>Published on Sekai</span></h2>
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
          <div className="playing-intro">
            <div>
              <Kicker number="03">Game library</Kicker>
              <h2>What I’m playing</h2>
              <p>
                I play every day, from ranked matches in <a href={mobileLegends.url}>Mobile Legends</a> to
                shorter sessions on <a href={sekai.url}>{sekai.title}</a> and <a href={roblox.url}>{roblox.title}</a>.
              </p>
            </div>
            <figure className="rank-print">
              <Image src="/games/library/mobile-legends.webp" width={768} height={288} sizes="(max-width: 480px) 46vw, 255px" alt={mobileLegends.title} />
              <figcaption>Highest rank<strong>{mobileLegends.highestRank}</strong></figcaption>
            </figure>
          </div>
          <details className="library-drawer">
            <summary>Browse all {library.length} titles</summary>
            <GameLibrary />
          </details>
        </section>

        <section>
          <Kicker number="04">Collections</Kicker>
          <h2>Games I recommend</h2>
          <div className="collections">
            {collections.map(collection => (
              <details key={collection.title}>
                <summary>
                  <Image src={collection.cover.src} width={collection.cover.width} height={collection.cover.height}
                    sizes="(max-width: 680px) 90vw, (max-width: 1220px) 33vw, 400px" alt={collection.cover.title} />
                  <span>{collection.title}</span>
                  <small>{collection.intro}</small>
                </summary>
                <dl>{collection.picks.map(([name, note]) => <div key={name}><dt>{name}</dt><dd>{note}</dd></div>)}</dl>
              </details>
            ))}
          </div>
          <p className="art-credit">
            These picks are unofficial and aren’t endorsed by Supercell.{" "}
            <a href="https://supercell.com/en/fan-content-policy/">Fan Content Policy</a>
          </p>
        </section>

        <div className="game-notebook">
          <section>
            <Kicker number="05">Content review</Kicker>
            <h2>How I’d tag a game</h2>
            <p>Two examples from my library and a sample edit for my own game, Starpatch.</p>
            {reviews.map(review => (
              <details key={review.title} className="review">
                <summary>
                  <Image src={review.image} width={420} height={236} sizes="130px" alt={review.alt} />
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
                <span className="listing-stills">
                  {starpatch.screenshots.map(shot => <Image key={shot.src} src={shot.src} width={600} height={1080} sizes="50px" alt="" />)}
                </span>
                <span>Starpatch<small>Sample listing edit</small></span>
              </summary>
              <dl>
                <div><dt>Before</dt><dd>Action · Fight space bugs with cats.</dd></div>
                <div><dt>After</dt><dd>Strategy · Spend energy to place cats in lanes and stop bugs from reaching your ship.</dd></div>
              </dl>
              <p>The cats fire on their own. The player decides where to put them and when to spend energy.</p>
            </details>}
          </section>
          <Simulator />
        </div>

        <section className="offscreen-note">
          <div>
            <Kicker number="07">Beyond games</Kicker>
            <h2>Anime &amp; online culture</h2>
          </div>
          <p>I rate anime on MyAnimeList and read WEBTOON regularly. I also follow gaming communities, keep up with memes on TikTok and Discord, and make social posts of my own.</p>
          <BotanicalDecoration className="games-sprig" />
        </section>
      </div>
      <Contact number="08" message="I’m open to work in games, software and content." />
    </>
  );
}
