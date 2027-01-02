import type { Request } from "express";

export const LANGUAGES = ["en", "fr"] as const;

export type Language = (typeof LANGUAGES)[number];

export const LANGUAGE_NAMES: Record<Language, string> = { en: "English", fr: "Français" };
export const HOME_PATHS: Record<Language, string> = { en: "/", fr: "/fr/" };
export const PRIVACY_PATHS: Record<Language, string> = { en: "/privacy", fr: "/fr/privacy" };

export const toLanguage = (value: unknown): Language => LANGUAGES.find((language) => language === value) ?? "en";

export const preferredLanguage = (req: Pick<Request, "acceptsLanguages">) =>
  toLanguage(req.acceptsLanguages(...LANGUAGES));
