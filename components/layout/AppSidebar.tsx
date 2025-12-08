"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"
import { LayoutDashboard, Upload, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AppSidebarProps {
  isCollapsed: boolean
  onToggleCollapse: () => void
}

export function AppSidebar({ isCollapsed, onToggleCollapse }: AppSidebarProps) {
  const pathname = usePathname()
  const { language } = useLanguage()

  const navItems = [
    {
      href: "/portfolio",
      label: getLabel("portfolio", language),
      icon: LayoutDashboard,
    },
    {
      href: "/upload",
      label: getLabel("uploadNew", language),
      icon: Upload,
    },
  ]

  const ChevronIcon =
    language === "ar" ? (isCollapsed ? ChevronLeft : ChevronRight) : isCollapsed ? ChevronRight : ChevronLeft

  return (
    <aside className={cn("relative border-e bg-card transition-all duration-300", isCollapsed ? "w-16" : "w-64")}>
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleCollapse}
        className="absolute top-4 -end-3 z-10 h-6 w-6 rounded-full border bg-background shadow-md"
      >
        <ChevronIcon className="h-4 w-4" />
      </Button>

      <nav className="flex flex-col gap-2 p-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center rounded-lg text-sm font-medium transition-colors",
                isCollapsed ? "justify-center px-2 py-3" : "gap-3 px-3 py-2",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
