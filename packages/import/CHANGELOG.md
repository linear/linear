# Change Log

## 4.0.14

### Patch Changes

- Updated dependencies
  - @linear/sdk@104.4.0

## 4.0.13

### Patch Changes

- Updated dependencies
- Updated dependencies [b797096]
  - @linear/sdk@104.3.0

## 4.0.12

### Patch Changes

- Updated dependencies
  - @linear/sdk@104.2.0

## 4.0.11

### Patch Changes

- 2440c73: fix(import): keep created and resolved dates from Jira CSV exports, so issues in Jira's "Done" status category import as completed instead of in Backlog.
- 0018504: Keep Asana notes and Pivotal Tracker descriptions as written instead of converting them as Jira wiki markup, which broke URLs, emails, and Markdown links
- Updated dependencies
  - @linear/sdk@104.1.0

## 4.0.10

### Patch Changes

- 2582f0e: fix(import): import every comment of a GitHub issue. Only the first 100 were fetched, so the rest of a longer discussion was dropped without a warning.
- Updated dependencies
  - @linear/sdk@104.0.0

## 4.0.9

### Patch Changes

- 4a8d94a: fix(import): only send the Shortcut API token to Shortcut attachment URLs on `media.app.shortcut.com`, and never when it is empty. Only use uploaded image URLs on Linear's hosts, so that the URL an image was downloaded from never ends up in imported content, and keep the token out of the logs of failed uploads.
- Updated dependencies
  - @linear/sdk@103.0.0

## 4.0.8

### Patch Changes

- 2e5e05a: Stop mapping an imported ungrouped label onto an existing group or grouped label with the same name. The import now creates an ungrouped label named with " (imported)" and reuses it on later imports.
- Updated dependencies
  - @linear/sdk@102.0.0

## 4.0.7

### Patch Changes

- Updated dependencies
- Updated dependencies [f5d04b9]
- Updated dependencies [3ce13b6]
  - @linear/sdk@101.1.0

## 4.0.6

### Patch Changes

- Updated dependencies
- Updated dependencies [e008ca8]
- Updated dependencies [0b6acbc]
  - @linear/sdk@101.0.0

## 4.0.5

### Patch Changes

- Updated dependencies
  - @linear/sdk@100.0.0

## 4.0.4

### Patch Changes

- 785d7bb: Fix the GitLab CSV importer giving the highest-weight issues no priority. Weights now map to Urgent through Low.
- Updated dependencies
- Updated dependencies [32f2be4]
  - @linear/sdk@99.0.0

## 4.0.3

### Patch Changes

- a983882: fix(import): upload Shortcut CSV images from the CLI again, and only send the Shortcut API token to https Shortcut hosts. Images are only replaced when the upload reports success and returns a URL. Failed uploads leave the original text unchanged, including when an unsuccessful response contains a URL. When uploading images, all importers now support image URLs with parentheses, angle brackets or a title, decode escaped characters in image URLs before downloading them, and leave images in code spans, code blocks and escaped image markers untouched. Uploaded images now keep their place in the text instead of moving to their own line, so images in tables and lists stay in them. Malformed images and image tags no longer make the import hang.
- Updated dependencies
- Updated dependencies [1966d79]
- Updated dependencies [379cb14]
  - @linear/sdk@98.0.0

## 4.0.2

### Patch Changes

- bbbe311: fix(import): re-upload every image in issue descriptions and comments, not just the first
- f368570: fix(import): correct typos in the GitHub and Jira importer prompts
- Updated dependencies
  - @linear/sdk@97.2.0

## 4.0.1

### Patch Changes

- bdb1202: fix(import): reuse labels renamed with "(imported)" by previous imports so re-running an import no longer fails with duplicate label names
- Updated dependencies
  - @linear/sdk@97.1.0

## 4.0.0

### Major Changes

- e09bb8d: **`linear-import` now requires Node.js 20.19+ or 22.12+**, because `@linear/sdk` is now ESM-only. On older Node.js versions, upgrade Node.js or keep using `@linear/import@3`.

### Patch Changes

- Updated dependencies
- Updated dependencies [8dc7d7a]
- Updated dependencies [e09bb8d]
  - @linear/sdk@97.0.0

## 3.2.16

### Patch Changes

- 2d1a591: fix(import): match assignee emails case-insensitively so workspace users whose email contains uppercase characters are no longer left unassigned
- 1cec52a: fix(import): harden the GitHub importer's API client: retry network errors, server errors and rate limits with backoff, and fail with GitHub's error message instead of importing incomplete data
- 1cec52a: fix(import): skip GitHub comments from deleted accounts instead of failing the import
- 29f65c2: fix(import): time out stalled GitHub API requests, and don't retry or print GitHub tokens with characters that can't be sent in a header
- Updated dependencies
- Updated dependencies [2d5d122]
  - @linear/sdk@96.0.0

## 3.2.15

### Patch Changes

- Updated dependencies
  - @linear/sdk@95.2.0

## 3.2.14

### Patch Changes

- Updated dependencies
  - @linear/sdk@95.1.0

## 3.2.13

