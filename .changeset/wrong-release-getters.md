---
"@linear/codegen-doc": patch
"@linear/codegen-sdk": patch
"@linear/sdk": major
---

Stop returning unrelated releases from model fields.

- `AccessKeyReleasePayload.release` is now the release from the mutation's response, as an object instead of a promise. It used to request the pipeline's latest release.
- `ReleaseNote.releases`, `IssueHistory.addedToReleases` and `IssueHistory.removedFromReleases` are removed. They returned an unfiltered release search. `IssueHistory` still has the release IDs in `addedToReleaseIds` and `removedFromReleaseIds`. To list the releases of a note, request `releaseNote(id: $id) { releases { id name } }` with `client.client.rawRequest`.
