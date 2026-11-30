'use client'

import { useState } from "react"
import {
  CalendarOutlined,
  DownOutlined,
  UpOutlined,
  GithubOutlined,
  UserOutlined,
} from "@ant-design/icons"
import {
  projectsFe,
  projectsBe,
  type ProjectHighlight,
} from "../../data/dataProjectPage"
import { useInView } from "../../hook/animationScroll"
import { useApp } from "@/context/AppContext"
import { useTranslation } from "react-i18next"

function getHighlightKey(item: ProjectHighlight): string {
  return typeof item === "string" ? item : item.textKey
}

export default function Project() {
  const { mode } = useApp()
  const { ref, visible } = useInView()
  const { t } = useTranslation()
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({})

  const isFe = mode === "FE"
  const projects = isFe ? projectsFe : projectsBe

  const toggleProject = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section
      id="projects"
      ref={ref}
      className="print:hidden scroll-mt-24 py-20 px-4 sm:px-6"
    >
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Header */}
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            {t("projects.eyebrow")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t("projects.title")}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {isFe ? t("projects.subtitleFe") : t("projects.subtitleBe")}
          </p>
        </div>

        {/* Project Cards */}
        <div className="space-y-6">
          {projects.map((project, index) => {
            const isCollapsed = Boolean(collapsedIds[project.id])
            const indexLabel = String(index + 1).padStart(2, "0")

            return (
              <article
                key={project.id}
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 sm:p-8 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-all duration-300 hover:shadow-xl hover:border-indigo-300/60 dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40 dark:hover:border-cyan-500/30"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Left: Meta, summary, tech stack */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-white dark:bg-slate-800 dark:text-cyan-300">
                          {indexLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-cyan-500/10 dark:text-cyan-300">
                          <CalendarOutlined />
                          {t(project.periodKey)}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {project.name}
                      </h3>

                      {project.roleKey && (
                        <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-indigo-600 dark:text-cyan-300">
                          <UserOutlined />
                          <span>
                            {t("projects.roleLabel")}: {t(project.roleKey)}
                          </span>
                        </p>
                      )}

                      <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                        {t(project.summaryKey)}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-2">
                        <p className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          {t("projects.techStackLabel")}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-xs font-medium px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
                        >
                          <GithubOutlined />
                          <span>{t("projects.repoLabel")}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Key responsibilities & deliverables */}
                  <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800/80 p-5">
                    <ul
                      className={`space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 ${
                        isCollapsed ? "hidden sm:block" : "block"
                      }`}
                    >
                      {project.highlights.map((item) => {
                        const key = getHighlightKey(item)
                        const subItems =
                          typeof item === "string" ? undefined : item.subItems

                        return (
                          <li key={key} className="space-y-2">
                            <div className="flex items-start gap-3">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-cyan-400" />
                              <span className={subItems ? "font-medium text-slate-900 dark:text-slate-100" : ""}>
                                {t(key)}
                              </span>
                            </div>

                            {subItems && subItems.length > 0 && (
                              <ul className="pl-6 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                                {subItems.map((subKey) => (
                                  <li key={subKey} className="flex items-start gap-2.5">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full border border-indigo-500 dark:border-cyan-400" />
                                    <span>{t(subKey)}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        )
                      })}
                    </ul>

                    <div className="sm:hidden pt-2">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-cyan-400"
                      >
                        {isCollapsed ? (
                          <>
                            <span>{t("projects.viewDetail")}</span>
                            <DownOutlined />
                          </>
                        ) : (
                          <>
                            <span>{t("projects.hideDetail")}</span>
                            <UpOutlined />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