### Patch Changes

- Updated dependencies
- Updated dependencies [7aaa438]
- Updated dependencies [2cddc35]
- Updated dependencies [e5842b5]
  - @linear/sdk@95.0.0

## 3.2.12

### Patch Changes

- Updated dependencies
  - @linear/sdk@94.0.0

## 3.2.11

### Patch Changes

- a88ff07: chore(deps): update dependency patch versions
- Updated dependencies [a88ff07]
  - @linear/sdk@93.0.1

## 3.2.10

### Patch Changes

- Updated dependencies [44c3fa4]
  - @linear/sdk@93.0.0

## 3.2.9

### Patch Changes

- Updated dependencies [cda6e4e]
  - @linear/sdk@92.0.0

## 3.2.8

### Patch Changes

- Updated dependencies [b5d0ba6]
  - @linear/sdk@91.0.0

## 3.2.7

### Patch Changes

- Updated dependencies [eabc85d]
- Updated dependencies [9ed3244]
  - @linear/sdk@90.0.0

## 3.2.6

### Patch Changes

- Updated dependencies [26b546e]
  - @linear/sdk@89.0.0

## 3.2.5

### Patch Changes

- Updated dependencies [d044ca6]
- Updated dependencies [8c4627d]
- Updated dependencies [ee4b5f9]
  - @linear/sdk@88.3.0

## 3.2.4

### Patch Changes

- Updated dependencies [ef689c9]
  - @linear/sdk@88.2.0

## 3.2.3

### Patch Changes

- Updated dependencies [1e4336d]
- Updated dependencies [62692ff]
  - @linear/sdk@88.1.0

## 3.2.2

### Patch Changes

- Updated dependencies [934b32b]
- Updated dependencies [bf170e4]
- Updated dependencies [d4b9532]
  - @linear/sdk@88.0.0

## 3.2.1

### Patch Changes

- Updated dependencies [4741cf9]
- Updated dependencies [df20561]
- Updated dependencies [440524b]
- Updated dependencies [296beb5]
- Updated dependencies [c128bbb]
  - @linear/sdk@87.0.0

## 3.2.0

### Minor Changes

- cac3f6d: fix(import): stop pre-uploading images via `imageUploadFromUrl` in the Shortcut CSV importer.

### Patch Changes

- Updated dependencies [bd88158]
  - @linear/sdk@86.0.0

## 3.1.7

### Patch Changes

- 66bce60: fix(import): route CSV statuses that match a workflow state of type `duplicate` to the team's canceled state instead of passing the duplicate-type state id to `createIssue`, which the server rejects with `Cannot create an issue in a duplicate state`
- Updated dependencies [fb1f69d]
- Updated dependencies [7f440a4]
- Updated dependencies [fcfb698]
  - @linear/sdk@85.0.0

## 3.1.6

### Patch Changes

- Updated dependencies [e22e0f3]
- Updated dependencies [0ffbefb]
  - @linear/sdk@84.0.0

## 3.1.5

### Patch Changes

- Updated dependencies [f9c9ea6]
- Updated dependencies [eca02b9]
- Updated dependencies [e93813d]
  - @linear/sdk@83.0.0

## 3.1.4

### Patch Changes

- Updated dependencies [d1c3668]
  - @linear/sdk@82.1.0

## 3.1.3

### Patch Changes

- Updated dependencies [1af2a6d]
  - @linear/sdk@82.0.0

## 3.1.2

### Patch Changes

- Updated dependencies [17f460e]
  - @linear/sdk@81.0.0

## 3.1.1

### Patch Changes

- Updated dependencies [6bb36b5]
  - @linear/sdk@80.1.0

## 3.1.0

### Minor Changes

- 21bfb47: Add non-interactive mode to the import CLI with `--api-key`, `--importer`, and `--team` flags for CI/automation use cases

### Patch Changes

- Updated dependencies [2d465ad]
  - @linear/sdk@80.0.0

## 3.0.14

### Patch Changes

- Updated dependencies [5bca505]
  - @linear/sdk@79.0.0

## 3.0.13

### Patch Changes

- Updated dependencies [ab3ddaa]
  - @linear/sdk@78.0.0

## 3.0.12

### Patch Changes

- Updated dependencies [acc6bbf]
  - @linear/sdk@77.0.0

## 3.0.11

### Patch Changes

- Updated dependencies [1ae3744]
  - @linear/sdk@76.0.0

## 3.0.10

### Patch Changes

- Updated dependencies [bd1df73]
  - @linear/sdk@75.0.0

## 3.0.9

### Patch Changes

- Updated dependencies [52d4ae5]
  - @linear/sdk@74.0.0

## 3.0.8

### Patch Changes

- Updated dependencies [cf75e2e]
  - @linear/sdk@73.0.0

## 3.0.7

### Patch Changes

- Updated dependencies [b3a1ed2]
- Updated dependencies [dbbaa78]
- Updated dependencies [78f6cba]
  - @linear/sdk@72.0.0

## 3.0.6

### Patch Changes

- Updated dependencies [d7a2eee]
- Updated dependencies [d2956ef]
  - @linear/sdk@71.0.0

