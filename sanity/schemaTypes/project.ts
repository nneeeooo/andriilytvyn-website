import { defineArrayMember, defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fieldsets: [
    {
      name: "uk",
      title: "Українська (Ukrainian)",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "publishedAt", type: "datetime", validation: (rule) => rule.required() }),
    defineField({
      name: "description",
      type: "array",
      description: "One item per paragraph.",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    defineField({ name: "title_uk", title: "Title (UK)", type: "string", fieldset: "uk" }),
    defineField({
      name: "description_uk",
      title: "Description (UK)",
      type: "array",
      fieldset: "uk",
      description: "One item per paragraph. Empty = English is shown.",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    defineField({
      name: "cover",
      type: "image",
      description: "4:3.",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tools",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "tool" }] })],
    }),
    defineField({
      name: "link",
      type: "object",
      fields: [
        defineField({
          name: "label",
          type: "string",
          options: { list: ["Website", "GitHub"], layout: "radio" },
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "url", type: "url", validation: (rule) => rule.required() }),
      ],
    }),
  ],
  orderings: [
    { title: "Newest", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: { select: { title: "title", media: "cover" } },
});
