'use client'

import { Button, Tag, Image } from "antd"
import { DownOutlined } from "@ant-design/icons"
import "../../app/globals.css"
import { useInView } from "../../hook/animationScroll"
import { tagsHeroFe, tagsHeroBe } from "../../data/tagsHero"
import { useApp } from "@/context/AppContext"
import { useTranslation } from "react-i18next"

export default function Hero() {

  const { mode } = useApp()
  const { t } = useTranslation()

  const mod = mode === "FE"

  const title = mod
    ? t("hero.fe.item_two")
    : t("hero.be.item_two")

  const des = mod
    ? t("hero.fe.title")
    : t("hero.be.title")

  const itemOne = t("hero.fe.item_one")
  const itemThree = mod
    ? t("hero.fe.item_three")
    : t("hero.be.item_three")

  const dataTags = mod ? tagsHeroFe : tagsHeroBe

  const { ref, visible } = useInView()

  const scrollNext = () => {
    document.getElementById("skills")?.scrollIntoView({
      behavior: "smooth"
    })
  }

  const scrollProject = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth"
    })
  }

  return (
    <section
      ref={ref}
      className="h-screen snap-start section-base flex flex-col justify-center items-center text-center px-6 relative overflow-hidden"
    >

      <div className="absolute w-125 h-50 bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 opacity-20 blur-3xl rounded-full" />

      <div className={`
        flex flex-col items-center transition-all duration-700 ease-out
        ${visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"}
      `}>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          Nhan Chi
        </h1>

        <p className="text-2xl text-gray-500 dark:text-zinc-300 mt-4">
          {title}
        </p>

        <p className="text-lg text-gray-400 dark:text-zinc-400 mt-3 leading-relaxed">
          {des}
        </p>

        <div className="flex gap-2 mt-4 flex-wrap justify-center text-sm">

          <span className="flex items-center gap-1 cursor-pointer">
            <Image
              src="/icons/graduation-hat.png"
              alt="dev icon"
              width={16}
              height={16}
              preview={false}
            />
            {itemOne}
          </span>

          <span className="flex items-center gap-1 cursor-pointer">
            <Image
              src="/icons/frontend.png"
              alt="dev icon"
              width={16}
              height={16}
              preview={false}
            />
            {title}
          </span>

          {mod ? (
            <span className="flex items-center gap-1 cursor-pointer">
              <Image
                src="/icons/ui-ux.png"
                alt="dev icon"
                width={16}
                height={16}
                preview={false}
              />
              {itemThree}
            </span>
          ) : (
            <span className="flex items-center gap-1 cursor-pointer">
              <Image
                src="/icons/api.png"
                alt="dev icon"
                width={16}
                height={16}
                preview={false}
              />
              {itemThree}
            </span>
          )}

        </div>

        {/* TAGS */}
        <div className="flex gap-2 mt-6 flex-wrap justify-center">
          {dataTags.map((tag) => (
            <Tag
              key={tag.label}
              color={tag.color}
              className="px-3 py-1 text-lg rounded-full transition-all duration-200 hover:scale-110 hover:-translate-y-1 hover:shadow-md active:scale-95 cursor-pointer"
            >
              {tag.label}
            </Tag>
          ))}
        </div>

        {/* BUTTON */}
        <div className="flex gap-4 mt-8">

          <Button
            size="large"
            onClick={scrollProject}
            className="transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(168,85,247,0.5)] active:scale-95"
          >
            {mod ? t("hero.fe.buttonView") : t("hero.be.buttonView")}
          </Button>

        </div>

      </div>

      {/* SCROLL */}
      <div
        onClick={scrollNext}
        className="absolute bottom-10 flex flex-col items-center text-gray-400 dark:text-zinc-500 cursor-pointer hover:text-gray-600 dark:hover:text-zinc-300 transition"
      >
        <span className="text-sm mb-1">
          {mod ? t("hero.fe.scrollTitle") : t("hero.be.scrollTitle")}
        </span>
        <DownOutlined className="animate-bounce text-xl" />
      </div>

    </section>
  )
}