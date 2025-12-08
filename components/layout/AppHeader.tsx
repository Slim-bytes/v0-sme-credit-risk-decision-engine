"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/LanguageContext"
import { useTheme } from "@/contexts/ThemeContext"
import { getLabel } from "@/lib/i18n"
import { LogOut, Moon, Sun, Languages } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export function AppHeader() {
  const { language, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const router = useRouter()
  const [username, setUsername] = useState("")

  useEffect(() => {
    const storedUsername = localStorage.getItem("sme_username")
    if (storedUsername) {
      setUsername(storedUsername)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("sme_logged_in")
    localStorage.removeItem("sme_username")
    router.push("/login")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-primary">{getLabel("appTitle", language)}</h1>
        </div>

        <div className="flex items-center gap-4">
          {username && (
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <span className="font-medium">{username}</span>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleLanguage}
            title={language === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Languages className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>

          <Button variant="ghost" size="icon" onClick={handleLogout} title={getLabel("logout", language)}>
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
