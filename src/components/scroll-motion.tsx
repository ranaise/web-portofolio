"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const scrollMotionSelectors = [
  "main:not(.games-page) > section:not(.home-hero, .projects-carousel-page)",
  "main > .route-page > *",
  ".project-dossier-signalbar",
  ".project-dossier-section",
  ".project-dossier-footer",
].join(",");

export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(scrollMotionSelectors));
    if (!elements.length) return;

    elements.forEach((element) => element.classList.add("scroll-motion-target"));

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-scroll-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-scroll-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
