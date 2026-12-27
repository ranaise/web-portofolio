import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ProjectData } from "@/components/structured-data";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { projectsData, projectDetails } from "@/data";
import { ArchitectureFlow } from "@/components/architecture-flow";
import { ProjectGallery } from "@/components/project-gallery";
import { TechnicalTags } from "@/components/technical-tags";
import { PhotoLightbox } from "@/components/photo-lightbox";

interface PageProps { params: Promise<{ id: string }>; }

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projectsData.find((item) => item.id === id);
  if (!project) return {};
  return pageMetadata({
    path: `/projects/${project.id}`,
    title: `${project.searchTitle} | Rafa'na'ilah Septia`,
    description: project.overview,
    image: { url: project.screenshot, alt: `${project.title} interface` },
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = projectsData.find((item) => item.id === id);
  const details = projectDetails[id];
  if (!project || !details) notFound();

  const galleries = [...(details.gallery.mobile ?? []), ...(details.gallery.web ?? [])];
  const projectNumber = projectsData.findIndex((item) => item.id === project.id) + 1;
  const isInternship = id === "ai-moderator-2026" || id === "medusa-simulator-2026";
  const projectType = isInternship ? "Internship project" : "Academic and personal project";
  const architectureTitle = id === "medusa-simulator-2026" ? "From code to visible results" : id === "ai-moderator-2026" ? "From chat to clear action" : "How the system is connected";
  const heroImages = [details.image, ...(project.mobileScreenshot ? [project.mobileScreenshot] : [])];
  const moderator = id === "ai-moderator-2026";
  const sectionLinks = [
    { href: "#overview", label: "Overview" },
    ...(details.architecture ? [{ href: "#architecture", label: "Architecture" }] : []),
    { href: "#technical-work", label: "Technical work" },
    ...(moderator ? [{ href: "#review", label: "Review and testing" }] : [{ href: "#features", label: "Features" }]),
    ...(galleries.length > 0 ? [{ href: "#gallery", label: "Gallery" }] : []),
  ];

  return (
    <>
      <ProjectData project={project} />
      <Navbar />
      <main className="project-dossier">
      <nav className="project-dossier-nav" aria-label="Project navigation">
        <Link href="/projects"><ArrowLeft /> <span>All projects</span></Link>
        <span>Project {String(projectNumber).padStart(2, "0")} of {String(projectsData.length).padStart(2, "0")}</span>
      </nav>

      <header className="project-dossier-hero">
        <div className="project-dossier-hero-copy">
          <div className="project-dossier-kicker"><span>{projectType}</span><span>{project.year}</span></div>
          <h1>{project.title}</h1>
          <p className="project-dossier-subtitle">{project.subtitle}</p>
          <p className="project-dossier-overview">{project.overview}</p>
          <TechnicalTags items={project.technologies} className="project-dossier-tags" />
        </div>
        <div className="project-dossier-hero-media">
          <PhotoLightbox images={heroImages} title={`${project.title} interface preview`} description={<p>{details.alt}.{project.mobileScreenshot ? " Open the second frame to compare the mobile view." : ""}</p>} className="project-dossier-hero-media-trigger"><Image src={details.image} alt={details.alt} fill preload sizes="(max-width: 767px) 100vw, 60vw" className="object-contain" /></PhotoLightbox>
          <span>Interface preview</span>
        </div>
      </header>

      <div className="project-dossier-signalbar">
        <div><span>Build type</span><strong>{projectType}</strong></div>
        <div><span>Year</span><strong>{project.year}</strong></div>
        <div><span>Contribution</span><strong>{project.contribution}</strong></div>
      </div>

      {(project.github || project.demo) && <div className="project-dossier-hero-actions">
        {project.github && <Link href={project.github} target="_blank" rel="noreferrer">Source code <GithubIcon /></Link>}
        {project.demo && <Link href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></Link>}
      </div>}

      <div className="project-dossier-layout">
        <aside className="project-dossier-aside">
          <p className="chapter-label">Explore project</p>
          <nav aria-label="Project sections">
            {sectionLinks.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
        </aside>

        <div className="project-dossier-content">
          <section id="overview" className="project-dossier-section project-dossier-overview-section">
            <div className="project-dossier-section-mark"><p>Overview</p></div>
            <div className="project-dossier-section-body">
              <h2>{id === "ai-moderator-2026" ? "When should the system ask for AI analysis?" : id === "medusa-simulator-2026" ? "Making algorithms easier to understand" : "Project goals"}</h2>
              <div className="project-dossier-copy"><p>{details.description}</p><p>{details.workflow}</p></div>
            </div>
          </section>

          {details.architecture && <section id="architecture" className="project-dossier-section project-dossier-architecture-section">
            <div className="project-dossier-section-mark"><p>Architecture</p></div>
            <div className="project-dossier-section-body">
              <div className="project-dossier-section-heading"><h2>{architectureTitle}</h2><p>{moderator ? "AI analysis is optional. The dashboard reads the backend state throughout the session." : "Each stage turns a submitted program into a visible result."}</p></div>
              <ArchitectureFlow steps={details.architecture} />
            </div>
          </section>}

          <section id="technical-work" className="project-dossier-section">
            <div className="project-dossier-section-mark"><p>Technical work</p></div>
            <div className="project-dossier-section-body">
              <h2>{id === "medusa-simulator-2026" ? "Execution, evaluation, and playback" : "Core technical decisions"}</h2>
              <ol className="project-logic-grid">{details.coreLogic.map((logic, index) => <li key={logic}><span>{String(index + 1).padStart(2, "0")}</span><p>{logic}</p></li>)}</ol>
            </div>
          </section>

          {moderator ? (
            <section id="review" className="project-dossier-section">
              <div className="project-dossier-section-mark"><p>Review and testing</p></div>
              <div className="project-dossier-section-body">
                <h2>Could a harmless message be flagged?</h2>
                <div className="project-dossier-copy">
                  <p>I manually reviewed the system’s decisions and tested for false positives. I checked whether the assigned violation category fit the meaning of the message and whether the decision followed the same rules as similar cases.</p>
                  <p>The Flet dashboard brings together violations, region information, timestamps and active prison sessions. Filters and a configurable refresh interval help a reviewer follow changes to a session.</p>
                  <p><strong>Limitations. </strong>A category and timestamp alone can’t explain a speaker’s intent. A reviewer still needs context to judge whether a flag makes sense.</p>
                </div>
              </div>
            </section>
          ) : <section id="features" className="project-dossier-section">
            <div className="project-dossier-section-mark"><p>Features</p></div>
            <div className="project-dossier-section-body">
              <h2>What it can do</h2>
              <div className="project-feature-grid">{details.features.map((feature, index) => <article key={feature.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{feature.title}</h3><p>{feature.desc}</p></article>)}</div>
            </div>
          </section>}

          {galleries.length > 0 && <section id="gallery" className="project-dossier-section project-dossier-gallery-section">
            <div className="project-dossier-section-mark"><p>Gallery</p></div>
            <div className="project-dossier-section-body"><div className="project-dossier-section-heading"><h2>Screens and scenes</h2><p>Swipe through the screens and scenes. Open a frame for details.</p></div><ProjectGallery items={galleries} /></div>
          </section>}

          {project.videoDemo && <section className="project-dossier-section project-dossier-demo-section">
            <div className="project-dossier-section-mark"><p>Demo</p></div>
            <div className="project-dossier-section-body"><h2>See it in motion</h2><video controls preload="metadata" poster={project.screenshot}><source src={project.videoDemo} type="video/mp4" /></video></div>
          </section>}
        </div>
      </div>

      </main>
      <Footer />
    </>
  );
}
