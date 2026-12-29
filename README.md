[![HACS Default](https://img.shields.io/badge/HACS-Default-green.svg)](https://hacs.xyz/)
[![GitHub Release](https://img.shields.io/github/v/release/KroFR/event-spotlight-ha-card)](https://github.com/KroFR/event-spotlight-ha-card/releases)
[![Home Assistant](https://img.shields.io/badge/Home_Assistant-2024.6+-blue)](https://www.home-assistant.io/)
[![HACS Validation](https://github.com/KroFR/event-spotlight-ha-card/actions/workflows/hacs.yaml/badge.svg)](https://github.com/KroFR/event-spotlight-ha-card/actions/workflows/hacs.yaml)
[![License](https://img.shields.io/github/license/KroFR/event-spotlight-ha-card)](./LICENSE)

# 📅 Event Spotlight Card

Event Spotlight Card is a custom Lovelace card for [Home Assistant](https://www.home-assistant.io/) that highlights the calendar events you care about. Use display rules to select events and customize their labels, icons, colors, animations, and layouts.

Ideal for waste collections, birthdays, anniversaries, memorials, appointments, and reminders.

| Light Theme | Dark Theme |
|---|---|
| ![Light Theme](./img/readme-title-light.gif) | ![Dark Theme](./img/readme-title-dark.gif) |

## ✨ Features

- **Event filtering:** Include and Exclude rules, text matching, and regular expressions.
- **Flexible presentation:** Bubble, Chips, Mushroom, Pro, Square, and Ticker layouts, with additional arrangements for Chips and Mushroom.
- **Visual customization:** Custom labels, icons, independent icon/title/background colors, and Glow, Bounce, Pulse, or Blink effects.
- **Smart event handling:** Relative dates, configurable visibility, birthday and memorial year markers, and optional empty-day placeholders.
- **Home Assistant integration:** Visual editor, native date and time preferences, light/dark themes, and English, French, and German translations.

> [!Important]
> At least one **Include** rule must match an event for it to appear on the card.

## ℹ️ Requirements

- Home Assistant 2024.6 or newer.
- At least one `calendar.*` entity.

The card retrieves events through Home Assistant's `calendar.get_events` action.

## 📦 Installation

Install **Event Spotlight Card** from the Home Assistant Marketplace (2026.11+).

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=KroFR&repository=event-spotlight-ha-card)

or

- Open the Marketplace
- Search for **Event Spotlight Card**
- Select the card and install it
- The Marketplace installs the plugin and adds it as a dashboard resource

For HACS or manual installation instructions, including resource configuration, see the [installation guide](docs/installation.md).

## 🚀 Quick start

1. Edit a dashboard and select **Add card**.
2. Search for **Event Spotlight Card**.
3. Add one or more calendars.
4. Under **Display rules**, add an **Include** rule.
5. Choose a layout and adjust its appearance.

Example YAML configuration:

```yaml
type: custom:event-spotlight-card
calendars:
  - entity: calendar.family
rules:
  - action: include
    field: summary
    operator: contains
    value: Birthday
    icon: mdi:cake-variant
    color: pink
```

Replace `calendar.family` with your own calendar entity. This example shows events whose title contains “Birthday”. Without a matching Include rule, the card displays a no-events message by default.

## 📚 Documentation

| Guide | What you'll find |
| --- | --- |
| [Installation](./docs/installation.md) | Marketplace, HACS, and manual installation |
| [Configuration](./docs/configuration.md) | YAML options, defaults, date and time settings |
| [Layouts](./docs/layouts.md) | Six layouts, arrangements, sizing, and screenshots |
| [Display rules](./docs/rules.md) | Filtering, matching operators, colors, animations, and event visibility |
| [Examples](./docs/examples.md) | Ready-to-use configurations for common scenarios |
| [Translations](./docs/translations.md) | Available languages and how to contribute translations |

## 💬 Feedback and contributions

Found a bug, have an idea, or want to help translate the card? [Open an issue](https://github.com/KroFR/event-spotlight-ha-card/issues/new/choose).

## 📄 License

Released under the [MIT License](./LICENSE).
