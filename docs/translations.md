# 🌍 Translations

[← Back to README](../README.md)

Event Spotlight Card includes translations for its card and visual editor.

| Language | Code | Contributors | Reviewed by |
| --- | --- | --- | --- |
| English | `en` | [KroFR](https://github.com/KroFR) | [KroFR](https://github.com/KroFR) |
| French | `fr` | [KroFR](https://github.com/KroFR) | [KroFR](https://github.com/KroFR) |
| German | `de` | [KoMa1978](https://github.com/KoMa1978) | [KoMa1978](https://github.com/KoMa1978) |

## Suggesting a correction or new language

Open a [translation issue or language request](https://github.com/KroFR/event-spotlight-ha-card/issues/). Include:

1. Language name and BCP 47 code (for example, `it` for Italian).
2. Current text and suggested wording, or the new language requested.
3. Screenshots or context if a label is ambiguous.

## Contributing translations

Translations are currently maintained in the `TRANSLATIONS` object in `event-spotlight-card.js`.

1. Start from the latest source file in the repository.
2. Add or update the relevant language dictionary in `TRANSLATIONS`.
3. Preserve existing keys, nesting, and placeholders such as `{n}`.
4. Compare the language's keys with the English dictionary to avoid missing entries.
5. Check that the JSON is valid. Keep commas and quotation marks in place. If possible, test the language in Home Assistant, including the visual editor and mobile view.
6. Submit a pull request with the language code and a short summary.

For regional variants, include the specific locale in your request and explain any differences from the base language.
