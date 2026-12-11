import { SiteShell } from "@/components/layout/site-shell";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { ExperienceHighlights } from "@/components/sections/experience-highlights";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";

/*
 * The overview a reviewer reads in a minute: who, then the latest roles, then
 * a few things built, each with a way through to the full page. Sections
 * alternate plain / muted and close on the brand band.
 */
export default function Home() {
  return (
    <SiteShell>
      <main className="flex-1">
        <Hero />
        <ExperienceHighlights />
        <Projects />
        <About />
        <Contact />
      </main>
    </SiteShell>
  );
}
