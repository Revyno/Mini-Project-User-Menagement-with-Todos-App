export function extractQueryString(url) {
  try {
    const parsedURL = new URL(url, window.location.origin);
    const params = new URLSearchParams(parsedURL.search);
    return params;
  } catch {
    console.error('Invalid URL:', url);
    return new URLSearchParams();
  }
}