## 3.0.5

### Patch Changes

- Updated dependencies [cf50e66]
  - @linear/sdk@70.0.0

## 3.0.4

### Patch Changes

- Updated dependencies [8f7ef89]
  - @linear/sdk@69.0.0

## 3.0.3

### Patch Changes

- Updated dependencies [820405a]
  - @linear/sdk@68.1.1

## 3.0.2

### Patch Changes

- Updated dependencies [4a8c505]
- Updated dependencies [7f5d131]
- Updated dependencies [850364f]
  - @linear/sdk@68.1.0

## 3.0.1

### Patch Changes

- Updated dependencies [c5398d5]
  - @linear/sdk@68.0.0

## 3.0.0

### Major Changes

- 1097485: Migrate linear-import to tsdown.

  BREAKING CHANGE: `@linear/import` used to export library internals as
  individual files. The library is not being installed by any third-party
  dependency. If you rely on the external exports, please let us know, so
  we can re-expose them.

### Patch Changes

- Updated dependencies [eaef10e]
  - @linear/sdk@67.0.0

## 2.2.49

### Patch Changes

- aa4abf2: Update publish pipeline to use pnpm publish -r
- Updated dependencies [aa4abf2]
  - @linear/sdk@66.0.1

## 2.2.48

### Patch Changes

- Updated dependencies [4767210]
  - @linear/sdk@66.0.0

## 2.2.47

### Patch Changes

- cc5cff7: Fixed GitLab import to handle estimates correctly
- Updated dependencies [cad223e]
- Updated dependencies [cad223e]
- Updated dependencies [cad223e]
- Updated dependencies [cad223e]
- Updated dependencies [cad223e]
- Updated dependencies [cad223e]
  - @linear/sdk@65.2.0

## 2.2.46

### Patch Changes

- Updated dependencies [3af98e1]
- Updated dependencies [4aa0311]
- Updated dependencies [c87d844]
- Updated dependencies [570529f]
  - @linear/sdk@65.0.0

## 2.2.45

### Patch Changes

- Updated dependencies [d535751]
  - @linear/sdk@64.0.0

## 2.2.44

### Patch Changes

- 97292f1: Use more consistent readme formatting for importer

## 2.2.43

### Patch Changes

- Updated dependencies [8fd4df9]
  - @linear/sdk@63.0.0

## 2.2.42

### Patch Changes

- Updated dependencies [ec18151]
- Updated dependencies [e7529e7]
  - @linear/sdk@62.0.0

## 2.2.41

### Patch Changes

- 4ae6010: chore(deps): update dependency patch versions
- Updated dependencies [4ae6010]
- Updated dependencies [4c5acd5]
  - @linear/sdk@61.0.0

## 2.2.40

### Patch Changes

- d045e58: Fix CSV import when Labels field is omitted

## 2.2.39

### Patch Changes

- 7ae1128: chore(deps): update dependency patch versions
- Updated dependencies [7ae1128]
- Updated dependencies [a4c0822]
- Updated dependencies [a8f03ca]
  - @linear/sdk@60.0.0

## 2.2.38

### Patch Changes

- 340065a: chore(deps): update dependency patch versions
- Updated dependencies [340065a]
- Updated dependencies [8a2105d]
- Updated dependencies [695cb48]
- Updated dependencies [10828cf]
  - @linear/sdk@59.0.0

## 2.2.37

### Patch Changes

- 44816c9: chore(deps): update dependency patch versions
- Updated dependencies [44816c9]
- Updated dependencies [b94260a]
  - @linear/sdk@58.1.0

## 2.2.36

### Patch Changes

- 3cb2b07: chore(deps): update dependency patch versions
- Updated dependencies [3cb2b07]
- Updated dependencies [b7d909b]
  - @linear/sdk@58.0.0

## 2.2.35

### Patch Changes

- ce51e20: chore(deps): update dependency patch versions
- Updated dependencies [ce51e20]
- Updated dependencies [d6d3496]
- Updated dependencies [d6d3496]
  - @linear/sdk@57.0.0

## 2.2.34

### Patch Changes

- 38c80cd: chore(deps): update dependency patch versions
- Updated dependencies [38c80cd]
- Updated dependencies [7c51d32]
- Updated dependencies [e7a8faa]
  - @linear/sdk@56.0.0

## 2.2.33

### Patch Changes

- dd59709: chore(deps): update dependency patch versions
- Updated dependencies [dd59709]
- Updated dependencies [70ccd6f]
  - @linear/sdk@55.2.1

## 2.2.32

### Patch Changes

- 1c5ed69: chore(deps): update dependency patch versions
- Updated dependencies [1c5ed69]
- Updated dependencies [913358f]
- Updated dependencies [12c47d3]
  - @linear/sdk@55.1.0

## 2.2.31

### Patch Changes

- 3556a81: chore(deps): update dependency patch versions
- Updated dependencies [3556a81]
- Updated dependencies [91cd76a]
- Updated dependencies [3fcb764]
  - @linear/sdk@55.0.0

## 2.2.30

