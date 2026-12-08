import { defineField, defineType } from "sanity";

export const creoCategories = [
  { title: "AI video", value: "ai-video" },
  { title: "Static creo", value: "static-creo" },
  { title: "AI images", value: "ai-images" },
  { title: "Posters", value: "posters" },
  { title: "Stickers", value: "stickers" },
];

export const creo = defineType({
  name: "creo",
  title: "Portfolio creo",
  type: "document",
  fieldsets: [
    {
      name: "uk",
      title: "Українська (Ukrainian)",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({ name: "title", type: "string", description: "Internal name and alt text." }),
    defineField({
      name: "title_uk",
      title: "Title (UK)",
      type: "string",
      fieldset: "uk",
      description: "Alt text for Ukrainian pages. Empty = English is shown.",
    }),
    defineField({
      name: "category",
      type: "string",
      options: { list: creoCategories, layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      type: "image",
      description: "Any ratio: 16:9, 4:3, 1:1, 3:4, 9:16.",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "vimeo",
      title: "Vimeo URL",
      type: "url",
      description:
        "AI video only. Link like https://vimeo.com/1250723159/a210251a4d (or the player URL). Image sets the ratio.",
      hidden: ({ document }) => document?.category !== "ai-video",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    defineField({ name: "publishedAt", type: "datetime", validation: (rule) => rule.required() }),
  ],
  orderings: [
    { title: "Newest", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
});
