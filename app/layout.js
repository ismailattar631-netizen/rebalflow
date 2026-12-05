import Script from "next/script";
import "./globals.css";

const GA_ID = "G-QG28XNL0NC";

const title = "Rebalflow — AI UGC Ads Agency for Brands";
const description =
  "Rebalflow creates scroll-stopping AI UGC video ads, product ads and creative assets for brands. Faster than shoots, cheaper than creators, built to convert on Reels, TikTok and Shorts.";

export const metadata = {
  metadataBase: new URL("https://rebalflow.com"),
  title,
  description,
  keywords: [
    "AI UGC ads",
    "UGC video ads",
    "AI ad agency",
    "AI product videos",
    "TikTok ads",
    "Instagram Reels ads",
    "AI prompt packs",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "https://rebalflow.com",
    siteName: "Rebalflow",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  verification: { google: "PVriAec2pKtWPxI5qIx9uKkw0WPHRvL65tJL_k6yJg4" },
};

export const viewport = {
  themeColor: "#0b0b12",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
