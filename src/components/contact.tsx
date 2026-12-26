import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profileDetails } from "@/data";
import { BotanicalDecoration } from "@/components/botanical-decoration";

export function Contact({ number = "05", message = "I’m open to backend, software engineering and applied AI opportunities." }: { number?: string; message?: string }) {
  return <section id="contact" className="contact-section"><BotanicalDecoration className="section-botanical section-botanical-right" /><div className="contact-block"><div><p className="section-kicker"><span>{number}</span><span>Contact</span></p><h2>Let’s connect</h2><p>{message}</p></div><div className="contact-simple-links"><Link href={`mailto:${profileDetails.email}`} aria-label="Send email"><Mail /><span>Email</span><ArrowUpRight /></Link><Link href={profileDetails.linkedin} target="_blank" rel="noreferrer" aria-label="Open LinkedIn"><LinkedinIcon /><span>LinkedIn</span><ArrowUpRight /></Link><Link href={profileDetails.github} target="_blank" rel="noreferrer" aria-label="Open GitHub"><GithubIcon /><span>GitHub</span><ArrowUpRight /></Link></div></div></section>;
}
