import type { ClientReturn, QueryParams } from "next-sanity";
import { cacheLife, cacheTag } from "next/cache";
import { client } from "./client";

/** Cached Sanity query. Everything shares the "sanity" tag; /api/revalidate refreshes it on publish. */
export async function sanityFetch<const Q extends string>(
  query: Q,
  params: QueryParams = {},
): Promise<ClientReturn<Q>> {
  "use cache";
  cacheTag("sanity");
  // Dev: refetch often so Studio edits show up; prod: keep until the publish webhook revalidates.
  if (process.env.NODE_ENV === "development") cacheLife("seconds");
  else cacheLife("max");
  return client.fetch(query, params);
}
