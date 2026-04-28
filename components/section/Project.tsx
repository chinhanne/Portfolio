'use client'

import { Card, Button } from "antd"
import { useState } from "react"
import { projects } from "../../data/dataProjectPage"
import { useInView } from "../../hook/animationScroll"
import { useTranslation } from "react-i18next"

export default function Project() {

  const [openId, setOpenId] = useState<string | null>(null)
  const { ref, visible } = useInView()
  const { t } = useTranslation()

  return (
    <section ref={ref} className="h-screen snap-start section-base flex flex-col justify-center py-16 sm:px-16" id="projects">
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
          {t("projects.title")}
        </h2>

        <div className="grid md:grid-cols-2 gap-6 px-4">

          {projects.map((project) => {
            const isOpen = openId === project.name

            return (
              <Card
                key={project.name}
                title={project.name}
                className="hover:shadow-xl transition-all duration-300"
              >

                <p className="mb-3 text-gray-600 dark:text-zinc-300">
                  {project.description}
                </p>

                <div
                  className={`
                    text-sm text-gray-500 dark:text-zinc-400 mb-4 space-y-1
                    transition-all duration-300 overflow-hidden
                    ${isOpen
                      ? "max-h-40 opacity-100"
                      : "max-h-0 opacity-0"
                    }
                  `}
                >
                  <p>Detail 1</p>
                  <p>Detail 2</p>
                  <p>Detail 3</p>
                </div>

                <Button
                  size="small"
                  onClick={() => setOpenId(isOpen ? null : project.name)}
                  className="
                        bg-blue-600
                        text-white
                        border-0
                        transition-all duration-300
                        hover:bg-blue-700
                        hover:scale-105
                        hover:-translate-y-0.5
                        hover:shadow-lg
                        active:scale-95
                        rounded-lg
                        font-medium
                    "
                >
                  {isOpen ? t("projects.hideDetail") : t("projects.viewDetail")}
                </Button>

              </Card>
            )
          })}

        </div>

      </div>

    </section>
  )
}