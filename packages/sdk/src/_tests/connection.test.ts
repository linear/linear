import { afterEach, describe, expect, it, vi } from "vitest";
import { LinearClient } from "../index.js";
import { MOCK_API_KEY } from "./_mock.js";

function issueNode(identifier: string) {
  return {
    id: `${identifier}-id`,
    identifier,
    title: identifier,
    reactions: [],
    sharedAccess: { isShared: false, sharedWithUsers: [] },
  };
}

function issuesResponse(
  nodes: ReturnType<typeof issueNode>[],
  pageInfo: { startCursor: string | null; endCursor: string | null; hasNextPage: boolean }
) {
  return new Response(
    JSON.stringify({ data: { issues: { nodes, pageInfo: { ...pageInfo, hasPreviousPage: false } } } }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

function createClient(responses: Response[]) {
  const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => {
    const response = responses.shift();
    if (!response) {
      throw new Error("Unexpected request");
    }
    return response;
  });
  const client = new LinearClient({ apiKey: MOCK_API_KEY, apiUrl: "http://localhost/graphql" });
  return { client, fetch };
}

function requestVariables(fetch: ReturnType<typeof createClient>["fetch"], call: number) {
  return JSON.parse(fetch.mock.calls[call][1]?.body as string).variables;
}

describe("Connection pagination", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  const firstPage = () =>
    issuesResponse([issueNode("QA-1"), issueNode("QA-2")], { startCursor: "c1", endCursor: "c2", hasNextPage: true });

  it("keeps the end cursor when fetchNext returns an empty page", async () => {
    const { client, fetch } = createClient([
      firstPage(),
      issuesResponse([], { startCursor: null, endCursor: null, hasNextPage: false }),
    ]);

    const issues = await client.issues({ first: 2 });
    expect(issues.pageInfo.endCursor).toEqual("c2");

    await issues.fetchNext();

    expect(requestVariables(fetch, 1)).toMatchObject({ after: "c2" });
    expect(issues.nodes.map(issue => issue.identifier)).toEqual(["QA-1", "QA-2"]);
    expect(issues.pageInfo.startCursor).toEqual("c1");
    expect(issues.pageInfo.endCursor).toEqual("c2");
    expect(issues.pageInfo.hasNextPage).toBe(false);
  });

  it("advances the end cursor when fetchNext returns more nodes", async () => {
    const { client, fetch } = createClient([
      firstPage(),
      issuesResponse([issueNode("QA-3")], { startCursor: "c3", endCursor: "c3", hasNextPage: false }),
    ]);

    const issues = await client.issues({ first: 2 });
    await issues.fetchNext();

    expect(requestVariables(fetch, 1)).toMatchObject({ after: "c2" });
    expect(issues.nodes.map(issue => issue.identifier)).toEqual(["QA-1", "QA-2", "QA-3"]);
    expect(issues.pageInfo.startCursor).toEqual("c1");
    expect(issues.pageInfo.endCursor).toEqual("c3");
    expect(issues.pageInfo.hasNextPage).toBe(false);
  });
});
