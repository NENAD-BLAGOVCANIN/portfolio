import * as React from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

/** The frame every page sits in: header, content, footer. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
