import { SiteShell } from "@/components/layout/site-shell";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";

/* Sections alternate plain / muted down the page, closing on the brand band. */
export default function Home() {
  return (
    <SiteShell>
      <main className="flex-1">
        <Hero />
        <Projects />
        <Contact />
      </main>
    </SiteShell>
  );
}
