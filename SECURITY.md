# Security Policy

Supported version: v0.1.0, the initial public release.

Known limits: five minute recording limit is browser only, server upload has no size limit type filter duration check authentication rate limit or quota so direct posts bill both model passes, silent recordings bill too, every recording labelled webm whatever container the browser produced with no format or support check, raw transcript returned by server and discarded by page so cleanup cannot be verified, new recordings replace edited drafts without warning, no autosave download history or export beyond copy, formatted text inserted as raw markup, no consent or provider notice in the page, failed transcription leaves the uploaded recording on disk, no cancel timeout or stage progress, status and editor not screen reader ready, auto stop timeout never cleared so an old timer can stop a later recording, no pause level meter device picker or voice memo upload, older hardcoded models, test asserts one plus one only. Do not expose it publicly on your own key until server limits and raw review exist.

Report vulnerabilities through the repository issue tracker without sensitive details, or contact the maintainer through his public profile.
