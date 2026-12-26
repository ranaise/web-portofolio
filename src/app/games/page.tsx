import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BotanicalDecoration } from "@/components/botanical-decoration";
import { Contact } from "@/components/contact";
import { GameLibrary } from "@/components/game-library";
import { GameMedia } from "@/components/game-media";
import { creator, games } from "@/data/games";
import { collections, reviews } from "@/data/editorial";

const title = "Games & Playables";
const description = "Two games I made on Sekai, my personal game library and notes on curation, content review and playtesting.";
const images = games.map(game => ({ url: game.thumbnail, alt: game.title, width: 1080, height: 1620 }));

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/games" },
  openGraph: { title, description, url: "/games", images },
  twitter: { card: "summary", title, description, images },
};

function Kicker({ number, children }: { number: string; children: string }) {
  return <p className="section-kicker"><span>{number}</span><span>{children}</span></p>;
}

export default function GamesPage() {
  return (
    <>
      <div className="games-wrap">
        <header className="games-intro">
          <BotanicalDecoration className="games-sprig" />
          <div>
            <Kicker number="01">Games &amp; Playables</Kicker>
            <h1>What I play.<br /><em>What I make.</em></h1>
          </div>
          <div>
            <p>I play every day, from ranked matches in Mobile Legends to quick sessions on Roblox and Sekai. When I make a game, I pay attention to what makes me want another round.</p>
            <div className="game-actions">
              <a className="text-action" href="#featured">Explore my games <ArrowDown /></a>
              <a className="text-action" href="#library">Browse my library <ArrowDown /></a>
            </div>
          </div>
        </header>

        <section id="featured">
          <header className="games-heading">
            <div><Kicker number="02">Featured games</Kicker><h2>Made on Sekai</h2></div>
            <p>Published by {creator.name} · {creator.account}</p>
          </header>
          <div className="game-pair">
            {games.map(game => (
              <article key={game.slug}>
                <GameMedia game={game} />
                <div>
                  <p className="chapter-label">{game.gameplay}</p>
                  <h3><Link href={`/games/${game.slug}`}>{game.title}</Link></h3>
                  <p>{game.description.join(" ")}</p>
                  <Link className="text-action" href={`/games/${game.slug}`} aria-label={`Inside the game — ${game.title}`}>Inside the game <ArrowUpRight /></Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="library">
          <Kicker number="03">Game library</Kicker>
          <h2>Games I’ve played</h2>
          <GameLibrary />
        </section>

        <section>
          <Kicker number="04">Curated collections</Kicker>
          <h2>What’s the mood?</h2>
          <div className="collections">
            {collections.map(collection => (
              <article key={collection.title}>
                <h3>{collection.title}</h3>
                <p>{collection.intro}</p>
                <details>
                  <summary>{collection.picks.length} picks</summary>
                  <dl>{collection.picks.map(([name, note]) => <div key={name}><dt>{name}</dt><dd>{note}</dd></div>)}</dl>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section className="games-row">
          <div>
            <Kicker number="05">Content review</Kicker>
            <h2>How I review a game</h2>
            <p>These collections and reviews are my own editorial samples. I start with what the player does most often, then check what a tag might leave out.</p>
          </div>
          <div>
            {reviews.map(review => (
              <details key={review.title} className="review">
                <summary>{review.title}</summary>
                <dl>
                  <div><dt>Primary genre</dt><dd>{review.genre}</dd></div>
                  <div><dt>Mechanic</dt><dd>{review.mechanic}</dd></div>
                  <div><dt>Theme</dt><dd>{review.theme}</dd></div>
                  <div><dt>Player mode</dt><dd>{review.mode}</dd></div>
                </dl>
                <p>{review.rationale}</p><p><strong>Audience check. </strong>{review.audience}</p>
              </details>
            ))}
            <aside className="metadata-note">
              <p className="chapter-label">Sample listing edit · Starpatch</p>
              <p><strong>Before</strong> Action · Fight space bugs with cats.</p>
              <p><strong>After</strong> Strategy · Place cats in lanes and spend energy to stop bugs from reaching your ship.</p>
              <p>The revision tells players they’ll be choosing positions and managing a resource.</p>
            </aside>
          </div>
        </section>

        <section className="games-row">
          <div>
            <Kicker number="06">Testing &amp; QA</Kicker>
            <h2>Does the scene match the code?</h2>
            <Link className="text-action" href="/projects/medusa-simulator-2026">MEDUSA Algorithm Simulator <ArrowUpRight /></Link>
          </div>
          <div>
            <p>At Medusa Technology, I built and playtested a simulator with 12 programming challenges and six 3D scenes. I checked how each scene showed the results of a student’s program and reported bugs.</p>
            <details>
              <summary>Sample test · River crossing</summary>
              <p>Illustrative scenario for the river scene</p>
              <ol>
                <li>Submit a valid sequence of loads, crossings and unloads. Save the output and start playback.</li>
                <li>Check that each passenger boards and exits on the expected bank, in the order the program returned.</li>
                <li>If the scene differs, record the run ID, the first mismatched step and what appeared on screen. Reset and repeat the same input after a fix.</li>
              </ol>
            </details>
            <p>I also reviewed AI moderation results, checked violation categories and tested for false positives.</p>
            <Link className="text-action" href="/projects/ai-moderator-2026#review">AI Moderator review process <ArrowUpRight /></Link>
          </div>
        </section>

        <section className="games-row">
          <div><Kicker number="07">Gaming &amp; internet culture</Kicker><h2>Between matches</h2></div>
          <div>
            <p>My highest rank in Mobile Legends is Mythical Honor. I like the strategy of a close match, but I’m just as happy figuring out a co-op puzzle with friends or settling into a cozy game.</p>
            <p>I track and rate anime on MyAnimeList, read WEBTOON regularly and follow gaming memes as they travel between TikTok, X and Discord. I also join discussions in English and make social media content of my own.</p>
          </div>
        </section>
      </div>
      <Contact number="08" message="Want to talk about a game or an interactive project? I’d love to hear from you." />
    </>
  );
}
