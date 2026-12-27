"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { profileDetails } from "@/data";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { BotanicalDecoration } from "@/components/botanical-decoration";
import { PhotoLightbox } from "@/components/photo-lightbox";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="hero-rail" aria-hidden="true"><span>01</span></div>
      <div className="home-hero-copy">
        <p className="hero-eyebrow">Backend Engineering &amp; Applied AI</p>
        <h1 id="hero-title"><span>Rafa&apos;na&apos;ilah</span> <span>Septia</span></h1>
        <p className="hero-summary">I build backend systems for interactive applications, from real-time attendance APIs to AI-assisted moderation in virtual worlds.</p>
        <div className="hero-actions">
          <Link href="#projects" className={cn(buttonVariants({ size: "lg" }), "primary-action")}>View selected work <ArrowRight /></Link>
          <Link href="/about" className="text-action">About me <ArrowRight /></Link>
        </div>
        <div className="hero-links" aria-label="Social links">
          <Link href={profileDetails.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></Link>
          <Link href={profileDetails.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></Link>
        </div>
      </div>
      <div className="home-portrait-wrap">
        <div className="home-portrait-frame">
          <PhotoLightbox images={["/profile/rafa-portrait.webp"]} title="Portrait of Rafa'na'ilah Septia" description={<p>Portrait of Rafa&apos;na&apos;ilah Septia.</p>} className="home-portrait"><Image src="/profile/rafa-portrait.webp" alt="Portrait of Rafa'na'ilah Septia" fill preload sizes="(max-width: 767px) 76vw, 34vw" className="object-contain" /></PhotoLightbox>
          <div className="portrait-footer"><span>Ranaise Portfolio</span><span>2026</span></div>
        </div>
        <motion.div className="portrait-botanical-panel" initial={reduce ? false : { opacity: .7, scaleY: .96 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ duration: .8, delay: .35, ease }}><BotanicalDecoration /></motion.div>
      </div>
      <BotanicalDecoration className="hero-botanical hero-botanical-left" />
      <BotanicalDecoration className="hero-botanical hero-botanical-right" />
    </section>
  );
}
