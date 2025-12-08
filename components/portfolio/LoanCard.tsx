"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { LoanCard as LoanCardType } from "@/lib/types"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"
import { useRouter } from "next/navigation"
import { CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface LoanCardProps {
  loan: LoanCardType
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

export function LoanCard({ loan }: LoanCardProps) {
  const { language } = useLanguage()
  const router = useRouter()

  const statusInfo = statusConfig[loan.statusLabel]
  const formattedDate = new Date(loan.lastAnalysisTimestamp).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })

  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-md hover:border-primary"
      onClick={() => router.push(`/sme/${loan.smeId}`)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight text-balance">{loan.companyName}</h3>
          {loan.tamkeenGuarantee && (
            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" title="Tamkeen Guarantee" />
          )}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{loan.sector.replace("_", " ")}</span>
          <span>•</span>
          <span>{loan.region}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <div>
            <div className="text-muted-foreground text-xs">{getLabel("loanAmount", language)}</div>
            <div className="font-semibold">BHD {loan.loanAmount.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-xs">{getLabel("termMonths", language)}</div>
            <div className="font-semibold">{loan.termMonths} months</div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-muted-foreground text-xs">{getLabel("pd", language)}</div>
            <div className="font-bold text-lg">{(loan.pd * 100).toFixed(1)}%</div>
          </div>
          <Badge className={cn("font-medium", statusInfo.className)}>{getLabel(statusInfo.label, language)}</Badge>
        </div>

        <div className="text-xs text-muted-foreground pt-2 border-t">
          {getLabel("lastAnalysis", language)}: {formattedDate}
        </div>
      </CardContent>
    </Card>
  )
}
