'use client'

import {
  BankOutlined,
  CalendarOutlined,
  EnvironmentOutlined,
  CheckCircleOutlined,
  BookOutlined,
} from "@ant-design/icons"
import { useInView } from "../../hook/animationScroll"
import { useApp } from "@/context/AppContext"
import { useTranslation } from "react-i18next"

export default function Experience() {
  const { mode } = useApp()
  const { t } = useTranslation()
  const { ref, visible } = useInView()

  const isFe = mode === "FE"
  const feTags = t("experience.fe.tags", { returnObjects: true }) as string[]

  return (
    <section
      id="experience"
      ref={ref}
      className="print:hidden scroll-mt-24 py-16 px-4 sm:px-6"
    >
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            {isFe ? t("experience.eyebrow") : t("experience.eyebrowBe")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {isFe ? t("experience.title") : t("experience.titleBe")}
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-200 dark:border-indigo-500/30 space-y-6">
          {/* Work Experience (Frontend Profile) */}
          {isFe && (
            <div className="relative">
              <span className="absolute -left-[33px] sm:-left-[41px] top-6 h-4 w-4 rounded-full border-4 border-white bg-indigo-600 shadow-sm dark:border-slate-950 dark:bg-cyan-400" />

              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 sm:p-8 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-all duration-300 hover:shadow-xl dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-cyan-400 mb-1">
                      <BankOutlined />
                      <span>
                        {t("experience.workLabel")} • {t("experience.fe.company")}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {t("experience.fe.role")}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 font-mono font-medium text-indigo-700 dark:bg-cyan-500/10 dark:text-cyan-300">
                      <CalendarOutlined />
                      {t("experience.fe.period")}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <EnvironmentOutlined />
                      {t("experience.fe.location")}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 mb-5">
                  {t("experience.fe.summary")}
                </p>

                {Array.isArray(feTags) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {feTags.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl bg-slate-50/90 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 px-3.5 py-2.5 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircleOutlined className="text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Education (Shared across both FE & BE profiles) */}
          <div className="relative">
            <span className="absolute -left-[33px] sm:-left-[41px] top-6 h-4 w-4 rounded-full border-4 border-white bg-cyan-500 shadow-sm dark:border-slate-950 dark:bg-indigo-400" />

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 sm:p-8 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-all duration-300 hover:shadow-xl dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 dark:text-indigo-300 mb-1">
                    <BookOutlined />
                    <span>
                      {t("experience.educationLabel")} • {t("experience.education.school")}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {t("experience.education.degree")}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 font-mono font-medium text-cyan-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                    <CalendarOutlined />
                    {t("experience.education.period")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <EnvironmentOutlined />
                    {t("experience.education.location")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
