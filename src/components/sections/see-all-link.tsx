import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

/** The way out of a home-page highlight to the page with everything. */
export function SeeAllLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div className="mt-8 flex justify-center">
      <Button variant="secondary" asChild>
        <Link href={href}>
          {children}
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
