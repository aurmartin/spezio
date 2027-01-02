import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { ComponentChildren } from "preact";
import { renderToString } from "preact-render-to-string";
import { addedExpenses, balanceOf, formatAmount, phones, sharedExpenses } from "./demo.js";
import { translations, type Language } from "./texts.js";

export const ASSETS_DIR = "site/public";

const SITE_URL = "https://spezio.aurmartin.fr";
const GITHUB_URL = "https://github.com/aurmartin/spezio";

type LocalizedProps = { language: Language };
type InstallProps = LocalizedProps & { iosInstallUrl?: string };

const asset = (name: string) => {
  const version = createHash("sha256")
    .update(readFileSync(`${ASSETS_DIR}/${name}`))
    .digest("hex")
    .slice(0, 8);

  return `/assets/${name}?v=${version}`;
};

const Star = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 4c3 18 10 25 28 28-18 3-25 10-28 28-3-18-10-25-28-28 18-3 25-10 28-28Z" />
  </svg>
);

type ScreenshotProps = { name: string; alt: string; className?: string; lazy?: boolean };

const Screenshot = ({ name, alt, className, lazy }: ScreenshotProps) => (
  <img
    class={className}
    src={asset(`${name}.webp`)}
    alt={alt}
    width={640}
    height={1360}
    loading={lazy ? "lazy" : undefined}
  />
);

const Title = ({ title, marked }: { title: string; marked: string }) => (
  <h2>
    {title} <mark>{marked}</mark>
  </h2>
);

const Hero = ({ language, iosInstallUrl }: InstallProps) => {
  const t = translations[language];
  const other = language === "en" ? "fr" : "en";

  return (
    <div class="hero">
      <div class="tear" />
      <header class="wrap">
        <a class="logo" href={t.path}>
          <Star />
          Spezio
        </a>
        <nav>
          <a href={GITHUB_URL}>GitHub</a>
          <a href={translations[other].path} hreflang={other} lang={other}>
            {t.otherLanguage}
          </a>
        </nav>
      </header>
      <div class="wrap content">
        <h1>
          {t.hero.title}
          <br />
          <mark>{t.hero.marked}</mark>
        </h1>
        <ul class="promises">
          {t.hero.promises.map((promise) => (
            <li>{promise}</li>
          ))}
        </ul>
        <p>{t.hero.text}</p>
        <div class="actions">
          {iosInstallUrl ? (
            <a class="button filled" href={iosInstallUrl}>
              {t.hero.install}
            </a>
          ) : (
            <strong>{t.hero.soon}</strong>
          )}
          <a class="button" href={GITHUB_URL}>
            {t.hero.source}
          </a>
        </div>
        <div class="phones">
          <Screenshot className="left" name="receipt" alt={t.hero.receiptAlt} />
          <Screenshot className="right" name="reimbursements" alt={t.features.balance.alt} />
          <Screenshot className="middle" name="group" alt={t.hero.groupAlt} />
        </div>
      </div>
    </div>
  );
};

