# cube-ui adoption, batch 1: spec and plan

Issue: bigstack-oss/cubecos#2488 · Epic: bigstack-oss/cubecos#2486

**TL;DR**

- 16 small components and all the icons of the web app move from the legacy library to `@bigstack-oss/cube-ui`.
- A trial move changed 139 files. Almost all of it is renaming, done by a script. 25 places need a change by hand.
- The colors stay the same. A few sizes and keyboard behaviors change, and each is listed below.
- No cube-ui change or release is needed first.

## Spec

### What moves

| Legacy                                                                                                                                                          | cube-ui                                 | Change besides the name                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------- |
| `CosButton`                                                                                                                                                     | `CubeButton`                            | An icon-only button must have an accessible name: 15 buttons                  |
| `CosTag`                                                                                                                                                        | `CubeTag`                               | `color="blue"` becomes `color-3`: 5 tags. The color is the same               |
| `CosToggle`                                                                                                                                                     | `CubeToggle`                            | `isOn` becomes `checked`, and `onChange` becomes `onCheckedChange`: 5 toggles |
| `CosButtonSkeleton`                                                                                                                                             | `CubeButton.Skeleton`                   | None                                                                          |
| `CosCheckboxGrid`                                                                                                                                               | `CubeCheckbox.Grid`                     | None                                                                          |
| `CosTextArea`                                                                                                                                                   | `CubeTextarea`                          | None                                                                          |
| IconFrame, IconText, Hyperlink, Checkbox, RadioButton, Input, PasswordInput, Status, StatusReaction, Stroke, LoadingSpinner, Skeleton, Tooltip, and their types | Same name with `Cube`                   | None                                                                          |
| 33 one-color icons, 4 product logos (`.svg?react` files)                                                                                                        | `Monochrome*`, `Colored*` from `/icons` | None. The drawings are identical                                              |

The legacy versions stay in the library until batch 5. Legacy components that are not in this batch, such as the modal, keep drawing their own legacy buttons until they move.

### What a user can notice

| Where                                      | Before                                        | After                                              | Source                                               |
| ------------------------------------------ | --------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------- |
| Toggle                                     | Knob 17 px, larger shadow                     | Knob 18 px, light shadow                           | cube-ui 0.4.0                                        |
| Input, password input, text area           | 6 px between the label and the field          | 4 px                                               | cube-ui 0.5.0                                        |
| Checkbox, radio button                     | Tab skips them                                | Tab reaches them, with a focus ring                | cube-ui 0.7.0                                        |
| Password input                             | The show / hide icon works only with a mouse  | It is a button that Tab reaches                    | cube-ui 0.7.0                                        |
| Animations                                 | Always on                                     | Off when the system asks for reduced motion        | cube-ui 0.9.0                                        |
| Text area                                  | Browser scrollbar                             | The shared cube-ui scrollbar                       | cube-ui 0.10.0                                       |
| Text area, while it loads                  | The placeholder is as wide as the page allows | It is at most 380 px wide                          | In cube-ui, with no changelog entry of its own       |
| Node status, en-US                         | "Poweing-Off"                                 | "Powering-Off"                                     | Typo fixed in cube-ui                                |
| Copy button, zh-TW                         | "Copied" in English                           | 已複製                                             | The text was hard-coded. Fixed in this batch         |
| **Checkbox with a label of several lines** | The box is centered on the label              | The box is at the first line                       | In cube-ui since the component moved there. Accepted |
| **Tooltip**                                | Opens on hover only                           | Also opens on keyboard focus, and Escape closes it | In cube-ui since the component moved there. Accepted |

The last two have no changelog entry. They were accepted on 2026-12-30: both are deliberate in the cube-ui code, and the tooltip change is for accessibility.

### Accessible names

The names are not visible. Screen readers and UI tests use them.

