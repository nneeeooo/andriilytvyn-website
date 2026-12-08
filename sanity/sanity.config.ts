import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "nneeeooo",
  projectId: "5zmqw6cj",
  dataset: "production",
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    // Profile is a singleton: no "create new" for it.
    templates: (templates) => [
      ...templates.filter((t) => !["profile", "uiStrings"].includes(t.schemaType)),
      {
        id: "creo-in-category",
        title: "Portfolio creo",
        schemaType: "creo",
        parameters: [{ name: "category", type: "string" }],
        value: ({ category }: { category: string }) => ({ category }),
      },
    ],
  },
  document: {
    actions: (actions, { schemaType }) =>
      ["profile", "uiStrings"].includes(schemaType)
        ? actions.filter((a) => !["duplicate", "delete", "unpublish"].includes(a.action ?? ""))
        : actions,
  },
});