const DemoPhone = ({ language, member, className, added }: LocalizedProps & (typeof phones)[number]) => {
  const t = translations[language].demo;
  const balances = Array.from({ length: addedExpenses.length + 1 }, (_, count) => {
    const balance = balanceOf(member, count);

    return {
      label: balance < 0 ? t.owe : t.owed,
      amount: formatAmount(balance, language),
      negative: balance < 0,
    };
  });
  const rows = [
    ...addedExpenses.map((expense, index) => ({ ...expense, isAdded: true, hidden: index >= added })).reverse(),
    ...sharedExpenses.map((expense) => ({ ...expense, isAdded: false, hidden: false })),
  ];

  return (
    <figure class={className}>
      <figcaption>{t.phones[member]}</figcaption>
      <div class="phone">
        <strong class="group">{t.group}</strong>
        <div class="balance" data-balances={JSON.stringify(balances)}>
          <span>{balances[added].label}</span>
          <b class={balances[added].negative ? "negative" : undefined}>{balances[added].amount}</b>
        </div>
        <ul>
          {rows.map(({ id, payer, cents, isAdded, hidden }) => (
            <li class={isAdded ? "added" : undefined} hidden={hidden}>
              <span>
                {t.expenses[id]}
                <small>{payer === member ? t.paidByYou : t.paidBy.replace("{name}", payer)}</small>
              </span>
              <span class="amount">{formatAmount(cents, language)}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
};

const Demo = ({ language }: LocalizedProps) => {
  const t = translations[language].demo;
  const { add, restart, waitingOne, waitingMany, sending, synced } = t;

  return (
    <section class="wrap sync">
      <div class="intro">
        <Title title={t.title} marked={t.marked} />
        <p>{t.text}</p>
      </div>
      <div class="demo" data-texts={JSON.stringify({ add, restart, waitingOne, waitingMany, sending, synced })}>
        {phones.map((phone) => (
          <DemoPhone language={language} {...phone} />
        ))}
        <div class="controls">
          <button class="network" type="button" role="switch" aria-checked="false">
            {t.network}
            <span class="track" />
          </button>
          <button class="button filled add" type="button">
            {t.add}
          </button>
          <p class="status" role="status">
            {t.waitingOne}
          </p>
        </div>
      </div>
    </section>
  );
};

type FeatureProps = { title: string; text: string; note?: string; children: ComponentChildren };

const Feature = ({ title, text, note, children }: FeatureProps) => (
  <article>
    <h2>{title}</h2>
    <p>{text}</p>
    {note && <p class="note">{note}</p>}
    <div class="screen">{children}</div>
  </article>
);

const Page = ({ language, iosInstallUrl }: InstallProps) => {
  const t = translations[language];

  return (
    <html lang={language}>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <meta name="theme-color" content="#d3fe00" />
        <link rel="canonical" href={`${SITE_URL}${t.path}`} />
        {Object.entries(translations).map(([code, { path }]) => (
          <link rel="alternate" hreflang={code} href={`${SITE_URL}${path}`} />
        ))}
        <link rel="alternate" hreflang="x-default" href={`${SITE_URL}/`} />
        <link rel="icon" href={asset("favicon.svg")} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={asset("apple-touch-icon.png")} />
        <link rel="preload" href={asset("montserrat.woff2")} as="font" type="font/woff2" crossorigin="anonymous" />
        <style>{`@font-face { font-family: Montserrat; font-weight: 100 900; font-display: swap; src: url(${asset("montserrat.woff2")}); }`}</style>
        <link rel="stylesheet" href={asset("home.css")} />
        <script type="module" src={asset("home.js")} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Spezio" />
        <meta property="og:title" content={t.title} />
        <meta property="og:description" content={t.description} />
        <meta property="og:url" content={`${SITE_URL}${t.path}`} />
        <meta property="og:image" content={`${SITE_URL}${asset("og.png")}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body>
        <Hero language={language} iosInstallUrl={iosInstallUrl} />
        <main>
          <Demo language={language} />
          <ul class="wrap strengths">
            {t.strengths.map(({ title, text }) => (
              <li>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <section class="wrap features">
            <Feature {...t.features.receipt}>
              <Screenshot name="receipt" alt={t.hero.receiptAlt} lazy />
            </Feature>
            <Feature {...t.features.balance}>
              <Screenshot name="reimbursements" alt={t.features.balance.alt} lazy />
            </Feature>
          </section>
          <section class="wrap privacy">
            <Title title={t.privacy.title} marked={t.privacy.marked} />
            <p>{t.privacy.text}</p>
            <p>
              <a href="/privacy">{t.privacy.link}</a>
            </p>
          </section>
          <section class="source">
            <div class="wrap">
              <h2>{t.source.title}</h2>
              <p>{t.source.text}</p>
              <div class="actions">
                <a class="button filled" href={GITHUB_URL}>
                  {t.source.repository}
                </a>
                <a class="button" href={`${GITHUB_URL}/blob/main/lib/sync-engine.ts`}>
                  {t.source.syncEngine}
                </a>
              </div>
            </div>
          </section>
        </main>
        <footer class="wrap">
          <p>{t.footer.site}</p>
          <nav>
            <a href="/privacy">{t.footer.privacy}</a>
            <a href={`${GITHUB_URL}/blob/main/LICENSE`}>{t.footer.license}</a>
            <a href={GITHUB_URL}>GitHub</a>
          </nav>
        </footer>
      </body>
    </html>
  );
};

export const homePage = (props: InstallProps) => `<!doctype html>${renderToString(<Page {...props} />)}`;
