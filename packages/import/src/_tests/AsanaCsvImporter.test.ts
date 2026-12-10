import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AsanaCsvImporter } from "../importers/asanaCsv/AsanaCsvImporter.ts";

const csvField = (value: string) => `"${value.replaceAll('"', '""')}"`;

const importRows = async (rows: Record<string, string>[], orgSlug = "") => {
  const columns = Object.keys(rows[0]);
  const filePath = join(directory, "asana.csv");
  writeFileSync(
    filePath,
    [columns.join(","), ...rows.map(row => columns.map(column => csvField(row[column] ?? "")).join(","))].join("\n") +
      "\n"
  );

  return new AsanaCsvImporter(filePath, orgSlug).import();
};

let directory: string;

describe("AsanaCsvImporter", () => {
  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), "asana-import-"));
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  it("imports exports without a Tags column", async () => {
    const result = await importRows([
      {
        "Task ID": "42",
        Name: "Task without tags column",
        Assignee: "Alex",
        Notes: "Plain text note",
        "Completed At": "",
        Priority: "High",
      },
    ]);

    expect(result.issues).toHaveLength(1);
    expect(result.issues[0].title).toBe("Task without tags column");
    expect(result.issues[0].labels).toEqual([]);
    expect(result.labels).toEqual({});
  });

  it("parses comma-separated Tags into issue labels and label definitions", async () => {
    const result = await importRows([
      {
        "Task ID": "43",
        Name: "Tagged task",
        Assignee: "Alex",
        Tags: "bug,,frontend",
        Notes: "",
        "Completed At": "",
        Priority: "Med",
      },
    ]);

    expect(result.issues[0].labels).toEqual(["bug", "frontend"]);
    expect(result.labels).toEqual({
      bug: { name: "bug" },
      frontend: { name: "frontend" },
    });
  });
});
