import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { portfolioData, siteUrl } from "@/lib/portfolio-data";
import "./globals.css";

const { name, role, location, contact } = portfolioData;
const siteTitle = `${name} | Full Stack Developer`;
const siteDescription =
  "Portfolio of Hamza Hamal, a full stack developer building mobile apps, web platforms and AI agent tooling. Case studies include WOLFX, Elite Chauffeurs and All-Cures.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Hamza Hamal",
  },
  description: siteDescription,
  applicationName: "Hamza Hamal Portfolio",
  authors: [{ name: "Hamza Hamal", url: siteUrl }],
  creator: "Hamza Hamal",
  publisher: "Hamza Hamal",
  category: "technology",
  keywords: [
    "Hamza Hamal",
    "Full Stack Developer",
    "React Native Developer",
    "Next.js Developer",
    "AI agent tooling",
    "Portfolio",
    "Bengaluru",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: "Hamza Hamal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/hamza-logo.png", type: "image/png" }],
    apple: [{ url: "/hamza-logo.png", type: "image/png" }],
    shortcut: ["/hamza-logo.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030712",
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hamza Hamal",
    jobTitle: role,
    url: siteUrl,
    image: `${siteUrl}/portrait.jpg`,
    email: `mailto:${contact.email}`,
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: location.split(",")[0],
      addressCountry: "IN",
    },
    sameAs: [contact.github, contact.linkedin],
  };

  return (
    <html lang="en">
      <body className='bg-bg font-body text-text antialiased'>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
