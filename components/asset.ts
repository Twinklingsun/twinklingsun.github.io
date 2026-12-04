const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefixes a /public path with the deploy base path (needed on GitHub Pages). */
export function asset(path: string) {
  return `${basePath}${path}`;
}
