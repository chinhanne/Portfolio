'use client'

import {
  ArrowRightOutlined,
  DownOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  GithubOutlined,
  LinkedinOutlined,
  BankOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons"
import { useInView } from "../../hook/animationScroll"
import { tagsHeroFe, tagsHeroBe } from "../../data/tagsHero"
import { cvProfile } from "../../data/cvProfile"
import { useApp } from "@/context/AppContext"
import { useTranslation } from "react-i18next"

export default function Hero() {
  const { mode } = useApp()
  const { t } = useTranslation()
  const { ref, visible } = useInView()

  const isFe = mode === "FE"
  const prefix = isFe ? "hero.fe" : "hero.be"
  const dataTags = isFe ? tagsHeroFe : tagsHeroBe

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="top"
      ref={ref}
      className="print:hidden relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16 px-4 sm:px-6"
    >
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-[42rem] rounded-full bg-gradient-to-r from-indigo-500/20 via-cyan-400/20 to-violet-500/20 blur-3xl dark:from-indigo-500/15 dark:via-cyan-400/10 dark:to-violet-500/15" />
        <div className="absolute bottom-10 -right-20 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-500/10" />
      </div>

      <div
        className={`relative mx-auto w-full max-w-6xl transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Main Editorial Intro */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {t(`${prefix}.name`)}
              </h1>
              <p className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 dark:from-indigo-400 dark:via-cyan-300 dark:to-sky-400 bg-clip-text text-transparent">
                {t(`${prefix}.role`)}
              </p>
            </div>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {t(`${prefix}.summary`)}
            </p>

            {/* Quick Info Chips */}
            <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-2">
                <ClockCircleOutlined className="text-indigo-500 dark:text-cyan-400" />
                {t(`${prefix}.item_one`)}
              </span>
              <span className="inline-flex items-center gap-2">
                <BankOutlined className="text-indigo-500 dark:text-cyan-400" />
                {t(`${prefix}.item_two`)}
              </span>
              <span className="inline-flex items-center gap-2">
                <EnvironmentOutlined className="text-indigo-500 dark:text-cyan-400" />
                {t(`${prefix}.item_three`)}
              </span>
            </div>

            {/* Tech Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {dataTags.map((tag) => (
                <span
                  key={tag.label}
                  className="font-mono text-xs sm:text-sm rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 font-medium text-slate-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
                >
                  {tag.label}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/35 active:translate-y-0"
              >
                {t(`${prefix}.buttonView`)}
                <ArrowRightOutlined className="text-xs" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("resume")}
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-5 py-3 text-sm sm:text-base font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
              >
                <FileTextOutlined />
                {t(`${prefix}.buttonResume`)}
              </button>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={cvProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <LinkedinOutlined className="text-lg" />
                </a>
                <a
                  href={cvProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  <GithubOutlined className="text-lg" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Snapshot Card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 space-y-5 shadow-lg shadow-slate-900/5 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-2xl font-extrabold text-white shadow-lg shadow-indigo-500/25">
                  ND
                </div>
                {/* <div>Test</div> */}
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                    {isFe ? "Frontend Profile" : "Backend Profile"}
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {cvProfile.name}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {cvProfile.email}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-1">
                <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 px-4 py-3 border border-slate-200/60 dark:border-slate-700/50">
                  <div className="text-lg font-bold text-slate-900 dark:text-white">
                    {t(`${prefix}.stats.expValue`)}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t(`${prefix}.stats.expLabel`)}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 px-4 py-3 border border-slate-200/60 dark:border-slate-700/50">
                  <div className="text-lg font-bold text-slate-900 dark:text-white">
                    {t(`${prefix}.stats.projValue`)}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t(`${prefix}.stats.projLabel`)}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 px-4 py-3 border border-slate-200/60 dark:border-slate-700/50">
                  <div className="text-lg font-bold text-slate-900 dark:text-white">
                    {t(`${prefix}.stats.focusValue`)}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t(`${prefix}.stats.focusLabel`)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Prompt */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => scrollTo("skills")}
            className="cursor-pointer inline-flex flex-col items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-cyan-400 transition-colors"
          >
            <span>{t(`${prefix}.scrollTitle`)}</span>
            <DownOutlined className="animate-bounce text-sm" />
          </button>
        </div>
      </div>
    </section>
  )
}
