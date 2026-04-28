'use client'

import { Tag } from "antd"
import { skillsFeData, skillsBeData } from "../../data/dataSkillsPage"
import { useInView } from "../../hook/animationScroll"
import { useApp } from "@/context/AppContext"
import { useTranslation } from "react-i18next"

export default function Skill() {

  const { mode } = useApp()
  const { t } = useTranslation()
  const { ref, visible } = useInView()

  const data = mode === "FE" ? skillsFeData : skillsBeData

  return (
    <section
      ref={ref}
      id="skills"
      className="min-h-screen snap-start section-base flex flex-col justify-center py-18 sm:px-16"
    >

      <div
        className={`
          transition-all duration-700 ease-out
          ${visible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-10 scale-95"
          }
        `}
      >

        <h2 className="text-3xl md:text-4xl font-bold mb-10 md:mb-12 text-center text-blue-500 dark:text-blue-400">
          {t("skills.title")}
        </h2>

        <div className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-4 md:gap-6
          px-4 md:px-0
          items-stretch
        ">

          {data.map((group) => (
            <div
              key={group.title}
              className="
                h-full
                rounded-2xl p-4 md:p-6
                bg-white/70 dark:bg-white/5
                backdrop-blur
                border border-gray-200/40 dark:border-white/10
                shadow-sm
                transition-all duration-300
                hover:-translate-y-2
                hover:shadow-[0_0_40px_rgba(99,102,241,0.25)]
              "
            >

              <h3 className="text-base md:text-lg font-semibold mb-2 md:mb-4 dark:text-zinc-100">
                {t(group.title)}
              </h3>

              <div className="flex flex-wrap gap-2 w-full">

                {group.items.map((item) => (
                  <Tag
                    key={item}
                    color={group.color}
                    className="
                      px-2 md:px-3 py-1 rounded-full text-xs md:text-sm
                      transition-all duration-200
                      hover:scale-105 md:hover:scale-110
                      hover:-translate-y-1
                      hover:shadow-md
                    "
                  >
                    {t(item)}
                  </Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}