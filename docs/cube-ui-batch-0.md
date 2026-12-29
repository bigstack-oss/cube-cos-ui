# cube-ui adoption, batch 0: spec and plan

Issue: bigstack-oss/cubecos#2487 · Epic: bigstack-oss/cubecos#2486

**TL;DR**

- The web app loads `@bigstack-oss/cube-ui` next to the legacy library. No component moves.
- The login page does not change. It moves in batch 4 (bigstack-oss/cubecos#2491), when it first uses a cube-ui component.
- Nothing on the screen changes. A visual difference in this batch is a bug in the wiring.
- The cost is size: about 50 KB more JS and 64 KB more CSS (gzip).

## Spec

| #   | Decision                                                                             | Why                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Import `@bigstack-oss/cube-ui/styles.css` before the app's `tailwind.css`            | The app's own classes must still win                                                                                                        |
| 2   | Use both Tailwind presets: `[legacyPreset, cubePreset]`                              | With `cubePreset` alone, 23 legacy classes disappear: spinner and skeleton animations, and the `cosmos` colors                              |
| 3   | Add cube-ui's entry file to Tailwind's `content`                                     | Without it, the app's stylesheet overrides some of cube-ui's classes. We found 7 pairs, all transition durations and easings. With it, none |
| 4   | `CubeThemeProvider` with `cubeCOS`, and `CubeUiLocaleProvider` inside `I18nProvider` | cube-ui's text follows the language switch                                                                                                  |
| 5   | Leave the login page out until batch 4                                               | It would download about 50 KB more JS and 64 KB more CSS (gzip), and use none of it                                                         |

The 153 legacy color tokens match cube-ui's `cubeCOS` theme, except `cosmos-primary` and `cosmos-secondary`, which cube-ui does not have. The legacy preset keeps them.

One default changes: a `ring` class with no color. cube-ui's colors are CSS variables, so Tailwind falls back to its own blue. No file in `packages/` uses that class.

### Out of scope

- Moving any component (batches 1 to 4).
- The login page (batch 4).
- Chart colors. Chart.js draws on a canvas, which cannot read a CSS variable, so the charts keep the values from `ui-theme` for now.
- The toast, time zone, and floating-menu contexts. The first batch that needs one adds it. cube-ui must export `UseFloatingExternalContextProvider` before batch 1 moves the tooltip.

## Plan

| Step | Change                                                      | Check                                      |
| ---- | ----------------------------------------------------------- | ------------------------------------------ |
| 1    | Add the package to the web app                              | One version of React in the bundle         |
| 2    | Write the language test, then add the providers             | The test fails before, and passes after    |
| 3    | Load `styles.css`, and change the web app's Tailwind config | The app builds; no legacy class is missing |
| 4    | Compare the screens before and after                        | See below                                  |
| 5    | Install the cube-cos-ui RPM on a dev host, and log in       | No console errors                          |

### Results so far

| Check                                                                | Result                                                                                                 |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Type-check, lint on the changed files, unit tests, build             | Pass                                                                                                   |
| 57 legacy Storybook stories, with the web app's CSS before and after | 56 identical. The Color story differs because `styles.css` adds shades the app did not generate before |
| 8 web app pages in en-US and zh-TW, with a stubbed API               | Identical. Most panels show their loading state, so this does not cover real data                      |
| RPM on a dev host, real data                                         | Not done                                                                                               |

| App     | JS before | JS after | CSS before | CSS after |
| ------- | --------- | -------- | ---------- | --------- |
| Web app | 506 KB    | 555 KB   | 226 KB     | 290 KB    |

Sizes are gzip, 1 KB = 1000 bytes. They drop again in batch 5, when the legacy library goes.

### Review

Review level B and UI tier medium (`.github/REVIEW_LEVELS.md`, section 5). The front-end team approves the design in the PR.
