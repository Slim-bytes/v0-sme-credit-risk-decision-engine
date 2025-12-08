"use client"

import { useState, useEffect } from "react"
import { LoanCard } from "@/components/portfolio/LoanCard"
import { PortfolioFilters } from "@/components/portfolio/PortfolioFilters"
import type { LoanCard as LoanCardType } from "@/lib/types"
import { getPortfolio } from "@/lib/apiClient"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"
import { Card, CardContent } from "@/components/ui/card"

export default function PortfolioPage() {
  const { language } = useLanguage()
  const [loans, setLoans] = useState<LoanCardType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filters, setFilters] = useState({
    status: "all",
    sector: "all",
    region: "all",
    search: "",
  })

  useEffect(() => {
    loadPortfolio()
  }, [filters])

  const loadPortfolio = async () => {
    setIsLoading(true)
    try {
      const data = await getPortfolio(filters)
      setLoans(data)
    } catch (error) {
      console.error("Failed to load portfolio:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleResetFilters = () => {
    setFilters({
      status: "all",
      sector: "all",
      region: "all",
      search: "",
    })
  }

  const totalLoans = loans.length
  const avgPd = loans.length > 0 ? (loans.reduce((sum, loan) => sum + loan.pd, 0) / loans.length) * 100 : 0
  const nonPerformingCount = loans.filter((loan) => loan.statusLabel === "Non_Performing").length
  const nonPerformingPct = totalLoans > 0 ? (nonPerformingCount / totalLoans) * 100 : 0

  return (
    <div className="container py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance">{getLabel("smePortfolio", language)}</h1>
        <p className="text-muted-foreground mt-1">
          {language === "en" ? "Monitor and analyze your SME loan portfolio" : "مراقبة وتحليل محفظة قروض المنشآت"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">{getLabel("totalLoans", language)}</div>
            <div className="text-3xl font-bold mt-1">{totalLoans}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">{getLabel("avgPd", language)}</div>
            <div className="text-3xl font-bold mt-1">{avgPd.toFixed(1)}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">{getLabel("nonPerforming", language)}</div>
            <div className="text-3xl font-bold mt-1">
              {nonPerformingCount} ({nonPerformingPct.toFixed(0)}%)
            </div>
          </CardContent>
        </Card>
      </div>

      <PortfolioFilters filters={filters} onFilterChange={handleFilterChange} onReset={handleResetFilters} />

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading portfolio...</div>
      ) : loans.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">No loans found matching your filters.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {loans.map((loan) => (
            <LoanCard key={loan.smeId} loan={loan} />
          ))}
        </div>
      )}
    </div>
  )
}