### Patch Changes

- 107dd48: chore(deps): update dependency patch versions
- Updated dependencies [107dd48]
- Updated dependencies [a1cd050]
  - @linear/sdk@54.0.0

## 2.2.29

### Patch Changes

- d55dd52: chore(deps): update dependency patch versions
- Updated dependencies [d55dd52]
- Updated dependencies [4b6e659]
- Updated dependencies [4b6e659]
  - @linear/sdk@53.0.0

## 2.2.28

### Patch Changes

- 3679b4c: chore(deps): update dependency patch versions
- Updated dependencies [3679b4c]
- Updated dependencies [e7e9f8d]
- Updated dependencies [e52c909]
- Updated dependencies [54b6ae3]
  - @linear/sdk@52.1.0

## 2.2.27

### Patch Changes

- 91bbbdb: chore(deps): update dependency patch versions
- Updated dependencies [91bbbdb]
- Updated dependencies [29b5e22]
  - @linear/sdk@52.0.0

## 2.2.26

### Patch Changes

- 70dc0fb: chore(deps): update dependency patch versions
- 6c6f54d: chore: update import readme about gitlab
- Updated dependencies [70dc0fb]
- Updated dependencies [33b8dba]
  - @linear/sdk@51.1.0

## 2.2.25

### Patch Changes

- ca2f367: chore(deps): update dependency patch versions
- Updated dependencies [ca2f367]
- Updated dependencies [bf00d1f]
  - @linear/sdk@51.0.0

## 2.2.24

### Patch Changes

- Updated dependencies [8e21093]
  - @linear/sdk@50.0.0

## 2.2.23

### Patch Changes

- 19866f7: chore(deps): update dependency patch versions
- Updated dependencies [19866f7]
- Updated dependencies [ec50c02]
  - @linear/sdk@49.0.0

## 2.2.22

### Patch Changes

- 34ab0d7: chore(deps): update dependency patch versions
- Updated dependencies [34ab0d7]
- Updated dependencies [5b92b19]
- Updated dependencies [e25ae0f]
- Updated dependencies [e25ae0f]
  - @linear/sdk@48.0.0

## 2.2.21

### Patch Changes

- bff712d: chore(deps): update dependency patch versions
- Updated dependencies [bff712d]
- Updated dependencies [57e6456]
  - @linear/sdk@47.0.0

## 2.2.20

### Patch Changes

- Updated dependencies [9bfa9aa]
  - @linear/sdk@46.0.0

## 2.2.19

### Patch Changes

- 56a0f2f: chore(deps): update dependency patch versions
- Updated dependencies [56a0f2f]
- Updated dependencies [4034c23]
  - @linear/sdk@45.4.0

## 2.2.18

### Patch Changes

- 5231b52: chore(deps): update dependency patch versions
- Updated dependencies [5231b52]
- Updated dependencies [0e44078]
  - @linear/sdk@45.0.0

## 2.2.17

### Patch Changes

- Updated dependencies [788127e]
- Updated dependencies [788127e]
  - @linear/sdk@44.0.0

## 2.2.16

### Patch Changes

- Updated dependencies [3ea227f]
- Updated dependencies [3ea227f]
  - @linear/sdk@43.0.0

## 2.2.15

### Patch Changes

- edf2099: chore(deps): update dependency patch versions
- Updated dependencies [edf2099]
- Updated dependencies [511faef]
- Updated dependencies [511faef]
  - @linear/sdk@42.0.0

## 2.2.14

### Patch Changes

- 1084f2a: chore(deps): update dependency patch versions
- Updated dependencies [1084f2a]
- Updated dependencies [3ffb7c3]
  - @linear/sdk@41.0.0

## 2.2.13

### Patch Changes

- 59123ce: chore(deps): update dependency patch versions
- Updated dependencies [59123ce]
- Updated dependencies [687ee7f]
- Updated dependencies [426d39e]
  - @linear/sdk@40.0.0

## 2.2.12

### Patch Changes

- b8d5351: feat: gracefully handle usage limit
- Updated dependencies [b8d5351]
  - @linear/sdk@39.2.1

## 2.2.11

### Patch Changes

- 0320fae: Any label group that is created needs to set isGroup: true during creation.

## 2.2.10

### Patch Changes

- ebe4595: Handle multiple checklists for single Trello card

## 2.2.9

### Patch Changes

- afa5a82: chore(deps): update dependency patch versions
- Updated dependencies [afa5a82]
  - @linear/sdk@39.1.1

## 2.2.8

### Patch Changes

- 5324c92: chore(deps): update dependency patch versions
- ae6f8c4: fix: use flat keys to parse Pivotal CSVs
- Updated dependencies [5324c92]
- Updated dependencies [b544d47]
- Updated dependencies [671674a]
  - @linear/sdk@39.0.0

## 2.2.7

### Patch Changes

- Updated dependencies [a7547e7]
  - @linear/sdk@38.0.0

## 2.2.6

### Patch Changes

- Updated dependencies [a188f45]
  - @linear/sdk@37.0.0

## 2.2.5

### Patch Changes