| Buttons                                                                       | en-US                     | zh-TW                                      |
| ----------------------------------------------------------------------------- | ------------------------- | ------------------------------------------ |
| Edit: trigger card, storage row                                               | Edit                      | 編輯                                       |
| Delete: trigger card, storage row, model row, support file, firmware, fixpack | Delete                    | 刪除                                       |
| Cancel editing: email recipient, email sender, Slack channel                  | Cancel                    | 取消                                       |
| Refresh events                                                                | Refresh                   | 重新整理                                   |
| Copy                                                                          | Copy                      | 複製                                       |
| Open the health details panel                                                 | Details                   | The existing text of `home.health.details` |
| Open the GPU full view                                                        | The existing tooltip text | The existing tooltip text                  |

Three toggles have no label, and get a name too: the trigger switch, the tuning switch, and the email sender's authentication switch. The first and the last reuse the title of their table column. The tuning switch has no column title, so it gets a new string: Enabled, 啟用.

### The floating context is not needed

Batch 0 said that cube-ui must export `UseFloatingExternalContextProvider` before the tooltip moves. That was wrong:

- The COS UI uses it to name `#cos-content-container` as the scroll container. That element never scrolls; the element inside it does. So the scroll listener never runs today.
- Both libraries also read the position again every 250 ms, and that is what moves an open menu.

The legacy provider stays for the menus that move in batch 2. Step 4 checks the tooltip after scrolling.

### Out of scope

- Components of batches 2 to 4, and the login page.
- Removing legacy code (batch 5).
- Any style override of a cube-ui component.

## Plan

One PR with one commit. Most of it is renaming, so the reviewer can start with the files that got a new string or a new `aria-label`.

| Step | Change                                                                                                                                            | Check                                                                                           |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 1    | By hand, still on the legacy components: names for the 15 buttons, with the new strings. Tests first                                              | A test finds each kind of button by its name, and fails before the change                       |
| 2    | By script: rename the components, props, tag colors, and icons. Then name the 3 toggles                                                           | Type-check; no file in the web app imports the 16 components or an icon from the legacy library |
| 3    | Lint, type-check, unit tests, `pnpm i18n:check`, build                                                                                            | All pass. Report the bundle size                                                                |
| 4    | Compare the screens before and after, in en-US and zh-TW: main pages, forms with an error, loading and disabled states, a tooltip after scrolling | Every difference is in the table above. Anything else is a regression                           |
| 5    | Keyboard: Tab through a form, use a checkbox, a toggle, and the show / hide button                                                                | Each works, and focus is visible                                                                |

### Results

| Check                                                           | Result                                                                                                                                                                                                                                     |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ESLint, Prettier, type-check, build                             | Pass                                                                                                                                                                                                                                       |
| `pnpm i18n:check`                                               | 0 errors. The 46 warnings were there before                                                                                                                                                                                                |
| Unit tests                                                      | 291 pass, with `develop` merged in. 12 are new: the names of 6 icon-only buttons in both languages, the trigger switch, the copy message in each language, and Escape in a modal                                                           |
| Imports of the 16 components or an icon from the legacy library | None in the web app                                                                                                                                                                                                                        |
| 321 component states, legacy next to cube-ui, compared by pixel | 298 identical. The rest are in the table above, or are icon edges and a small checkbox label that the web app does not use                                                                                                                 |
| 19 pages in 2 languages, with example data from the API spec    | Same text and no new console errors. Pages with a labeled field move up by 2 px, and toggles have the new knob. On every page the edges of some icons differ by a few faint pixels, because cube-ui rounds the coordinates of its drawings |
| Tooltip inside the scrolled page                                | Same position in both builds. `#cos-content-container` fires no scroll event                                                                                                                                                               |
| Keyboard                                                        | Tab reaches the checkbox, the radio button, and the switch, and Space changes each                                                                                                                                                         |
| Bundle size (gzip)                                              | JS 556 KB to 562 KB. CSS 285 KB, no change                                                                                                                                                                                                 |

Not covered: real data and a real login, and the text area on its own page (it was compared outside the page).

The arrow keys do not move between the True and False radio buttons of a tuning, because the page gives them no shared `name`. Tab and Space work. Before this batch, the keyboard could not reach them at all.

### Review

Review level B and UI tier medium (`.github/REVIEW_LEVELS.md`, section 5). The front-end team approves the design. It approves the "What a user can notice" table.
