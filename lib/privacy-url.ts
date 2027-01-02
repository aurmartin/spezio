import { Env } from "@/lib/env";
import type { Language } from "@/lib/locale";

const getPrivacyUrl = (language: Language): string => {
  switch (language) {
    case "en":
      return `${Env.SERVER_URL}/privacy`;
    case "fr":
      return `${Env.SERVER_URL}/fr/privacy`;
    default:
      throw new Error(`Unknown language: ${language satisfies never}`);
  }
};

export { getPrivacyUrl };
