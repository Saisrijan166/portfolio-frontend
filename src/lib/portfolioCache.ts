import { apiClient } from "@/lib/apiClient";
import { PortfolioResponse } from "@/lib/portfolio.types";

let cachedPortfolio: PortfolioResponse | null = null;
let inFlight: Promise<PortfolioResponse> | null = null;

export async function fetchMyPortfolio(): Promise<PortfolioResponse> {
  if (cachedPortfolio) {
    return cachedPortfolio;
  }

  if (!inFlight) {
    inFlight = apiClient
      .get("/api/me/portfolio")
      .then((res) => res.data as PortfolioResponse)
      .then((data) => {
        cachedPortfolio = data;
        return data;
      })
      .finally(() => {
        inFlight = null;
      });
  }

  return inFlight;
}

export function clearMyPortfolioCache() {
  cachedPortfolio = null;
  inFlight = null;
}
