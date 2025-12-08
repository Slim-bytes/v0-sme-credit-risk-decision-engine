"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { SmeDetail } from "@/lib/types"
import { useLanguage } from "@/contexts/LanguageContext"
import { TrendingUp, DollarSign, Activity } from "lucide-react"

interface SmeChartsPanelProps {
  sme: SmeDetail
}

export function SmeChartsPanel({ sme }: SmeChartsPanelProps) {
  const { language } = useLanguage()
  const history = sme.ratiosAndTrends.yearlyHistory

  const renderMiniChart = (data: number[], label: string, icon: React.ReactNode) => {
    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min || 1

    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            {icon}
            {label}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-24 flex items-end justify-between gap-2">
            {data.map((value, index) => {
              const height = ((value - min) / range) * 100
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-primary rounded-t" style={{ height: `${Math.max(height, 5)}%` }} />
                  <div className="text-xs text-muted-foreground">{history[index].year}</div>
                </div>
              )
            })}
          </div>
          <div className="text-xs text-muted-foreground mt-2">Latest: {data[data.length - 1].toLocaleString()}</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{language === "en" ? "Trend Analysis" : "تحليل الاتجاهات"}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {renderMiniChart(
            history.map((h) => h.revenue),
            language === "en" ? "Revenue (BHD)" : "الإيرادات",
            <DollarSign className="h-4 w-4" />,
          )}
          {renderMiniChart(
            history.map((h) => h.ebitda),
            "EBITDA (BHD)",
            <TrendingUp className="h-4 w-4" />,
          )}
          {renderMiniChart(
            history.map((h) => h.leverageRatio),
            language === "en" ? "Leverage Ratio" : "نسبة الرفع المالي",
            <Activity className="h-4 w-4" />,
          )}
        </div>
      </CardContent>
    </Card>
  )
}
