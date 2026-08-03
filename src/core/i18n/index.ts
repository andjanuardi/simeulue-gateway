import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Currency, Lang } from "../types";
import { translations, type TranslationKey } from "./translations";

interface SettingsState {
  lang: Lang;
  currency: Currency;
  setLang: (lang: Lang) => void;
  setCurrency: (currency: Currency) => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      lang: "id",
      currency: "IDR",
      setLang: (lang) => set({ lang }),
      setCurrency: (currency) => set({ currency }),
    }),
    { name: "smg:settings" },
  ),
);

export function t(key: TranslationKey): string {
  const { lang } = useSettings.getState();
  return translations[lang][key] ?? translations.en[key] ?? key;
}

export function useT() {
  const lang = useSettings((s) => s.lang);
  return (key: TranslationKey) => translations[lang][key] ?? translations.en[key] ?? key;
}
