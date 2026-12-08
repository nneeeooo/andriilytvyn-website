import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Singleton: site UI text (menus, buttons, legal pages). The website ships defaults in
 * next/messages/{en,uk}.json; an entry here with the same key overrides the default.
 */
export const uiStrings = defineType({
  name: "uiStrings",
  title: "UI translations",
  type: "document",
  fields: [
    defineField({
      name: "strings",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "uiString",
          fields: [
            defineField({
              name: "key",
              type: "string",
              description: "Message key, e.g. nav.portfolio. Don't change.",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "en", title: "English", type: "text", rows: 2 }),
            defineField({ name: "uk", title: "Українська", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "key", subtitle: "uk" } },
        }),
      ],
    }),
  ],
});
