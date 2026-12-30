# ⚙️ Configuration

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Layouts](./layouts.md) · [Display rules](./rules.md) · [Examples](./examples.md) · [Translations](./translations.md)

Event Spotlight Card is configured in the Home Assistant visual editor or in YAML. Add one or more calendar entities and at least one matching **Include** rule. The card uses `calendar.get_events` to retrieve upcoming events.

## Basic configuration

```yaml
type: custom:event-spotlight-card
calendars:
  - entity: calendar.family
  - entity: calendar.personal
days: 30
rules:
  - action: include
    field: summary
    operator: contains
    value: Birthday
```

## General and appearance options

All options except `type` and `calendars` are optional. `rules` is optional in YAML, but without a matching Include rule no events are displayed.

| Option | Default | Description |
| --- | --- | --- |
| `type` | Required | `custom:event-spotlight-card` |
| `calendars` | Required | List of `calendar.*` sources, optionally with `name` or `icon` |
| `name` | Localized title | Card heading |
| `days` | `30` | Calendar search range, 1–365 days |
| `update_interval` | `60` | Refresh interval in minutes, 1–1440 |
| `all_day_hide_time` | `23:59` | Hide time for all-day events; also the reference time for animations |
| `language` | `auto` | `auto`, `en`, `fr`, or `de` |
| `layout` | `mushroom` | `bubble`, `chips`, `mushroom`, `pro`, `square`, `ticker` |
| `card_arrangement` | `left` | Chips/Mushroom only: `left`, `center`, `right`, `justified`, `stretched`, `list`, `2-columns`, `3-columns` |
| `show_title` | `true` | Show the card header |
| `show_title_icon` | `true` | Show the header icon |
| `show_card_background` | `true` | Show the outer card background |
| `show_date` | `true` | Display event dates |
| `show_relative_date` | `true` | Display Today, Tomorrow, or In N days instead of absolute dates |
| `show_year` | `true` | Include year in absolute dates |
| `show_time` | `true` | Display event time when available |
| `show_description` | `false` | Display event description |
| `show_location` | `false` | Display event location |
| `show_calendar_source` | `false` | Display source calendar name |
| `show_empty_days` | `false` | Create placeholders for days without matching events |
| `show_empty_state` | `true` | Display a no-events message and icon |
| `display_order` | `date_time`, `description`, `location`, `calendar` | Order of detail fields |
| `ticker_mushroom_shape` | `false` | Use standard Mushroom corner radius in Ticker |
| `ticker_invert_light_colors` | `false` | Invert Ticker background/date-circle colors in light theme |

## Date and time display

The card follows Home Assistant's date, time, and timezone preferences for absolute date and time formatting. `show_date: false` hides dates without forcing `show_time` off. `show_year` affects absolute dates only; the visual editor disables it while relative dates are enabled or dates are hidden.

```yaml
show_date: true
show_relative_date: false
show_year: false
show_time: true
```

This configuration shows absolute dates without the year and retains event times. All-day events do not have a clock time.

## Calendar sources

```yaml
calendars:
  - entity: calendar.family
  - entity: calendar.waste_collection
    name: Waste collection
    icon: mdi:recycle
```

Calendar sources do not automatically appear. Use [display rules](./rules.md) to choose which events are shown.

## Display order

```yaml
display_order:
  - date_time
  - location
  - description
  - calendar
```

Bubble and Ticker keep their date/time presentation in a fixed position; other details follow the configured order.

## Runtime safeguards

- Search range: 1–365 days.
- Maximum rendered events: 500.
- Regex pattern length: 256 characters; tested against up to 4,096 characters of field text.
- Rule actions, fields, operators, icon prefixes, and custom colors are validated.