- 549b975: chore(deps): update dependency patch versions
- Updated dependencies [549b975]
- Updated dependencies [8ce8947]
  - @linear/sdk@36.0.0

## 2.2.4

### Patch Changes

- 29d4834: chore(deps): update dependency patch versions
- 787fe41: fix: update Linear API key page URL
- Updated dependencies [29d4834]
- Updated dependencies [615cc5a]
- Updated dependencies [9b0b6a2]
- Updated dependencies [787fe41]
  - @linear/sdk@35.0.0

## 2.2.3

### Patch Changes

- Updated dependencies [81da49e]
  - @linear/sdk@34.0.0

## 2.2.2

### Patch Changes

- 7e8e279: fix: guard against missing empty arrays in trello json
- 88f267e: fix: duplicate label error when importing to the same team
- 1e91bc1: fix: normalize label names to prevent duplicates

## 2.2.1

### Patch Changes

- Updated dependencies [b1f690d]
  - @linear/sdk@33.0.0

## 2.2.0

### Minor Changes

- df7cea6: feat: add gitlab csv importer, support label groups

## 2.1.1

### Patch Changes

- Updated dependencies [58ec5c8]
  - @linear/sdk@32.0.0

## 2.1.0

### Minor Changes

- bb59062: feat: add support for issue estimates in CLI importer

### Patch Changes

- Updated dependencies [f597059]
  - @linear/sdk@31.0.0

## 2.0.3

### Patch Changes

- Updated dependencies [aa40717]
  - @linear/sdk@30.0.0

## 2.0.2

### Patch Changes

- Updated dependencies [0883b70]
  - @linear/sdk@29.0.0

## 2.0.1

### Patch Changes

- 47c0d7a: chore(deps): update dependency patch versions
- Updated dependencies [47c0d7a]
  - @linear/sdk@28.0.1

## 2.0.0

### Major Changes

- c75006a: feat: add support for `completedAt` date in CLI importer

### Patch Changes

- 02e0e45: chore(deps): update dependency patch versions
- Updated dependencies [02e0e45]
- Updated dependencies [5ad9b3d]
- Updated dependencies [1298845]
- Updated dependencies [deab8df]
  - @linear/sdk@28.0.0

## 1.14.5

### Patch Changes

- 59d7201: chore(deps): update dependency patch versions
- Updated dependencies [59d7201]
- Updated dependencies [4649f00]
  - @linear/sdk@27.0.0

## 1.14.4

### Patch Changes

- 57f72fc: chore(deps): update dependency patch versions
- Updated dependencies [57f72fc]
- Updated dependencies [2d6eddb]
  - @linear/sdk@26.0.0

## 1.14.3

### Patch Changes

- a293329: chore(deps): update dependency patch versions
- 127c08f: fix(import): ensure that Markdown images are on their own line
- Updated dependencies [a293329]
- Updated dependencies [f519a84]
  - @linear/sdk@25.0.0

## 1.14.2

### Patch Changes

- bbbe1e7: chore(deps): update dependency patch versions
- ad5aca4: feat(import): handle `issueCreate` rate limit
- Updated dependencies [bbbe1e7]
- Updated dependencies [8838400]
  - @linear/sdk@24.0.0

## 1.14.1

### Patch Changes

- a3625a1: chore(deps): update dependency patch versions
- Updated dependencies [a3625a1]
- Updated dependencies [f6db6a9]
  - @linear/sdk@23.0.0

## 1.14.0

### Minor Changes

- 80cb7a2: fix: strip leading single quotes from Linear CSVs before importing

## 1.13.1

### Patch Changes

- 0a27576: chore(deps): update dependency patch versions
- Updated dependencies [0a27576]
- Updated dependencies [684ea7f]
- Updated dependencies [023ca5d]
  - @linear/sdk@22.0.0

## 1.13.0

### Minor Changes

- 2425171: enable mapping Trello lists to Linear workflow states

### Patch Changes

- f52a85f: chore(deps): update dependency patch versions
- Updated dependencies [f52a85f]
- Updated dependencies [b9ef98d]
- Updated dependencies [8d21ed1]
  - @linear/sdk@21.0.0

## 1.12.2

### Patch Changes

- 38f50d7: chore(deps): update dependency patch versions
- Updated dependencies [38f50d7]
- Updated dependencies [6c91afd]
- Updated dependencies [68026c8]
- Updated dependencies [6c91afd]
- Updated dependencies [6c91afd]
  - @linear/sdk@20.0.0

## 1.12.1

### Patch Changes

- 9ed01fe: chore(deps): update dependency patch versions
- Updated dependencies [9ed01fe]
- Updated dependencies [ed56f64]
  - @linear/sdk@19.3.0

## 1.12.0

### Minor Changes

- 37d1923: feat: add spinners and progress bar

### Patch Changes

- 8bb1e78: chore(deps): update dependency patch versions
- Updated dependencies [8bb1e78]
- Updated dependencies [a9fe3ae]
  - @linear/sdk@19.2.0

## 1.11.0

### Minor Changes

- 37c0d1c: fix: map assignees by email before name

### Patch Changes

