import { createClient } from "next-sanity";

// Public project config (Sanity Free datasets are public); no token.
// useCdn: false: Next caches results anyway, and after a webhook revalidation the API CDN could
// still return pre-publish data that would then stay cached.
export const client = createClient({
  projectId: "5zmqw6cj",
  dataset: "production",
  apiVersion: "2026-11-01",
  useCdn: false,
});
