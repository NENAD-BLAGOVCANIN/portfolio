import * as React from "react";

import { ContactDialogProvider } from "@/components/contact/contact-dialog";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

/** The frame every page sits in: header, content, footer, and the contact dialog. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ContactDialogProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        {children}
        <Footer />
      </div>
    </ContactDialogProvider>
  );
}