- a2b3f67: chore(deps): update dependency patch versions
- 46e881c: fix: properly paginate teams and users in CLI importer
- Updated dependencies [a2b3f67]
  - @linear/sdk@19.1.1

## 1.10.4

### Patch Changes

- 15bb49c: chore(deps): update dependency patch versions
- Updated dependencies [15bb49c]
- Updated dependencies [81aec6f]
- Updated dependencies [2c7168c]
  - @linear/sdk@19.0.0

## 1.10.3

### Patch Changes

- c68d487: chore(deps): update dependency patch versions
- Updated dependencies [c68d487]
- Updated dependencies [d9818fd]
- Updated dependencies [42627d3]
  - @linear/sdk@18.1.0

## 1.10.2

### Patch Changes

- d8c54d5: chore(deps): update dependency patch versions
- b23ab33: fix: revert CSV delimiter change
- Updated dependencies [d8c54d5]
- Updated dependencies [5281b01]
  - @linear/sdk@18.0.0

## 1.10.1

### Patch Changes

- 7477da0: chore(deps): update dependency patch versions
- Updated dependencies [7477da0]
  - @linear/sdk@17.0.1

## 1.10.0

### Minor Changes

- 816094f: feat: use issue.createdAt when creating issues

### Patch Changes

- ec73c7a: chore(deps): update dependency patch versions
- 028ddbc: fix: do not use .children call to check if label is a group
- Updated dependencies [ec73c7a]
- Updated dependencies [3fb7809]
  - @linear/sdk@17.0.0

## 1.9.9

### Patch Changes

- 7c0ac18: chore(deps): update dependency patch versions
- Updated dependencies [7c0ac18]
- Updated dependencies [5247c8e]
  - @linear/sdk@16.0.0

## 1.9.8

### Patch Changes

- 6aaaa4a: chore(deps): update dependency patch versions
- 6e6639e: fix: specify CSV delimiter
- Updated dependencies [6aaaa4a]
  - @linear/sdk@15.0.1

## 1.9.7

### Patch Changes

- Updated dependencies [ce124ff]
- Updated dependencies [eb7ec35]
  - @linear/sdk@15.0.0

## 1.9.6

### Patch Changes

- f1ca7e1: chore(deps): update dependency patch versions
- Updated dependencies [f1ca7e1]
- Updated dependencies [8543031]
- Updated dependencies [739f63d]
- Updated dependencies [bd665fc]
- Updated dependencies [739f63d]
  - @linear/sdk@14.0.0

## 1.9.5

### Patch Changes

- 8fc3a19: chore(deps): update dependency patch versions
- Updated dependencies [8fc3a19]
- Updated dependencies [05652cb]
- Updated dependencies [31cb243]
  - @linear/sdk@13.0.0

## 1.9.4

### Patch Changes

- 6119e7a: chore(deps): update dependency patch versions
- 3e0ce98: fix: Trello import should not fail when a comment creator is missing from import data
- 0c71792: fix: paginate over existing labels, dedupe imported issues labels
- Updated dependencies [6119e7a]
- Updated dependencies [12375bc]
  - @linear/sdk@12.0.0

## 1.9.3

### Patch Changes

- 0e1b3e0: chore(deps): update dependency patch versions
- Updated dependencies [0e1b3e0]
- Updated dependencies [d6c861c]
  - @linear/sdk@11.0.0

## 1.9.2

### Patch Changes

- ad7033f: chore(deps): update dependency patch versions
- Updated dependencies [ad7033f]
- Updated dependencies [adfd13d]
- Updated dependencies [7d5b66b]
- Updated dependencies [0639cfb]
- Updated dependencies [57210a2]
- Updated dependencies [d18a4d1]
  - @linear/sdk@10.0.0

## 1.9.1

### Patch Changes

- 11d3074: chore(deps): update dependency patch versions
- Updated dependencies [11d3074]
  - @linear/sdk@9.0.1

## 1.9.0

### Minor Changes

- 2bea2a8: Added provided assignee option during import

### Patch Changes

- Updated dependencies [4a95929]
- Updated dependencies [e049794]
  - @linear/sdk@9.0.0

## 1.8.0

### Minor Changes

- 9d87b5c: Add support for workspace-level and group labels

### Patch Changes

- Updated dependencies [878bac2]
  - @linear/sdk@8.0.0

## 1.7.7

### Patch Changes

- bb61209: chore(deps): update dependency patch versions
- f5d1633: Downgrade chalk to 4.x
- Updated dependencies [bb61209]
- Updated dependencies [b194ff7]
  - @linear/sdk@7.0.1

## 1.7.6

### Patch Changes

- 918c617: chore(deps): update dependency patch versions
- Updated dependencies [918c617]
- Updated dependencies [a6f13f2]
- Updated dependencies [87a996c]
  - @linear/sdk@7.0.0

## 1.7.5

### Patch Changes

- 8806bf1: chore(deps): update dependency patch versions
- Updated dependencies [8806bf1]
- Updated dependencies [e76fab7]
  - @linear/sdk@6.0.0

## 1.7.4

