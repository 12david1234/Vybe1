
import "./globals.css";
import Script from "next/script";
import Footer from "@/components/Footer";
export const metadata = {
  applicationName: "PartyEvent",

  title: {
    default: "PartyEvent - Discover Parties, Concerts & Events",
    template: "%s | PartyEvent",
  },

  description:
    "Discover parties, concerts, festivals, nightlife and exciting events across the USA with PartyEvent.",

  metadataBase: new URL("https://partyeventsss.vercel.app"),

  alternates: {
    canonical: "/",
  },

  verification: {
    google:"pGN5kquPvOqpk2VlCg4o5weyYGf0UhA3SYkaXEBm2yE",
  },

  openGraph: {
    title: "PartyEvent - Discover Parties, Concerts & Events",
    description:
      "Discover parties, concerts, festivals, nightlife and events across the USA with PartyEvent.",
    url: "https://partyeventsss.vercel.app/",
    siteName: "PartyEvent",
    type: "website",
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "PartyEvent",
  "alternateName": [
    "Party Event",
    "partyeventsss.vercel.app"
  ],
  "url": "https://partyeventsss.vercel.app/"
};

  return (
    <html lang="en">
      <head>
        <meta
          name="google-adsense-account"
          content="ca-pub-3487784116450230"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </head>

      <body>
        {children}
<Footer />
        <Script
          async
          id="google-adsense"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3487784116450230"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SDF6G0FLZ1"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-SDF6G0FLZ1');
          `}
        </Script>
      </body>
    </html>
  );
}
