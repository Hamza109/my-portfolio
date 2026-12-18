import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hamza-hamal.vercel.app"),
  alternates: { canonical: "/" },
  icons: { icon: "/hamza-logo.png", apple: "/hamza-logo.png" },
  title: "Hamza Hamal — Full Stack Developer | AI Agents & Tooling",
  description:
    "HamzaOS: the portfolio of Hamza Hamal, Full Stack Developer | AI Agents & Tooling with 5+ years shipping production apps, now building AI agent tooling at TCS. Tokenomics, WOLFX, E-Nyaya Sarthi and more.",
  openGraph: {
    title: "Hamza Hamal — Full Stack Developer | AI Agents & Tooling",
    description: "A desktop-OS portfolio. Boot HamzaOS and explore projects, experience and skills.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Hamza Hamal — Full Stack Developer, AI Agents & Tooling" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamza Hamal — Full Stack Developer | AI Agents & Tooling",
    description: "A desktop-OS portfolio. Boot HamzaOS and explore projects, experience and skills.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
