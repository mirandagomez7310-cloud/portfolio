import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Figtree, JetBrains_Mono, Unbounded } from "next/font/google";
import { site } from "@/config/site";
import { Navigation } from "@/components/navigation";
import { SiteLinks } from "@/components/links";
import { dictionaries } from "@/i18n/dictionaries";
import { isLocale, locales } from "@/i18n/locale";
import "../globals.css";

const display = Unbounded({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-data", display: "swap" });

const themeScript = 'try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch{}';

export const metadata: Metadata = { metadataBase: new URL(site.url) };
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return (
    <html lang={locale} suppressHydrationWarning className={display.variable + " " + body.variable + " " + mono.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style>{".icon-control,button.menu-toggle{display:none!important}@media(max-width:850px){.main-menu{display:flex;position:static;flex-wrap:wrap;padding:0;border:0;background:transparent}.header-inner,.navigation{flex-wrap:wrap}}"}</style></noscript>
      </head>
      <body>
        <a className="skip-link" href="#main">{t.skip}</a>
        <header className="site-header">
          <div className="shell header-inner">
            <a className="brand" href={"/" + locale}><span aria-hidden />{site.name}</a>
            <Navigation locale={locale} menu={t.menu} theme={t.theme}
              sections={{ work: t.work, lab: t.lab, about: t.about, contact: t.contact }}>
              <SiteLinks />
            </Navigation>
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner"><span>{site.name} · {site.role[locale]}</span><SiteLinks /></div>
        </footer>
      </body>
    </html>
  );
}
