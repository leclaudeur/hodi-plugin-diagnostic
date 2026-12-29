# Changelog

All notable changes to Diagnostic are documented in this file: what changes for the people who use it.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). Each pull request adds its line under « Unreleased »; a
release pull request raises `version` and moves the lines under it, then the tag `v<version>` publishes it.

## [Unreleased]

### Changed

- **Built with `@hodi-app/plugin-sdk` 1.0.0-beta.9**, whose packing uses tar 8, free of tar 7's advisories. The next
  release needs Hodi 1.0.0-beta.15 or later.

## [1.0.0-beta.5] - 2026-12-29

Two fixes in the report form. Built with `@hodi-app/plugin-sdk` 1.0.0-beta.8: needs a Hodi released after
1.0.0-beta.14.

### Fixed

- **Removing a report says what it does.** Its confirmation no longer speaks of a pack, which only the server's admin
  makes.
- **A problem already reported is not offered again.** Once an article's problem is reported, Report something else
  no longer lists it until the admin has handled it; Other always stays.

## [1.0.0-beta.4] - 2026-12-23

New reports counted in the server's sidebar, and a proof before what cannot be undone. Built with
`@hodi-app/plugin-sdk` 1.0.0-beta.8: needs a Hodi released after 1.0.0-beta.14.

### Added

- **New reports show on the server's sidebar.** Beside Reports, the number of articles a profile reported since the
  server's admin last opened the page, as To do shows its requests. Opening the page clears it. What Hodi spots on its
  own is not counted. Built with `@hodi-app/plugin-sdk` 1.0.0-beta.8: needs a Hodi released after 1.0.0-beta.14.

### Changed

- **Removing a report and emptying the list ask for the password**, and the app's code with two-step verification
  on, as every red button in Hodi.

### Fixed

- **Every refused screenshot says why** when several are dropped at once, not only the last one.
- **The pack's gauge reads 0 KB once emptied**, not 1 KB.

## [1.0.0-beta.3] - 2026-11-25

Reports belong to a profile, on a Hodi with no households. Built with `@hodi-app/plugin-sdk` 1.0.0-beta.7, which writes
its version into the package, as Hodi 1.0.0-beta.14 or later requires.

### Changed

- **Hodi without households.** A report belongs to the profile that made it, on the whole server. The Hodi that drops
  households from plugins needs this version: an older Diagnostic loses its reports there.
- Built with `@hodi-app/plugin-sdk` 1.0.0-beta.6.

## [1.0.0-beta.2] - 2026-11-19

Every profile reports, and the reports move to the server's space with their limits. Needs Hodi 1.0.0-beta.13 or
later.

### Changed

- **Every profile reports.** _Report_ is under every article for every profile, teens and children included, and
  each sees only its own reports. The reports and the pack move from Settings to the server's space, in Server ›
  Diagnostic › Reports, for whoever runs the server.
- **Several issues and screenshots.** _Report a problem_ picks several issues in one field, like a source's topics,
  and takes up to 5 screenshots of 5 MB each, listed in the drop area.
- Built with `@hodi-app/plugin-sdk` 1.0.0-beta.5.

### Added

- **Limits.** Server › Diagnostic › Reports shows how much room the pack takes, and sets the room it may take
  (500 MB by default, the oldest screenshots then reports erased past it), how long a report stays (90 days) and how
  many reports a profile makes a day (10).
- A deleted profile's reports, and a removed household's, go with it.

## [1.0.0-beta.1] - 2026-11-15

The first beta, released with Hodi 1.0.0-beta.1: the same as 0.2.2 for a household.

### Changed

- Built with `@hodi-app/plugin-sdk` 1.0.0-beta.2.

## [0.2.2] - 2026-11-11

### Added

- Its name and description in each language, for Hodi's interface in English (needs Hodi with translated plugin
  names).

### Changed

- The « Signalés » list shows grey placeholder rows while it loads, instead of staying empty.

## [0.2.1] - 2026-11-10

Maintenance only: nothing changes for a household.

### Changed

- The code follows Hodi's size limits and lint rules, and its development tools have no known vulnerability.
- Releases are signed only from the maintainer's tags.

## [0.2.0] - 2026-11-08

### Changed

- Diagnostic runs on plugin API 2: inside Hodi's sandbox, with its own database.
- Reports belong to a household: each household's admin sees only its own. Pages Hodi spotted on its own are seen by
  the server admin only.
- Screenshots are kept in the plugin's database. Those of 0.1.0 are not carried over: download the pack before you
  update if you need them.

## [0.1.0] - 2026-11-06

### Added

- **Report**: a button at the end of each article, to tick what the reader got wrong, add a note and a screenshot.
- **Spotted by Hodi**: blocked sites, cut texts and page leftovers, noted on their own.
- **The pack**: Settings › Diagnostic lists every report and downloads them all as one zip file.

[unreleased]: https://github.com/leclaudeur/hodi-plugin-diagnostic/compare/v1.0.0-beta.5...HEAD
[1.0.0-beta.5]: https://github.com/leclaudeur/hodi-plugin-diagnostic/releases/tag/v1.0.0-beta.5
[1.0.0-beta.4]: https://github.com/leclaudeur/hodi-plugin-diagnostic/releases/tag/v1.0.0-beta.4
[1.0.0-beta.3]: https://github.com/leclaudeur/hodi-plugin-diagnostic/releases/tag/v1.0.0-beta.3
[1.0.0-beta.2]: https://github.com/leclaudeur/hodi-plugin-diagnostic/releases/tag/v1.0.0-beta.2
[1.0.0-beta.1]: https://github.com/leclaudeur/hodi-plugin-diagnostic/releases/tag/v1.0.0-beta.1
[0.2.2]: https://github.com/leclaudeur/hodi-plugin-diagnostic/releases/tag/v0.2.2
[0.2.1]: https://github.com/leclaudeur/hodi-plugin-diagnostic/releases/tag/v0.2.1
[0.2.0]: https://github.com/leclaudeur/hodi-plugin-diagnostic/releases/tag/v0.2.0
[0.1.0]: https://github.com/leclaudeur/hodi-plugin-diagnostic/releases/tag/v0.1.0
