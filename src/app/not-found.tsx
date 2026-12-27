import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { PageIntro } from "@/components/page-intro";

export const metadata = { title: "Page not found | Ranaise" };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="route-page">
        <PageIntro label="404" title="Page not found" description="This link is out of date or the address is incorrect." />
        <div className="section-shell flex flex-wrap gap-6">
          <Link className="text-action" href="/">Back to home <ArrowUpRight /></Link>
          <Link className="text-action" href="/projects">Browse projects <ArrowUpRight /></Link>
        </div>
      </main>
    </>
  );
}
