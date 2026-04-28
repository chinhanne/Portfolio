'use client'

import { useEffect, useState } from "react"
import { Button } from "antd"
import { ArrowUpOutlined } from "@ant-design/icons"

export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = document.getElementById("page-scroll")

    if (!el) return

    const handleScroll = () => {
      setShow(el.scrollTop > 300)
    }

    el.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => el.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollTop = () => {
    const el = document.getElementById("page-scroll")
    el?.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (!show) return null

  return (
    <Button
      onClick={scrollTop}
      shape="circle"
      icon={<ArrowUpOutlined />}
      className="
        fixed bottom-6 right-6 z-[9999]
        bg-blue-600 text-white
        shadow-lg hover:scale-110
        transition-all
      "
    />
  )
}