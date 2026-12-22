<p align="center">
  <img src="web/public/img/logo.png" alt="ihasmail" width="150">
</p>

<p align="center">
  <strong><a href="https://demo.inbuxa.org">See ihasmail's successor in the inbuxa demo</a></strong><br>
  <sub>ihasmail ends on 7 January 2027. The demo runs inbuxa Webmail, which grew out of ihasmail, against an invented mailbox: no sign-up, nothing real, nothing kept.</sub>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: AGPL-3.0-or-later" src="https://img.shields.io/badge/license-AGPL--3.0--or--later-2dd4bf?style=flat-square"></a>
  <a href="https://stalw.art" target="_blank" rel="noreferrer"><img alt="Supports Stalwart 0.16.27 and 1.0 to 1.2" src="https://img.shields.io/badge/Stalwart-0.16.27%20%7C%201.0%20%E2%80%93%201.2-6366f1?style=flat-square"></a>
  <a href="https://docs.ihasmail.org" target="_blank" rel="noreferrer"><img alt="Documentation: docs.ihasmail.org" src="https://img.shields.io/badge/docs-docs.ihasmail.org-0ea5e9?style=flat-square"></a>
  <a href="https://coffeylabs.org" target="_blank" rel="noreferrer"><img alt="by Coffey Labs" src="https://img.shields.io/badge/by-Coffey%20Labs-0f766e?style=flat-square"></a>
  <a href="https://community.coffeylabs.org/c/ihasmail/9" target="_blank" rel="noreferrer"><img alt="Forum: community.coffeylabs.org" src="https://img.shields.io/badge/forum-community.coffeylabs.org-0f766e?style=flat-square"></a>
  <a href="https://discord.gg/nqcY4TKfAn" target="_blank" rel="noreferrer"><img alt="Chat on Discord" src="https://img.shields.io/discord/1523538164084637797?label=discord&logo=discord&logoColor=white&color=5865f2&style=flat-square"></a>
</p>

# ihasmail

