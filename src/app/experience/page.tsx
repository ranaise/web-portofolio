import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageIntro } from "@/components/page-intro";
import { Experience } from "@/components/experience";

export const metadata = pageMetadata({
  path: "/experience",
  title: "Programming Internship & Experience | Rafa'na'ilah Septia",
  description: "How I built APIs, reviewed AI moderation results and tested a 3D programming simulator at Medusa Technology, plus my work with KPU and student organizations.",
});

export default function ExperiencePage() {
  return (
    <>
      <Navbar />
      <main className="route-page">
        <PageIntro label="Experience" title="Experience" description="Programming, election reporting and student organizations." />
        <Experience />
      </main>
      <Footer />
    </>
  );
}
