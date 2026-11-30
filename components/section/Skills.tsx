'use client'

import {
  CodeOutlined,
  LayoutOutlined,
  ApiOutlined,
  DatabaseOutlined,
  CloudOutlined,
  ToolOutlined,
  TeamOutlined,
  AppstoreOutlined,
} from "@ant-design/icons"
import { skillsFeData, skillsBeData, type SkillGroup } from "../../data/dataSkillsPage"
import { useInView } from "../../hook/animationScroll"
import { useApp } from "@/context/AppContext"
import { useTranslation } from "react-i18next"

const ACCENT_MAP: Record<
  SkillGroup["accent"],
  { border: string; iconBg: string; badge: string }
> = {
  indigo: {
    border: "from-indigo-500 to-blue-500",
    iconBg: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
    badge:
      "border-indigo-200/80 bg-indigo-50/70 text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-200",
  },
  cyan: {
    border: "from-cyan-500 to-sky-500",
    iconBg: "bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300",
    badge:
      "border-cyan-200/80 bg-cyan-50/70 text-cyan-700 dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-cyan-200",
  },
  violet: {
    border: "from-violet-500 to-purple-500",
    iconBg: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300",
    badge:
      "border-violet-200/80 bg-violet-50/70 text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-200",
  },
  emerald: {
    border: "from-emerald-500 to-teal-500",
    iconBg: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
    badge:
      "border-emerald-200/80 bg-emerald-50/70 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-200",
  },
  amber: {
    border: "from-amber-500 to-orange-500",
    iconBg: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
    badge:
      "border-amber-200/80 bg-amber-50/70 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-200",
  },
  rose: {
    border: "from-rose-500 to-pink-500",
    iconBg: "bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300",
    badge:
      "border-rose-200/80 bg-rose-50/70 text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-200",
  },
}

function getGroupIcon(id: string) {
  switch (id) {
    case "frontend":
    case "programming-languages":
      return <CodeOutlined />
    case "ui-design":
      return <LayoutOutlined />
    case "frameworks-platforms":
      return <AppstoreOutlined />
    case "others":
      return <ApiOutlined />
    case "aws-services":
      return <CloudOutlined />
    case "database":
      return <DatabaseOutlined />
    case "soft-skills":
      return <TeamOutlined />
    default:
      return <ToolOutlined />
  }
}

export default function Skills() {
  const { mode } = useApp()
  const { t } = useTranslation()
  const { ref, visible } = useInView()

  const isFe = mode === "FE"
  const data = isFe ? skillsFeData : skillsBeData

  return (
    <section
      id="skills"
      ref={ref}
      className="print:hidden scroll-mt-24 py-20 px-4 sm:px-6"
    >
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Section Header */}
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            {t("skills.eyebrow")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t("skills.title")}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {isFe ? t("skills.subtitleFe") : t("skills.subtitleBe")}
          </p>
        </div>

        {/* Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((group) => {
            const style = ACCENT_MAP[group.accent]

            return (
              <div
                key={group.id}
                className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.border}`}
                />

                <div className="flex items-start gap-3.5 mb-5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${style.iconBg}`}
                  >
                    {getGroupIcon(group.id)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {t(group.title)}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {t(group.subtitle)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`font-mono text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg border transition-transform duration-150 hover:scale-[1.03] ${style.badge}`}
                    >
                      {t(item)}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
