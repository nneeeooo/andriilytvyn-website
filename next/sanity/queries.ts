import { defineQuery } from "next-sanity";

export const profileQuery = defineQuery(`*[_type == "profile" && _id == "profile"][0]{
  "name": select($locale == "uk" && defined(name_uk) => name_uk, name),
  "bio": select($locale == "uk" && count(bio_uk) > 0 => bio_uk, bio),
  linkedin,
  "resumeUrl": resume.asset->url,
  toolGroups[]{
    _key,
    "title": select($locale == "uk" && defined(title_uk) => title_uk, title),
    tools[]->{ _id, "name": select($locale == "uk" && defined(name_uk) => name_uk, name), "logo": logo.asset->url, width, height, tile }
  }
}`);

export const creosQuery =
  defineQuery(`*[_type == "creo" && category == $category] | order(publishedAt desc){
  _id,
  "title": select($locale == "uk" && defined(title_uk) => title_uk, title),
  publishedAt,
  vimeo,
  "image": image.asset->url,
  "width": image.asset->metadata.dimensions.width,
  "height": image.asset->metadata.dimensions.height
}`);

export const postsQuery = defineQuery(`*[_type == "post"] | order(publishedAt desc){
  _id,
  "title": select($locale == "uk" && defined(title_uk) => title_uk, title),
  "slug": slug.current,
  publishedAt,
  "cover": cover.asset->url
}`);

export const projectsQuery = defineQuery(`*[_type == "project"] | order(publishedAt desc){
  _id,
  "title": select($locale == "uk" && defined(title_uk) => title_uk, title),
  "slug": slug.current,
  publishedAt,
  "description": select($locale == "uk" && count(description_uk) > 0 => description_uk, description),
  "cover": cover.asset->url,
  tools[]->{ _id, "name": select($locale == "uk" && defined(name_uk) => name_uk, name), "logo": logo.asset->url, width, height, tile },
  link
}`);

export const uiStringsQuery = defineQuery(
  `*[_type == "uiStrings" && _id == "uiStrings"][0]{ strings[]{ key, en, uk } }`,
);

/** Newest project cover: the default Open Graph image. */
export const ogImageQuery = defineQuery(
  `*[_type == "project" && defined(cover.asset)] | order(publishedAt desc)[0].cover.asset->url`,
);
