# cube-ui adoption, batch 3: spec and plan

Issue: bigstack-oss/cubecos#2490 · Epic: bigstack-oss/cubecos#2486

**TL;DR**

- The web app's tables, charts, and panels move from the legacy library to `@bigstack-oss/cube-ui`, in two PRs: tables first, then charts and containers.
- It is almost all renaming, done by the script of the earlier batches. Two small places need a change by hand.
- The pages look the same. Sorting works from the header text and from the keyboard, and the column chart no longer stays faded.
- After this batch, only the layout still uses the legacy library: header, sidebar, and two providers. That is batch 4.

## Spec

### What moves

| PR  | Component                                                                                    | Files  | Change besides the name |
| --- | -------------------------------------------------------------------------------------------- | ------ | ----------------------- |
| 1   | BasicTable, with its row type, `ColumnCompareFnMap`, and `cosTableStyles` (MD5 result table) | 52     | None                    |
| 1   | BatchActionTable                                                                             | 6      | None                    |
| 1   | ViewDetailsTable, with `useExpandedRowIdSet`                                                 | 3      | None                    |
| 1   | DetailsTable                                                                                 | 1      | None                    |
| 2   | GeneralPanel                                                                                 | 42     | None                    |
| 2   | DashboardPanel                                                                               | 6      | None                    |
| 2   | CollapsiblePanelLayout                                                                       | 5      | None                    |
| 2   | LogConsole                                                                                   | 5      | None                    |
| 2   | SegmentedBar (health bars)                                                                   | 5      | See "Changes by hand"   |
| 2   | PercentagePieChart                                                                           | 3      | None                    |
| 2   | CountSegmentedChart                                                                          | 3      | None                    |
| 2   | ResourceUsageBar                                                                             | 2      | None                    |
| 2   | ColumnChart, ProgressBarChart, StackCard                                                     | 1 each | None                    |

PR 1 touches 61 files and PR 2 touches 69. 16 files are in both.

ProgressBar is in the ticket, but the web app uses it only through ResourceUsageBar and ProgressBarChart. The line charts and the event pie chart are the web app's own, so they do not change.

### Changes by hand

1. **Skeleton of the health bars.** `CosSegmentedBarSkeleton` becomes `CubeSegmentedBar.Skeleton`, in two files.
2. **Color of a healthy segment.** cube-ui has no `fill-cosmos-secondary`. It becomes `fill-secondary`, which is the same color (`#57e2e2`). The color type comes from `@bigstack-oss/cube-ui/theme`, in two files.

### What a user can notice

| Where                                                                               | Before                                                      | After                                                     | Source           |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------- | ---------------- |
| Header of a sortable column (Management IP, in both node tables)                    | Only the arrow sorts, with the mouse                        | The text and the arrow sort. Tab, Enter, and Space work   | cube-ui 0.7.0    |
| Same header, screen reader                                                          | Nothing about sorting                                       | Says whether the column is sorted, and in which direction | cube-ui 0.7.0    |
| Tables with rows that open (licenses, GPUs, notifications)                          | The arrow button and its column have no name                | Named "Row Details" / 詳細資訊, for screen readers only   | cube-ui table    |
| Header checkbox when some rows are selected (GPU profiles)                          | A screen reader says "not checked"                          | It says "partly checked". It looks the same               | cube-ui checkbox |
| Event ID Comparison chart, when the mouse leaves it                                 | The other columns can stay faded until the mouse comes back | All columns return to full color                          | cube-ui 0.5.0    |
| Side panel (health, firmware, fixpack, IPMI), with "reduce motion" on in the system | Slides open                                                 | Opens at once. Without that setting it slides as before   | cube-ui 0.9.0    |
| Scrollbar in a log and in the license import table, when the content is too long    | The browser's own scrollbar                                 | Thin gray scrollbar. Read from the source, not measured   | cube-ui 0.10.0   |

No difference is without a source.

### Strings

No strings change in this repo. "Row Details" / 詳細資訊 comes from cube-ui.

## Comparison results

Measured on 2026-12-31 with cube-ui 0.11.0. The whole batch was moved in a trial, built, and compared by pixel with the last commit of batch 2, using example data. The trial also passes the type check, lint, translation check, and all 299 unit tests. The trial code is not part of this change.

| Check                                                             | Result                                                                                                   |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 19 pages in both languages                                        | Identical, except the clock in the sidebar                                                               |
| 19 pages when loading, empty, and with a failed request (English) | Identical                                                                                                |
| Sort by IP, three clicks                                          | Same row order each time                                                                                 |
| Select rows, select all, clear all                                | Same rows, same colors                                                                                   |
| Open a row (GPU, license, notification)                           | Identical                                                                                                |
| Column chart: axis, ticks, labels, tooltip, click on a column     | Identical, and the click opens the same event list                                                       |
| Health bars for 24 hours, 7 days, and 30 days, with tooltips      | Identical, also with no color tolerance                                                                  |
| Side panel with an error log, and its Copy button                 | Identical, and the same text is copied. Faint text edges vary, also when a build is compared with itself |
| License import and MD5 result dialogs, with a stubbed upload      | Identical                                                                                                |

## Plan

1. **Before the code:** batch 1 (bigstack-oss/cube-cos-ui#936) and batch 2 (#937, then #939) are merged.
2. **PR 1, tables:** first a test that sorts the node table from the header text and with Enter. It fails before the move. Then the script.
3. **PR 2, charts and containers:** the changes by hand, then the script.
4. **Each PR:** rebase, run the script again for new uses, then run all checks and compare the pages in both languages.

Between PR 1 and PR 2, cube-ui tables sit inside legacy panels. PR 1 compares the pages in that state too.

### Not covered until a dev host

- Health history and event counts from a real cluster.
- The live log while the FQDN changes.
- Saving a GPU type.

### Review

Review level B, UI tier medium, as in batches 1 and 2. The front-end team approves the "What a user can notice" table.

**Rollback:** revert the PR. No data or API changes.
