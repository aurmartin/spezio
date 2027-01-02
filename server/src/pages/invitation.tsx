import { renderToString } from "preact-render-to-string";
import type { Language } from "./language.js";
import { Layout } from "./layout.js";

type InvitationPageProps = {
  language: Language;
  openUrl: string;
  iosInstallUrl?: string;
  androidInstallUrl?: string;
};

const translations = {
  en: {
    title: "Join a group on Spezio",
    description:
      "Spezio helps groups share their expenses. Open this invitation on your phone, with the app installed.",
    open: "Open in Spezio",
    installTitle: "Don't have the app yet?",
    installDescription: "Install it, then come back to this page to open the invitation.",
    installIos: "Install on iPhone",
    installAndroid: "Install on Android",
  },
  fr: {
    title: "Rejoindre un groupe sur Spezio",
    description:
      "Spezio aide les groupes à partager leurs dépenses. Ouvrez cette invitation sur votre téléphone, avec l'app installée.",
    open: "Ouvrir dans Spezio",
    installTitle: "Vous n'avez pas encore l'app ?",
    installDescription: "Installez-la, puis revenez sur cette page pour ouvrir l'invitation.",
    installIos: "Installer sur iPhone",
    installAndroid: "Installer sur Android",
  },
};

const InvitationPage = ({ language, openUrl, iosInstallUrl, androidInstallUrl }: InvitationPageProps) => {
  const t = translations[language];

  return (
    <Layout
      language={language}
      title={t.title}
      description={t.description}
      hero={
        <>
          <h1 class="compact">{t.title}</h1>
          <div class="actions open">
            <a class="button" href={openUrl}>
              {t.open}
            </a>
          </div>
          <p class="note">{t.description}</p>
        </>
      }
    >
      {(iosInstallUrl || androidInstallUrl) && (
        <div class="wrap install">
          <section>
            <h2>{t.installTitle}</h2>
            <p>{t.installDescription}</p>
            {iosInstallUrl && (
              <a class="button" href={iosInstallUrl}>
                {t.installIos}
              </a>
            )}
            {androidInstallUrl && (
              <a class="button" href={androidInstallUrl}>
                {t.installAndroid}
              </a>
            )}
          </section>
        </div>
      )}
    </Layout>
  );
};

export const invitationPage = (props: InvitationPageProps) =>
  `<!doctype html>${renderToString(<InvitationPage {...props} />)}`;
