'use client'

import {
  PrinterOutlined,
  ExportOutlined,
  MailOutlined,
  PhoneOutlined,
  LinkedinOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons"
import { useInView } from "../../hook/animationScroll"
import { useApp } from "@/context/AppContext"
import { cvProfile } from "../../data/cvProfile"
import {
  projectsFe,
  projectsBe,
  type ProjectHighlight,
} from "../../data/dataProjectPage"
import { useTranslation } from "react-i18next"

function getHighlightKey(item: ProjectHighlight): string {
  return typeof item === "string" ? item : item.textKey
}

export default function Resume() {
  const { mode, language } = useApp()
  const { ref, visible } = useInView()
  const { t } = useTranslation()

  const isFe = mode === "FE"
  const locationText =
    language === "vi" ? cvProfile.locationVi : cvProfile.locationEn
  const activeProjects = isFe ? projectsFe : projectsBe

  return (
    <section
      id="resume"
      ref={ref}
      className="scroll-mt-24 py-20 px-4 sm:px-6"
    >
      <div
        className={`mx-auto max-w-5xl transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Section Header */}
        <div className="print:hidden flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              {t("resume.eyebrow")}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t("resume.title")}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400">
              {isFe ? t("resume.subtitleFe") : t("resume.subtitleBe")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            {!isFe && (
              <a
                href={cvProfile.beResumePdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <ExportOutlined />
                {t("resume.openPdfBtn")}
              </a>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-indigo-600 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
            >
              <PrinterOutlined />
              {t("resume.printBtn")}
            </button>
          </div>
        </div>

        {/* Unified Compact CV Sheet (Same layout for FE & BE) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 text-slate-800 shadow-xl dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-200 print:rounded-none print:border-0 print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
          {/* CV Top Header */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-900 via-indigo-700 to-cyan-600 text-2xl font-extrabold text-white shadow-md">
              ND
            </div>

            <div className="flex-1 space-y-3">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-blue-900 dark:text-cyan-300">
                  {cvProfile.name}
                </h3>
                <p className="text-base sm:text-lg font-semibold text-blue-800/90 dark:text-indigo-300">
                  {isFe ? cvProfile.roleFe : cvProfile.roleBe}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <MailOutlined className="text-blue-800 dark:text-cyan-400" />
                  <span>{cvProfile.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneOutlined className="text-blue-800 dark:text-cyan-400" />
                  <span>{cvProfile.phone}</span>
                </div>
                <a
                  href={cvProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors"
                >
                  <LinkedinOutlined className="text-blue-800 dark:text-cyan-400" />
                  <span>{cvProfile.linkedinDisplay}</span>
                </a>
                <div className="flex items-center gap-2">
                  <EnvironmentOutlined className="text-blue-800 dark:text-cyan-400" />
                  <span>{locationText}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CV Body */}
          <div className="mt-6 space-y-6 text-sm leading-relaxed">
            {/* Professional Summary */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 pb-1.5 mb-2.5 border-b border-slate-200 dark:border-slate-800">
                {t("resume.cv.summaryTitle")}
              </h4>
              <p className="text-slate-700 dark:text-slate-300">
                {isFe ? t("hero.fe.summary") : t("hero.be.summary")}
              </p>
            </div>

            {/* Technical Skills */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 pb-1.5 mb-2.5 border-b border-slate-200 dark:border-slate-800">
                {t("resume.cv.skillsTitle")}
              </h4>
              {isFe ? (
                <div className="space-y-1.5 text-slate-700 dark:text-slate-300">
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("resume.cv.skillGroups.frontend")}:{" "}
                    </span>
                    HTML5, CSS3, JavaScript, TypeScript, jQuery, React.js, Next.js
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("resume.cv.skillGroups.uiDesign")}:{" "}
                    </span>
                    Responsive Design, Tailwind CSS, Ant Design, Shadcn, Figma, Photoshop
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("resume.cv.skillGroups.others")}:{" "}
                    </span>
                    REST APIs, Zustand, TanStack Query, Git/GitLab, Redux Toolkit, React Hook Form, Zod
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5 text-slate-700 dark:text-slate-300">
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("resume.cv.skillGroups.programmingLanguages")}:{" "}
                    </span>
                    Java, SQL, C#, JavaScript
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("resume.cv.skillGroups.frameworksPlatforms")}:{" "}
                    </span>
                    Spring boot, ReactJs, Asp.net core, RESTful API, HTML5, CSS3, Bootstrap, Responsive design, Figma
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("resume.cv.skillGroups.awsServices")}:{" "}
                    </span>
                    CloudWatch, Lambda, CloudFormation, IAM, SNS, EC2, S3
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("resume.cv.skillGroups.databaseManagement")}:{" "}
                    </span>
                    MSSQL Server, MySQL, MongoDB
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("resume.cv.skillGroups.developmentTools")}:{" "}
                    </span>
                    Git, VS Code, Docker, IntelliJ IDEA, Postman
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("resume.cv.softSkillsTitle")}:{" "}
                    </span>
                    {t("skills.items.problemSolving")}, {t("skills.items.communication")}, {t("skills.items.teamwork")}, {t("skills.items.computerLiteracy")}, {t("skills.items.fastLearning")}, {t("skills.items.english")}
                  </p>
                </div>
              )}
            </div>

            {/* Work Experience (FE only) */}
            {isFe && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 pb-1.5 mb-2.5 border-b border-slate-200 dark:border-slate-800">
                  {t("resume.cv.experienceTitle")}
                </h4>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {t("experience.fe.company")}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">
                      {t("experience.fe.role")}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {t("experience.fe.period")}
                  </span>
                </div>
              </div>
            )}

            {/* Education (Shared across FE & BE) */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 pb-1.5 mb-2.5 border-b border-slate-200 dark:border-slate-800">
                {t("resume.cv.educationTitle")}
              </h4>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {t("experience.education.school")}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    {t("experience.education.degree")}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {t("experience.education.period")}
                </span>
              </div>
            </div>

            {/* Projects */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 pb-1.5 mb-3 border-b border-slate-200 dark:border-slate-800">
                {t("resume.cv.projectsTitle")}
              </h4>

              <div className="space-y-5">
                {activeProjects.map((proj) => (
                  <div key={proj.id} className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h5 className="font-bold text-slate-900 dark:text-white">
                        {proj.name}
                      </h5>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {t(proj.periodKey)}
                      </span>
                    </div>

                    {proj.roleKey && (
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {t("projects.roleLabel")}:{" "}
                        </span>
                        {t(proj.roleKey)}
                      </p>
                    )}

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {t("projects.techStackLabel")}:{" "}
                      </span>
                      {proj.techStack.join(", ")}
                    </p>

                    <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                      {proj.highlights.map((item) => {
                        const key = getHighlightKey(item)
                        const subItems =
                          typeof item === "string" ? undefined : item.subItems

                        return (
                          <li key={key}>
                            <span>{t(key)}</span>
                            {subItems && subItems.length > 0 && (
                              <ul className="list-[circle] pl-5 mt-1 space-y-0.5">
                                {subItems.map((subKey) => (
                                  <li key={subKey}>{t(subKey)}</li>
                                ))}
                              </ul>
                            )}
                          </li>
                        )
                      })}
                      {proj.repoUrl && (
                        <li>
                          <span className="font-semibold text-slate-900 dark:text-white">
                            Link:{" "}
                          </span>
                          <a
                            href={proj.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-600 hover:underline dark:text-cyan-400 break-all"
                          >
                            {proj.repoUrl}
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
