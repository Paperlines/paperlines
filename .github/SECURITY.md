# Security policy

## Supported versions

Only the [latest release](https://github.com/Paperlines/paperlines/releases/latest) receives security fixes. Installed apps offer updates when they open.

## Reporting a vulnerability

Please report security problems privately, not in a public issue.

Use **Security → Report a vulnerability** on the [repository](https://github.com/Paperlines/paperlines/security/advisories/new). Include what you found, the version and system, and steps to reproduce it. Leave out the contents of your real library.

You can expect an acknowledgement within a few days, and a fix or a plan once the problem is confirmed. You will be credited in the release notes unless you prefer not to be.

## What is in scope

Paperlines runs on your computer and keeps your library there. Reports are most useful for things like:

- reading or writing files outside the library folder, or modifying original PDFs;
- the browser extension's native-messaging bridge, or the built-in MCP server, accepting requests it shouldn't;
- anything that sends personal data to a service, or makes network requests when offline mode is on;
- unsafe handling of imported files (BibTeX, RIS, Zotero data, PDFs, EPUBs).

See [docs/privacy.md](../docs/privacy.md) for what the app does and doesn't send.
