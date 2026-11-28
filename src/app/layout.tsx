import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hendro Susanto | Application Developer & Software Engineer",
  description:
    "Personal portfolio of Hendro Susanto, an experienced Application Developer specializing in Banking Technology, Enterprise Systems, Backend Development, and Digital Platforms.",
  keywords: [
    "Hendro Susanto",
    "Application Developer",
    "Software Engineer",
    "Banking Technology",
    "Internet Banking",
    "Enterprise Systems",
    "Backend Development",
    "Java",
    "Spring Boot",
  ],
  authors: [{ name: "Hendro Susanto" }],
  creator: "Hendro Susanto",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hendrosusanto.com",
    siteName: "Hendro Susanto",
    title: "Hendro Susanto | Application Developer & Software Engineer",
    description:
      "Personal portfolio of Hendro Susanto, an experienced Application Developer specializing in Banking Technology, Enterprise Systems, Backend Development, and Digital Platforms.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hendro Susanto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hendro Susanto | Application Developer & Software Engineer",
    description:
      "Personal portfolio of Hendro Susanto, an experienced Application Developer specializing in Banking Technology, Enterprise Systems, Backend Development, and Digital Platforms.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL("https://hendrosusanto.com"),
  icons: {
    icon: [
      { url: "/icon-circle.png", type: "image/png" },
    ],
    shortcut: ["/icon-circle.png"],
    apple: ["/apple-icon-circle.png"],
  },
  alternates: {
    canonical: "https://hendrosusanto.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Hendro Susanto",
              jobTitle: "Application Developer & Software Engineer",
              description:
                "Experienced Application Developer specializing in Banking Technology, Enterprise Systems, Backend Development, and Digital Platforms.",
              url: "https://hendrosusanto.com",
              sameAs: [
                "https://www.linkedin.com/in/hendro-susanto-5b70b5192/",
                "https://github.com/hendrosusanto926",
              ],
              knowsAbout: [
                "Java",
                "Spring Boot",
                "Struts2",
                "REST API",
                "SQL Server",
                "Oracle",
                "PostgreSQL",
                "Linux",
                "Docker",
                "Git",
                "Next.js",
                "TypeScript",
                "Internet Banking",
                "Enterprise Systems",
                "Backend Development",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full bg-black text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
