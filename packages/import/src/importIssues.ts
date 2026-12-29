/* eslint-disable no-console */
import { LinearClient } from "@linear/sdk";
import chalk from "chalk";
import { Presets, SingleBar } from "cli-progress";
import { format } from "date-fns";
import inquirer from "inquirer";
import uniq from "lodash/uniq.js";
import ora from "ora";
import { handleLabels } from "./helpers/labelManager.ts";
import type { Comment, Importer, ImportResult, Issue } from "./types.ts";
import { replaceImagesInMarkdown } from "./utils/replaceImages.ts";

type Id = string;

interface ImportAnswers {
  newTeam: boolean;
  includeComments?: boolean;
  includeProject?: string;
  selfAssign?: boolean;
  targetAssignee?: string;
  targetProjectId?: string;
  targetTeamId?: string;
  teamName?: string;
}

type InferredIssueStatus = "backlog" | "started" | "completed";

const defaultStateColors: Record<InferredIssueStatus, string> = {
  backlog: "#bec2c8",
  started: "#f2c94c",
  completed: "#5e6ad2",
};

/**
 * Infers the workflow state type to use when creating each missing status across all issues in that status, so the
 * result doesn't depend on row order (completed takes precedence over started, which takes precedence over backlog).
 */
export const inferWorkflowStateTypes = (
  issues: Pick<Issue, "status" | "startedAt" | "completedAt">[]
): Map<string, InferredIssueStatus> => {
  const stateTypes = new Map<string, InferredIssueStatus>();
  for (const issue of issues) {
    const stateName = issue.status?.toLowerCase();
    if (!stateName) {
      continue;
    }
    const current = stateTypes.get(stateName);
    if (issue.completedAt) {
      stateTypes.set(stateName, "completed");
    } else if (issue.startedAt && current !== "completed") {
      stateTypes.set(stateName, "started");
    } else if (!current) {
      stateTypes.set(stateName, "backlog");
    }
  }
  return stateTypes;
};

/**
 * Returns the completion date to send when creating an issue in a status of the given type. The API only accepts a
 * completion date for issues in a completed status that are also sent with a creation date, and not before it, so a
 * date that doesn't meet those conditions is left out rather than failing the import, and one that falls before the
 * creation date (e.g. a date-only resolution on the creation day) is moved to the creation date.
 */
export const completedAtForState = (
  issue: Pick<Issue, "createdAt" | "completedAt">,
  stateType: string | undefined
): Date | undefined => {
  const { createdAt, completedAt } = issue;
  if (stateType !== "completed" || !createdAt || !completedAt) {
    return undefined;
  }
  return completedAt < createdAt ? createdAt : completedAt;
};

interface NonInteractiveFlags {
  project?: string;
  includeComments?: boolean;
  selfAssign?: boolean;
}

/**
 * Import issues into Linear via the API.
 */
