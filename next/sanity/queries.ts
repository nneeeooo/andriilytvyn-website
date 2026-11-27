import { defineQuery } from "next-sanity";

export const profileQuery = defineQuery(`*[_type == "profile" && _id == "profile"][0]{
  name,
  bio,
  linkedin,
  "resumeUrl": resume.asset->url,
  toolGroups[]{
    _key,
    title,
    tools[]->{ _id, name, "logo": logo.asset->url, width, height, tile }
  }
}`);

export const creosQuery =
  defineQuery(`*[_type == "creo" && category == $category] | order(publishedAt desc){
  _id,
  title,
  publishedAt,
  "image": image.asset->url
}`);

export const postsQuery = defineQuery(`*[_type == "post"] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  "cover": cover.asset->url
}`);

export const projectsQuery = defineQuery(`*[_type == "project"] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  description,
  "cover": cover.asset->url,
  tools[]->{ _id, name, "logo": logo.asset->url, width, height, tile },
  link
}`);
