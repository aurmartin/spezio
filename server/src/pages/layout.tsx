import type { ComponentChildren } from "preact";
import { assetUrl } from "../assets.js";
import { HOME_PATHS, LANGUAGE_NAMES, LANGUAGES, PRIVACY_PATHS, type Language } from "./language.js";

export const GITHUB_URL = "https://github.com/aurmartin/spezio";

const SITE_URL = "https://spezio.aurmartin.fr";

const translations = {
  en: {
    site: "This site uses no cookies and no analytics.",
    privacy: "Privacy",
    license: "License",
  },
  fr: {
    site: "Ce site n'utilise ni cookies ni mesure d'audience.",
    privacy: "Confidentialité",
    license: "Licence",
  },
};

const Star = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 4c3 18 10 25 28 28-18 3-25 10-28 28-3-18-10-25-28-28 18-3 25-10 28-28Z" />
  </svg>
);

type LayoutProps = {
  language: Language;
  paths?: Record<Language, string>;
  title: string;
  description: string;
  hero: ComponentChildren;
  children?: ComponentChildren;
};

export const Layout = ({ language, paths, title, description, hero, children }: LayoutProps) => {
  const t = translations[language];

  return (
    <html lang={language}>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="theme-color" content="#d3fe00" />
        {paths ? (
          <>
            <link rel="canonical" href={`${SITE_URL}${paths[language]}`} />
            {LANGUAGES.map((code) => (
              <link rel="alternate" hreflang={code} href={`${SITE_URL}${paths[code]}`} />
            ))}
            <link rel="alternate" hreflang="x-default" href={`${SITE_URL}${paths.en}`} />
            <meta property="og:url" content={`${SITE_URL}${paths[language]}`} />
          </>
        ) : (
          <meta name="robots" content="noindex" />
        )}
        <link rel="icon" href={assetUrl("favicon.svg")} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={assetUrl("apple-touch-icon.png")} />
        <link rel="preload" href={assetUrl("montserrat.woff2")} as="font" type="font/woff2" crossorigin="anonymous" />
        <style>{`@font-face { font-family: Montserrat; font-weight: 100 900; font-display: swap; src: url(${assetUrl("montserrat.woff2")}); }`}</style>
        <link rel="stylesheet" href={assetUrl("site.css")} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Spezio" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${SITE_URL}${assetUrl("og.png")}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body>
        <div class="hero">
          <div class="tear" />
          <header class="wrap">
            <a class="logo" href={HOME_PATHS[language]}>
              <Star />
              Spezio
            </a>
            <nav>
              <a href={GITHUB_URL}>GitHub</a>
              {paths &&
                LANGUAGES.filter((other) => other !== language).map((other) => (
                  <a href={paths[other]} hreflang={other} lang={other}>
                    {LANGUAGE_NAMES[other]}
                  </a>
                ))}
            </nav>
          </header>
          <div class="wrap content">{hero}</div>
        </div>
        <main>{children}</main>
        <footer class="wrap">
          <p>{t.site}</p>
          <nav>
            <a href={PRIVACY_PATHS[language]}>{t.privacy}</a>
            <a href={`${GITHUB_URL}/blob/main/LICENSE`}>{t.license}</a>
            <a href={GITHUB_URL}>GitHub</a>
          </nav>
        </footer>
      </body>
    </html>
  );
};
