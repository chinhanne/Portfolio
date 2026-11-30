'use client'

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react"
import i18n from "@/i18n"

type Mode = "FE" | "BE"
type Theme = "light" | "dark"
type Language = "vi" | "en"

interface AppContextType {
  mode: Mode
  setMode: (mode: Mode) => void
  theme: Theme
  setTheme: (theme: Theme) => void
  language: Language
  setLanguage: (lang: Language) => void
  mounted: boolean
}

const AppContext = createContext<AppContextType | null>(null)

const STORAGE_EVENT = "app-pref-change"
const emptySubscribe = () => () => {}

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(STORAGE_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(STORAGE_EVENT, callback)
  }
}

function readStored<T extends string>(key: string, valid: readonly T[], fallback: T): T {
  if (typeof window === "undefined") return fallback
  const value = localStorage.getItem(key) as T | null
  return value && valid.includes(value) ? value : fallback
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const mode = useSyncExternalStore<Mode>(
    subscribeStorage,
    () => readStored("mode", ["FE", "BE"] as const, "FE"),
    () => "FE"
  )

  const theme = useSyncExternalStore<Theme>(
    subscribeStorage,
    () => readStored("theme", ["light", "dark"] as const, "light"),
    () => "light"
  )

  const language = useSyncExternalStore<Language>(
    subscribeStorage,
    () => readStored("language", ["vi", "en"] as const, "en"),
    () => "en"
  )

  const updateStorage = useCallback((key: string, value: string) => {
    localStorage.setItem(key, value)
    window.dispatchEvent(new Event(STORAGE_EVENT))
  }, [])

  const setMode = useCallback(
    (newMode: Mode) => updateStorage("mode", newMode),
    [updateStorage]
  )

  const setTheme = useCallback(
    (newTheme: Theme) => updateStorage("theme", newTheme),
    [updateStorage]
  )

  const setLanguage = useCallback(
    (newLang: Language) => {
      updateStorage("language", newLang)
      i18n.changeLanguage(newLang)
    },
    [updateStorage]
  )

  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language)
    }
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    const root = document.documentElement
    if (theme === "dark") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [theme])

  return (
    <AppContext.Provider
      value={{ mode, setMode, theme, setTheme, language, setLanguage, mounted }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error("useApp must be inside AppProvider")
  return context
}
