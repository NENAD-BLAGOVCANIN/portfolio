import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

/** Just the social icons: the header already carries the navigation. */
export function Footer() {
  return (
    <footer className="w-full border-t">
      <Container className="flex justify-center gap-1 py-6">
        {siteConfig.socials.map((social) => {
          const external = social.href.startsWith("http");
          return (
            <Button key={social.label} variant="ghost" size="icon" aria-label={social.label} asChild>
              <a
                href={social.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <social.icon className="size-5" />
              </a>
            </Button>
          );
        })}
      </Container>
    </footer>
  );
}