### Patch Changes

- e485d5f: chore(deps): update dependency patch versions
- Updated dependencies [e485d5f]
- Updated dependencies [fa27be6]
- Updated dependencies [8ffdc08]
  - @linear/sdk@5.0.0

## 1.7.3

### Patch Changes

- f133224: chore(deps): update dependency patch versions
- Updated dependencies [f133224]
- Updated dependencies [5bf2b65]
  - @linear/sdk@4.0.0

## 1.7.2

### Patch Changes

- 3da83aa: chore(deps): update dependency patch versions
- Updated dependencies [3da83aa]
- Updated dependencies [38e9a81]
- Updated dependencies [db79eac]
- Updated dependencies [a61a9f9]
- Updated dependencies [cc8b57b]
  - @linear/sdk@3.0.0

## 1.7.1

### Patch Changes

- 658d50f: chore(deps): update dependency patch versions
- Updated dependencies [658d50f]
- Updated dependencies [1b163bc]
- Updated dependencies [3b08e37]
  - @linear/sdk@2.6.0

## 1.7.0

### Minor Changes

- df6d97e: Add --version command argument

### Patch Changes

- 5ab451c: chore(deps): update dependency patch versions
- Updated dependencies [5ab451c]
- Updated dependencies [08697ed]
- Updated dependencies [e9e1c69]
  - @linear/sdk@2.5.0

## 1.6.3

### Patch Changes

- 3b943fb: chore(deps): update dependency patch versions
- bdf4a90: @linear/import is now using @linear/sdk@2.3.0
- Updated dependencies [3b943fb]
  - @linear/sdk@2.3.1

## 1.6.2

### Patch Changes

- e9489d3: chore(deps): update dependency patch versions
- 4254b6a: Edit rollup config for dev
- Updated dependencies [e9489d3]
- Updated dependencies [8c5225b]
- Updated dependencies [9917a58]
- Updated dependencies [8c5225b]
- Updated dependencies [8c5225b]
- Updated dependencies [4254b6a]
  - @linear/sdk@2.2.0

## 1.6.1

### Patch Changes

- 921a28b: chore(deps): update dependency patch versions
- Updated dependencies [921a28b]
- Updated dependencies [edf0c13]
- Updated dependencies [edf0c13]
- Updated dependencies [21b3b4f]
  - @linear/sdk@2.1.0

## 1.6.0

### Minor Changes

- 5604ab9: Use prefixed mutations

### Patch Changes

- dec5d48: fix: improve import cli success message
- 5e25484: chore(import): rename Clubhouse -> Shortcut
- 980454f: Removed deprecated rollup plugin `rollup-plugin-size-snapshot`
- Updated dependencies [5604ab9]
- Updated dependencies [2c682eb]
- Updated dependencies [2457fd0]
- Updated dependencies [5604ab9]
- Updated dependencies [5604ab9]
- Updated dependencies [980454f]
  - @linear/sdk@2.0.0

## 1.5.17

### Patch Changes

- 7ed6900: feat(import): Updating import README
- Updated dependencies [91374ca]
  - @linear/sdk@1.21.0

## 1.5.16

### Patch Changes

- e789ac8: feat(import): add attachments to issue description for Trello imports
- Updated dependencies [9476c32]
  - @linear/sdk@1.20.0

## 1.5.15

### Patch Changes

- d3badec: chore(deps): update dependency patch versions
- Updated dependencies [d3badec]
- Updated dependencies [90de5e9]
  - @linear/sdk@1.18.0

## 1.5.14

### Patch Changes

- 6026ee9: Fix attachmentIssue query used for parent fields
- 4611ee8: feat(import): adding checklists and comments to Trello import
- Updated dependencies [6026ee9]
  - @linear/sdk@1.16.1

## 1.5.13

### Patch Changes

- 1be7221: Fix doc comment and rename variable in JiraCsvImporter.ts
- Updated dependencies [1b61c0a]
- Updated dependencies [1b61c0a]
- Updated dependencies [1b61c0a]
- Updated dependencies [1b61c0a]
- Updated dependencies [1b61c0a]
- Updated dependencies [1b61c0a]
- Updated dependencies [aa42eec]
  - @linear/sdk@1.16.0

## 1.5.12

### Patch Changes

- 7f054e3: chore(deps): update dependency patch versions
- Updated dependencies [7f054e3]
- Updated dependencies [8c7fb4b]
- Updated dependencies [207353d]
- Updated dependencies [94af540]
- Updated dependencies [94af540]
  - @linear/sdk@1.15.0

## 1.5.11

### Patch Changes

- fd2915c: fix(query): do not match queries unless all required args are present in the response object
- Updated dependencies [fd2915c]
- Updated dependencies [fd2915c]
  - @linear/sdk@1.14.0

## 1.5.10

### Patch Changes

- 56c1a6c: chore(deps): update dependency patch versions
- df71ee5: Fix typescript type check
- Updated dependencies [56c1a6c]
- Updated dependencies [8553690]
- Updated dependencies [df71ee5]
  - @linear/sdk@1.13.0

## 1.5.9

### Patch Changes

