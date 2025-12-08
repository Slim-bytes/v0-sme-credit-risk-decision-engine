"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { SmeDetail } from "@/lib/types"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"
import { Brain } from "lucide-react"

interface SmeExplainabilityPanelProps {
  sme: SmeDetail
}

export function SmeExplainabilityPanel({ sme }: SmeExplainabilityPanelProps) {
  const { language } = useLanguage()

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">{getLabel("riskDrivers", language)}</h2>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Brain className="h-5 w-5" />
            SHAP Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {sme.riskOutputs.shapPlotUrl ? (
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <img
                src={sme.riskOutputs.shapPlotUrl || "/placeholder.svg"}
                alt="SHAP Plot"
                className="max-w-full max-h-full"
              />
            </div>
          ) : (
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
              <div className="text-center space-y-2">
                <Brain className="h-12 w-12 mx-auto opacity-50" />
                <div className="text-sm">SHAP Waterfall Plot Placeholder</div>
                <div className="text-xs">Feature importance visualization will appear here</div>
              </div>
            </div>
          )}

          <div>
            <h4 className="font-semibold text-sm mb-2">
              {language === "en" ? "Key Risk Drivers" : "عوامل المخاطر الرئيسية"}
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground">{sme.riskOutputs.topFeatures}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
