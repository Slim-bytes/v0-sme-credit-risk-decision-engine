"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import type { SmeDetail } from "@/lib/types"
import { getSmeDetail, reanalyzeSme } from "@/lib/apiClient"
import { SmeHeader } from "@/components/sme/SmeHeader"
import { SmeKeyMetrics } from "@/components/sme/SmeKeyMetrics"
import { SmeExplainabilityPanel } from "@/components/sme/SmeExplainabilityPanel"
import { SmeRatiosGrid } from "@/components/sme/SmeRatiosGrid"
import { SmeChartsPanel } from "@/components/sme/SmeChartsPanel"
import { SmeHistoryTimeline } from "@/components/sme/SmeHistoryTimeline"

export default function SmeDetailPage() {
  const params = useParams()
  const smeId = params.smeId as string

  const [sme, setSme] = useState<SmeDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isReanalyzing, setIsReanalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadSmeDetail()
  }, [smeId])

  const loadSmeDetail = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await getSmeDetail(smeId)
      setSme(data)
    } catch (err) {
      setError("Failed to load SME details")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleReanalyze = async () => {
    if (!sme) return

    setIsReanalyzing(true)
    try {
      const updated = await reanalyzeSme(smeId)
      setSme(updated)
    } catch (err) {
      console.error("Reanalysis failed:", err)
    } finally {
      setIsReanalyzing(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-muted-foreground">Loading SME details...</div>
      </div>
    )
  }

  if (error || !sme) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-destructive">{error || "SME not found"}</div>
      </div>
    )
  }

  return (
    <div className="container py-6 space-y-6">
      <SmeHeader sme={sme} onReanalyze={handleReanalyze} isReanalyzing={isReanalyzing} />
      <SmeKeyMetrics sme={sme} />
      <SmeExplainabilityPanel sme={sme} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SmeRatiosGrid sme={sme} />
        <SmeChartsPanel sme={sme} />
      </div>

      <SmeHistoryTimeline sme={sme} />
    </div>
  )
}
