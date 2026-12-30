# 🎯 Display rules

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Layouts](./layouts.md) · [Display rules](./rules.md) · [Examples](./examples.md) · [Translations](./translations.md)

Rules determine **which events appear** and **how matching events look**. Every visible event must match an Include rule.

## Evaluation order

1. **Exclude** rules take priority. Any match hides the event.
2. Include rules are evaluated in their configured order (top to bottom).
3. The first matching Include rule wins. Later Include rules are not evaluated.
4. Events matching no Include rule are hidden.

Place specific Include rules before broad rules. The visual editor supports reordering Include rules.

```yaml
rules:
  - action: exclude
    field: summary
    operator: contains
    value: Cancelled
  - action: include
    field: summary
    operator: equals
    value: Dentist
    icon: mdi:tooth
    color: indigo
  - action: include
    field: summary
    operator: regex
    value: '\b(doctor|dentist|specialist)\b'
    icon: mdi:doctor
    color: red
```

### Duplicate rules in the Visual Editor

Select the **Duplicate rule** icon next to a rule's delete button. The copy appears directly after the original and opens for editing. It keeps the original conditions, colors, and animations. If the rule has a custom name, the copy receives a localized “Copy” suffix. Edit the copy independently.


## Rule fields and matching

| Option | Values / purpose |
| --- | --- |
| `rule_name` | Optional label used in the visual editor |
| `action` | `include` or `exclude` |
| `field` | `summary`, `description`, `location`, `calendar`, `empty_day` |
| `operator` | `contains`, `equals`, `starts_with`, `ends_with`, `regex` |
| `value` | Text or regular expression to match |
| `label` | Replacement event title |
| `icon` | `mdi:*`, `hacs:*`, or `advanced-camera-card:*` icon |
| `color` | Home Assistant theme color or valid CSS color |
| `show_icon_background_color` | Color behind icon; default `true` |
| `show_background_color` | Color event background; default `true` |
| `show_first_match_only` | Only show the next event for that rule; default `false` |
| `timed_event_hide` | `start` (default) or `end` |

The `calendar` field matches calendar entity IDs or display names. The `empty_day` field customizes placeholder events and uses an Include rule without an operator or value.

### Operators

| Operator | Behavior |
| --- | --- |
| `contains` | Contains the search text anywhere |
| `equals` | Matches the entire field |
| `starts_with` | Starts with the text |
| `ends_with` | Ends with the text |
| `regex` | Case-insensitive Unicode-aware JavaScript regular expression |

Regex examples:

| Pattern | Example matches |
|---|---|
| `birthday\|anniversary` | Birthday or anniversary anywhere in the selected field |
| `^birthday` | Values starting with `birthday` |
| `birthday$` | Values ending with `birthday` |
| `\b(doctor\|dentist)\b` | Matches doctor or dentist as complete words |
| `recycl(e\|ing\|ables)` | Different recycling terms |

### Independent rule colors

The existing `color` setting remains the main color. In the Visual Editor, expand **Advanced colors** below Color to override individual elements. All three overrides are optional.

| Option | Controls | When omitted |
| --- | --- | --- |
| `icon_color` | Icon or event dot | Uses `color` |
| `text_color` | Event title only | Uses the theme's primary text color |
| `background_color` | Event background and highlight effects | Uses `color` |

Dates, times, descriptions, and calendar details retain their theme colors. Existing rules using only `color` need no changes.

```yaml
rules:
  - action: include
    field: summary
    operator: contains
    value: Important
    color: blue
    icon_color: black
    text_color: white
    background_color: red
    pulse_background: true
```


## Colors and effects

Built-in theme colors include `primary`, `accent`, `red`, `pink`, `purple`, `deep-purple`, `indigo`, `blue`, `light-blue`, `cyan`, `teal`, `green`, `light-green`, `lime`, `yellow`, `amber`, `orange`, `deep-orange`, `brown`, `light-grey`, `grey`, `dark-grey`, and `blue-grey`.

Custom CSS colors are supported, including `#ff0000` and `#ff000080`.

| Effect | Enable option | Lead-time option |
| --- | --- | --- |
| Glow | `glow_background` | `glow_start_minutes` |
| Bounce | `bounce_icon` | `bounce_start_minutes` |
| Pulse | `pulse_background` | `pulse_start_minutes` |
| Blink | `blink_background` | `blink_start_minutes` |

Each lead time is 1–1440 minutes. Effects can be combined. For timed events, the lead time is measured before the event start. For all-day events, it is measured before `all_day_hide_time`.

## Event visibility

- Timed events disappear at their start by default; set `timed_event_hide: end` to keep them until the end.
- All-day events disappear at `all_day_hide_time` (default `23:59`).
- Effects stop when an event disappears.
- Visibility and effect timers update independently of the calendar refresh interval.

## Birthdays, anniversaries, and memorials

Add a year marker to an event's description:

| Calendar marker |	Meaning |	Example |
| ------ | -------- | ------- |
| ++YYYY++ |	Birthday or anniversary year |	++1974++ |
| --YYYY-- |	Memorial year |	--2020-- |

| Light Theme | Dark Theme |
|---|---|
| <img width="504" height="154" alt="image" src="https://github.com/user-attachments/assets/46a01eea-baa8-4ba5-9ed6-d2f2a7d39e18" /> | <img width="505" height="154" alt="image" src="https://github.com/user-attachments/assets/4b9dd473-e4df-4f43-8d8f-b9330afa4874" /> |

The card calculates the number of elapsed years from the marker year to the calendar event year and removes the marker from the displayed description. Memorial markers take priority when both are present. Memorial events display a candle icon.

## Days without events

Set `show_empty_days: true` to generate placeholders for days without matching events. Customize them with an Include rule using `field: empty_day`.

See [Examples](./examples.md) for complete configurations.
