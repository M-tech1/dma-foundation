/**
 * Pure helpers for the /rehab page: call-back validation, self-check scoring,
 * newsletter email check. Shared by the client components and the API route.
 */
import { callback, type Audience } from "./rehab.content";

export type CallbackInput = {
  name: string;
  phone: string;
  time: string;
  audience: Audience | string;
};

export type CallbackErrors = Partial<Record<"name" | "phone", string>>;

/** Counts digits only, so "+234 0913 125 2197" and "09131252197" both pass. */
export const phoneDigits = (phone: string) => phone.replace(/\D/g, "").length;

export function validateCallback(input: Pick<CallbackInput, "name" | "phone">): CallbackErrors {
  const errors: CallbackErrors = {};
  if (!input.name.trim()) errors.name = callback.errors.name;
  if (phoneDigits(input.phone) < 10 || /[^\d\s()+-]/.test(input.phone.trim())) errors.phone = callback.errors.phone;
  return errors;
}

export const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

/** Short human-readable reference, e.g. "DMR-7K3Q9P". */
export function makeReference(random: () => number = Math.random) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(random() * chars.length)];
  return `DMR-${out}`;
}

export type SelfCheckLevel = "high" | "medium" | "low";

/**
 * Scores the 5-question self-check. Returns null until every question is answered.
 * 2+ "yes" = high, 1 = medium, 0 = low.
 */
export function scoreSelfCheck(answers: (boolean | null)[], total: number): { yes: number; level: SelfCheckLevel } | null {
  if (answers.length < total || answers.slice(0, total).some((a) => a === null || a === undefined)) return null;
  const yes = answers.slice(0, total).filter(Boolean).length;
  return { yes, level: yes >= 2 ? "high" : yes === 1 ? "medium" : "low" };
}

/** Fills {name}, {phone}, {time} in a template string. */
export const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m);
