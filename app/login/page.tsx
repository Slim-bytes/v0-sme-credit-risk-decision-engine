"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@/components/auth/LoginForm"

export default function LoginPage() {
  const router = useRouter()

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("sme_logged_in") === "true"
    if (isLoggedIn) {
      router.replace("/portfolio")
    }
  }, [router])

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <LoginForm />
    </div>
  )
}
