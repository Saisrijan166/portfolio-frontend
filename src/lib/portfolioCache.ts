import { adminPortfolioApi } from "@/lib/api";
import { ProfileDto } from "@/lib/portfolio.types";

let cachedProfile: ProfileDto | null = null;
let inFlight: Promise<ProfileDto> | null = null;

export async function fetchMyPortfolio(): Promise<ProfileDto> {
  if (cachedProfile) {
    return cachedProfile;
  }

  if (!inFlight) {
    inFlight = adminPortfolioApi
      .getProfile()
      .then((data) => {
        cachedProfile = data as ProfileDto;
        return data;
      })
      .finally(() => {
        inFlight = null;
      });
  }

  return inFlight;
}

export function clearMyPortfolioCache() {
  cachedProfile = null;
  inFlight = null;
}
