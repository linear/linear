import { plugin as generateDocuments } from "@linear/codegen-doc";
import { plugin as generateSdk } from "@linear/codegen-sdk";
import { buildSchema, parse, validate } from "graphql";
import { describe, expect, it } from "vitest";

async function generateFromSchema(source: string) {
  const schema = buildSchema(source);
  const documents = await generateDocuments(schema, [], {});
  if (typeof documents !== "string") {
    throw new Error("Expected GraphQL documents");
  }
  const document = parse(documents);
  expect(validate(schema, document)).toEqual([]);

  const sdk = await generateSdk(schema, [{ document }], { documentFile: "./documents" });
  if (typeof sdk === "string") {
    throw new Error("Expected SDK output");
  }
  return { documents, sdk: sdk.content };
}

async function generatePreferenceModel(fieldType: string, argument: string) {
  const { sdk } = await generateFromSchema(`
    enum ViewType { issues projects }
    type ViewPreferences {
      id: ID!
      viewType: ${fieldType}
    }
    type CustomView {
      id: ID!
      preferences: ViewPreferences
    }
    type Query {
      customView(id: String!): CustomView
      viewPreferences(${argument}): ViewPreferences
    }
  `);
  return sdk;
}

describe("SDK query field generation", () => {
  it("embeds objects when a string field cannot supply an enum query argument", async () => {
    const sdk = await generatePreferenceModel("String!", "viewType: ViewType!");

    expect(sdk).toContain("public preferences?: ViewPreferences | null");
    expect(sdk).not.toContain("get preferences()");
    expect(sdk).not.toContain("get preferencesId()");
  });

  it.each(["String!", "ViewType!"])("fetches by a compatible %s field without an ID getter", async type => {
    const sdk = await generatePreferenceModel(type, `viewType: ${type}`);

    expect(sdk).toContain("get preferences()");
    expect(sdk).toContain("this._preferences?.viewType");
    expect(sdk).not.toContain("get preferencesId()");
  });

  it.each(["String!", "String"])("preserves ID getters for %s ID arguments", async type => {
    const sdk = await generatePreferenceModel("String!", `id: ${type}`);

    expect(sdk).toContain("get preferences()");
    expect(sdk).toContain("get preferencesId()");
    expect(sdk).toContain("return this._preferences?.id");
  });

  it.each(["latestRelease: Release", "latestRelease(term: String): Release"])(
    "embeds objects when `%s` cannot tell which object the field holds",
    async query => {
      const { documents, sdk } = await generateFromSchema(`
        type Release { id: ID! name: String! }
        type ReleasePayload { success: Boolean! release: Release! }
        type Query { ${query} }
        type Mutation { releaseSync(name: String!): ReleasePayload! }
      `);

      expect(documents).toMatch(/fragment ReleasePayload on ReleasePayload \{[^}]*release \{\s*\.\.\.Release/);
      expect(sdk).toContain("this.release = new Release(request, data.release)");
      expect(sdk).not.toContain("get release()");
    }
  );

  it.each([
    ["releaseByVersion(version: String!)", "fetch(this._release.version)"],
    ["findRelease(id: String)", "fetch({ id: this._release.id })"],
  ])("fetches objects by `%s` even though it is not named after the type", async (query, fetchCall) => {
    const { sdk } = await generateFromSchema(`
      type Release { id: ID! version: String! }
      type ReleasePayload { success: Boolean! release: Release! }
      type Query { ${query}: Release }
      type Mutation { releaseSync(name: String!): ReleasePayload! }
    `);

    expect(sdk).toContain("get release()");
    expect(sdk.replace(/\s+/g, "")).toContain(fetchCall.replace(/\s+/g, ""));
  });

  it.each(["userSettings", "userSettings(theme: String)"])(
    "fetches singletons by the `%s` query named after their type",
    async query => {
      const { sdk } = await generateFromSchema(`
        type UserSettings { id: ID! }
        type UserSettingsPayload { success: Boolean! settings: UserSettings! }
        type Query { ${query}: UserSettings! }
        type Mutation { userSettingsUpdate(id: String!): UserSettingsPayload! }
      `);

      expect(sdk).toContain("get settings()");
      expect(sdk).toContain("new UserSettingsQuery(this._request).fetch()");
    }
  );

  it.each(["releaseSearch(term: String)", "releasesByStage(stage: String!)"])(
    "leaves out list fields when `%s` returns any objects of the type",
    async query => {
      const { documents, sdk } = await generateFromSchema(`
        type Release { id: ID! stage: String! releaseNotes: [ReleaseNote!]! }
        type ReleaseNote { id: ID! releaseIds: [String!]! releases: [Release!]! }
        type Query {
          release(id: String!): Release!
          releaseNote(id: String!): ReleaseNote!
          ${query}: [Release!]!
        }
      `);

      expect(documents).not.toMatch(/\breleases\b/);
      expect(sdk).not.toContain("get releases()");
      expect(sdk).toContain("public releaseIds: string[]");
      expect(sdk).toContain("public releaseNotes: ReleaseNote[]");
    }
  );
});
