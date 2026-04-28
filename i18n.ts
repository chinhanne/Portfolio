import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import en from "./locales/en.json"
import vi from "./locales/vi.json"

// Read saved language from localStorage (client-side only)
const savedLng =
  typeof window !== "undefined"
    ? localStorage.getItem("language") || "vi"
    : "vi"

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      vi: { translation: vi }
    },
    lng: savedLng,
    fallbackLng: "en",

    interpolation: {
      escapeValue: false
    },

    react: {
      useSuspense: false   
    }
  })

export default i18n