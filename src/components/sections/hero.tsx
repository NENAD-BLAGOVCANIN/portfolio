import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section id="about" className="py-24">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Hi, I&apos;m {siteConfig.name}.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        {siteConfig.description}
      </p>
      <div className="mt-8 flex gap-3">
        <a href="#projects" className={buttonVariants()}>
          View projects
        </a>
        <a
          href={siteConfig.links.github}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "outline" })}
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
