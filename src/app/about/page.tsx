import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageIntro } from "@/components/page-intro";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Certifications } from "@/components/certifications";
export const metadata: Metadata = { title: "About", description: "Background, capabilities, and learning credentials of Rafa'na'ilah Septia.", alternates: { canonical: "/about" }, openGraph: { url: "https://ranaise.site/about" } };
export default function AboutPage() { return <><Navbar /><main className="route-page"><PageIntro label="About" title="About Nai" description="I’m Nai, a final-year Informatics student at Telkom University in Bandung, Indonesia." /><About /><Skills /><Certifications /></main><Footer /></>; }
