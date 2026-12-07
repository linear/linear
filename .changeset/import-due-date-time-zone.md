---
"@linear/import": patch
---

fix(import): keep the day of Asana and GitLab due dates when the import runs in a time zone behind UTC, and skip a due date that isn't a date instead of stopping the import.
