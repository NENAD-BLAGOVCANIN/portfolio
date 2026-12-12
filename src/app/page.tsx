import { SiteShell } from "@/components/layout/site-shell";
import { Contact } from "@/components/sections/contact";
import { ExperienceHighlights } from "@/components/sections/experience-highlights";
import { Facts } from "@/components/sections/facts";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Stack } from "@/components/sections/stack";

/*
 * The overview a reviewer reads in a minute: who, then the latest roles, then
 * a few things built, the core stack, each with a way through to the full page. One column,
 * one left edge, sections separated by a hairline rather than bands.
 *
 * It ends on `Contact`, which asks for the project. `About`
 * (src/components/sections/) is kept out: the About page carries it.
 */
export default function Home() {
  return (
    <SiteShell>
      <main className="flex-1">
        <Hero />
        <ExperienceHighlights />
        <Facts />
        <Projects />
        <Stack />
        <Contact />
      </main>
    </SiteShell>
  );
}
