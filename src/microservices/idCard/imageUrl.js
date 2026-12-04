import SummaryApi from '../../common';

/**
 * Rewrites Google Drive photo URLs to route through the backend image proxy
 * so browser CORS / Cross-Origin-Resource-Policy restrictions do not block rendering.
 */
export function normaliseImageUrl(value) {
  const url = String(value || '').trim();
  if (!url || url.includes('/api/idcard/image-proxy?url=')) return url;
  const match =
    url.match(/drive\.google\.com\/file\/d\/([^/]+)/i) ||
    (/drive\.google\.com/i.test(url) && url.match(/[?&]id=([^&]+)/i)) ||
    url.match(/drive\.usercontent\.google\.com\/download\?id=([^&]+)/i);
  const directUrl = match ? `https://drive.google.com/uc?export=view&id=${match[1]}` : url;
  return match
    ? `${SummaryApi.IdcardImageProxy.url}?url=${encodeURIComponent(directUrl)}`
    : directUrl;
}
