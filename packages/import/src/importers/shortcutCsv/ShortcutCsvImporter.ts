/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable eqeqeq */
import csv from "csvtojson";
import type { Importer, ImportResult } from "../../types.ts";
import { safeParseInt } from "../../utils/parseInt.ts";

type ShortcutStoryType = "feature" | "bug" | "chore";

// Host that serves Shortcut attachments, which is the only one the API token is sent to. Descriptions refer to the legacy
// Clubhouse host with this one.
const SHORTCUT_ATTACHMENT_HOST = "media.app.shortcut.com";
// Path of attachments on that host, which also serves Shortcut's API that the token gives access to
const SHORTCUT_ATTACHMENT_PATH = "/api/attachments/";
// Parts of a decoded path that a server could resolve to another path: separators, parameters, dot segments, escapes that
// it could decode again, and control characters
// eslint-disable-next-line no-control-regex
const PATH_TRAVERSAL_REGEX = /[\\;%\x00-\x1f\x7f]|\/\/|\/\.\.?(?:\/|$)/;

interface ShortcutIssueType {
  id: string;
  name: string;
  type: ShortcutStoryType;
  requestor: string;
  owners: string[];
  description: string;
  is_completed: boolean;
  created_at?: Date;
  started_at?: Date;
  updated_at?: Date;
  moved_at?: Date;
  completed_at?: Date;
  estimate: number;
  external_tickets: string[];
  is_blocked: boolean;
  is_a_blocker: boolean;
  due_date?: Date;
  labels: string[];
  epic_labels: string[];
  tasks: string[];
  state: string;
  epic_id: string;
  epic: string;
  project_id: string;
  project: string;
  iteration_id: string;
  iteration: string;
  is_archived: boolean;
}

const parseBooleanColumn = (item: string) => item == "TRUE";
const parseStringArrayColumn = (item: string) => item.split(";").filter(s => s.length > 0);
const parseDate = (item: string, _: any, __: any, row: string[]) => {
  if (item.length <= 0) {
    return undefined;
  }
  // Suboptimal method for finding the timezone UTC offset, we parse it from the UTC offset column in this row each time
  const utcOffset = row.find(c => /^[+-]([01]\d|2[0-4])(:?[0-5]\d)?$/g.test(c)) || "";
  const date = new Date(item + " " + utcOffset);
  return Number.isNaN(date.getTime()) ? undefined : date;
};

const colParser = {
  owners: parseStringArrayColumn,
  is_completed: parseBooleanColumn,
  created_at: parseDate,
  started_at: parseDate,
  updated_at: parseDate,
  moved_at: parseDate,
  completed_at: parseDate,
  estimate: safeParseInt,
  external_tickets: parseStringArrayColumn,
  is_blocked: parseBooleanColumn,
  is_a_blocker: parseBooleanColumn,
  due_date: parseDate,
  labels: parseStringArrayColumn,
  epic_labels: parseStringArrayColumn,
  tasks: parseStringArrayColumn,
  state: "string",
  is_archived: parseBooleanColumn,
  // we parse dates using it, so to avoid confusion, leave it out of parsed rows
  utc_offset: "omit",
};

/**
 * Import issues from a Shortcut CSV export.
 *
 * @param filePath  path to csv file
 * @param workspaceSlug   Shortcut workspace slug (https://app.shortcut.com/[THIS])
 * @param apiToken  A Shortcut API token (https://app.shortcut.com/settings/account/api-tokens)
 */
export class ShortcutCsvImporter implements Importer {
  public constructor(
    private filePath: string,
    workspaceSlug: string,
    private apiToken: string
  ) {
    this.shortcutBaseURL = "https://app.shortcut.com/" + workspaceSlug;
  }

  public get name(): string {
    return "Shortcut (CSV)";
  }

  public get defaultTeamName(): string {
    return "Shortcut";
  }

