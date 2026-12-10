import type { Metadata } from "next";
import { interTight } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohand's Portfolio | Software Engineer",
  description: "Developer portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={interTight.variable}>
      <body>{children}</body>
    </html>
  );
}