export const importIssues = async (
  apiKey: string,
  importer: Importer,
  apiUrl?: string,
  targetTeamIdFlag?: string,
  flags?: NonInteractiveFlags
): Promise<void> => {
  const client = new LinearClient({ apiKey, apiUrl });
  const importData = await importer.import();

  const viewerQuery = await client.viewer;

  let spinner = ora("Fetching teams and users").start();

  const allTeams = await client.paginate(client.teams, {});
  allTeams.sort((a, b) => a.displayName.localeCompare(b.displayName));

  const allUsers = await client.paginate(client.users, { includeDisabled: false });

  spinner.stop();
  const viewer = viewerQuery?.id;

  let resolvedTeamIdFlag: string | undefined;
  if (targetTeamIdFlag) {
    const matchedTeam = allTeams.find(
      team => team.id === targetTeamIdFlag || team.key.toLowerCase() === targetTeamIdFlag.toLowerCase()
    );
    if (matchedTeam) {
      resolvedTeamIdFlag = matchedTeam.id;
    } else {
      console.error(
        chalk.red(`Team "${targetTeamIdFlag}" not found. Available teams: ${allTeams.map(t => t.key).join(", ")}`)
      );
      process.exit(1);
    }
  }

  let resolvedProjectIdFlag: string | undefined;
  if (flags?.project && !resolvedTeamIdFlag) {
    console.error(chalk.red("--project requires --team to be specified."));
    process.exit(1);
  }
  if (flags?.project && resolvedTeamIdFlag) {
    const team = await client.team(resolvedTeamIdFlag);
    const teamProjects = await team?.projects();
    const projects = teamProjects?.nodes ?? [];
    const matchedProject = projects.find(
      p => p.id === flags.project || p.name.toLowerCase() === flags.project!.toLowerCase()
    );
    if (matchedProject) {
      resolvedProjectIdFlag = matchedProject.id;
    } else {
      console.error(
        chalk.red(`Project "${flags.project}" not found. Available projects: ${projects.map(p => p.name).join(", ")}`)
      );
      process.exit(1);
    }
  }

  let importAnswers: ImportAnswers;
  if (resolvedTeamIdFlag) {
    importAnswers = {
      newTeam: false,
      targetTeamId: resolvedTeamIdFlag,
      selfAssign: flags?.selfAssign ?? false,
      includeComments: flags?.includeComments ?? false,
    };
  } else {
    importAnswers = await inquirer.prompt<ImportAnswers>([
      {
        type: "confirm",
        name: "newTeam",
        message: "Do you want to create a new team for imported issues?",
        default: true,
      },
      {
        type: "input",
        name: "teamName",
        message: "Name of the team:",
        default: importer.defaultTeamName || importer.name,
        when: (answers: ImportAnswers) => {
          return answers.newTeam;
        },
      },
      {
        type: "list",
        name: "targetTeamId",
        message: "Import into team:",
        choices: async () => {
          return allTeams.map(team => ({
            name: `[${team.key}] ${team.displayName}`,
            value: team.id,
          }));
        },
        when: (answers: ImportAnswers) => {
          return !answers.newTeam;
        },
      },
      {
        type: "confirm",
        name: "includeProject",
        message: "Do you want to import to a specific project?",
        when: async (answers: ImportAnswers) => {
          // if no team is selected then don't show projects screen
          if (!answers.targetTeamId) {
            return false;
          }

          const team = await client.team(answers.targetTeamId);
          const teamProjects = await team?.projects();

          const projects = teamProjects?.nodes ?? [];
          return projects.length > 0;
        },
      },
      {
        type: "list",
        name: "targetProjectId",
        message: "Import into project:",
        choices: async (answers: ImportAnswers) => {
          // if no team is selected then don't show projects screen
          if (!answers.targetTeamId) {
            return false;
          }

          const team = await client.team(answers.targetTeamId);
          const teamProjects = await team?.projects();

          const projects = teamProjects?.nodes ?? [];
          return projects.map(project => ({
            name: project.name,
            value: project.id,
          }));
        },
        when: (answers: ImportAnswers) => {
          return answers.includeProject;
        },
      },
      {
        type: "confirm",
        name: "includeComments",
        message: "Do you want to include comments in the issue description?",
        when: () => {
          return !!importData.issues.find(issue => issue.comments && issue.comments.length > 0);
        },
      },
      {
        type: "confirm",
        name: "selfAssign",
        message: "Do you want to assign these issues to yourself?",
        default: true,
      },
      {
        type: "list",
        name: "targetAssignee",
        message: "Assign to user:",
        choices: () => {
          const map = allUsers.map(user => ({
            name: user.name,
            value: user.id,
          }));

          map.unshift({ name: "[Unassigned]", value: "" });
          map.unshift({ name: "[Provided assignee]", value: "{{assignee}}" });

          return map;
        },
        when: (answers: ImportAnswers) => {
          return !answers.selfAssign;
        },
      },
    ]);
  }

  let teamKey: string | undefined;
  let teamId: Id | undefined;
  if (importAnswers.newTeam) {
    // Create a new team
    const teamResponse = await client.createTeam({
      name: importAnswers.teamName as string,
    });
    const team = await teamResponse?.team;

    teamKey = team?.key;
    teamId = team?.id;
  } else {
    // Use existing team
    const existingTeam = allTeams?.find(team => team.id === importAnswers.targetTeamId);

    teamKey = existingTeam?.key;
    teamId = importAnswers.targetTeamId as string;
  }

  if (!teamId) {
    throw new Error("No team id found");
  }

  const teamInfo = await client.team(teamId);
  const organization = await client.organization;

  spinner = ora("Fetching labels").start();

  const allTeamLabels = await teamInfo.paginate(teamInfo.labels, {});
  const allWorkspaceLabels = await client.paginate(organization.labels, {});

  spinner.stop();
  spinner = ora("Fetching workflow states").start();

  const workflowStates = await teamInfo?.states();

  spinner.stop();
  spinner = ora("Updating labels").start();

  const projectId = resolvedProjectIdFlag || importAnswers.targetProjectId;
  const labelMapping = await handleLabels(client, importData, teamId, [...allTeamLabels, ...allWorkspaceLabels]);

  const existingStateMap = {} as { [name: string]: { id: Id; type: string } };
  const canceledStateId = workflowStates?.nodes?.find(state => state.type === "canceled")?.id;
  for (const state of workflowStates?.nodes ?? []) {
    const stateName = state.name?.toLowerCase();
    if (!stateName || !state.id) {
      continue;
    }
    if (state.type === "duplicate") {
      // duplicate-type states are rejected by createIssue; route incoming statuses with this name to canceled instead
      if (canceledStateId && !existingStateMap[stateName]) {
        existingStateMap[stateName] = { id: canceledStateId, type: "canceled" };
      }
      continue;
    }
    if (!existingStateMap[stateName]) {
      existingStateMap[stateName] = { id: state.id, type: state.type };
    }
  }

  const existingUserMapByName = {} as { [name: string]: string };
  const existingUserMapByEmail = {} as { [email: string]: string };
  for (const user of allUsers) {
    const userName = user.name?.toLowerCase();
    if (userName && !existingUserMapByName[userName]) {
      existingUserMapByName[userName] = user.id;
    }

    const userEmail = user.email?.toLowerCase();
    if (userEmail && !existingUserMapByEmail[userEmail]) {
      existingUserMapByEmail[userEmail] = user.id;
    }
  }

  spinner.stop();
  const issuesProgressBar = new SingleBar({}, Presets.shades_classic);
  issuesProgressBar.start(importData.issues.length, 0);
  let issueCursor = 0;

  const inferredStateTypes = inferWorkflowStateTypes(importData.issues);

  // Create issues
  for (const issue of importData.issues) {
    const issueDescription = issue.description
      ? await replaceImagesInMarkdown(client, issue.description, importData.authenticateImageUrl)
      : undefined;

    const description =
      importAnswers.includeComments && issue.comments
        ? await buildComments(client, issueDescription || "", issue.comments, importData)
        : issueDescription;

    const labelIds = issue.labels ? uniq(issue.labels.map(labelId => labelMapping[labelId].id)) : undefined;

    const existingState = !!issue.status ? existingStateMap[issue.status.toLowerCase()] : undefined;
    let stateId = existingState?.id;
    let stateType: string | undefined = existingState?.type;
    // Create a new state since one doesn't already exist with this name
    if (!stateId && issue.status) {
      const newStateType = inferredStateTypes.get(issue.status.toLowerCase()) ?? "backlog";
      const newStateResult = await client.createWorkflowState({
        name: issue.status,
        teamId,
        color: defaultStateColors[newStateType],
        type: newStateType,
      });
      if (newStateResult?.success) {
        const newState = await newStateResult.workflowState;
        if (newState?.id) {
          existingStateMap[issue.status.toLowerCase()] = { id: newState.id, type: newStateType };
          stateId = newState.id;
          stateType = newStateType;
        }
      }
    }

    const issueAssigneeId = issue.assigneeId?.toLowerCase();
    const existingAssigneeId: Id | undefined = !!issueAssigneeId
      ? (existingUserMapByEmail[issueAssigneeId] ?? existingUserMapByName[issueAssigneeId])
      : undefined;

    let assigneeId: Id | undefined;
    if (importAnswers.selfAssign) {
      assigneeId = viewer;
    } else if (importAnswers.targetAssignee === "{{assignee}}") {
      assigneeId = existingAssigneeId;
    } else {
      assigneeId = importAnswers.targetAssignee || undefined;
    }

    const formattedDueDate = issue.dueDate ? format(issue.dueDate, "yyyy-MM-dd") : undefined;

    try {
      const createdIssue = await createIssueWithRetries(client, {
        teamId,
        projectId,
        title: issue.title,
        description,
        priority: issue.priority,
        labelIds,
        stateId,
        assigneeId,
        createdAt: issue.createdAt,
        completedAt: completedAtForState(issue, stateType),
        dueDate: formattedDueDate,
        estimate: issue.estimate,
      });

      if (issue.archived) {
        await (await createdIssue.issue)?.archive();
      }

      issueCursor++;
      issuesProgressBar.update(issueCursor);
    } catch (error) {
      issuesProgressBar.stop();
      throw error;
    }
  }

  issuesProgressBar.stop();

  console.info(chalk.green(`${importer.name} issues imported to your team: https://linear.app/team/${teamKey}/all`));
};

