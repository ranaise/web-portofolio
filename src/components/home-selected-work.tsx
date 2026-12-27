import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bot, CalendarDays, Route } from "lucide-react";
import { projectsData } from "@/data";
import { games } from "@/data/games";
import { GameClips } from "@/components/game-clips";
import { Reveal } from "@/components/reveal";
import { BotanicalDecoration } from "@/components/botanical-decoration";
import { PhotoLightbox } from "@/components/photo-lightbox";

const selectedIds = ["ai-moderator-2026", "medusa-simulator-2026", "nexevent-2026"];
const projectIcons = { "ai-moderator-2026": Bot, "nexevent-2026": CalendarDays, "medusa-simulator-2026": Route };

function HomeGames() {
  const wideCover = getImageProps({
    src: "/games/orca-drift.webp", alt: "", width: 1200, height: 630, sizes: "(max-width: 600px) 46vw, 230px",
  });
  return (
    <section className="home-games" aria-labelledby="home-games-title">
      <header>
        <h3 id="home-games-title">Games I made</h3>
        <GameClips />
      </header>
      <Link className="home-game home-orca" href="/play" prefetch={false} aria-label="Play Orca Drift">
        <picture>
          <source media="(max-width: 767px)" srcSet={wideCover.props.srcSet} sizes={wideCover.props.sizes} width={1200} height={630} />
          <Image src="/games/orca-cover.webp" width={480} height={720} sizes="100px" alt="" />
        </picture>
        <span className="home-game-info">
          <strong>Orca Drift</strong>
          <span>Ocean runner</span>
          <span className="text-action">Play now <ArrowUpRight /></span>
        </span>
      </Link>
      {games.map(game => (
        <a key={game.slug} className="home-game" href={game.playUrl} target="_blank" rel="noreferrer"
          aria-label={`Play ${game.title} on Sekai`}>
          <Image src={game.thumbnail} width={1080} height={1620} sizes="(max-width: 600px) 32vw, 100px" alt="" />
          <span className="home-game-info">
            <strong>{game.shortTitle}</strong>
            <span>{game.gameplay}</span>
            <span className="text-action">Play on Sekai <ArrowUpRight /></span>
          </span>
        </a>
      ))}
    </section>
  );
}

export function HomeSelectedWork() {
  const selected = selectedIds.flatMap((id) => {
    const project = projectsData.find((item) => item.id === id);
    return project ? [project] : [];
  });

  return (
    <section id="projects" className="home-section home-work-section" aria-labelledby="selected-work-title">
      <BotanicalDecoration className="section-botanical section-botanical-right" />
      <header className="home-section-heading">
        <div>
          <p className="section-kicker"><span>03</span><span>Projects</span></p>
          <h2 id="selected-work-title">Selected work</h2>
        </div>
        <Link href="/projects" className="text-action">All projects <ArrowUpRight /></Link>
      </header>
      <div className="home-project-grid">
        {selected.map((project, index) => {
          const Icon = projectIcons[project.id as keyof typeof projectIcons] ?? Route;
          const images = [project.screenshot, ...(project.mobileScreenshot ? [project.mobileScreenshot] : [])];
          return (
            <Reveal key={project.id} delay={index * .08} className="home-project-card-wrap">
              <article className="home-project-card">
                <PhotoLightbox images={images} title={`${project.title} interface preview`}
                  description={<p>{project.overview}</p>} className="home-project-media">
                  <Image src={project.screenshot} alt={`${project.title} interface preview`} fill
                    sizes="(max-width: 767px) min(84vw, 330px), (max-width: 900px) 46vw, (max-width: 1220px) 31vw, 365px"
                    className="object-contain" />
                  <span className="project-card-index">0{index + 1}</span>
                  <span className="project-card-year">{project.year}</span>
                </PhotoLightbox>
                <div className="home-project-copy">
                  <span className="project-card-icon" aria-hidden="true"><Icon /></span>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.subtitle}</p>
                  </div>
                  <Link href={`/projects/${project.id}`} className="case-action">View project <ArrowUpRight /></Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <HomeGames />
    </section>
  );
}
