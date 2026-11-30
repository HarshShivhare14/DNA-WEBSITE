export const publicEnv = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  agencyName: process.env.NEXT_PUBLIC_AGENCY_NAME ?? 'DNA Professional Investigation Agency',
} as const;
