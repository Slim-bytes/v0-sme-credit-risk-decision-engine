"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel, getBilingual } from "@/lib/i18n"
import { scoreSme } from "@/lib/apiClient"
import type { LoanCard as LoanCardType } from "@/lib/types"
import { FileEdit } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function ManualEntryForm() {
  const { language } = useLanguage()
  const [isScoring, setIsScoring] = useState(false)
  const [scoredResult, setScoredResult] = useState<LoanCardType | null>(null)

  const [formData, setFormData] = useState({
    companyName: "",
    sector: "Retail",
    region: "Manama",
    employees: "",
    revenue: "",
    ebitda: "",
    loanAmount: "",
    termMonths: "",
    interestRate: "",
    ltv: "",
    creditBureauScore: "",
    tamkeenGuarantee: false,
  })

  const handleInputChange = (key: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsScoring(true)

    try {
      const result = await scoreSme({
        basicInfo: {
          smeId: "",
          companyName: formData.companyName,
          sector: formData.sector,
          region: formData.region,
          employees: Number(formData.employees),
          revenue: Number(formData.revenue),
          ebitda: Number(formData.ebitda),
          netIncome: 0,
        },
        loanInfo: {
          loanAmount: Number(formData.loanAmount),
          termMonths: Number(formData.termMonths),
          interestRate: Number(formData.interestRate),
          interestRateSpread: 0,
          ltv: Number(formData.ltv),
          dtir1: 0,
          collateralType: "",
          tamkeenGuarantee: formData.tamkeenGuarantee,
          creditBureauScore: Number(formData.creditBureauScore),
        },
      } as any)

      setScoredResult(result)
    } catch (error) {
      console.error("Scoring failed:", error)
    } finally {
      setIsScoring(false)
    }
  }

  const handleClear = () => {
    setFormData({
      companyName: "",
      sector: "Retail",
      region: "Manama",
      employees: "",
      revenue: "",
      ebitda: "",
      loanAmount: "",
      termMonths: "",
      interestRate: "",
      ltv: "",
      creditBureauScore: "",
      tamkeenGuarantee: false,
    })
    setScoredResult(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileEdit className="h-5 w-5" />
          {getLabel("manualEntry", language)}
        </CardTitle>
        <CardDescription>
          {language === "en"
            ? "Enter SME details manually for individual scoring"
            : "إدخال بيانات المنشأة يدوياً للتقييم الفردي"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">Basic Information / المعلومات الأساسية</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{getBilingual("companyName")}</Label>
                <Input
                  value={formData.companyName}
                  onChange={(e) => handleInputChange("companyName", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>{getBilingual("sector")}</Label>
                <Select value={formData.sector} onValueChange={(v) => handleInputChange("sector", v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Retail">Retail / التجزئة</SelectItem>
                    <SelectItem value="Trade">Trade / التجارة</SelectItem>
                    <SelectItem value="Construction">Construction / البناء</SelectItem>
                    <SelectItem value="Manufacturing">Manufacturing / التصنيع</SelectItem>
                    <SelectItem value="Professional_Services">Professional Services / الخدمات المهنية</SelectItem>
                    <SelectItem value="Real_Estate">Real Estate / العقارات</SelectItem>
                    <SelectItem value="Hospitality">Hospitality / الضيافة</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{getBilingual("region")}</Label>
                <Select value={formData.region} onValueChange={(v) => handleInputChange("region", v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Manama">Manama / المنامة</SelectItem>
                    <SelectItem value="Muharraq">Muharraq / المحرق</SelectItem>
                    <SelectItem value="Northern">Northern / الشمالية</SelectItem>
                    <SelectItem value="Southern">Southern / الجنوبية</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Employees / الموظفون</Label>
                <Input
                  type="number"
                  value={formData.employees}
                  onChange={(e) => handleInputChange("employees", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Revenue (BHD) / الإيرادات</Label>
                <Input
                  type="number"
                  value={formData.revenue}
                  onChange={(e) => handleInputChange("revenue", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>EBITDA (BHD)</Label>
                <Input
                  type="number"
                  value={formData.ebitda}
                  onChange={(e) => handleInputChange("ebitda", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-sm">Loan Information / معلومات القرض</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{getBilingual("loanAmount")} (BHD)</Label>
                <Input
                  type="number"
                  value={formData.loanAmount}
                  onChange={(e) => handleInputChange("loanAmount", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>{getBilingual("termMonths")}</Label>
                <Input
                  type="number"
                  value={formData.termMonths}
                  onChange={(e) => handleInputChange("termMonths", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Interest Rate (%) / معدل الفائدة</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={formData.interestRate}
                  onChange={(e) => handleInputChange("interestRate", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>LTV Ratio / نسبة القرض للقيمة</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.ltv}
                  onChange={(e) => handleInputChange("ltv", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>{getBilingual("creditBureauScore")}</Label>
                <Input
                  type="number"
                  value={formData.creditBureauScore}
                  onChange={(e) => handleInputChange("creditBureauScore", e.target.value)}
                  required
                />
              </div>

              <div className="flex items-center space-x-2 pt-8">
                <Checkbox
                  id="tamkeen"
                  checked={formData.tamkeenGuarantee}
                  onCheckedChange={(checked) => handleInputChange("tamkeenGuarantee", checked as boolean)}
                />
                <Label htmlFor="tamkeen" className="cursor-pointer">
                  {getBilingual("tamkeenGuarantee")}
                </Label>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={isScoring} className="flex-1">
              {isScoring ? "Scoring..." : getLabel("scoreSme", language)}
            </Button>
            <Button type="button" variant="outline" onClick={handleClear}>
              {getLabel("clearForm", language)}
            </Button>
          </div>
        </form>

        {scoredResult && (
          <div className="mt-6 p-4 bg-muted rounded-lg space-y-3">
            <div className="font-semibold text-green-600 dark:text-green-400">Scoring Complete!</div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Company:</span>
                <span className="font-medium">{scoredResult.companyName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">PD:</span>
                <span className="font-bold text-lg">{(scoredResult.pd * 100).toFixed(1)}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <Badge className="bg-status-performing text-white">{getLabel("performing", language)}</Badge>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
