import express, { type ErrorRequestHandler, type Request, type RequestHandler } from "express";
import morgan from "morgan";
import { serveAssets } from "./assets.js";
import { Env } from "./env.js";
import { homePage } from "./pages/home/page.js";
import { invitationPage } from "./pages/invitation.js";
import { HOME_PATHS, LANGUAGES, PRIVACY_PATHS, preferredLanguage, toLanguage } from "./pages/language.js";
import { privacyPage } from "./pages/privacy.js";
import { parseReceipt } from "./receipt.js";
import { takeScan } from "./scan-limit.js";
import { keepSupabaseAwake, requireUser } from "./supabase.js";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

const serveHtml = (html: string): RequestHandler => {
  return (_req, res) => {
    res.set("Cache-Control", "no-cache").send(html);
  };
};

const serveInvitation = (
  scheme: string,
  installUrls: { ios?: string; android?: string } = {},
): RequestHandler<{ groupId: string }> => {
  return (req, res, next) => {
    const { groupId } = req.params;

    if (!UUID.test(groupId)) {
      next();
      return;
    }

    const userAgent = req.get("User-Agent") ?? "";
    const isAndroid = /Android/i.test(userAgent);
    const isIos = /iPhone|iPad/i.test(userAgent);

    res.vary("Accept-Language, User-Agent").send(
      invitationPage({
        language: preferredLanguage(req),
        openUrl: `${scheme}://protected/groups/${groupId}/import`,
        iosInstallUrl: isAndroid ? undefined : installUrls.ios,
        androidInstallUrl: isIos ? undefined : installUrls.android,
      }),
    );
  };
};

const scanReceipt: RequestHandler = async (req, res) => {
  const file = req.body?.file;

  if (typeof file !== "string" || file.length === 0) {
    res.status(400).json({ error: "Missing receipt image" });
    return;
  }

  if (!takeScan(res.locals.userId)) {
    res.status(429).json({ error: "Daily scan limit reached" });
    return;
  }

  res.json(await parseReceipt(file, toLanguage(req.body.language)));
};

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  const status = err?.expose && typeof err.status === "number" ? err.status : 500;

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    error: status >= 500 ? "Internal server error" : err.message,
  });
};

const isVisit = (req: Request) =>
  req.method === "GET" && req.get("Sec-Fetch-Mode") === "navigate" && req.get("Sec-Fetch-Site") !== "same-origin";

morgan.token("route", (req: Request) => req.route?.path ?? "-");
morgan.token("visit", (req: Request) => (isVisit(req) ? "visit" : "-"));

const app = express();

app.use(morgan(":date[iso] :method :route :status :response-time ms :visit"));

for (const language of LANGUAGES) {
  app.get(HOME_PATHS[language], serveHtml(homePage({ language, iosInstallUrl: Env.IOS_INSTALL_URL })));
  app.get(PRIVACY_PATHS[language], serveHtml(privacyPage(language)));
}

app.use("/assets", serveAssets);

app.get("/dev/groups/:groupId/import", serveInvitation("spezio-dev"));
app.get("/preview/groups/:groupId/import", serveInvitation("spezio-preview"));
app.get(
  "/groups/:groupId/import",
  serveInvitation("spezio", { ios: Env.IOS_INSTALL_URL, android: Env.ANDROID_INSTALL_URL }),
);

// Authenticate before reading the body: it can be large.
app.post("/parse-receipt", requireUser, express.json({ limit: "20mb" }), scanReceipt);

app.use(errorHandler);

app.listen(Env.SERVER_BIND_PORT, Env.SERVER_BIND_IP, () => {
  console.log(`Server is running on http://${Env.SERVER_BIND_IP}:${Env.SERVER_BIND_PORT}`);

  keepSupabaseAwake();
});
