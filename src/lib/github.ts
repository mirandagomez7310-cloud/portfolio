export async function getRepoMeta(url: string) {
  const match = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)$/.exec(url);
  if (!match) return null;
  try {
    const response = await fetch("https://api.github.com/repos/" + match[1] + "/" + match[2], {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(4000),
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !("private" in data) || data.private !== false) return null;
    const language = "language" in data ? data.language : null;
    const pushedAt = "pushed_at" in data ? data.pushed_at : null;
    return {
      language: typeof language === "string" ? language : null,
      pushedAt: typeof pushedAt === "string" && Number.isFinite(Date.parse(pushedAt))
        ? pushedAt : null,
    };
  } catch {
    // GitHub may be unavailable, so repository metadata is optional.
    return null;
  }
}
