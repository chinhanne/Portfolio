'use client'

import "../../app/globals.css"
import { useInView } from "../../hook/animationScroll"
import { useTranslation } from "react-i18next"

export default function Resume() {

    const { ref, visible } = useInView()
    const { t } = useTranslation()

    return (
        <section
            ref={ref}
            className="
                min-h-screen
                snap-start
                section-base
                flex flex-col items-center justify-center
                px-4 md:px-0
                py-10 md:py-0
            "
        >

            <div
                className={`
                    flex flex-col items-center justify-center w-full
                    transition-all duration-700 ease-out
                    ${visible
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-10 scale-95"
                    }
                `}
            >

                <h2 className="text-3xl md:text-4xl font-bold mb-2 sm:mb-11 text-blue-500 dark:text-blue-400">
                    {t("resume.title")}
                </h2>

                <div className="w-full max-w-6xl h-[75vh] md:h-[75vh]">
                    <iframe
                        src="/images/BackendJava_DoChiNhan.pdf"
                        className="
                            w-full h-full
                            rounded-xl border dark:border-zinc-700 shadow-lg
                        "
                    />
                </div>

            </div>

        </section>
    )
}