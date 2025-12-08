"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { SmeDetail } from "@/lib/types"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"
import { ArrowLeft, RefreshCw, CheckCircle2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

interface SmeHeaderProps {
  sme: SmeDetail
  onReanalyze: () => void
  isReanalyzing: boolean
}

const statusConfig = {
  Performing: {
    label: "performing",
    className: "bg-status-performing text-white",
  },
  Early_Warning: {
    label: "earlyWarning",
    className: "bg-status-early-warning text-white",
  },
  Non_Performing: {
    label: "nonPerformingStatus",
    className: "bg-status-non-performing text-white",
  },
  Bankrupt: {
    label: "bankrupt",
    className: "bg-status-bankrupt text-white",
  },
}

export function SmeHeader({ sme, onReanalyze, isReanalyzing }: SmeHeaderProps) {
  const { language } = useLanguage()
  const router = useRouter()

  const statusInfo = statusConfig[sme.riskOutputs.statusLabel]
  const formattedDate = new Date(sme.riskOutputs.lastAnalysisTimestamp).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <div className="bg-card border rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="space-y-3 flex-1">
          <div className="flex items-start gap-3">
            <h1 className="text-3xl font-bold text-balance">{sme.basicInfo.companyName}</h1>
            {sme.loanInfo.tamkeenGuarantee && (
              <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" title="Tamkeen Guarantee" />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span>
              {getLabel("sector", language)}: {sme.basicInfo.sector.replace("_", " ")}
            </span>
            <span>•</span>
            <span>
              {getLabel("region", language)}: {sme.basicInfo.region}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div>
              <div className="text-xs text-muted-foreground">{getLabel("pd", language)}</div>
              <div className="text-2xl font-bold">{(sme.riskOutputs.pd * 100).toFixed(1)}%</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">{getLabel("status", language)}</div>
              <Badge className={cn("mt-1", statusInfo.className)}>{getLabel(statusInfo.label, language)}</Badge>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">{getLabel("loanAmount", language)}</div>
              <div className="text-xl font-semibold">BHD {sme.loanInfo.loanAmount.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">{getLabel("termMonths", language)}</div>
              <div className="text-xl font-semibold">{sme.loanInfo.termMonths} months</div>
            </div>
          </div>

          <div className="text-xs text-muted-foreground pt-2 border-t">
            {getLabel("lastAnalysis", language)}: {formattedDate}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
          <Button onClick={() => router.push("/portfolio")} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {getLabel("backToPortfolio", language)}
          </Button>
          <Button onClick={onReanalyze} disabled={isReanalyzing}>
            <RefreshCw className={cn("h-4 w-4 mr-2", isReanalyzing && "animate-spin")} />
            {isReanalyzing ? "Analyzing..." : getLabel("reanalyze", language)}
          </Button>
        </div>
      </div>
    </div>
  )
}
