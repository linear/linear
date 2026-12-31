import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { TrelloJsonImporter } from "../importers/trelloJson/TrelloJsonImporter.ts";

const card = (id: string) => ({
  id,
  name: `Card ${id}`,
  desc: "",
  shortUrl: `https://trello.com/c/${id}`,
  closed: false,
  labels: [],
  attachments: [],
  idList: "list",
});

const comment = (cardId: string, text: string, date: string) => ({
  type: "commentCard",
  memberCreator: { id: "member", fullName: "Member", avatarUrl: "" },
  data: { text, card: { id: cardId } },
  date,
});

let directory: string;

describe("TrelloJsonImporter", () => {
  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), "trello-import-"));
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  it("imports the comments of each card oldest first", async () => {
    const filePath = join(directory, "board.json");
    const board = {
      lists: [{ id: "list", name: "To do", closed: false }],
      cards: [card("a"), card("b")],
      // Trello exports actions newest first
      actions: [
        comment("a", "third", "2024-03-03T10:00:00.000Z"),
        comment("b", "reply", "2024-03-02T12:00:00.000Z"),
        comment("a", "second", "2024-03-02T10:00:00.000Z"),
        comment("b", "question", "2024-03-01T12:00:00.000Z"),
        comment("a", "first", "2024-03-01T10:00:00.000Z"),
      ],
    };
    writeFileSync(filePath, JSON.stringify(board));

    const { issues } = await new TrelloJsonImporter(filePath, true, true, true).import();

    expect(issues.map(issue => issue.comments?.map(({ body }) => body))).toEqual([
      ["first", "second", "third"],
      ["question", "reply"],
    ]);
  });
});
