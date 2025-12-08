import { CsvUploadForm } from "@/components/upload/CsvUploadForm"
import { ManualEntryForm } from "@/components/upload/ManualEntryForm"

export default function UploadPage() {
  return (
    <div className="container py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance">Upload & New SME / تحميل البيانات وإضافة منشأة</h1>
        <p className="text-muted-foreground mt-1">Upload portfolio data or enter individual SME information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CsvUploadForm />
        <ManualEntryForm />
      </div>
    </div>
  )
}
