import { GoogleGenAI, Type, type Schema } from "@google/genai";
import { Env } from "./env.js";
import type { Language } from "./pages/language.js";

const ai = new GoogleGenAI({ apiKey: Env.GOOGLE_GEN_AI_API_KEY });

const OUTPUT_LANGUAGES: Record<Language, string> = { en: "English", fr: "French" };

const receiptSchema: Schema = {
  description: "List of items on the receipt.",
  type: Type.OBJECT,
  properties: {
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          description: {
            type: Type.STRING,
            description: "Description of the item",
            nullable: false,
          },
          humanReadableDescription: {
            type: Type.STRING,
            description: "Human readable description of the item",
            nullable: false,
          },
          price: {
            type: Type.NUMBER,
            description: "Price of the item",
            nullable: false,
          },
        },
        required: ["description", "price", "humanReadableDescription"],
      },
    },
    currency: {
      type: Type.STRING,
      description: "Currency of the receipt (e.g. EUR, USD, GBP, etc.)",
      nullable: false,
    },
    date: {
      type: Type.STRING,
      description: "Date of the receipt, in the format YYYY-MM-DD.",
      nullable: false,
    },
    title: {
      type: Type.STRING,
      description: "Title of the expense (e.g. 'Dinner at the restaurant', 'Achats sur Amazon', 'Courses Carrefour')",
      nullable: false,
    },
  },
  required: ["items", "currency", "date", "title"],
};

export const parseReceipt = async (receiptBase64: string, language: Language) => {
  const prompt = `Parse this receipt. Returns the list of items with its price and description. Also add a human readable description of the item, the title of the expense, the date of the expense and the currency of the receipt. The output should be in ${OUTPUT_LANGUAGES[language]}.`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: [prompt, { inlineData: { data: receiptBase64, mimeType: "image/jpeg" } }],
    config: {
      responseMimeType: "application/json",
      responseSchema: receiptSchema,
    },
  });

  if (!response.text) {
    throw new Error("Gemini returned no text");
  }

  return JSON.parse(response.text);
};