- e3c045c: chore(deps): update dependency patch versions
- Updated dependencies [e3c045c]
  - @linear/sdk@1.12.1

## 1.5.8

### Patch Changes

- d29d7b1: feat(import): transferring Linear to Linear CSV importer from old repo
- Updated dependencies [8533968]
  - @linear/sdk@1.12.0

## 1.5.7

### Patch Changes

- 387ff7f: chore(deps): update dependency patch versions
- 3333d1a: feat(import): added option to discard archived lists with the Trello JSON file import.
- Updated dependencies [387ff7f]
- Updated dependencies [19a8db2]
- Updated dependencies [b3d86d1]
  - @linear/sdk@1.11.0

## 1.5.6

### Patch Changes

- 261a562: feat(import): adding due dates to Asana importer

## 1.5.5

### Patch Changes

- ef6ca3b: fix(import): create name for Trello labels with no name
- Updated dependencies [7a42d64]
- Updated dependencies [4976448]
  - @linear/sdk@1.9.0

## 1.5.4

### Patch Changes

- 7bf0153: chore(release): use npm token from secrets
- Updated dependencies [7bf0153]
  - @linear/sdk@1.8.3

## 1.5.3

### Patch Changes

- 111595f: chore(publish): use changeset access public
- Updated dependencies [111595f]
  - @linear/sdk@1.8.2

## 1.5.2

### Patch Changes

- 867d226: chore(release): bump changeset
- 80561d9: chore(release): fix release environment
- Updated dependencies [867d226]
- Updated dependencies [80561d9]
  - @linear/sdk@1.8.1

## 1.5.1

### Patch Changes

- f384cdb: Bump changeset
- Updated dependencies [302b0e2]
- Updated dependencies [47cdc52]
- Updated dependencies [f384cdb]
  - @linear/sdk@1.8.0

## 1.5.0

### Minor Changes

- bcec326: Add mutations to models

### Patch Changes

- 104f54f: Update to master
- Updated dependencies [104f54f]
- Updated dependencies [bcec326]
  - @linear/sdk@1.6.0

## 1.4.9

### Patch Changes

- Update readmes
- Updated dependencies [undefined]
  - @linear/sdk@1.5.3

## 1.4.8

### Patch Changes

- Output cli entry to bin

## 1.4.7

### Patch Changes

- Update import from deprecated repo
- Updated dependencies [undefined]
  - @linear/sdk@1.5.2

## 1.4.6

### Patch Changes

- Bundle with rollup

## 1.4.5

### Patch Changes

- Add link from auth error to api settings
- Updated dependencies [undefined]
  - @linear/sdk@1.4.5

## 1.4.4

### Patch Changes

- Update dependencies for tsc resolution
- Updated dependencies [undefined]
  - @linear/sdk@1.4.4

## 1.4.3

### Patch Changes

- Package dependencies with build output
- Updated dependencies [undefined]
  - @linear/sdk@1.4.3

## 1.4.2

### Patch Changes

- Bump packages
- Updated dependencies [undefined]
  - @linear/sdk@1.4.2

## 1.4.1

### Patch Changes

- Add changeset
- Updated dependencies [undefined]
  - @linear/sdk@1.4.1

## 1.4.0

### Minor Changes

- a24f725: Test release action

### Patch Changes

- 25e40c8: Test bump
- b36cd12: Test changeset action
- bc1394a: Remove local dependency
- ab58795: Test bump
- Updated dependencies [25e40c8]
- Updated dependencies [b36cd12]
- Updated dependencies [bc1394a]
- Updated dependencies [ab58795]
- Updated dependencies [a24f725]
  - @linear/sdk@1.4.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.3.1](https://github.com/linearapp/linear/compare/v1.3.0...v1.3.1) (2021-02-15)

**Note:** Version bump only for package @linear/import

# 1.3.0 (2021-02-15)

### Features

- **sdk:** merge client and sdk packages ([ba1dcf5](https://github.com/linearapp/linear/commit/ba1dcf5b93c719ab5676e73260744ef727a9dcdb))

## [1.0.7](https://github.com/linearapp/linear/compare/@linear/import@1.0.6...@linear/import@1.0.7) (2021-02-12)

**Note:** Version bump only for package @linear/import

## [1.0.6](https://github.com/linearapp/linear/compare/@linear/import@1.0.5...@linear/import@1.0.6) (2021-02-12)

**Note:** Version bump only for package @linear/import

## [1.0.5](https://github.com/linearapp/linear/compare/@linear/import@1.0.4...@linear/import@1.0.5) (2021-02-12)

**Note:** Version bump only for package @linear/import

## [1.0.4](https://github.com/linearapp/linear/compare/@linear/import@1.0.3...@linear/import@1.0.4) (2021-02-12)

**Note:** Version bump only for package @linear/import

## [1.0.3](https://github.com/linearapp/linear/compare/@linear/import@1.0.1...@linear/import@1.0.3) (2021-02-12)

**Note:** Version bump only for package @linear/import

## 1.0.1 (2021-02-12)

**Note:** Version bump only for package @linear/import
