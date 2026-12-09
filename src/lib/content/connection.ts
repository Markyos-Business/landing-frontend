/** One server-side API origin for content, CMS redirects and page-view writes. */
export function contentApiUrl(): string {
  const explicit = process.env.CONTENT_API_URL?.trim();
  // Only Vercel's production deployment may fall back to the production API.
  // Anything else left unset (CI, a local `next start`, previews) reads
  // staging, so it can never write page views or messages into production
  // by accident (landing review INT-5).
  const fallback = process.env.VERCEL_ENV === "production"
    ? "https://api.markyos.com/api/v1"
    : process.env.NODE_ENV === "development"
      ? "http://localhost:8010/api/v1"
      : "https://api-staging.markyos.com/api/v1";
  return (explicit || fallback).replace(/\/+$/, "");
}
