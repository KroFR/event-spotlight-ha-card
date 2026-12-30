# 🌍 Translations

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Layouts](./layouts.md) · [Display rules](./rules.md) · [Examples](./examples.md) · [Translations](./translations.md)

Help translate **Event Spotlight Card** into your language. You do not need to know JavaScript. Each language has its own JSON file, and GitHub Actions keeps the generated files synchronized after a pull request is merged.

Please contribute to languages you understand well. AI tools are welcome for a first draft, but review the wording yourself before submitting it.

## Available languages

| Language | Code | Reviewed by | JSON file |
| --- | --- | --- | --- |
| English | `en` | [KroFR](https://github.com/KroFR) | [en.json](../dist/translations/en.json) |
| French | `fr` | [KroFR](https://github.com/KroFR) | [fr.json](../dist/translations/fr.json) |
| German | `de` | [KoMa1978](https://github.com/KoMa1978) | [de.json](../dist/translations/de.json) |

## Add a new language

1. Open [en.json](../dist/translations/en.json) and use it as your template. On GitHub, select **Raw** to download it, or **Edit** in your fork.
2. Create a file in `dist/translations/` using a lowercase language code, such as `it.json` for Italian or `pt-br.json` for Brazilian Portuguese.
3. Set `meta.name` to the language's name and translate **only the text values**. Keep all JSON keys, section names, and placeholders such as `{n}` unchanged.
4. Check that the JSON is valid. Keep commas, quotation marks, and braces in place. If possible, test the card and visual editor in Home Assistant.
5. Open a [pull request](https://github.com/KroFR/event-spotlight-ha-card/pulls) with the JSON file. Check that **Translation Tests** passes. If it fails, open the failed check to identify the problem.

**You do not need to edit** `event-spotlight-card.js`, `manifest.json`, or the GitHub workflows. After the pull request is merged, Translation Sync proposes the generated updates automatically.

### Example

Keep the key on the left and translate only the value on the right:

```json
{
  "today": "Oggi",
  "in_days": "Tra {n} giorni"
}
```

This is only an example of two entries, not a complete language file. Copy the full `en.json` dictionary when adding a language.

## Placeholders

Some messages include variables that the card replaces at runtime. For example:

```json
{
  "in_days": "In {n} days",
  "years": "{n} yo"
}
```

- Keep `{n}` exactly as written, including the braces.
- Translate the surrounding text naturally.
- Do not add, rename, or remove placeholders.

## Improve an existing translation

1. Open the language's JSON file in the table above.
2. Correct the text without changing its key or placeholders.
3. Submit a [pull request](https://github.com/KroFR/event-spotlight-ha-card/pulls) explaining the change.

Prefer to report an issue? [Open a translation issue](https://github.com/KroFR/event-spotlight-ha-card/issues/new/choose) and include the language, current text, suggested wording, and a screenshot if useful.

## Need help?

You can [request a new language or ask a question](https://github.com/KroFR/event-spotlight-ha-card/issues/new/choose) without editing any code. Mention the language and regional variant you want to contribute.
