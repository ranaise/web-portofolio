import { pageMetadata } from "@/lib/seo";
import { ProjectListData } from "@/components/structured-data";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GamePreview } from "@/components/game-preview";
import { PhotoLightbox } from "@/components/photo-lightbox";
import { Projects } from "@/components/projects";
import { games } from "@/data/games";

export const metadata = pageMetadata({
  path: "/projects",
  title: "Software Projects & Games | Rafa'na'ilah Septia",
  description: "Explore my work on AI chat moderation, a programming simulator and campus apps. Play Orca Drift here, or try Starpatch and Frostbite on Sekai.",
});

export default function WorkPage() {
  return (
    <>
      <ProjectListData />
      <Navbar />
      <main className="route-page">
        <Projects />
        <section className="work-extras work-browser" aria-labelledby="browser-heading">
          <h2 className="section-kicker" id="browser-heading">Browser game</h2>
          <article id="orca-drift">
            <Link className="game-print" href="/play" prefetch={false} aria-label="Play Orca Drift">
              <Image src="/games/orca-drift.webp" alt="" width={1200} height={630}
                sizes="(max-width: 560px) 92vw, (max-width: 920px) 36vw, 350px" />
            </Link>
            <div>
              <h3>Orca Drift</h3>
              <p>Guide an orca through Arctic waters and across the ice. Follow the pearls to time your jumps and dives, and collect ten to shield yourself from the next hit.</p>
              <div className="work-links">
                <Link className="text-action" href="/play" prefetch={false}>Play now <ArrowUpRight /></Link>
              </div>
            </div>
          </article>
        </section>
        <section id="sekai" className="work-extras" aria-labelledby="sekai-heading">
          <h2 className="section-kicker" id="sekai-heading">Made on Sekai</h2>
          {games.map(game => (
            <article key={game.slug} id={game.slug}>
              <GamePreview title={game.title} thumbnail={game.thumbnail} video={game.video} />
              <div>
                <h3>{game.title}</h3>
                <p>{game.description.join(" ")}</p>
                <div className="work-links">
                  <a className="text-action" href={game.playUrl} target="_blank" rel="noreferrer"
                    aria-label={`Play ${game.title} on Sekai`}><span>Play<span className="platform-name"> on Sekai</span></span> <ArrowUpRight /></a>
                  <PhotoLightbox className="work-stills" title={game.title} images={game.screenshots}
                    description={<p>{game.description.join(" ")}</p>}>
                    Screenshots
                  </PhotoLightbox>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <div className="docked-footer"><Footer /></div>
    </>
  );
}
