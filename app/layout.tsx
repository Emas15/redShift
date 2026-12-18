import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { HomeSurface } from "@/components/home-surface";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PrefsProvider } from "@/components/prefs-provider";
import { ui } from "@/content/ui";
import "./globals.css";

const themeBoot = `(function(){try{var m=document.cookie.match(/(?:^|; )redshift_prefs=([^;]*)/);var theme="light";if(m){var p=JSON.parse(decodeURIComponent(m[1]));if(p.theme==="dark"||p.theme==="light")theme=p.theme;}document.documentElement.setAttribute("data-theme",theme);var path=location.pathname;document.body.dataset.home=path==="/"?"true":"false";document.body.dataset.study=(path.indexOf("/learn")==0||path.indexOf("/lab")==0||path.indexOf("/tutor")==0)?"true":"false";}catch(e){}})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "redShift",
  description: ui.tagline,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <PrefsProvider>
          <Suspense fallback={null}>
            <HomeSurface />
          </Suspense>
          <SiteHeader />
          <main className="page">{children}</main>
          <SiteFooter />
        </PrefsProvider>
      </body>
    </html>
  );
}
