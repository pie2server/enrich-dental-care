const configured = process.env.NEXT_PUBLIC_SITE_URL;

export const siteUrl = (configured || "http://localhost:3000").replace(/\/$/, "");

/** Search engines stay blocked until the real domain is set, so test copies never get indexed. */
export const isIndexable = Boolean(configured?.startsWith("https://"));
