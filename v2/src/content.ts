import forms from "./forms.json";
export const names = {
  en: "English",
  zh: "简体中文",
  fr: "Français",
  ru: "Русский",
  es: "Español"
};
export type Lang = keyof typeof names;
export const capabilities = [
  "supplier",
  "product",
  "spec",
  "route",
  "quote",
  "coordination"
] as const;
type Copy = {
  label: string;
  title: string;
  lead: string;
  services: string;
  work: string;
  process: string;
  preview: string;
  items: Record<typeof capabilities[number], string>;
};
import copy from "./copy.json";
export function content(lang: Lang) {
  const c: Copy = copy[lang];
  return { ...forms[lang], ...c };
}
