import { Language } from "./types";

export const labels: Record<string, { en: string; ar: string }> = {
  // App title
  appTitle: { en: "Credit Risk Portal", ar: "بوابة مخاطر الائتمان" },
  
  // Auth
  login: { en: "Login", ar: "تسجيل الدخول" },
  username: { en: "Username", ar: "اسم المستخدم" },
  password: { en: "Password", ar: "كلمة المرور" },
  role: { en: "Role", ar: "الدور" },
  logout: { en: "Logout", ar: "تسجيل الخروج" },
  
  // Navigation
  portfolio: { en: "Portfolio", ar: "المحفظة" },
  uploadNew: { en: "Upload & New SME", ar: "تحميل البيانات وإضافة منشأة" },
  
  // Portfolio
  smePortfolio: { en: "SME Portfolio", ar: "محفظة المنشآت الصغيرة والمتوسطة" },
  totalLoans: { en: "Total Loans", ar: "إجمالي القروض" },
  avgPd: { en: "Avg PD", ar: "متوسط احتمال التعثر" },
  nonPerforming: { en: "Non-Performing", ar: "متعثر" },
  filters: { en: "Filters", ar: "التصفية" },
  resetFilters: { en: "Reset Filters", ar: "إعادة التعيين" },
  searchCompany: { en: "Search by company name", ar: "البحث باسم الشركة" },
  
  // Status
  performing: { en: "Performing", ar: "منتظم" },
  earlyWarning: { en: "Early Warning", ar: "إنذار مبكر" },
  nonPerformingStatus: { en: "Non-Performing", ar: "متعثر" },
  bankrupt: { en: "Bankrupt", ar: "مفلس" },
  
  // Fields
  companyName: { en: "Company Name", ar: "اسم الشركة" },
  sector: { en: "Sector", ar: "قطاع" },
  region: { en: "Region", ar: "منطقة" },
  loanAmount: { en: "Loan Amount", ar: "مبلغ القرض" },
  termMonths: { en: "Term (Months)", ar: "المدة (أشهر)" },
  pd: { en: "PD", ar: "احتمال التعثر" },
  status: { en: "Status", ar: "الحالة" },
  tamkeenGuarantee: { en: "Tamkeen Guarantee", ar: "ضمان تمكين" },
  lastAnalysis: { en: "Last Analysis", ar: "آخر تحليل" },
  
  // SME Detail
  backToPortfolio: { en: "Back to Portfolio", ar: "العودة إلى المحفظة" },
  reanalyze: { en: "Re-analyze", ar: "إعادة التحليل" },
  keyMetrics: { en: "Key Metrics", ar: "المؤشرات الرئيسية" },
  riskDrivers: { en: "Risk Drivers (SHAP)", ar: "عوامل المخاطر (SHAP)" },
  ratiosAndTrends: { en: "Ratios & Trends", ar: "النسب والاتجاهات" },
  analysisHistory: { en: "Analysis History", ar: "سجل التحليلات" },
  viewFullNote: { en: "View Full Note", ar: "عرض المذكرة بالكامل" },
  
  // Metrics
  creditBureauScore: { en: "Credit Bureau Score", ar: "نقاط مكتب الائتمان" },
  leverageRatio: { en: "Leverage Ratio", ar: "نسبة الرفع المالي" },
  currentRatio: { en: "Current Ratio", ar: "النسبة الحالية" },
  ebitdaMargin: { en: "EBITDA Margin", ar: "هامش الأرباح" },
  interestCoverage: { en: "Interest Coverage", ar: "تغطية الفائدة" },
  
  // Upload
  uploadCsv: { en: "Upload SME Portfolio (CSV)", ar: "تحميل محفظة المنشآت (CSV)" },
  manualEntry: { en: "Manual Entry Form", ar: "نموذج الإدخال اليدوي" },
  uploadScore: { en: "Upload & Score", ar: "تحميل وتقييم" },
  scoreSme: { en: "Score SME", ar: "تقييم المنشأة" },
  clearForm: { en: "Clear Form", ar: "مسح النموذج" },
  viewInPortfolio: { en: "View in Portfolio", ar: "عرض في المحفظة" },
  
  // Sectors
  retail: { en: "Retail", ar: "التجزئة" },
  trade: { en: "Trade", ar: "التجارة" },
  construction: { en: "Construction", ar: "البناء" },
  manufacturing: { en: "Manufacturing", ar: "التصنيع" },
  professionalServices: { en: "Professional Services", ar: "الخدمات المهنية" },
  realEstate: { en: "Real Estate", ar: "العقارات" },
  hospitality: { en: "Hospitality", ar: "الضيافة" },
  
  // Regions
  manama: { en: "Manama", ar: "المنامة" },
  muharraq: { en: "Muharraq", ar: "المحرق" },
  northern: { en: "Northern", ar: "الشمالية" },
  southern: { en: "Southern", ar: "الجنوبية" },
};

export function getLabel(key: string, language: Language): string {
  return labels[key]?.[language] || key;
}

export function getBilingual(key: string): string {
  const label = labels[key];
  if (!label) return key;
  return `${label.en} / ${label.ar}`;
}
