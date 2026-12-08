import type { StructureResolver } from "sanity/structure";
import { creoCategories } from "./schemaTypes/creo";

/** Profile is a singleton (fixed document id "profile"); everything else is a normal list. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Profile")
        .id("profile")
        .child(S.document().schemaType("profile").documentId("profile")),
      S.listItem()
        .title("UI translations")
        .id("uiStrings")
        .child(S.document().schemaType("uiStrings").documentId("uiStrings")),
      S.divider(),
      S.listItem()
        .title("Portfolio creos")
        .id("creos")
        .child(
          S.list()
            .title("Portfolio creos")
            .items(
              creoCategories.map(({ title, value }) =>
                S.listItem()
                  .title(title)
                  .id(value)
                  .child(
                    S.documentList()
                      .title(title)
                      .apiVersion("2025-08-15")
                      .filter('_type == "creo" && category == $category')
                      .params({ category: value })
                      .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
                      .initialValueTemplates([
                        S.initialValueTemplateItem("creo-in-category", { category: value }),
                      ]),
                  ),
              ),
            ),
        ),
      S.documentTypeListItem("post").title("Blog posts"),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("tool").title("Tools"),
    ]);
