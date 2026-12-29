[![HACS Default](https://img.shields.io/badge/HACS-Default-green.svg)](https://hacs.xyz/)
[![GitHub Release](https://img.shields.io/github/v/release/KroFR/event-spotlight-ha-card)](https://github.com/KroFR/event-spotlight-ha-card/releases)
[![Home Assistant](https://img.shields.io/badge/Home_Assistant-2024.6+-blue)](https://www.home-assistant.io/)
[![HACS Validation](https://github.com/KroFR/event-spotlight-ha-card/actions/workflows/hacs.yaml/badge.svg)](https://github.com/KroFR/event-spotlight-ha-card/actions/workflows/hacs.yaml)
[![License](https://img.shields.io/github/license/KroFR/event-spotlight-ha-card)](https://github.com/KroFR/event-spotlight-ha-card/blob/main/LICENSE)

# 📅 Event Spotlight Card

A custom Lovelace card for [Home Assistant](https://www.home-assistant.io/) that highlights the calendar events that matter to you.

Instead of displaying every event from your calendars, Event Spotlight Card uses rules to select specific events and present them with custom labels, icons, colors, and layouts. Use it for waste collections, birthdays, anniversaries, medical appointments, reminders, or any other events you want to keep in sight.

| Light Theme | Dark Theme |
|---|---|
| ![Light Theme](./img/readme-title-light.gif) | ![Dark Theme](./img/readme-title-dark.gif) |

## ✨ Features

- Select events with ordered Include rules and priority Exclude rules
- Match title, description, location, or calendar source with text operators or regular expressions
- Customize matching events with labels, icons, colors, backgrounds, and Glow, Bounce, Pulse, or Blink effects
- Show only the next event for recurring matches
- Choose per rule whether timed events disappear at their start or remain visible until their end
- Automatically calculate birthday, anniversary, and memorial years from simple calendar description markers
- Optionally display days without matching events and customize their label, icon, color, and background
- Six layouts: `Bubble`, `Chips`, `Mushroom`, `Pro`, `Square`, and `Ticker`
- Eight card arrangements for Chips and Mushroom: `Left`, `Center`, `Right`, `Justified`, `Stretched`, `List`, `2 columns`, and `3 columns`
- Control date, relative date, year, and time visibility independently, plus description, location, and calendar source
- Format absolute dates and event times using Home Assistant localization preferences
- Light and dark mode support, matching Home Assistant's native color scheme
- English and French localization for both the card and visual editor, with automatic Home Assistant language detection
- Visual editor: fully configurable through the Lovelace UI editor, no YAML required

> [!IMPORTANT]
> Event Spotlight Card is rule-driven. An event must match an **Include** rule to be displayed.

## ℹ️ Prerequisites

- Home Assistant 2024.6 or newer
- At least one `calendar.*` entity

The card retrieves upcoming calendar data using Home Assistant's `calendar.get_events` action.

## 📦 Installation

### Marketplace (HA 2026.11 and newer)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=KroFR&repository=event-spotlight-ha-card)

or

1. Open the Marketplace → search for **Event Spotlight Card**
2. Click it → install
3. The Marketplace installs the plugin into www/community/event-spotlight-ha-card/ and adds it as a dashboard resource

### HACS (HA before 2026.11)

1. Install HACS if you don't have it already
2. Open HACS in Home Assistant
3. Search for **Event Spotlight Card**
4. Click the download button

### Manual

1. Download `event-spotlight-card.js` from the `dist` folder of this repository.
2. Copy it to `/config/www/event-spotlight-card.js`.
3. Go to **Settings > Dashboards > Resources**.
4. Add `/local/event-spotlight-card.js` as a **JavaScript module**.
5. Refresh the browser.

## 🚀 Getting started

1. Edit a dashboard and select **Add Card**.
2. Search for **Event Spotlight Card**.
3. Add one or more calendars.
4. Open **Display rules** and create at least one Include rule.
5. Choose a layout and customize the appearance.

A minimal useful configuration looks like this:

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

Without a matching Include rule, the card displays `No events to display` by default. Set `show_empty_state: false` to hide this message and its icon.

## ⚙️ Configuration

### Calendars

Add one or more Home Assistant calendar entities:

```yaml
calendars:
  - entity: calendar.family
  - entity: calendar.personal
  - entity: calendar.waste_collection
```

The calendars are only event sources. Event rules decide which events are displayed.

### General options

| Name | Type | Required | Default | Description |
|---|---|---:|---|---|
| `type` | string | yes | — | `custom:event-spotlight-card` |
| `calendars` | list | yes | — | One or more `calendar.*` entities |
| `name` | string | no | `Localized default title` | Card header title |
| `days` | number | no | `30` | Number of days to search ahead |
| `update_interval` | number | no | `60` | Calendar refresh interval in minutes, from 1 to 1440 |
| `all_day_hide_time` | time | no | `23:59` | Time at which all-day events disappear and reference time used by their highlight effects |
| `language` | string | no | `auto` | `auto`, `en`, or `fr` |
| `layout` | string | no | `mushroom` | `bubble`, `chips`, `mushroom`, `pro`, `square`, or `ticker` |
| `card_arrangement` | string | no | `left` | Arrangement for Chips and Mushroom: `left`, `center`, `right`, `justified`, `stretched`, `list`, `2-columns`, or `3-columns` |
| `show_title` | boolean | no | `true` | Show the card header |
| `show_title_icon` | boolean | no | `true` | Show the icon in the card header |
| `show_card_background` | boolean | no | `true` | Show the outer Home Assistant card background |
| `ticker_mushroom_shape` | boolean | no | `false` | Ticker only. Replace the pill shape with the standard Mushroom card radius |
| `ticker_invert_light_colors` | boolean | no | `false` | Ticker only. In light theme, use the default Home Assistant card background and the secondary background for the date circle |
| `show_date` | boolean | no | `true` | Show event dates |
| `show_relative_date` | boolean | no | `true` | Show relative dates such as `Today` and `In 3 days` when dates are enabled |
| `show_year` | boolean | no | `true` | Include the year in absolute dates |
| `show_time` | boolean | no | `true` | Show event time when available |
| `show_description` | boolean | no | `false` | Show event description when available |
| `show_location` | boolean | no | `false` | Show event location when available |
| `show_calendar_source` | boolean | no | `false` | Show the source calendar name |
| `show_empty_days` | boolean | no | `false` | Display a placeholder for every day without a matching event in the configured search range |
| `show_empty_state` | boolean | no | `true` | Show the default no-events message and icon when no matching events are found |
| `display_order` | list | no | `date_time`, `description`, `location`, `calendar` | Order of event details |

## 🎨 Layouts

### Mushroom

The default layout. Events are displayed as compact Mushroom-style cards with an icon, title, and selected details.

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="277" alt="image" src="https://github.com/user-attachments/assets/5220abff-1fbf-4a76-b8a5-7eba3e0073a3" /> | <img width="502" height="278" alt="image" src="https://github.com/user-attachments/assets/8a2547cf-3487-4b0d-9d3e-166d595494b6" /> |

### Chips

Displays matching events as compact pill-shaped chips. Useful when dashboard space is limited.

| Light Theme | Dark Theme |
|---|---|
| <img width="503" height="225" alt="image" src="https://github.com/user-attachments/assets/d54137be-ea3d-40f6-9fa5-24ef06b142f4" /> | <img width="505" height="226" alt="image" src="https://github.com/user-attachments/assets/ff679e36-9b57-48f2-abfc-05787058252f" /> |

### Bubble

Groups events by day and displays each event as a compact timeline entry. Event time and relative date stay on the first line. Description, location, and calendar source follow the configured display order.

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="407" alt="image" src="https://github.com/user-attachments/assets/ed04553f-fbe0-48f9-8d54-4d6954c04a25" /> | <img width="503" height="408" alt="image" src="https://github.com/user-attachments/assets/e3e572c8-b8d0-450a-afca-3007e889e774" /> |

### Pro

Groups events by day in a full-width timeline-style layout. The day is displayed once, and event details use dedicated icons for time, description, location, and calendar source.

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="706" alt="image" src="https://github.com/user-attachments/assets/774b8d09-aae1-44b6-ae2a-8255860cceed" /> | <img width="501" height="708" alt="image" src="https://github.com/user-attachments/assets/e498ea7a-c439-4461-9e70-aa0c9d49d165" /> |

### Square

Displays matching events as responsive square-style tiles.

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="480" alt="image" src="https://github.com/user-attachments/assets/516473d5-a714-4556-9c4c-7c9c6bed4625" /> | <img width="502" height="481" alt="image" src="https://github.com/user-attachments/assets/dd62c880-2d38-4ee4-9b01-42d71a42d35c" /> |

### Ticker

Displays two upcoming events in a compact horizontal card. A date circle shows the date of the first visible event. When more than two events are available, the list scrolls vertically every three seconds and the date circle follows the first visible event.

Ticker-specific options:

- `ticker_mushroom_shape`: use the standard Mushroom card radius instead of the default pill shape.
- `ticker_invert_light_colors`: in Light theme, use the default Home Assistant card background and the secondary light grey background for the date circle.

| Light Theme | Dark Theme |
|---|---|
| <img width="500" height="162" alt="image" src="https://github.com/user-attachments/assets/49ee6baa-e7cb-4820-b0c3-9b2e3864a2b0" /> <img width="501" height="164" alt="image" src="https://github.com/user-attachments/assets/ad5d6821-e40e-42fe-8907-96ab5822fc62" /> | <img width="503" height="164" alt="image" src="https://github.com/user-attachments/assets/10d2ab17-9229-40ad-953e-75b049b88bff" /> <img width="503" height="166" alt="image" src="https://github.com/user-attachments/assets/aea685da-1a2f-49fb-bf2f-645f42bb5028" /> |

## 🎯 Event rules

Rules decide which events are displayed and how they look.

### Evaluation order

1. Every Exclude rule is evaluated first. A match hides the event.
2. Include rules are evaluated from top to bottom.
3. The first matching Include rule wins. Later Include rules are not evaluated.
4. If no Include rule matches, the event is hidden.

Reorder Include rules in the visual editor to set their priority. Place specific rules above broad rules.

```yaml
rules:
- action: exclude                        # Any event with the word `doctor` in its title will be hidden.
    field: summary
    operator: contains
    value: doctor

- action: include                        # Any event with the word `dentist` in its title will be displayed using the rule settings.
    field: summary
    operator: equals
    value: Dentist
    icon: mdi:tooth
    color: indigo

- action: include                        # Only events containing `specialist` reach this rule, as previous rules take priority.
    field: summary
    operator: regex
    value: '\b(doctor|dentist|specialist)\b'
    icon: mdi:doctor
    color: red
```

### Rule options

| Name | Values | Description |
|---|---|---|
| `rule_name` | Text | Optional name used only to identify the rule in the visual editor |
| `action` | `include`, `exclude` | Defines whether a matching event is displayed or excluded |
| `field` | `summary`, `description`, `location`, `calendar`, `empty_day` | Event field used for matching. Use `empty_day` to customize placeholders for days without matching events |
| `operator` | `contains`, `equals`, `starts_with`, `ends_with`, `regex` | Matching method applied to the selected field |
| `value` | Text or regex | Value or pattern to match |
| `label` | Text | Optional label that replaces the event summary when displayed |
| `icon` | `mdi:*`, `hacs:*`, `advanced-camera-card:*` | Optional icon applied to matching events |
| `color` | HA theme color or CSS color | Color used to highlight matching events |
| `show_icon_background_color` | `true`, `false` | Apply the selected color to the icon background |
| `show_background_color` | `true`, `false` | Apply the selected color to the event background |
| `show_first_match_only` | `true`, `false` | Display only the next upcoming event matching this rule |
| `timed_event_hide` | `start`, `end` | Choose when a matching timed event disappears. `start` is the default and hides it at its start time. `end` keeps it visible until its end time. |
| `glow_background` | `true`, `false` | Add a soft colored glow when the configured highlight period starts |
| `glow_start_minutes` | `1` to `1440` | Number of minutes before the event reference time when Glow starts |
| `bounce_icon` | `true`, `false` | Bounce the event icon, or the event dot in Bubble and Ticker layouts |
| `bounce_start_minutes` | `1` to `1440` | Number of minutes before the event reference time when Bounce starts |
| `pulse_background` | `true`, `false` | Pulse the event when the configured highlight period starts |
| `pulse_start_minutes` | `1` to `1440` | Number of minutes before the event reference time when Pulse starts |
| `blink_background` | `true`, `false` | Blink the event background when the configured highlight period starts |
| `blink_start_minutes` | `1` to `1440` | Number of minutes before the event reference time when Blink starts |

- Glow, Bounce, Pulse, and Blink can be used independently or combined.
- For timed events, each lead time is counted back from the event start time. 
- For all-day events, the lead time is counted back from `all_day_hide_time`, which acts as the event reference time.
- Enabled effects stop when the event disappears.

### Matching operators

| Operator | Description |
| ------- | ----------- |
| `contains` | The field contains the specified value anywhere in its text |
| `equals` | The entire field exactly matches the specified value |
| `starts_with` | The field starts with the specified value |
| `ends_with` | The field ends with the specified value |
| `regex` | The field matches a case-insensitive, Unicode-aware JavaScript regular expression. Invalid expressions simply do not match |

Regex examples:

| Pattern | Example matches |
|---|---|
| `birthday\|anniversary` | Birthday or anniversary anywhere in the selected field |
| `^birthday` | Values starting with `birthday` |
| `birthday$` | Values ending with `birthday` |
| `\b(doctor\|dentist)\b` | Matches doctor or dentist as complete words |
| `recycl(e\|ing\|ables)` | Different recycling terms |

## ⏱️ Event visibility

- Timed events disappear at their start time by default. Set `timed_event_hide: end` on an Include rule to keep matching events visible until their end time.
- All-day events remain visible until `all_day_hide_time`, which defaults to `23:59`.
- For all-day events, this hide time also serves as the reference point for Glow, Bounce, Pulse, and Blink lead times.
- The card schedules effect activation and event removal automatically without waiting for the next `update_interval` refresh.

## 🎨 Colors

The card supports Home Assistant theme colors:

`primary`, `accent`, `red`, `pink`, `purple`, `deep-purple`, `indigo`, `blue`, `light-blue`, `cyan`, `teal`, `green`, `light-green`, `lime`, `yellow`, `amber`, `orange`, `deep-orange`, `brown`, `light-grey`, `grey`, `dark-grey`, and `blue-grey`.

Custom CSS colors are also supported, including hexadecimal values:

```yaml
color: "#ff0000"
```

With transparency:

```yaml
color: "#ff000080"
```

## ↔️ Card arrangements

Card arrangements are available for the `Chips` and `Mushroom` layouts. Other layouts use their own fixed presentation.

| Arrangement | Behavior |
|---|---|
| `left` | Keep natural card widths and align cards to the left |
| `center` | Keep natural card widths and center cards |
| `right` | Keep natural card widths and align cards to the right |
| `justified` | Keep natural card widths and distribute free space between cards |
| `stretched` | Use natural card widths to determine wrapping, then let cards on each row share the full available width |
| `list` | Display one full-width card per row |
| `2-columns` | Display cards in two equal-width columns and truncate overflowing text |
| `3-columns` | Display cards in three equal-width columns and truncate overflowing text |

## 🎂 Birthdays and 🕯 memorials

Event Spotlight Card can automatically calculate and display the number of years for birthdays, anniversaries, and memorial dates.

Add a year marker to the calendar event description:

- `++YYYY++` - birthday or anniversary year
- `--YYYY--` - memorial year

The card calculates the number of years between the marker year and the year of the calendar event. The marker is automatically removed from the displayed description.

| Calendar marker |	Meaning |	Example |
| ------ | -------- | ------- |
| ++YYYY++ |	Birthday or anniversary year |	++1974++ |
| --YYYY-- |	Memorial year |	--2020-- |

| Light Theme | Dark Theme |
|---|---|
| <img width="504" height="154" alt="image" src="https://github.com/user-attachments/assets/46a01eea-baa8-4ba5-9ed6-d2f2a7d39e18" /> | <img width="505" height="154" alt="image" src="https://github.com/user-attachments/assets/4b9dd473-e4df-4f43-8d8f-b9330afa4874" /> |

The candle icon distinguishes a memorial from a birthday or anniversary.

If both markers are present in the same event description, the memorial marker takes priority.

## 🔒 Runtime safeguards

The card applies defensive limits to keep the dashboard responsive and reduce unsafe input handling:

- Calendar search range is clamped from 1 to 365 days.
- Up to 500 matching events are rendered.
- Regular expression patterns are limited to 256 characters and tested against at most 4,096 characters per field.
- Rule actions, fields, operators, icon prefixes, and custom colors are validated before rendering.

## 📝 Usage examples

### Waste collections

```yaml
type: custom:event-spotlight-card
name: Waste collection
calendars:
  - entity: calendar.waste_collection
layout: mushroom
card_arrangement: stretched
rules:
  - action: include
    field: summary
    operator: contains
    value: Recyclables
    label: Recyclables
    icon: mdi:recycle
    color: yellow

  - action: include
    field: summary
    operator: contains
    value: Waste
    label: Household waste
    icon: mdi:trash-can
    color: dark-grey
```

### Birthdays and anniversaries

```yaml
type: custom:event-spotlight-card
calendars:
  - entity: calendar.family
rules:
  - action: include
    field: summary
    operator: regex
    value: 'birthday|anniversary'
    icon: mdi:cake-variant
    color: pink
```

### Medical appointments

```yaml
type: custom:event-spotlight-card
calendars:
  - entity: calendar.personal
all_day_hide_time: '18:00'
rules:
  - action: include
    field: summary
    operator: regex
    value: '\b(doctor|dentist)\b'
    label: Medical appointment
    icon: mdi:doctor
    color: red
    glow_background: true
    glow_start_minutes: 360
    bounce_icon: true
    bounce_start_minutes: 120
    pulse_background: true
    pulse_start_minutes: 60
    blink_background: true
    blink_start_minutes: 30
```

For an all-day event with `all_day_hide_time: "18:00"`, these values start Glow at `12:00`, Bounce at `16:00`, Pulse at `17:00`, and Blink at `17:30`. The event disappears at `18:00`.

### Include a category but remove cancelled events

```yaml
type: custom:event-spotlight-card
calendars:
  - entity: calendar.personal
rules:
  - action: include
    field: summary
    operator: contains
    value: Appointment
    icon: mdi:calendar-clock
    color: blue

  - action: exclude
    field: summary
    operator: contains
    value: Cancelled
```

### Match a specific source calendar

```yaml
type: custom:event-spotlight-card
calendars:
  - entity: calendar.family
  - entity: calendar.personal
rules:
  - action: include
    field: calendar
    operator: equals
    value: Family
    icon: mdi:account-group
    color: green
```

### Days without events

Enable `show_empty_days` to display one placeholder for every day without a matching event in the configured search range. Add an `empty_day` rule to customize its label, icon, color, and background. This rule always uses the `include` action and does not require an operator or search value.

```yaml
type: custom:event-spotlight-card
calendars:
  - entity: calendar.family
days: 10
show_empty_days: true
rules:
  - action: include
    field: summary
    operator: contains
    value: Birthday
    icon: mdi:cake-variant
    color: pink
  - action: include
    field: empty_day
    label: No event
    icon: mdi:calendar-blank-outline
    color: purple
    show_icon_background_color: true
    show_background_color: false
```

## 📄 License

[![License](https://img.shields.io/github/license/KroFR/event-spotlight-ha-card)](https://github.com/KroFR/event-spotlight-ha-card/blob/main/LICENSE)

Released under the MIT License.
