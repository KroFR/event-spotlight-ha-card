# Configuration examples

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Layouts](./layouts.md) · [Display rules](./rules.md) · [Examples](./examples.md) · [Translations](./translations.md)

Replace example calendar entities with your own Home Assistant entities.

## Waste collections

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

## Birthdays and anniversaries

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

To show the number of years, add `++1974++` to an event description. Use `--2020--` for a memorial.

## Medical appointments with animations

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

For an all-day event hidden at 18:00, Glow starts at 12:00, Bounce at 16:00, Pulse at 17:00, and Blink at 17:30.

## Include appointments but exclude cancelled ones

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

Exclude rules always take priority, regardless of their position.

## Match a specific calendar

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

Use the actual calendar display name or entity ID.

## Days without events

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

See [Rules](./rules.md) for matching and visibility details.
