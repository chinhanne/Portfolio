'use client'

import { App } from "antd"
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  GithubOutlined,
  LinkedinOutlined,
  CopyOutlined,
} from "@ant-design/icons"
import { useInView } from "../../hook/animationScroll"
import { useApp } from "@/context/AppContext"
import { cvProfile } from "../../data/cvProfile"
import { useTranslation } from "react-i18next"

export default function Contact() {
  const { language } = useApp()
  const { ref, visible } = useInView()
  const { message } = App.useApp()
  const { t } = useTranslation()

  const locationText =
    language === "vi" ? cvProfile.locationVi : cvProfile.locationEn

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cvProfile.email)
      message.success(t("contact.emailCopied"), 1.8)
    } catch {
      message.error(t("contact.emailCopyFail"), 1.8)
    }
  }

  return (
    <footer
      id="contact"
      ref={ref}
      className="print:hidden scroll-mt-24 pt-16 pb-12 px-4 sm:px-6 border-t border-slate-200/70 dark:border-slate-800/80"
    >
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
      >
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            {t("contact.eyebrow")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t("contact.title")}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Email (click to copy) */}
          <button
            type="button"
            onClick={copyEmail}
            className="cursor-pointer sm:col-span-2 lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white/80 p-5 text-left shadow-lg shadow-slate-900/5 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40 dark:hover:border-cyan-500/40 group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                <MailOutlined className="text-lg" />
              </span>
              <CopyOutlined className="text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors" />
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t("contact.emailLabel")}
            </p>
            <p className="mt-0.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-white break-all">
              {cvProfile.email}
            </p>
          </button>

          {/* Phone */}
          <a
            href={`tel:${cvProfile.phone}`}
            className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40 dark:hover:border-emerald-500/40"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300 mb-2">
              <PhoneOutlined className="text-lg" />
            </span>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t("contact.phoneLabel")}
            </p>
            <p className="mt-0.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
              {cvProfile.phone}
            </p>
          </a>

          {/* Location */}
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300 mb-2">
              <EnvironmentOutlined className="text-lg" />
            </span>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t("contact.locationLabel")}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
              {locationText}
            </p>
          </div>

          {/* Social Links */}
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-md flex flex-col justify-between gap-3 dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40">
            <a
              href={cvProfile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-cyan-300 transition-colors"
            >
              <LinkedinOutlined className="text-lg text-blue-600 dark:text-cyan-400" />
              <span>{t("contact.linkedinLabel")}</span>
            </a>

            <a
              href={cvProfile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white transition-colors"
            >
              <GithubOutlined className="text-lg text-slate-800 dark:text-slate-300" />
              <span>{t("contact.githubLabel")}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <span>
            © {new Date().getFullYear()} {t("contact.footer")}
          </span>
        </div>
      </div>
    </footer>
  )
}
