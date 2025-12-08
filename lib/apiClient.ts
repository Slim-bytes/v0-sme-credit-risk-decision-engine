import type { LoanCard, SmeDetail, User } from "./types"
import { mockPortfolio, mockSmeDetails } from "./dummyData"

// Simulated API client with mock responses
// TODO: Replace with actual API endpoints when backend is ready

const API_DELAY = 800 // Simulate network latency

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function login(username: string, password: string, role: string): Promise<{ token: string; user: User }> {
  await delay(API_DELAY)

  if (username && password) {
    return {
      token: "mock-jwt-token",
      user: {
        id: "user-001",
        username,
        role: role as "Analyst" | "Manager",
        displayName: username.charAt(0).toUpperCase() + username.slice(1),
      },
    }
  }

  throw new Error("Invalid credentials")
}

export async function getPortfolio(filters?: {
  status?: string
  sector?: string
  region?: string
  search?: string
}): Promise<LoanCard[]> {
  await delay(API_DELAY)

  let filtered = [...mockPortfolio]

  if (filters?.status && filters.status !== "all") {
    filtered = filtered.filter((loan) => loan.statusLabel === filters.status)
  }

  if (filters?.sector && filters.sector !== "all") {
    filtered = filtered.filter((loan) => loan.sector === filters.sector)
  }

  if (filters?.region && filters.region !== "all") {
    filtered = filtered.filter((loan) => loan.region === filters.region)
  }

  if (filters?.search) {
    const searchLower = filters.search.toLowerCase()
    filtered = filtered.filter((loan) => loan.companyName.toLowerCase().includes(searchLower))
  }

  return filtered
}

export async function getSmeDetail(smeId: string): Promise<SmeDetail> {
  await delay(API_DELAY)

  const detail = mockSmeDetails[smeId]
  if (!detail) {
    throw new Error("SME not found")
  }

  return detail
}

export async function reanalyzeSme(smeId: string): Promise<SmeDetail> {
  await delay(API_DELAY * 2)

  // Mock reanalysis - just return existing data with updated timestamp
  const detail = mockSmeDetails[smeId]
  if (!detail) {
    throw new Error("SME not found")
  }

  return {
    ...detail,
    riskOutputs: {
      ...detail.riskOutputs,
      lastAnalysisTimestamp: new Date().toISOString(),
    },
  }
}

export async function uploadCsv(file: File): Promise<LoanCard[]> {
  await delay(API_DELAY * 2)

  // Mock CSV upload - return mock portfolio
  console.log("[v0] Mock CSV upload:", file.name)
  return mockPortfolio.slice(0, 3)
}

export async function scoreSme(data: Partial<SmeDetail>): Promise<LoanCard> {
  await delay(API_DELAY * 1.5)

  // Mock scoring - return a mock loan card
  return {
    smeId: "SME-NEW",
    companyName: data.basicInfo?.companyName || "New SME",
    sector: data.basicInfo?.sector || "Unknown",
    region: data.basicInfo?.region || "Unknown",
    loanAmount: data.loanInfo?.loanAmount || 0,
    termMonths: data.loanInfo?.termMonths || 0,
    pd: Math.random() * 0.3,
    statusLabel: "Performing",
    tamkeenGuarantee: data.loanInfo?.tamkeenGuarantee || false,
    lastAnalysisTimestamp: new Date().toISOString(),
    year: new Date().getFullYear(),
  }
}
