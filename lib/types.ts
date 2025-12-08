export type UserRole = "Analyst" | "Manager";

export interface User {
  id: string;
  username: string;
  role: UserRole;
  displayName: string;
}

export type LoanStatus = "Performing" | "Early_Warning" | "Non_Performing" | "Bankrupt";

export interface LoanCard {
  smeId: string;
  companyName: string;
  sector: string;
  region: string;
  loanAmount: number;
  termMonths: number;
  pd: number;
  statusLabel: LoanStatus;
  tamkeenGuarantee: boolean;
  lastAnalysisTimestamp: string;
  year: number;
}

export interface SmeDetail {
  basicInfo: {
    smeId: string;
    companyName: string;
    sector: string;
    region: string;
    employees: number;
    revenue: number;
    ebitda: number;
    netIncome: number;
  };
  loanInfo: {
    loanAmount: number;
    termMonths: number;
    interestRate: number;
    interestRateSpread: number;
    ltv: number;
    dtir1: number;
    collateralType: string;
    tamkeenGuarantee: boolean;
    creditBureauScore: number;
  };
  riskOutputs: {
    pd: number;
    statusLabel: LoanStatus;
    topFeatures: string;
    lastAnalysisTimestamp: string;
    shapPlotUrl?: string;
  };
  ratiosAndTrends: {
    leverageRatio: number;
    currentRatio: number;
    ebitdaMargin: number;
    interestCoverage: number;
    yearlyHistory: Array<{
      year: number;
      revenue: number;
      ebitda: number;
      leverageRatio: number;
    }>;
  };
  historySnapshots: Array<{
    id: string;
    timestamp: string;
    user: string;
    pd: number;
    statusLabel: LoanStatus;
    topFeatures: string;
    narrativeCreditOfficer?: string;
    narrativeBorrower?: string;
  }>;
}

export type Language = "en" | "ar";
export type Theme = "light" | "dark";
