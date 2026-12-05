const baseUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/blog/';

export function assetUrl(relativePath) {
  if (!relativePath) return baseUrl;
  if (
    relativePath.startsWith('http://') ||
    relativePath.startsWith('https://')
  ) {
    return relativePath;
  }
  const base = baseUrl;
  const normalized = relativePath.replace(/^\/+/, '');
  return `${base}${normalized}`.replace(/([^:]\/)\/+/g, '$1');
}
