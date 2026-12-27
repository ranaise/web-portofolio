import { pageMetadata } from "@/lib/seo";
import { ProfileData } from "@/components/structured-data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageIntro } from "@/components/page-intro";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Certifications } from "@/components/certifications";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Rafa'na'ilah Septia (Nai) | Ranaise",
  description: "Meet Nai, a final-year Informatics student at Telkom University in Bandung with experience in backend engineering, applied AI and interactive applications.",
});

export default function AboutPage() {
  return (
    <>
      <ProfileData />
      <Navbar />
      <main className="route-page">
        <PageIntro label="About" title="About Nai" description="I’m Rafa'na'ilah Septia, a final-year Informatics student at Telkom University in Bandung, Indonesia. You can call me Nai." />
        <About />
        <Skills />
        <Certifications />
      </main>
      <Footer />
    </>
  );
}
