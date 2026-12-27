"use client";

import type { PointerEvent, KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data";
import { BotanicalDecoration } from "@/components/botanical-decoration";
import { TechnicalTags } from "@/components/technical-tags";
import { PhotoLightbox } from "@/components/photo-lightbox";

const autoplayDelay = 4800;
const internshipProjectIds = ["ai-moderator-2026", "medusa-simulator-2026"];

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const pointerStart = useRef<number | null>(null);

  useEffect(() => {
    if (paused || isDragging || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActiveIndex((current) => (current + 1) % projectsData.length), autoplayDelay);
    return () => window.clearInterval(timer);
  }, [isDragging, paused]);

  const move = (direction: 1 | -1) => {
    setPaused(true);
    setActiveIndex((current) => (current + direction + projectsData.length) % projectsData.length);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = event.clientX;
    setIsDragging(true);
    setPaused(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    // Leave ordinary clicks on the lightbox button. Only capture after a drag.
    if (Math.abs(event.clientX - pointerStart.current) > 8) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setDragOffset(Math.max(-170, Math.min(170, event.clientX - pointerStart.current)));
  };

  const resetPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    setIsDragging(false);
    setDragOffset(0);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (Math.abs(distance) >= 42) move(distance < 0 ? 1 : -1);
  };

  const handlePointerCancel = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    pointerStart.current = null;
    setIsDragging(false);
    setDragOffset(0);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  };

  return (
    <section className="projects-carousel-page" aria-label="Software projects">
      <BotanicalDecoration className="projects-carousel-botanical projects-carousel-botanical-right" />
      <BotanicalDecoration className="projects-carousel-botanical projects-carousel-botanical-left" />

      <header className="projects-carousel-header">
        <div>
          <p className="section-kicker"><span>Software projects</span></p>
          <h1>Built across screens and systems</h1>
        </div>
        <p><strong>{String(projectsData.length).padStart(2, "0")}</strong> projects across backend engineering, applied AI and interactive applications.</p>
      </header>

      <div
        className="project-carousel-shell"
        onFocus={() => setPaused(true)}
        onPointerEnter={() => setPaused(true)}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-roledescription="carousel"
        aria-live={paused ? "polite" : "off"}
        aria-label="Software projects"
      >
        <div
          className={`project-carousel-viewport${isDragging ? " is-dragging" : ""}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={resetPointer}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={handlePointerCancel}
        >
          <div className="project-carousel-track" style={{ transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)` }}>
            {projectsData.map((project, index) => (
              <div className="project-carousel-slide" key={project.id} inert={index !== activeIndex}>
                <PhotoLightbox images={[project.screenshot, ...(project.mobileScreenshot ? [project.mobileScreenshot] : [])]} title={`${project.title} interface preview`} description={<p>{project.overview}</p>} className="project-carousel-media-trigger"><Image src={project.screenshot} alt={`${project.title} interface preview`} fill sizes="(max-width: 767px) calc(100vw - 40px), 62vw" className="object-contain" draggable={false} preload={index === 0} /><span className="project-carousel-slide-number">{String(index + 1).padStart(2, "0")}</span></PhotoLightbox>
              </div>
            ))}
          </div>
        </div>

        {projectsData.map((project, index) => (
          <article
            className={index === activeIndex ? "project-carousel-copy is-active" : "project-carousel-copy"}
            key={project.id}
          >
            <div className="project-carousel-copy-topline">
              <span>{String(index + 1).padStart(2, "0")} / {String(projectsData.length).padStart(2, "0")}</span>
              <span>{internshipProjectIds.includes(project.id) ? "Internship work" : "Project"}</span>
              <span>{project.year}</span>
            </div>
            <div>
              <h2>{project.title}</h2>
              <p>{project.subtitle}</p>
              <TechnicalTags items={project.technologies} className="project-carousel-tags" />
            </div>
            <Link href={`/projects/${project.id}`} className="project-carousel-action">
              Open project<span className="sr-only"> — {project.title}</span> <ArrowUpRight />
            </Link>
          </article>
        ))}
      </div>

      <div className="project-carousel-controls">
        <div className="project-carousel-progress" aria-hidden="true"><span style={{ width: `${((activeIndex + 1) / projectsData.length) * 100}%` }} /></div>
        <div className="project-carousel-buttons">
          <button type="button" onClick={() => move(-1)} aria-label="Previous project"><ArrowLeft /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next project"><ArrowRight /></button>
        </div>
      </div>

      <nav className="project-carousel-index" aria-label="Choose project">
        {projectsData.map((project, index) => (
          <button key={project.id} type="button" aria-label={`Show ${project.title}`} className={index === activeIndex ? "is-active" : ""} onClick={() => { setPaused(true); setActiveIndex(index); }} aria-current={index === activeIndex ? "true" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{project.title}</strong>
          </button>
        ))}
      </nav>

    </section>
  );
}
