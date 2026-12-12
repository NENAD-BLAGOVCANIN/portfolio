import { SiteShell } from "@/components/layout/site-shell";
import { ExperienceHighlights } from "@/components/sections/experience-highlights";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Stack } from "@/components/sections/stack";

/*
 * The overview a reviewer reads in a minute: who, then the latest roles, then
 * a few things built, the core stack, each with a way through to the full page. One column,
 * one left edge, sections separated by a hairline rather than bands.
 *
 * `About` and `Contact` (src/components/sections/) are kept out until they
 * have real content.
 */
export default function Home() {
  return (
    <SiteShell>
      <main className="flex-1">
        <Hero />
        <ExperienceHighlights />
        <Projects />
        <Stack />
      </main>
    </SiteShell>
  );
}
