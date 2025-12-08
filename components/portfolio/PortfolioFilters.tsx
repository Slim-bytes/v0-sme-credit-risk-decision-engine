"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"
import { X } from "lucide-react"

interface PortfolioFiltersProps {
  filters: {
    status: string
    sector: string
    region: string
    search: string
  }
  onFilterChange: (key: string, value: string) => void
  onReset: () => void
}

export function PortfolioFilters({ filters, onFilterChange, onReset }: PortfolioFiltersProps) {
  const { language } = useLanguage()

  return (
    <div className="bg-card border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">{getLabel("filters", language)}</h3>
        <Button variant="ghost" size="sm" onClick={onReset}>
          <X className="h-4 w-4 mr-1" />
          {getLabel("resetFilters", language)}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label>{getLabel("status", language)}</Label>
          <Select value={filters.status} onValueChange={(v) => onFilterChange("status", v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All / الكل</SelectItem>
              <SelectItem value="Performing">{getLabel("performing", language)}</SelectItem>
              <SelectItem value="Early_Warning">{getLabel("earlyWarning", language)}</SelectItem>
              <SelectItem value="Non_Performing">{getLabel("nonPerformingStatus", language)}</SelectItem>
              <SelectItem value="Bankrupt">{getLabel("bankrupt", language)}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>{getLabel("sector", language)}</Label>
          <Select value={filters.sector} onValueChange={(v) => onFilterChange("sector", v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All / الكل</SelectItem>
              <SelectItem value="Retail">{getLabel("retail", language)}</SelectItem>
              <SelectItem value="Trade">{getLabel("trade", language)}</SelectItem>
              <SelectItem value="Construction">{getLabel("construction", language)}</SelectItem>
              <SelectItem value="Manufacturing">{getLabel("manufacturing", language)}</SelectItem>
              <SelectItem value="Professional_Services">{getLabel("professionalServices", language)}</SelectItem>
              <SelectItem value="Real_Estate">{getLabel("realEstate", language)}</SelectItem>
              <SelectItem value="Hospitality">{getLabel("hospitality", language)}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>{getLabel("region", language)}</Label>
          <Select value={filters.region} onValueChange={(v) => onFilterChange("region", v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All / الكل</SelectItem>
              <SelectItem value="Manama">{getLabel("manama", language)}</SelectItem>
              <SelectItem value="Muharraq">{getLabel("muharraq", language)}</SelectItem>
              <SelectItem value="Northern">{getLabel("northern", language)}</SelectItem>
              <SelectItem value="Southern">{getLabel("southern", language)}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>{getLabel("searchCompany", language)}</Label>
          <Input
            placeholder={getLabel("companyName", language)}
            value={filters.search}
            onChange={(e) => onFilterChange("search", e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}
