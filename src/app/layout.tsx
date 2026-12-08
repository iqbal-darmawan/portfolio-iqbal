import type { Metadata, Viewport } from "next";
import { profile, siteUrl, socials } from "@/data/portfolio";
import { Poppins, Quicksand } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-providers";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
});

const description =
  "Iqbal Darmawan — application developer at Bank Jatim building banking apps with OutSystems, and Fullstack Developer from Surabaya. Web & mobile projects with Next.js, Laravel, Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Iqbal Darmawan — IT Application Management Digital at Bank Jatim & Fullstack Developer",
    template: "%s | Iqbal Darmawan",
  },
  description,
  applicationName: "Iqbal Darmawan Portfolio",
  keywords: [
    "Iqbal Darmawan",
    "Iqbal Darmawan portfolio",
    "Bank Jatim",
    "IT Application Management Digital",
    "OutSystems Developer",
    "OutSystems Indonesia",
    "Low-code Developer",
    "Fullstack Developer Surabaya",
    "Web Developer Surabaya",
    "Next.js Developer",
    "Laravel Developer",
    "Node.js Developer",
    "Texio",
    "PENS",
    "Politeknik Elektronika Negeri Surabaya",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: siteUrl,
    siteName: "Iqbal Darmawan",
    title: "Iqbal Darmawan — IT Application Management Digital & Fullstack Developer",
    description,
    locale: "en_US",
    alternateLocale: ["id_ID"],
    firstName: "Iqbal",
    lastName: "Darmawan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iqbal Darmawan — IT Application Management Digital & Fullstack Developer",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: light)", color: "#faf6f0" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}/profile.jpg`,
  jobTitle: "IT Application Management Digital",
  worksFor: { "@type": "Organization", name: "Bank Jatim", url: "https://www.bankjatim.co.id" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Politeknik Elektronika Negeri Surabaya" },
  address: { "@type": "PostalAddress", addressLocality: "Surabaya", addressCountry: "ID" },
  knowsAbout: ["OutSystems", "Low-code Development", "Fullstack Development", "Next.js", "Laravel", "Node.js", "UI Design"],
  sameAs: socials.map((s) => s.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${quicksand.className} ${poppins.variable} noise`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
