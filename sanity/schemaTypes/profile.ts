import { defineArrayMember, defineField, defineType } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  fieldsets: [
    {
      name: "uk",
      title: "Українська (Ukrainian)",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "bio",
      type: "array",
      description: "Home page intro, one item per paragraph.",
      of: [defineArrayMember({ type: "text", rows: 3 })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: "name_uk", title: "Name (UK)", type: "string", fieldset: "uk" }),
    defineField({
      name: "bio_uk",
      title: "Bio (UK)",
      type: "array",
      fieldset: "uk",
      description: "One item per paragraph. Empty = English is shown.",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
    defineField({
      name: "resumeLink",
      title: "Resume link",
      type: "url",
      description:
        "External resume URL (e.g. Google Drive). Used instead of the PDF below when set.",
    }),
    defineField({
      name: "resume",
      title: "Resume (PDF)",
      type: "file",
      options: { accept: ".pdf" },
    }),
    defineField({
      name: "toolGroups",
      title: "Tool groups",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "toolGroup",
          fields: [
            defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "title_uk", title: "Title (UK)", type: "string" }),
            defineField({
              name: "tools",
              type: "array",
              of: [defineArrayMember({ type: "reference", to: [{ type: "tool" }] })],
            }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
  ],
});
