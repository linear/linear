import { readFileSync } from "node:fs";
import { describe, beforeEach, afterEach, it, expect, vi } from "vitest";
import { JsonObject } from "type-fest";
import { LinearClient, LinearGraphQLClient } from "../index.js";
import { LinearErrorType } from "../types.js";
import { createTestServer, MOCK_API_KEY } from "./_mock.js";

const ctx = createTestServer();

describe("LinearClient", () => {
  beforeEach(() => {
    ctx.res(() => {
      return {
        body: {
          data: {
            viewer: { id: "viewerId" },
            team: {
              id: "teamId",
              pinnedResources: [],
              resourceSections: [],
              labels: { nodes: [{ id: "labelId" }], pageInfo: { hasNextPage: false, hasPreviousPage: false } },
              states: { nodes: [{ id: "stateId" }], pageInfo: { hasNextPage: false, hasPreviousPage: false } },
            },
          },
        },
      };
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it.each([
    "https://api.example.com/graphql",
    "http://localhost:3000/graphql",
    "http://127.0.0.1:3000/graphql",
    "http://[::1]:3000/graphql",
  ])("accepts secure or local apiUrl value %s", apiUrl => {
    const client = new LinearClient({ apiKey: MOCK_API_KEY, apiUrl });

    expect(client.options.apiUrl).toEqual(apiUrl);
  });

  it.each([
    "http://api.example.com/graphql",
    "http://localhost.example.com/graphql",
    "http://localhost@api.example.com/graphql",
    "ftp://api.example.com/graphql",
  ])("rejects insecure non-local apiUrl value %s", apiUrl => {
    expect(() => new LinearClient({ apiKey: MOCK_API_KEY, apiUrl })).toThrow(
      "LinearClient apiUrl must use HTTPS unless it points to a local development server"
    );
  });

  it("makes query to apiUrl", async () => {
    const client = new LinearClient({ apiKey: MOCK_API_KEY, apiUrl: ctx.url });
    const response = await client.viewer;

    expect(response).toEqual(expect.objectContaining({ id: "viewerId" }));
  });

  it("retains the last issue cursor when fetchNext receives an empty page", async () => {
    const issue = (id: string) => ({ id, reactions: [], sharedAccess: { isShared: false, sharedWithUsers: [] } });
    const fetch = vi.fn<typeof globalThis.fetch>();
    fetch
      .mockResolvedValueOnce(
        Response.json({
          data: {
            issues: {
              nodes: [issue("issue-1"), issue("issue-2")],
              pageInfo: { startCursor: "c1", endCursor: "c2", hasNextPage: true, hasPreviousPage: false },
            },
          },
        })
      )
      .mockResolvedValueOnce(
        Response.json({
          data: {
            issues: {
              nodes: [],
              pageInfo: { startCursor: null, endCursor: null, hasNextPage: false, hasPreviousPage: true },
            },
          },
        })
      );
    const client = new LinearClient({ apiKey: MOCK_API_KEY, fetch });
    const issues = await client.issues({ first: 2 });

    await issues.fetchNext();

    expect(issues.nodes.map(node => node.id)).toEqual(["issue-1", "issue-2"]);
    expect(issues.pageInfo).toMatchObject({ startCursor: "c1", endCursor: "c2", hasNextPage: false });
  });

  it("supports overriding headers", async () => {
    const client = new LinearClient({ apiKey: MOCK_API_KEY, apiUrl: ctx.url, headers: { user: "asd" } });
    const response = await client.viewer;

    expect(response).toEqual(expect.objectContaining({ id: "viewerId" }));
  });

  it.each([
    ["apiKey", { apiKey: "secret" }, "secret"],
    ["accessToken", { accessToken: "secret" }, "Bearer secret"],
    ["Bearer accessToken", { accessToken: "Bearer secret" }, "Bearer secret"],
  ])("sends the %s as Authorization without storing it in options", async (_, auth, authorization) => {
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(Response.json({ data: { viewer: { id: "viewerId" } } }));
    const client = new LinearClient({ ...auth, apiUrl: ctx.url });
    await client.viewer;

    expect(new Headers(fetch.mock.calls[0][1]?.headers).get("Authorization")).toEqual(authorization);
    expect(client.options.headers).not.toHaveProperty("Authorization");
    expect(JSON.stringify(client.options)).not.toContain("secret");
    expect(JSON.stringify(client.client)).not.toContain("secret");
  });

  it("lets configured headers override the Authorization", async () => {
    const client = new LinearClient({ apiKey: "asd", apiUrl: ctx.url, headers: { authorization: MOCK_API_KEY } });
    const response = await client.viewer;

    expect(response).toEqual(expect.objectContaining({ id: "viewerId" }));
  });

  it("lets setHeader override the Authorization", async () => {
    const client = new LinearClient({ apiKey: "asd", apiUrl: ctx.url });
    client.client.setHeader("Authorization", MOCK_API_KEY);
    const response = await client.viewer;

    expect(response).toEqual(expect.objectContaining({ id: "viewerId" }));
  });

  it.each([
    ["Headers", new Headers({ "X-Test": "expected" })],
    ["array", [["X-Test", "expected"]]],
  ] as [string, HeadersInit][])("sends configured headers in %s form", async (_, headers) => {
    const { requests } = ctx.res(() => ({ body: { data: { viewer: { id: "viewerId" } } } }));
    const client = new LinearClient({ apiKey: MOCK_API_KEY, apiUrl: ctx.url, headers });
    await client.viewer;

    expect(requests.at(-1)?.headers["x-test"]).toEqual("expected");
  });

  it("sends the sdk version as the default User-Agent, ignoring the host package", async () => {
    const { version } = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));
    vi.stubEnv("npm_package_name", "host-app");
    vi.stubEnv("npm_package_version", "9.9.9");
    const { requests } = ctx.res(() => ({ body: { data: { viewer: { id: "viewerId" } } } }));
    const client = new LinearClient({ apiKey: MOCK_API_KEY, apiUrl: ctx.url });
    await client.viewer;

    expect(requests.at(-1)?.headers["user-agent"]).toEqual(`@linear/sdk@${version}`);
  });

  it("preserves a configured User-Agent", async () => {
    const { requests } = ctx.res(() => ({ body: { data: { viewer: { id: "viewerId" } } } }));
    const headers = { "user-agent": "linear-mcp/1.0 (+https://linear.app)" };
    const client = new LinearClient({ apiKey: MOCK_API_KEY, apiUrl: ctx.url, headers });
    await client.viewer;

    expect(requests.at(-1)?.headers["user-agent"]).toEqual("linear-mcp/1.0 (+https://linear.app)");
  });

  it("setHeader replaces headers held in a Headers instance", async () => {
    const { requests } = ctx.res(() => ({ body: { data: { viewer: { id: "viewerId" } } } }));
    const client = new LinearGraphQLClient(ctx.url, { headers: new Headers({ Authorization: "old" }) });
    client.setHeader("Authorization", MOCK_API_KEY);
    await client.request("query { viewer { id } }");

    expect(requests.at(-1)?.headers.authorization).toEqual(MOCK_API_KEY);
  });

  it("sends requests through a custom fetch", async () => {
    const fetch = vi.fn((url: string, init: RequestInit) => {
      const headers = new Headers(init.headers);
      headers.set("Authorization", MOCK_API_KEY);
      return globalThis.fetch(url, { ...init, headers });
    });
    const client = new LinearGraphQLClient(ctx.url, { headers: { "X-Test": "expected" }, fetch });
    const response = await client.rawRequest<{ viewer: { id: string } }, Record<string, never>>(
      "query { viewer { id } }"
    );

    expect(response.data?.viewer).toEqual({ id: "viewerId" });
    expect(fetch).toHaveBeenCalledWith(
      ctx.url,
      expect.objectContaining({ method: "POST", headers: expect.objectContaining({ "X-Test": "expected" }) })
    );
    expect(fetch.mock.calls[0][1]).not.toHaveProperty("fetch");
  });

  it("has chained api", async () => {
    const client = new LinearClient({ apiKey: MOCK_API_KEY, apiUrl: ctx.url });
    const team = await client.team("someTeamId");
    const labels = await team.labels();
    const states = await team.states();

    expect(team).toEqual(expect.objectContaining({ id: "teamId" }));
    expect(labels.nodes).toEqual(expect.arrayContaining([expect.objectContaining({ id: "labelId" })]));
    expect(states.nodes).toEqual(expect.arrayContaining([expect.objectContaining({ id: "stateId" })]));
  });

  it("fails auth with incorrect api key", async () => {
    const client = new LinearClient({ apiKey: "asd", apiUrl: ctx.url });

    try {
      await client.viewer;
      expect.unreachable("Expected an authentication error");
    } catch (error) {
      expect(error.message).toContain("GraphQL Error (Code: 401) - Unauthorized");
      expect(error.type).toEqual(LinearErrorType.AuthenticationError);
    }
  });

  it("rawRequest fails auth with incorrect api key", async () => {
    const client = new LinearClient({ apiKey: "asd", apiUrl: ctx.url }).client;

    try {
      await client.rawRequest("");
      expect.unreachable("Expected an authentication error");
    } catch (error) {
      expect(error.message).toContain("GraphQL Error (Code: 401) - Unauthorized");
      expect(error.type).toEqual(LinearErrorType.AuthenticationError);
    }
  });

  it("supports pagination", async () => {
    const client = new LinearClient({ apiKey: MOCK_API_KEY, apiUrl: ctx.url });
    const team = await client.team("someTeamId");

    let requestCount = 0;

    const { requests } = ctx.res(() => {
      if (requestCount === 0) {
        requestCount++;
        return {
          body: {
            data: {
              viewer: { id: "viewerId" },
              team: {
                id: "teamId",
                labels: {
                  nodes: [{ id: "labelId" }],
                  pageInfo: { hasNextPage: true, hasPreviousPage: false, endCursor: "endCursorId" },
                },
                states: { nodes: [{ id: "stateId" }], pageInfo: { hasNextPage: false, hasPreviousPage: false } },
              },
            },
          },
        };
      } else if (requestCount === 1) {
        requestCount++;
        return {
          body: {
            data: {
              viewer: { id: "viewerId" },
              team: {
                id: "teamId",
                labels: {
                  nodes: [{ id: "labelId" }],
                  pageInfo: { hasNextPage: false, hasPreviousPage: false, endCursor: null! },
                },
                states: { nodes: [{ id: "stateId" }], pageInfo: { hasNextPage: false, hasPreviousPage: false } },
              },
            },
          },
        };
      } else {
        throw new Error("Unexpected request");
      }
    });

    const allTeamLabels = await team.paginate(team.labels, { includeArchived: true });
    expect(allTeamLabels.length).toEqual(2);
    // eslint-disable-next-line @typescript-eslint/dot-notation
    expect((requests.at(-1)?.body.variables as JsonObject)?.["id"]).toEqual("teamId");
  });
});
