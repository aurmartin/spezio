import type { Language } from "../language.js";
import type { Translations } from "./texts.js";

type Member = "Emma" | "Jack";

type DemoExpense = {
  id: keyof Translations["demo"]["expenses"];
  payer: Member;
  cents: number;
};

export const sharedExpenses: DemoExpense[] = [
  { id: "tram", payer: "Emma", cents: 1240 },
  { id: "dinner", payer: "Jack", cents: 5800 },
];

export const addedExpenses: DemoExpense[] = [
  { id: "groceries", payer: "Emma", cents: 3870 },
  { id: "museum", payer: "Emma", cents: 2400 },
  { id: "taxi", payer: "Emma", cents: 1600 },
  { id: "pastries", payer: "Emma", cents: 720 },
];

export const phones: { member: Member; className: string; added: number }[] = [
  { member: "Emma", className: "emma", added: 1 },
  { member: "Jack", className: "jack", added: 0 },
];

export const balanceOf = (member: Member, addedCount: number) =>
  [...sharedExpenses, ...addedExpenses.slice(0, addedCount)].reduce(
    (balance, { payer, cents }) => balance + (payer === member ? cents : -cents) / 2,
    0,
  );

export const formatAmount = (cents: number, language: Language) =>
  new Intl.NumberFormat(language, { style: "currency", currency: "EUR" }).format(Math.abs(cents) / 100);
