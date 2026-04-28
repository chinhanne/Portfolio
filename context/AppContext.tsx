'use client'

import { createContext, useContext, useState, useEffect, useCallback } from "react"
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

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Use defaults for SSR — read localStorage only after mount to avoid hydration mismatch
  const [mode, setModeState] = useState<Mode>("FE")
  const [theme, setThemeState] = useState<Theme>("light")
  const [language, setLanguageState] = useState<Language>("vi")
  const [mounted, setMounted] = useState(false)

  // On mount: read saved preferences from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem("mode") as Mode
    const savedTheme = localStorage.getItem("theme") as Theme
    const savedLang = localStorage.getItem("language") as Language

    if (savedMode === "FE" || savedMode === "BE") setModeState(savedMode)
    if (savedTheme === "light" || savedTheme === "dark") setThemeState(savedTheme)
    if (savedLang === "vi" || savedLang === "en") {
      setLanguageState(savedLang)
      i18n.changeLanguage(savedLang)
    }

    setMounted(true)
  }, [])

  // Custom setters that persist AND apply side effects immediately
  const setMode = useCallback((newMode: Mode) => {
    setModeState(newMode)
    localStorage.setItem("mode", newMode)
  }, [])

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem("theme", newTheme)
  }, [])

  const setLanguage = useCallback((newLang: Language) => {
    setLanguageState(newLang)
    localStorage.setItem("language", newLang)
    i18n.changeLanguage(newLang) // Sync i18n immediately — no useEffect delay
  }, [])

  // Toggle dark class on <html> reactively
  useEffect(() => {
    const root = document.documentElement
    if (theme === "dark") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [theme])

  return (
    <AppContext.Provider value={{ mode, setMode, theme, setTheme, language, setLanguage, mounted }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error("useApp must be inside AppProvider")
  return context
}