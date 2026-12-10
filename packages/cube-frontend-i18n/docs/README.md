# COS i18n Translation Workflow

The en-US and zh-TW JSON files under `src/resources/` are the **single source of truth**. Edit them
directly in the same pull request as the code that uses them. There is no Google Sheet and no sync step.

Translations are checked by [`@bigstack-oss/i18n-kit`](https://github.com/bigstack-oss/i18n-kit)
against a glossary shared by all BigStack products, so the same term is translated the same way
everywhere.

## Adding or Changing a Translation

1. Add the key to **both** `en-US.json` and `zh-TW.json` of the right resource:
   - `src/resources/web-app/`: web app strings
   - `src/resources/ui-library/`: shared UI components and common elements
2. Before writing zh-TW text, look up the approved terms and existing translations:

   ```bash
   npx --no-install i18n-kit lookup "Delete instance"
   ```

3. Check your change from the repo root:

   ```bash
   pnpm i18n:check
   ```

   CI runs the same check on the keys a pull request adds or changes. Errors fail the build;
   warnings are advice.

4. If you need a product term that the glossary does not have, use the closest existing translation
   and list the term under **Glossary candidates** in the pull request description. Glossary changes
   are made in the i18n-kit repo, not here.

## i18n Key Naming Conventions

### General Rules

- Keep keys short, clear, and readable
- For nested structures, use dot notation (e.g., `home.overview.chart.instance`)
- Use abbreviations only when they are widely understood and unambiguous, e.g., `vm`.

## I18n Key Format

### Web app

1. `page + place/context (optional) + label/function`
2. `layout (sidebar/header) + place/context (optional) + label/function`

Examples:

`home.overview.chart.vmSummary`

1. Page: `home.overview`
2. Place/context: `chart`
3. label/function: `vmSummary`

`home.overview.chart.title`

1. Page: `home.overview`
2. Place/context: `chart`
3. label/function: `title`

`sidebar.events`

1. Layout: `sidebar`
2. Place/context: N/A
3. Label/function: `events`

### UI Library

1. `component prefix + component name + label/function`

Examples:

1. `component.modal.ok`
2. `component.panel.viewAll`

### Use Camel Case

1. ✅ `home.overview.chart.vmSummary`
2. ❌ `home.overview.chart.vmsummary`
3. ❌ `home.overview.chart.vm-summary`
4. ❌ `home.overview.chart.vm_summary`

### Interpolation

Fill dynamic data into the i18n translation.
Example: `Failed to remove OSD {{osd}} from {{node}}.`

reference: [Interpolation | i18next documentation](https://www.i18next.com/translation-function/interpolation)

### Singular/Plural

In order to support English plurals

1. We have to define another i18n key with `_{others}` suffix.
2. We must defined the name of the placeholder as `count`

| Key                                   | en                          | zh-TW                     |
| ------------------------------------- | --------------------------- | ------------------------- |
| home.overview.instanceCount           | We have {{count} instance.  | 我們有 {{count}} 個虛擬機 |
| home.overview.instanceCount\_{others} | We have {{count}} instances | 我們有 {{count}} 個虛擬機 |

1. `home.overview.instanceCount` => singular
2. `home.overview.instanceCount_{other}` => plural

Reference: [Plurals | i18next documentation](https://www.i18next.com/translation-function/plurals)

### Embedded Styles

We can use `<bold>target text</bold>` or `<italic>target text</italic>` to highlight target text.

Examples:

1. `Successfully reweighted OSD <bold>{{osd}}</bold> in <bold>{{node}}</bold>.`
2. `Successfully reweighted OSD <italic>{{osd}}</italic> in <bold>{{node}}</bold>.`

More styles and formats are possible, but we need to discuss with frontend developers to confirm details.

Reference: [i18next - Trans Component](https://react.i18next.com/latest/trans-component)

### Embedded Link

1. Use `<hyperlink>target text</hyperlink>` to add link to the target text.
2. We can embed multiples link in 1 sentence by individual `hyperlink1, hyperlink2…`.

Examples:

1. `About our license, please check out <hyperlink>documentation</hyperlink>`.
2. `About our license, please check out <hyperlink1>documentation</hyperlink1> or <hyperlink2>reach us</hyperlink2> by email.`

More styles and formats are possible, but we need to discuss with frontend developers to confirm details.

> [!WARNING]
> Existing self-closing HTML tag names are reserved keys and won't work. Examples: link: `<Link />`, img: `<img src="" />`, media: `<img src="" />`

Reference: [i18next - Trans Component](https://react.i18next.com/latest/trans-component)

### API I18n

Notifications i18n format:

1. `notifications.{id}.title`
2. `notifications.{id}.message`

Currently, COS API response does not have `businessCode` , so this format just a draft, need to discuss with the backend developers.

1. `api.{businessCode}.title`
2. `api.{businessCode}.message`

---

## Should We Translate It?

The shared glossary lists the words that must stay in English (`doNotTranslate`); `pnpm i18n:check`
enforces it. General guidance:

1. Prefer not to translate company names or platforms such as `Rancher`, `Openstack`, `Google` and `Amazon`
2. Prefer not to translate terms like `CPU`, `vCPU`, `IP`, `API`, `GiB`, `GB`, `MB`
3. Prefer not to translate service names like `nginx`, `HACluster`…
4. Prefer not to translate COS platform terms like `Control`, `Compute`, `Edge`, `Moderator`, `Event ID` at first. We can make adjustments later once the documents translate these terms.
5. Only translate backend responses when the field has an enum definition.
6. Currently, we don't have plans to translate Keycloak login page and other integrated platforms like Grafana, Skyline, Rancher, and Ceph. We will discuss this in the future phase.
7. If you are unsure if a term should be translated, consult a domain expert.

---

## Additional Information/Tools

1. [中文文案排版指北](https://github.com/sparanoid/chinese-copywriting-guidelines)
2. [openCC](https://github.com/BYVoid/OpenCC) [開放中文轉換 Open Chinese Convert \(OpenCC\)](https://opencc.byvoid.com/)
