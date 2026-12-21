---
"@linear/sdk": patch
"@linear/codegen-sdk": patch
---

Keep a connection's `pageInfo.endCursor` when `fetchNext()` returns an empty page instead of moving it back to the start cursor
