# cube-ui adoption, batch 2: spec and plan

Issue: bigstack-oss/cubecos#2489 · Epic: bigstack-oss/cubecos#2486

**TL;DR**

- The web app's dialogs, notifications, inputs, and navigation move from the legacy library to `@bigstack-oss/cube-ui`, in two PRs.
- Most of it is renaming, done by the batch 1 script. The places that need a change by hand are listed below.
- Dialogs, the calendar, and pagination look the same. Menus get smaller items, and everything works better with the keyboard.
- It needs cube-ui 0.11.0, which has the Escape fix (bigstack-oss/cube-ui#167).

## Spec

### What moves

| PR  | Component                                            | Files | Change besides the name                                                                                                                                             |
| --- | ---------------------------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Modal                                                | 37    | None                                                                                                                                                                |
| 1   | Inline notification                                  | 9     | None                                                                                                                                                                |
| 1   | Nagging                                              | 3     | None                                                                                                                                                                |
| 1   | Toasts                                               | 5     | `useToast` becomes `useCubeToast`. The provider in `App.tsx` moves in the same commit                                                                               |
| 2   | Dropdown                                             | 18    | None                                                                                                                                                                |
| 2   | Pagination, `ItemsPerPage`, `DEFAULT_ITEMS_PER_PAGE` | 26    | None                                                                                                                                                                |
| 2   | SearchBar (filter and global)                        | 9     | None                                                                                                                                                                |
| 2   | BackButton                                           | 9     | None                                                                                                                                                                |
| 2   | TableInput                                           | 8     | None                                                                                                                                                                |
| 2   | OverflowMenu                                         | 6     | See "Changes by hand"                                                                                                                                               |
| 2   | ContentSwitcher                                      | 6     | None                                                                                                                                                                |
| 2   | DatePicker                                           | 5     | `useDatePickerDisplayDates` becomes `useCubeDatePickerDisplayDates`, `DatePickerDates` becomes `CubeDatePickerDates`. `CosTimeZoneContext` moves in the same commit |
| 2   | Upload                                               | 4     | None                                                                                                                                                                |
| 2   | Tabs                                                 | 4     | None                                                                                                                                                                |
| 2   | StepProcess                                          | 2     | None                                                                                                                                                                |

PR 1 touches 52 files and PR 2 touches 101. Some files are in both.

Breadcrumb, Message, and Information are in the ticket, but the web app does not use them. The language menu in the header is part of the legacy header, so it moves in batch 4.

### Changes by hand

1. **Menu buttons.** Four menus open from a bare `...` icon: storage rows, model rows, GPU resources, and devices. The keyboard cannot reach an icon, before or after the move. Each becomes a real button with a name, at the same size and place.
2. **Menu items.** The `type` prop is gone. Plain items drop it. Power On and Power Off pass their icon as `trailing`.
3. **Dialog inside a menu.** The confirm dialog of the node Action menu sits inside the menu. It works in cube-ui (tested with the keyboard), but cube-ui asks for menu parts only, so it moves next to the menu.

### What a user can notice

| Where                                             | Before                                           | After                                                                                        | Source                                      |
| ------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Overflow menu                                     | 36 px items, 14 px text                          | 32 px items, 13 px text. The menu is a little shorter                                        | cube-ui 0.5.0                               |
| Overflow menu, dropdown, search bar, date picker  | Mouse only, or partly                            | Work with the keyboard                                                                       | cube-ui 0.7.0                               |
| `...` menu buttons                                | Tab skips them, and a screen reader says nothing | Tab reaches them, and they have a name                                                       | This batch                                  |
| Dialog                                            | Focus stays on the page behind it                | Focus moves into the dialog, Tab stays in it, and focus returns to the button that opened it | cube-ui 0.4.0                               |
| Open dropdown in a dialog, Escape                 | Closes the dialog                                | Closes the dropdown first, then the dialog                                                   | cube-ui 0.7.0                               |
| Nagging                                           | Red or yellow border                             | No border. 2 px less high                                                                    | cube-ui 0.4.0                               |
| Inline notification                               | No shadow                                        | Light shadow                                                                                 | cube-ui 0.4.0                               |
| Dropdown with a label: storage vendor, GPU type   | 8 px under the label (6 px when small)           | 4 px                                                                                         | cube-ui 0.5.0                               |
| Dropdown as wide as its text, such as the filters | 12 px between the text and the arrow             | 8 px, so the button is 4 px narrower                                                         | cube-ui 0.7.0. No changelog entry. Accepted |
| Date picker, zh-TW                                | 重置                                             | 重設                                                                                         | cube-ui 0.5.0                               |
| Calendar opened after the page scrolls            | Can open above the top of the window             | Opens below its button                                                                       | cube-ui 0.8.0                               |
| **Dropdown with checkboxes**                      | The text is level with the box                   | The text is 1 to 2 px higher than the box                                                    | No changelog entry. Accepted                |

The checkbox text moves because `CubeCheckbox` lines up the top of the box with the top of the text. Batch 1 accepted this for labels of several lines. In a dropdown the text has one line and is smaller than the box, so it looks slightly off. This was accepted on 2026-12-30, so cube-ui does not change.

### Strings

| Key                                                       | en-US        | zh-TW    |
| --------------------------------------------------------- | ------------ | -------- |
| `common.action.more` (new, the name of the `...` buttons) | More Actions | 更多操作 |

## Comparison results

Measured on 2026-12-31 with cube-ui 0.11.0, legacy next to cube-ui, by pixel. The results are the same as with 0.10.0. This was done on a test page with example data. The app's own pages are checked after the move.

| Check                                                      | Result                                                                                                                                                          |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 95 static states                                           | 73 identical. The rest are in the table above, plus a tab counter that the web app does not use, and one pixel in the upload progress bar                       |
| 22 opened menus, dropdowns, calendars, dialogs, and toasts | 13 identical, with all 5 dialogs and both calendars. The rest are the menu items, the checkbox text, and faint icon edges in the toasts and the dropdown filter |
| Near the bottom edge of the window                         | Menus, dropdowns, and the calendar stay inside it                                                                                                               |
| Opened after scrolling, and scrolled while open            | They stay at their button. cube-ui does not export the legacy scroll setting, and it is not needed                                                              |
| Dialog opened from a menu, with the keyboard               | Typing, arrow keys, and Tab stay in the dialog. Focus returns to the menu button                                                                                |

## Plan

1. **Before the code:** batch 1 (bigstack-oss/cube-cos-ui#936) is merged. The first commit updates cube-ui to 0.11.0.
2. **PR 1, feedback:** Modal, inline notification, Nagging, toasts. The batch 1 test for Escape in a dialog switches to `CubeModal`.
3. **PR 2, inputs and navigation:** the changes by hand first, each with a test that fails before it. Then the script. Tests find dropdowns and search bars as `combobox`, and menu items as `menuitem`.
4. **Each PR:** rebase, run the script again for new uses, then run all checks and compare the pages in both languages.

Between PR 1 and PR 2, legacy dropdowns sit inside cube-ui dialogs: Add Attributes and Edit GPU Type. PR 1 checks both with the mouse and the keyboard.

### Not covered until a dev host

- A real upload, and cancelling it.
- Toasts from real notifications.

### Review

Review level B, UI tier medium, as in batch 1. The front-end team approves the "What a user can notice" table.

**Rollback:** revert the PR. No data or API changes.
