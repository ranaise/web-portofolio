import { pageMetadata } from "@/lib/seo";
import { WebsiteData } from "@/components/structured-data";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { HomeToolkit } from "@/components/home-toolkit";
import { HomeSelectedWork } from "@/components/home-selected-work";
import { HomeExperiencePreview } from "@/components/home-experience-preview";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export const metadata = pageMetadata({
  path: "/",
  title: "Rafa'na'ilah Septia | Backend & Applied AI · Ranaise",
  description: "I'm Nai, an Informatics student at Telkom University in Bandung. Explore my backend APIs, AI moderation work, virtual worlds and games on Sekai.",
});

export default function Home() {
  return (
    <>
      <WebsiteData />
      <Navbar />
      <main id="home">
        <Hero />
        <HomeToolkit />
        <HomeSelectedWork />
        <HomeExperiencePreview />
        <Contact />
      </main>
      <div className="docked-footer"><Footer /></div>
    </>
  );
}