> [!IMPORTANT]
> **ihasmail ends on 7 January 2027.** Until then it gets security fixes, and fixes
> for anything that breaks on the Stalwart versions it's tested on today. No
> new features, and no weekly releases. After that date the repository is
> archived and gets no more fixes.
> Its successor is the webmail in [inbuxa](https://inbuxa.org), which you can
> try in the [inbuxa demo](https://demo.inbuxa.org/). The
> [move to inbuxa](https://docs.ihasmail.org/moving-to-inbuxa/) explains how to get there, and
> [this forum post](https://community.coffeylabs.org/t/ihasmail-ends-on-7-january-2027/487) explains why.
>
> **Was that the right call?** If you use ihasmail,
> [vote on its future](https://community.coffeylabs.org/t/was-i-too-hasty-in-ending-ihasmail/537) by 3 January. Until a decision is posted there, the
> plan above stands.

> [!NOTE]
> Development happens on [git.coffeylabs.org/coffey-labs/ihasmail](https://git.coffeylabs.org/coffey-labs/ihasmail); the copy on GitHub is a read-only mirror.
> Report issues at **[git.coffeylabs.org/coffey-labs/ihasmail/issues](https://git.coffeylabs.org/coffey-labs/ihasmail/issues)**, join discussions at **[community.coffeylabs.org](https://community.coffeylabs.org)**, or chat on **[Discord](https://discord.gg/nqcY4TKfAn)**.

**Immutable webmail for [Stalwart Mail Server](https://stalw.art).** Mail,
calendars, contacts, files and filters in one app that works as well on a phone
as on a desktop — and a container with nothing to persist.

ihasmail talks only JMAP to Stalwart. There is no database, no IMAP or SMTP,
and with `IMMUTABLE=1` no writable filesystem either: everything durable,
settings included, belongs to Stalwart, so the container is disposable.

| | |
| --- | --- |
| 🌐 **[ihasmail.org](https://ihasmail.org)** | What it is, what it looks like, the full feature list |
| 📘 **[docs.ihasmail.org](https://docs.ihasmail.org)** | [Installing](https://docs.ihasmail.org/install/) · [Configuring](https://docs.ihasmail.org/configure/) · [Using it](https://docs.ihasmail.org/using/) · [Shortcuts](https://docs.ihasmail.org/shortcuts/) · [Rebranding](https://docs.ihasmail.org/rebranding/) · [Troubleshooting](https://docs.ihasmail.org/troubleshooting/) |
| 📋 **[FEATURES.md](FEATURES.md)** | Everything it does, feature by feature, with the capability each one needs |
| 🧪 **[KNOWN-ISSUES.md](KNOWN-ISSUES.md)** | What was verified live, and where Stalwart departs from a spec |
| 🛣 **[ROADMAP.md](ROADMAP.md)** | What ihasmail does not do, and why |

## Screenshots

| | |
| --- | --- |
| **Inbox & conversation (dark)** ![Inbox, dark theme](screenshots/inbox-dark.jpg) | **Inbox & conversation (light)** ![Inbox, light theme](screenshots/inbox-light.jpg) |
| **Composer** ![Composer](screenshots/compose.jpg) | **Calendar** ![Calendar](screenshots/calendar.jpg) |
| **Contacts** ![Contacts](screenshots/contacts.jpg) | **Sieve filter builder** ![Filters](screenshots/filters.jpg) |

Taken against the built-in mock with sample data. More, including the phone
layout, on [ihasmail.org](https://ihasmail.org/#screenshots).

## What's in it

- **Mail** — conversations, labels, search operators, keyboard shortcuts, scheduled and undo send, invitations and RSVP, filters made from a message
- **Calendar** — month, week, day and agenda views, recurrence, attendees and free-busy
- **Contacts** — address books, groups, vCard import and export
- **Files** — browse, upload, move, share
- **Signature checking** — S/MIME signed mail verified as you read it
- **Settings that follow the account**, kept in the account's own storage on Stalwart
- **On a phone** — swipe to archive or delete, pull to refresh, hold to select
- **Administration** — a dashboard, accounts, groups, mailing lists, roles, tenants and domains, each shown only when the Stalwart role allows it
- **Eleven interface languages and twelve themes** — Dutch and Turkish come from native speakers; the other eight translations are marked Beta until one has read them
- **Platform** — installable PWA, Web Push, `mailto:` handler, no credentials in the browser, strict CSP

The long version is [FEATURES.md](FEATURES.md) and
[ihasmail.org](https://ihasmail.org/#features).

## Requirements

**Stalwart 0.16 or newer** — sign-in refuses anything older, by name. On
Stalwart 1.0 or newer you need ihasmail v2026.10.30 or newer. Which versions are
supported is under [Support](#support); what changed in each Stalwart release
is in [KNOWN-ISSUES.md](KNOWN-ISSUES.md).

- **On Stalwart 0.15?** [stalwart-migrator](https://git.coffeylabs.org/coffey-labs/stalwart-migrator) upgrades it in place to 0.16.27, which is also what inbuxa imports. It ends with ihasmail on 7 January 2027.

## Support

ihasmail ends on 7 January 2027. Until then it gets security fixes, and fixes for
anything that breaks on the Stalwart versions below. No new features. After
that date it gets no fixes at all. See [moving to inbuxa](https://docs.ihasmail.org/moving-to-inbuxa/).

| Stalwart | Status |
| --- | --- |
| 1.0.x – 1.2.x | Supported, with ihasmail v2026.10.30 or newer |
| 0.16.27 | Supported |
| 0.16.0 – 0.16.26 | Signs in, but isn't tested. Upgrade to 0.16.27 |
| 0.15 | The [`stalwart-0.15-support`](https://git.coffeylabs.org/coffey-labs/ihasmail/releases/tag/stalwart-0.15-support) release, with no further fixes |

Every pull request runs ihasmail's own requests against real Stalwart 0.16.27,
1.0.0 and 1.2.2 servers. That list is final: Stalwart releases from 8 December
2026 on aren't tested, and breakage on them isn't fixed.

## Quick start (Docker)

```bash
cp .env.example .env
# edit: STALWART_URL=https://mail.example.com  and  APP_SECRET=$(openssl rand -base64 48)
docker compose up --build -d
# → http://localhost:8080 — put a reverse proxy in front for TLS
```

Or pull the published image, `registry.coffeylabs.org/coffey-labs/ihasmail`. Releases are
weekly, so it is usually a few days behind `main`.

People sign in with their Stalwart mailbox credentials. **An account with
two-factor authentication needs an app password**, created in Stalwart's own
settings.

Everything else — TLS, running immutably, several Stalwart servers, settings
the installation decides, every environment variable — is in
[Installing](https://docs.ihasmail.org/install/) and
[Configuring](https://docs.ihasmail.org/configure/).

## Development

```bash
npm install
npm run dev:mock     # built-in mock Stalwart (demo@example.com / demo)
npm test
```

Architecture, the mock's switches and how versions are numbered are in
[CONTRIBUTING.md](CONTRIBUTING.md#development-setup).

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) · [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ·
[SECURITY.md](SECURITY.md) — please report vulnerabilities privately.

## License

Copyright (C) 2026 Coffey Labs LLC — AGPL-3.0-or-later. See [LICENSE](LICENSE).

If you run a modified ihasmail, set `SOURCE_URL` to your own repository: the
sign-in page and Settings › About both show it. See
[Rebranding](https://docs.ihasmail.org/rebranding/).
