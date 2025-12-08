"use client"

import { Card, CardContent } from "@/components/ui/card"
import type { SmeDetail } from "@/lib/types"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"

interface SmeKeyMetricsProps {
  sme: SmeDetail
}

export function SmeKeyMetrics({ sme }: SmeKeyMetricsProps) {
  const { language } = useLanguage()

  const metrics = [
    {
      label: getLabel("pd", language),
      value: `${(sme.riskOutputs.pd * 100).toFixed(1)}%`,
      sublabel: "Probability of Default",
    },
    {
      label: getLabel("loanAmount", language),
      value: `BHD ${sme.loanInfo.loanAmount.toLocaleString()}`,
      sublabel: `${sme.loanInfo.termMonths} months`,
    },
    {
      label: getLabel("creditBureauScore", language),
      value: sme.loanInfo.creditBureauScore.toString(),
      sublabel: "Score",
    },
    {
      label: getLabel("leverageRatio", language),
      value: sme.ratiosAndTrends.leverageRatio.toFixed(2),
      sublabel: "Debt / Equity",
    },
    {
      label: getLabel("currentRatio", language),
      value: sme.ratiosAndTrends.currentRatio.toFixed(2),
      sublabel: "Current Assets / Liabilities",
    },
    {
      label: getLabel("ebitdaMargin", language),
      value: `${(sme.ratiosAndTrends.ebitdaMargin * 100).toFixed(1)}%`,
      sublabel: "EBITDA / Revenue",
    },
  ]

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">{getLabel("keyMetrics", language)}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="text-xs text-muted-foreground mb-1">{metric.label}</div>
              <div className="text-2xl font-bold mb-1">{metric.value}</div>
              <div className="text-xs text-muted-foreground">{metric.sublabel}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
