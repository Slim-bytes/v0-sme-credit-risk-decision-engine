"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { SmeDetail } from "@/lib/types"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"
import { Clock, FileText } from "lucide-react"
import { cn } from "@/lib/utils"

interface SmeHistoryTimelineProps {
  sme: SmeDetail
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

export function SmeHistoryTimeline({ sme }: SmeHistoryTimelineProps) {
  const { language } = useLanguage()

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">{getLabel("analysisHistory", language)}</h2>
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="h-5 w-5" />
            {language === "en" ? "Previous Analyses" : "التحليلات السابقة"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sme.historySnapshots.map((snapshot) => {
              const statusInfo = statusConfig[snapshot.statusLabel]
              const formattedDate = new Date(snapshot.timestamp).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })

              return (
                <div key={snapshot.id} className="flex gap-4 pb-4 border-b last:border-b-0">
                  <div className="flex-shrink-0 w-24">
                    <div className="text-xs text-muted-foreground">{formattedDate}</div>
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge className={cn("text-xs", statusInfo.className)}>
                        {getLabel(statusInfo.label, language)}
                      </Badge>
                      <span className="text-sm font-semibold">PD: {(snapshot.pd * 100).toFixed(1)}%</span>
                      <span className="text-xs text-muted-foreground">by {snapshot.user}</span>
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {snapshot.topFeatures.length > 120
                        ? `${snapshot.topFeatures.substring(0, 120)}...`
                        : snapshot.topFeatures}
                    </p>

                    {(snapshot.narrativeCreditOfficer || snapshot.narrativeBorrower) && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <FileText className="h-3 w-3 mr-1" />
                            {getLabel("viewFullNote", language)}
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-auto">
                          <DialogHeader>
                            <DialogTitle>
                              {language === "en" ? "Full Analysis Note" : "ملاحظة التحليل الكاملة"}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 text-sm">
                            <div>
                              <div className="font-semibold mb-1">
                                {language === "en" ? "Analysis Date" : "تاريخ التحليل"}
                              </div>
                              <div className="text-muted-foreground">{formattedDate}</div>
                            </div>

                            <div>
                              <div className="font-semibold mb-1">
                                {language === "en" ? "Risk Assessment" : "تقييم المخاطر"}
                              </div>
                              <div className="flex items-center gap-3">
                                <Badge className={cn("text-xs", statusInfo.className)}>
                                  {getLabel(statusInfo.label, language)}
                                </Badge>
                                <span>PD: {(snapshot.pd * 100).toFixed(1)}%</span>
                              </div>
                            </div>

                            <div>
                              <div className="font-semibold mb-1">
                                {language === "en" ? "Key Risk Drivers" : "عوامل المخاطر"}
                              </div>
                              <div className="text-muted-foreground">{snapshot.topFeatures}</div>
                            </div>

                            {snapshot.narrativeCreditOfficer && (
                              <div>
                                <div className="font-semibold mb-1">
                                  {language === "en" ? "Credit Officer Notes" : "ملاحظات مسؤول الائتمان"}
                                </div>
                                <div className="text-muted-foreground leading-relaxed">
                                  {snapshot.narrativeCreditOfficer}
                                </div>
                              </div>
                            )}

                            {snapshot.narrativeBorrower && (
                              <div>
                                <div className="font-semibold mb-1">
                                  {language === "en" ? "Borrower Statement" : "بيان المقترض"}
                                </div>
                                <div className="text-muted-foreground leading-relaxed">
                                  {snapshot.narrativeBorrower}
                                </div>
                              </div>
                            )}
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
