import { defineField, defineType } from "sanity";

export const tool = defineType({
  name: "tool",
  title: "Tool",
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
    defineField({ name: "name_uk", title: "Name (UK)", type: "string", fieldset: "uk" }),
    defineField({
      name: "logo",
      type: "image",
      description: "SVG preferred.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "width",
      title: "Logo width (px)",
      type: "number",
      description: "Size in the 1440px design. Tiles are 56px.",
      initialValue: 28,
      validation: (rule) => rule.required().min(8).max(56),
    }),
    defineField({
      name: "height",
      title: "Logo height (px)",
      type: "number",
      description: "Leave empty for a square logo.",
      validation: (rule) => rule.min(8).max(56),
    }),
    defineField({
      name: "tile",
      title: "Show on dark tile",
      type: "boolean",
      description: "Turn off for logos that already include their own tile (e.g. Adobe apps).",
      initialValue: true,
    }),
  ],
  preview: { select: { title: "name", media: "logo" } },
});
