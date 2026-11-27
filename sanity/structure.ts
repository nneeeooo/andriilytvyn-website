import type { StructureResolver } from "sanity/structure";

/** Profile is a singleton (fixed document id "profile"); everything else is a normal list. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Profile")
        .id("profile")
        .child(S.document().schemaType("profile").documentId("profile")),
      S.divider(),
      S.documentTypeListItem("creo").title("Portfolio creos"),
      S.documentTypeListItem("post").title("Blog posts"),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("tool").title("Tools"),
    ]);
