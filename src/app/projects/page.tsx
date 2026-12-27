import { pageMetadata } from "@/lib/seo";
import { ProjectListData } from "@/components/structured-data";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GamePreview } from "@/components/game-preview";
import { PhotoLightbox } from "@/components/photo-lightbox";
import { Projects } from "@/components/projects";
import { games } from "@/data/games";

export const metadata = pageMetadata({
  path: "/projects",
  title: "Software Projects & Sekai Games | Rafa'na'ilah Septia",
  description: "Explore my work on AI chat moderation, a programming simulator and campus apps, or play my two Sekai games, Starpatch and Frostbite.",
});

export default function WorkPage() {
  return (
    <>
      <ProjectListData />
      <Navbar />
      <main className="route-page">
        <Projects />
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
