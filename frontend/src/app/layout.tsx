import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AppLayoutWrapper } from "@/components/layout/AppLayoutWrapper";
import { publicEnv } from "@/lib/env";
import { buildOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.siteUrl),
  title: {
    default: `${publicEnv.agencyName} | Independent Claim Investigation Agency`,
    template: `%s | ${publicEnv.agencyName}`,
  },
  description:
    "Independent insurance claim investigation and verification agency delivering medical, hospital, motor, death, and field verification services.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: publicEnv.agencyName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en" className="font-sans antialiased" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#0B1D3A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <SmoothScroll>
          {/* Ambient Atmospheric Glow Elements */}
          <div
            aria-hidden="true"
            className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10"
          >
            <div className="absolute top-[-18%] left-[-8%] w-[520px] h-[520px] rounded-full bg-[#5B7CF0]/8 blur-[110px]" />
            <div className="absolute top-[12%] right-[-6%] w-[600px] h-[600px] rounded-full border-[1.5px] border-[#2FE0D0]/20 blur-[1px]" />
            <div className="absolute top-[34%] right-[8%] w-[460px] h-[400px] rounded-[80px] bg-[#2FE0D0]/7 blur-[80px] rotate-12" />
          </div>

          <AppLayoutWrapper>{children}</AppLayoutWrapper>
        </SmoothScroll>
      </body>
    </html>
  );
}
