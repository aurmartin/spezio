import type { ComponentChildren } from "preact";
import { renderToString } from "preact-render-to-string";
import { assetUrl } from "../../assets.js";
import { HOME_PATHS, PRIVACY_PATHS, type Language } from "../language.js";
import { GITHUB_URL, Layout } from "../layout.js";
import { addedExpenses, balanceOf, formatAmount, phones, sharedExpenses } from "./demo.js";
import { translations } from "./texts.js";

type LocalizedProps = { language: Language };
type InstallProps = LocalizedProps & { iosInstallUrl?: string };

type ScreenshotProps = { name: string; alt: string; className?: string; lazy?: boolean };

const Screenshot = ({ name, alt, className, lazy }: ScreenshotProps) => (
  <img
    class={className}
    src={assetUrl(`${name}.webp`)}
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

  return (
    <>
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
          <a class="button" href={iosInstallUrl}>
            {t.hero.install}
          </a>
        ) : (
          <strong>{t.hero.soon}</strong>
        )}
      </div>
      <div class="phones">
        <Screenshot className="left" name="receipt" alt={t.hero.receiptAlt} />
        <Screenshot className="right" name="reimbursements" alt={t.features.balance.alt} />
        <Screenshot className="middle" name="group" alt={t.hero.groupAlt} />
      </div>
    </>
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
          <button class="button add" type="button">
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
    <Layout
      language={language}
      paths={HOME_PATHS}
      title={t.title}
      description={t.description}
      hero={<Hero language={language} iosInstallUrl={iosInstallUrl} />}
    >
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
          <a href={PRIVACY_PATHS[language]}>{t.privacy.link}</a>
        </p>
      </section>
      <section class="source">
        <div class="wrap">
          <h2>{t.source.title}</h2>
          <p>{t.source.text}</p>
          <div class="actions">
            <a class="button" href={GITHUB_URL}>
              {t.source.repository}
            </a>
          </div>
        </div>
      </section>
      <script type="module" src={assetUrl("home.js")} />
    </Layout>
  );
};

export const homePage = (props: InstallProps) => `<!doctype html>${renderToString(<Page {...props} />)}`;
