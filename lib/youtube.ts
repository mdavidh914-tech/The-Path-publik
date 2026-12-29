/** Id video dari tautan YouTube https; undefined kalau tautannya bukan YouTube atau id-nya tidak sah. */
export function idYoutube(url: unknown): string | undefined {
  if (typeof url !== "string" || !URL.canParse(url)) return undefined;
  const u = new URL(url);
  if (u.protocol !== "https:") return undefined;
  const id = u.hostname === "youtu.be" ? u.pathname.slice(1)
    : ["www.youtube.com", "youtube.com", "m.youtube.com"].includes(u.hostname) && u.pathname === "/watch" ? u.searchParams.get("v")
    : null;
  return id && /^[\w-]{11}$/.test(id) ? id : undefined;
}
