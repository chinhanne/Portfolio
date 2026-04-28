'use client'

import { Switch, Segmented } from "antd"
import { SunOutlined, MoonOutlined, MenuOutlined, CloseOutlined } from "@ant-design/icons"
import { useApp } from "@/context/AppContext"
import { useState } from "react"


export default function Navbar() {
  const { mode, setMode, theme, setTheme, language, setLanguage } = useApp()
  const [open, setOpen] = useState(false)

  return (
    <nav className="
      fixed top-0 left-0 w-full z-50
      backdrop-blur-xl bg-white/70 dark:bg-zinc-900/60
      border-b border-gray-200/40 dark:border-zinc-700/40 shadow
      transition-colors duration-300
    ">

      <div className="
        max-w-6xl mx-auto
        flex items-center justify-between
        px-4 md:px-6 py-3 md:py-4
      ">

        {/* LOGO */}
        <div className="
          text-lg md:text-2xl font-bold tracking-wide
          bg-linear-to-r from-blue-500 via-cyan-400 to-purple-500
          bg-clip-text text-transparent
        ">
          NhanChi.dev
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6">

          <Segmented
            size="medium"
            value={mode}
            onChange={(value) => setMode(value as "FE" | "BE")}
            options={[
              { label: "Frontend", value: "FE" },
              { label: "Backend", value: "BE" }
            ]}
          />

          <Segmented
            size="medium"
            value={language}
            onChange={(value) => setLanguage(value as "vi" | "en")}
            options={[
              { label: "EN", value: "en" },
              { label: "VI", value: "vi" }
            ]}
          />

          <Switch
            size="medium"
            checked={theme === "dark"}
            checkedChildren={<MoonOutlined />}
            unCheckedChildren={<SunOutlined />}
            onChange={(checked) =>
              setTheme(checked ? "dark" : "light")
            }
          />

        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl dark:text-zinc-200"
        >
          {open ? <CloseOutlined /> : <MenuOutlined />}
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="
          md:hidden
          px-4 pb-4 space-y-4
          animate-fade-in
        ">

          <div className="flex justify-center">
            <Segmented
              size="medium"
              value={mode}
              onChange={(value) => setMode(value as "FE" | "BE")}
              options={[
                { label: "Frontend", value: "FE" },
                { label: "Backend", value: "BE" }
              ]}
            />
          </div>

          <div className="flex justify-center">
            <Segmented
              size="medium"
              value={language}
              onChange={(value) => setLanguage(value as "vi" | "en")}
              options={[
                { label: "EN", value: "en" },
                { label: "VI", value: "vi" }
              ]}
            />
          </div>

          <div className="flex justify-center">
            <Switch
              size="medium"
              checked={theme === "dark"}
              checkedChildren={<MoonOutlined />}
              unCheckedChildren={<SunOutlined />}
              onChange={(checked) =>
                setTheme(checked ? "dark" : "light")
              }
            />
          </div>

        </div>
      )}

    </nav>
  )
}