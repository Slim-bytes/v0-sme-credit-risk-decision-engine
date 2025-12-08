"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/contexts/LanguageContext"
import { getLabel } from "@/lib/i18n"
import { uploadCsv } from "@/lib/apiClient"
import { Upload, FileSpreadsheet } from "lucide-react"
import { useRouter } from "next/navigation"

export function CsvUploadForm() {
  const { language } = useLanguage()
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState<{ count: number } | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      setUploadResult(null)
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setIsUploading(true)
    try {
      const result = await uploadCsv(file)
      setUploadResult({ count: result.length })
    } catch (error) {
      console.error("Upload failed:", error)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileSpreadsheet className="h-5 w-5" />
          {getLabel("uploadCsv", language)}
        </CardTitle>
        <CardDescription>
          {language === "en"
            ? "Upload a CSV file with SME data for batch scoring"
            : "تحميل ملف CSV يحتوي على بيانات المنشآت للتقييم المجمع"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            disabled={isUploading}
            className="cursor-pointer"
          />
          {file && (
            <div className="text-sm text-muted-foreground mt-2">
              Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)
            </div>
          )}
        </div>

        <Button onClick={handleUpload} disabled={!file || isUploading} className="w-full">
          <Upload className="h-4 w-4 mr-2" />
          {isUploading ? "Uploading..." : getLabel("uploadScore", language)}
        </Button>

        {uploadResult && (
          <div className="bg-muted rounded-lg p-4 space-y-2">
            <div className="font-semibold text-green-600 dark:text-green-400">Upload Successful!</div>
            <div className="text-sm">{uploadResult.count} SMEs processed and scored.</div>
            <Button variant="outline" size="sm" onClick={() => router.push("/portfolio")}>
              {getLabel("viewInPortfolio", language)}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
