'use client'

import { Segmented } from "antd"
import {
  SunOutlined,
  MoonOutlined,
  MenuOutlined,
  CloseOutlined,
} from "@ant-design/icons"
import { useApp } from "@/context/AppContext"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"

const NAV_ITEMS = [
  { id: "skills", key: "nav.skills" },
  { id: "experience", key: "nav.experience" },
  { id: "projects", key: "nav.projects" },
  { id: "resume", key: "nav.resume" },
  { id: "contact", key: "nav.contact" },
]

export default function Navbar() {
  const { mode, setMode, theme, setTheme, language, setLanguage } = useApp()
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="print:hidden fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6">
      <nav
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 backdrop-blur-md ${
          scrolled
            ? "bg-white/85 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 shadow-lg shadow-slate-900/5 dark:shadow-black/40"
            : "bg-white/60 dark:bg-slate-950/50 border border-slate-200/60 dark:border-slate-800/70"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-2.5 sm:px-6">
          {/* Brand */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="flex items-center gap-2.5 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-xs font-bold tracking-wider text-white shadow-sm shadow-indigo-500/25 transition-transform duration-200 group-hover:scale-105">
              ND
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
                NhanChi<span className="text-indigo-600 dark:text-cyan-400">.dev</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t("nav.available")}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const labelKey =
                item.id === "experience" && mode === "BE"
                  ? "nav.experienceBe"
                  : item.key
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-cyan-300"
                >
                  {t(labelKey)}
                </button>
              )
            })}
          </div>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            <Segmented
              size="small"
              value={mode}
              onChange={(value) => setMode(value as "FE" | "BE")}
              options={[
                { label: "Frontend", value: "FE" },
                { label: "Backend", value: "BE" },
              ]}
            />

            <Segmented
              size="small"
              value={language}
              onChange={(value) => setLanguage(value as "vi" | "en")}
              options={[
                { label: "EN", value: "en" },
                { label: "VI", value: "vi" },
              ]}
            />

            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="cursor-pointer flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-all hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
            >
              {theme === "dark" ? <SunOutlined /> : <MoonOutlined />}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {theme === "dark" ? <SunOutlined /> : <MoonOutlined />}
            </button>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setOpen(!open)}
              className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {open ? <CloseOutlined /> : <MenuOutlined />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="md:hidden border-t border-slate-200/70 dark:border-slate-800 px-4 py-4 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const labelKey =
                  item.id === "experience" && mode === "BE"
                    ? "nav.experienceBe"
                    : item.key
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="cursor-pointer rounded-xl bg-slate-100/80 dark:bg-slate-800/70 px-3 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-cyan-300"
                  >
                    {t(labelKey)}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Segmented
                size="small"
                value={mode}
                onChange={(value) => setMode(value as "FE" | "BE")}
                options={[
                  { label: "Frontend", value: "FE" },
                  { label: "Backend", value: "BE" },
                ]}
              />

              <Segmented
                size="small"
                value={language}
                onChange={(value) => setLanguage(value as "vi" | "en")}
                options={[
                  { label: "EN", value: "en" },
                  { label: "VI", value: "vi" },
                ]}
              />
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