// Build comments into issue description
const buildComments = async (
  client: LinearClient,
  description: string,
  comments: Comment[],
  importData: ImportResult
) => {
  const newComments: string[] = [];
  for (const comment of comments) {
    const user = importData.users[comment.userId];
    const date = comment.createdAt ? comment.createdAt.toISOString().split("T")[0] : undefined;

    const body = await replaceImagesInMarkdown(client, comment.body || "", importData.authenticateImageUrl);
    newComments.push(`**${user.name}**${" " + date}\n\n${body}\n`);
  }
  return `${description}\n\n---\n\n${newComments.join("\n\n")}`;
};

const createIssueWithRetries = async (
  client: LinearClient,
  input: Parameters<LinearClient["createIssue"]>[0],
  retries = 3
): ReturnType<LinearClient["createIssue"]> => {
  try {
    return await client.createIssue(input);
  } catch (error) {
    if (error.type === "Ratelimited" && retries > 0) {
      // Hard-coded to 1 minute for now; when we do LIN-17685, we can use the X-RateLimit-Endpoint-Requests-Remaining
      // header to find out how long to wait.
      await new Promise(resolve => setTimeout(resolve, 60000));
      return createIssueWithRetries(client, input, retries - 1);
    } else {
      throw error;
    }
  }
};
