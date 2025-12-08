"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("sme_logged_in") === "true"
    router.replace(isLoggedIn ? "/portfolio" : "/login")
  }, [router])

  return null
}
