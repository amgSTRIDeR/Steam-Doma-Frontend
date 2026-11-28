export function toHttps(url: string): string;
export function toHttps(url: string | null | undefined): string | null;
export function toHttps(url: string | null | undefined): string | null {
  if (!url) return null;
  return url.replace(/^http:\/\//i, 'https://');
}
