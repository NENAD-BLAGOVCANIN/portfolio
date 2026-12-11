import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6">
      <Hero />
      <Separator />
      <Projects />
      <Separator />
      <Contact />
    </main>
  );
}
