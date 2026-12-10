---
name: i18n-add-key
description: Add or change a user-visible string in a Bigstack product (en-US + zh-TW) using the shared glossary. Use whenever a change adds, renames or rewords UI text, error messages or notifications.
---

# Add or change a translated string

The locale JSON files in `i18n-kit.config.json` are the source of truth. Follow these steps in order.

## 1. Look up before you write

```sh
npx --no-install i18n-kit lookup "<the English text>"   # from the folder with i18n-kit.config.json
```

- **Glossary terms**: use exactly the zh-TW term shown. Never use a variant listed under `not:`.
- **Keep in English**: copy these words as they are (brands, units, acronyms).
- **Same English already translated**: reuse that zh-TW text word for word, except for status
  labels (step 3), where the status rule wins over an older translation.
- **Similar existing strings**: match their wording and punctuation.

If a product term has no glossary entry, choose the closest existing translation and remember it
for step 4.

## 2. Pick the key

- Web app: `page.context.label`, for example `instances.deleteModal.title`.
- UI library: `component.name.label`, for example `component.datePicker.reset`.
- camelCase segments, no spaces. Plurals: `key_one` and `key_other`, with `{{count}}`; if the file
  already uses another plural style, keep it (it causes a `key-naming` warning; say so in the PR).
- Reuse an existing key only when the meaning in that place is the same, not just the English.

## 3. Write both languages in the same change

- Add the key to the en-US file and the zh-TW file, in the same position (keep related keys together).
- Copy every `{{placeholder}}` and `<tag>` from en-US into zh-TW unchanged.
- Traditional Chinese (Taiwan) only. One half-width space between Chinese and Latin text or numbers:
  `3 個虛擬機`, `浮動 IP`.
- Full-width punctuation in Chinese sentences (，。：？), none at the end of buttons and labels.
- Keep a measure word after a number: `{{count}} errors` → `{{count}} 個錯誤`. If the code renders the
  number outside the string (en-US is just `error`), the zh-TW is `個錯誤`; this causes an
  `inconsistent-translation` warning, which you explain in the PR.
- Status labels: a past-participle status starts with 已 (Failed `已失敗`, Stopped `已停止`,
  Finished `已完成`), so it differs from a base-form status in the same set (Fail `失敗`). Success
  and Succeeded are `成功`; ongoing states end in 中 (`啟動中`). Only for status labels: in a
  sentence, "Failed to create the instance" is `建立虛擬機失敗`.

## 4. Check, then report

```sh
npx --no-install i18n-kit check   # from the folder with i18n-kit.config.json
```

Fix every **error**. For a warning you keep, say why in the PR. In the PR description add:

```md
### Strings

| Key                         | en-US           | zh-TW      |
| --------------------------- | --------------- | ---------- |
| instances.deleteModal.title | Delete instance | 刪除虛擬機 |

### Glossary candidates

- "Load balancer" → 負載平衡器 (no glossary entry yet)
```

Leave the "Glossary candidates" section out when there are none. Do not edit the glossary or add
`ignore` entries in `i18n-kit.config.json` without asking the human first.
