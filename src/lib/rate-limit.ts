const WINDOW_MS = 10 * 60_000;
const PER_CLIENT = 5;
const OVERALL = 60;

const hits = new Map<string, number[]>();

// shortcut: counts live in this process, move them to Redis if the site ever runs on more than one instance
export function allowRequest(client: string, now = Date.now()) {
  let total = 0;
  for (const [key, times] of hits) {
    const recent = times.filter((t) => now - t < WINDOW_MS);
    if (recent.length) hits.set(key, recent);
    else hits.delete(key);
    total += recent.length;
  }
  const mine = hits.get(client) ?? [];
  if (mine.length >= PER_CLIENT || total >= OVERALL) return false;
  hits.set(client, [...mine, now]);
  return true;
}
