import fs from "fs";
import os from "os";
import path from "path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PivotalCsvImporter } from "../importers/pivotalCsv/PivotalCsvImporter.ts";

let tmpDir: string;

describe("PivotalCsvImporter dates", () => {
  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "linear-import-"));
  });

  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("parses Created at into a Date and leaves it undefined when blank", async () => {
    const header = "Id,Title,Labels,Type,Estimate,Created at,Accepted at,Owned By,URL,Description";
    const rows = [`1,"Dated","",feature,1,"Dec 18, 2020",,,,""`, `2,"Undated","",feature,1,,,,,""`];
    const file = path.join(tmpDir, "pivotal.csv");
    fs.writeFileSync(file, [header, ...rows].join("\n"));

    const { issues } = await new PivotalCsvImporter(file).import();

    expect(issues[0].createdAt).toBeInstanceOf(Date);
    expect(issues[0].createdAt?.getFullYear()).toBe(2020);
    expect(issues[1].createdAt).toBeUndefined();
  });
});
