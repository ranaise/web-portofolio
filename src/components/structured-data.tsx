import { educationDetails, profileDetails, projectsData, type ProjectItem } from "@/data";
import { absoluteUrl, siteName } from "@/lib/seo";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

const author = {
  "@type": "Person",
  "@id": absoluteUrl("/#nai"),
  name: profileDetails.name,
  alternateName: "Nai",
  url: absoluteUrl("/about"),
  image: absoluteUrl("/profile/rafa-portrait.webp"),
  sameAs: [profileDetails.github, profileDetails.linkedin],
};

export function WebsiteData() {
  return <JsonLd data={{
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteName,
    alternateName: profileDetails.name,
    url: absoluteUrl("/"),
    author,
    inLanguage: "en",
  }} />;
}

export function ProfileData() {
  return <JsonLd data={{
    "@type": "ProfilePage",
    url: absoluteUrl("/about"),
    mainEntity: {
      ...author,
      affiliation: { "@type": "CollegeOrUniversity", name: educationDetails.institution },
    },
  }} />;
}

export function ProjectListData() {
  return <JsonLd data={{
    "@type": "ItemList",
    name: "Software projects",
    itemListElement: projectsData.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: absoluteUrl(`/projects/${project.id}`),
    })),
  }} />;
}

export function ProjectData({ project }: { project: ProjectItem }) {
  const url = absoluteUrl(`/projects/${project.id}`);
  return <JsonLd data={{
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.overview,
        url,
        image: absoluteUrl(project.screenshot),
        author,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/projects") },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  }} />;
}
