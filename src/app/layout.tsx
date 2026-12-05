import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import { PRODUCT } from "@/lib/copy";
import { productTitle, rootDescription } from "@/lib/seo";
import { loadBrand } from "@/lib/settings";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source",
  display: "swap",
});

const display = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-news",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const brand = await loadBrand();
  const company = brand.companyName || PRODUCT;
  return {
    metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
    title: { default: productTitle(company), template: `%s · ${company}` },
    description: rootDescription,
    applicationName: company,
    openGraph: { type: "website", siteName: company, title: company, description: rootDescription },
    twitter: { card: "summary", title: company, description: rootDescription },
    robots: { index: true, follow: true },
  };
}

const themeBoot = `(function(){try{var k="scoreslip-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t="light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} data-theme="light" suppressHydrationWarning>
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        {children}
      </body>
    </html>
  );
}
