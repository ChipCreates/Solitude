// Resolve a public/ asset path against the deployment base.
// The web build is served from a GitHub Pages project subpath
// (/Solitude/), while Tauri/dev serve from root; import.meta.env.BASE_URL
// carries whichever base Vite was configured with.
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}
