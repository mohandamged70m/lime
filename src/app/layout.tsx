import type { Metadata } from "next";
import { interTight, spaceGrotesk } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohand's Portfolio | Software Engineer",
  description: "Developer portfolio.",
  manifest: "/site.webmanifest",
};

export const viewport = { themeColor: "#ebeee0" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interTight.variable} ${spaceGrotesk.variable}`}>
      {/* Browser extensions (e.g. Grammarly) add data-* attributes to <body> before hydration. */}
      <body suppressHydrationWarning>
        <a className="skipLink" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
