export function videoEvento(url: string) {
  try {
    const parsed = new URL(url.trim());
    if (!["https:", "http:"].includes(parsed.protocol) || parsed.username || parsed.password || parsed.port) return null;
    const host = parsed.hostname.toLowerCase();
    const youtube = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(host);
    if (youtube || host === "youtu.be" || host === "www.youtu.be") {
      const id = host.endsWith("youtu.be")
        ? parsed.pathname.slice(1)
        : parsed.pathname === "/watch"
          ? parsed.searchParams.get("v")
          : /^\/embed\/([^/]+)\/?$/.exec(parsed.pathname)?.[1];
      if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
      return { tipo: "youtube" as const, src: `https://www.youtube-nocookie.com/embed/${id}`, enlace: `https://www.youtube.com/watch?v=${id}` };
    }
    return { tipo: "archivo" as const, src: parsed.href, enlace: parsed.href };
  } catch {
    return null;
  }
}
