/**
 * Resolves a public asset path against Vite's configured BASE_URL
 * so assets load cleanly both at `/` locally and under `/<repo>/` on GitHub Pages.
 */
export function assetUrl(path) {
  const clean = String(path || '').replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
