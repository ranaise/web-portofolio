import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageIntro } from "@/components/page-intro";
import { Experience } from "@/components/experience";
export const metadata: Metadata = { title: "Experience", description: "Programming and organizational experience of Rafa'na'ilah Septia.", alternates: { canonical: "/experience" }, openGraph: { url: "https://ranaise.site/experience" } };
export default function ExperiencePage() { return <><Navbar /><main className="route-page"><PageIntro label="Experience" title="Experience" description="Programming, election reporting and student organizations." /><Experience /></main><Footer /></>; }
