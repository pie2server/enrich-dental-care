import { createHash } from "node:crypto";

const WINDOW_MS = 60 * 60_000;
const sent = new Map<string, Promise<void>>();

/**
 * Runs `send` once per identical content per hour. A repeat shares the first result, so a double tap or
 * a retry after a timeout does not email the clinic twice. A failed send is forgotten, so it can be retried.
 * Only a hash is kept, never the content.
 */
// shortcut: kept in this process, move to Redis if the site ever runs on more than one instance
export function sendOnce(content: string, send: () => Promise<void>) {
  const key = createHash("sha256").update(content).digest("hex");
  const earlier = sent.get(key);
  if (earlier) return earlier;

  const sending = send();
  sent.set(key, sending);
  sending.then(
    () => setTimeout(() => sent.delete(key), WINDOW_MS).unref(),
    () => sent.delete(key),
  );
  return sending;
}