  public import = async (): Promise<ImportResult> => {
    const data = (await csv({ colParser, checkType: true }).fromFile(this.filePath)) as ShortcutIssueType[];

    const importData: ImportResult = {
      issues: [],
      labels: {},
      users: {},
      statuses: {},
      authenticateImageUrl: url => authenticateShortcutUrl(url, this.apiToken),
    };

    const assignees = Array.from(new Set(data.map(row => row.owners).flat()));

    for (const user of assignees) {
      importData.users[user] = {
        name: user,
        email: user,
      };
    }

    for (const row of data) {
      const title = row.name;
      if (!title) {
        continue;
      }

      const url = this.shortcutBaseURL + "/story/" + row.id;
      // Rewrite the legacy Clubhouse media host to its current Shortcut equivalent.
      // The legacy host 301-redirects, but Linear's image downloader does not follow
      // redirects, which would otherwise cause the upload to fail.
      const rewrittenDescription = (row.description ?? "").replaceAll("media.clubhouse.io", "media.app.shortcut.com");
      const descriptionParts = [
        rewrittenDescription,
        row.tasks.map(t => `- ${t}`).join("\n"),
        row.external_tickets.map(externalUrl => `* **External Link:** ${externalUrl}`).join("\n"),
        `[View original issue in Shortcut](${url})`,
      ];
      const description = descriptionParts.filter(s => s.length > 0).join("\n\n");

      const tags = row.labels;
      tags.push(row.type);

      const assigneeId = row.owners[0];

      const status = mapStatus(row.state);

      const labels = tags.filter(tag => !!tag);

      const createdAt = row.created_at;

      const startedAt = row.started_at;

      const completedAt = row.completed_at;

      const estimate = row.estimate;

      importData.issues.push({
        title,
        description,
        status,
        url,
        assigneeId,
        labels,
        createdAt,
        startedAt,
        completedAt,
        estimate,
      });

      for (const lab of labels) {
        if (!importData.labels[lab]) {
          importData.labels[lab] = {
            name: lab,
          };
        }
      }
    }

    return importData;
  };

  // -- Private interface

  private shortcutBaseURL: string;
}

/**
 * Adds the API token to an https Shortcut attachment URL so that the attachment can be downloaded.
 * Any other URL is returned unchanged, so the token is never sent to another host, such as another
 * Shortcut subdomain that a third party serves, or to Shortcut's API on the attachment host.
 */
const authenticateShortcutUrl = (url: string, apiToken: string): string => {
  let parsed: URL;
  let path: string;
  try {
    parsed = new URL(url);
    path = decodeURIComponent(parsed.pathname);
  } catch {
    return url;
  }

  if (
    !apiToken ||
    parsed.protocol !== "https:" ||
    parsed.port !== "" ||
    parsed.username !== "" ||
    parsed.password !== "" ||
    parsed.hostname !== SHORTCUT_ATTACHMENT_HOST ||
    // The path is checked as it is sent, and as a server could decode and normalize it
    !parsed.pathname.startsWith(SHORTCUT_ATTACHMENT_PATH) ||
    !path.startsWith(SHORTCUT_ATTACHMENT_PATH) ||
    PATH_TRAVERSAL_REGEX.test(path) ||
    PATH_TRAVERSAL_REGEX.test(path.normalize("NFKC"))
  ) {
    return url;
  }

  parsed.searchParams.set("token", apiToken);
  // Serialize the parsed URL instead of appending to the original string, so the token only goes to the host checked above
  return parsed.toString();
};

const SHORTCUT_STATE_MAP = new Map<string, string>([
  // 'Standard' workflow template
  ["Unscheduled", "Backlog"],
  ["Ready for Development", "Todo"],
  ["In Development", "In Progress"],
  ["Ready for Review", "In Review"],
  ["Ready for Deploy", "Done"],
  ["Completed", "Done"],

  // 'Simple' workflow template
  ["To Do", "Todo"],
  ["Doing", "In Progress"],
  ["Done", "Done"],
]);

const mapStatus = (input?: string): string => {
  const trimmed = input == null ? "" : String(input).trim();
  if (!trimmed) {
    return "Todo";
  }
  return SHORTCUT_STATE_MAP.get(trimmed) ?? trimmed;
};
