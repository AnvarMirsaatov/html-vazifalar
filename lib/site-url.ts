// Plain anchors and public assets need the same prefix as Next's scripts.
export function siteUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return base + path + (base && path.startsWith("/dars/") ? "/" : "");
}
