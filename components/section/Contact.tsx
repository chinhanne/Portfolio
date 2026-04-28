'use client'

import { Typography, App } from "antd"
import { useInView } from "../../hook/animationScroll"
import Image from "next/image"
import { useTranslation } from "react-i18next"

const { Text, Link } = Typography

export default function Contact() {

    const { ref, visible } = useInView()
    const { message } = App.useApp()
    const { t } = useTranslation()

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText("cnhandev1812@gmail.com")
            message.success("Email copied!", 1.5)
        } catch {
            message.error("Copy failed", 1.5)
        }
    }

    return (
        <section
            ref={ref}
            className="h-screen snap-start section-base flex flex-col items-center justify-center px-4"
            id="contact"
        >

            <div
                className={`
                    flex flex-col items-center text-center
                    transition-all duration-700 ease-out
                    ${visible
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-10 scale-95"
                    }
                `}
            >

                {/* TITLE */}
                <h2 className="
                    text-3xl md:text-4xl font-bold mb-8 md:mb-10
                    text-blue-500 dark:text-blue-400
                ">
                    {t("contact.title")}
                </h2>

                {/* CARD */}
                <div className="
                    w-full max-w-4xl
                    px-4 md:px-6 py-5
                    rounded-2xl
                    bg-white/70 dark:bg-gray-600/60
                    backdrop-blur-md
                    border border-gray-200/40 dark:border-white/10
                    shadow-md
                    transition-all duration-500
                    hover:shadow-[0_0_40px_rgba(99,102,241,0.25)]
                    hover:-translate-y-1
                ">

                    {/* GRID CONTACT */}
                    <div className="
                        flex flex-col md:flex-row
                        md:items-center md:justify-between
                        gap-3 md:gap-6
                        text-sm md:text-base
                    ">

                        {/* EMAIL */}
                        <div
                            onClick={copyEmail}
                            className="flex items-center gap-3 cursor-pointer p-3 rounded-lg transition-all duration-300 hover:scale-105 hover:text-blue-500"
                        >
                            <Image src="/icons/email.png" alt="email" width={18} height={18} />
                            <Text className="break-all">
                                cnhandev1812@gmail.com
                            </Text>
                        </div>

                        {/* PHONE */}
                        <div className="flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:scale-105 hover:text-green-500">
                            <Image src="/icons/telephone.png" alt="phone" width={18} height={18} />
                            <Text>0334902490</Text>
                        </div>

                        {/* LOCATION */}
                        <div className="flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:scale-105 hover:text-green-500">
                            <Image src="/icons/location.png" alt="location" width={18} height={18} />
                            <Text>HCM City</Text>
                        </div>

                        {/* GITHUB */}
                        <Link
                            href="https://github.com/chinhanne"
                            target="_blank"
                            className="
                                flex items-center gap-3
                                p-3! rounded-lg
                                transition-all duration-300
                                hover:bg-white/10 hover:scale-105
                                hover:text-black dark:hover:text-white
                            "
                        >
                            <Image src="/icons/github.png" alt="github" width={18} height={18} />
                            <Text>GitHub</Text>
                        </Link>

                        {/* LINKEDIN */}
                        <Link
                            href="https://www.linkedin.com/in/chinhandev/"
                            target="_blank"
                            className="
                                flex items-center gap-3
                                p-3! rounded-lg
                                transition-all duration-300
                                hover:bg-white/10 hover:scale-105
                                hover:text-blue-600
                            "
                        >
                            <Image src="/icons/linkedin.png" alt="linkedin" width={18} height={18} />
                            <Text>LinkedIn</Text>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}