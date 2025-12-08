"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { SmeDetail } from "@/lib/types"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"

interface SmeRatiosGridProps {
  sme: SmeDetail
}

export function SmeRatiosGrid({ sme }: SmeRatiosGridProps) {
  const { language } = useLanguage()

  const ratios = [
    {
      label: getLabel("leverageRatio", language),
      value: sme.ratiosAndTrends.leverageRatio.toFixed(2),
      description: "Total Debt / Total Equity",
    },
    {
      label: getLabel("currentRatio", language),
      value: sme.ratiosAndTrends.currentRatio.toFixed(2),
      description: "Current Assets / Current Liabilities",
    },
    {
      label: getLabel("ebitdaMargin", language),
      value: `${(sme.ratiosAndTrends.ebitdaMargin * 100).toFixed(1)}%`,
      description: "EBITDA / Revenue",
    },
    {
      label: getLabel("interestCoverage", language),
      value: sme.ratiosAndTrends.interestCoverage.toFixed(2),
      description: "EBITDA / Interest Expense",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{language === "en" ? "Financial Ratios" : "النسب المالية"}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {ratios.map((ratio, index) => (
            <div key={index} className="space-y-1">
              <div className="text-sm text-muted-foreground">{ratio.label}</div>
              <div className="text-3xl font-bold">{ratio.value}</div>
              <div className="text-xs text-muted-foreground">{ratio.description}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
