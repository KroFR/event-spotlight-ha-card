# 🎨 Layouts and arrangements

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Layouts](./layouts.md) · [Display rules](./rules.md) · [Examples](./examples.md) · [Translations](./translations.md)

Select a layout in the visual editor under **Appearance**, or set `layout` in YAML.

| Layout | Description | Best for |
| --- | --- | --- |
| `mushroom` | Compact icon-led event cards; default layout | General dashboards |
| `chips` | Small pill-shaped event chips | Limited space |
| `bubble` | Day-grouped compact timeline | Multiple events per day |
| `pro` | Full-width day-grouped timeline with detail icons | Detailed event lists |
| `square` | Responsive tile grid | Visual overview |
| `ticker` | Two visible event rows, scrolling every three seconds when more events exist | Compact status strip |

## Layout selection

### Mushroom

The default layout uses compact cards with an icon, title, and selected details. Supports all eight card arrangements.

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="277" alt="image" src="https://github.com/user-attachments/assets/5220abff-1fbf-4a76-b8a5-7eba3e0073a3" /> | <img width="502" height="278" alt="image" src="https://github.com/user-attachments/assets/8a2547cf-3487-4b0d-9d3e-166d595494b6" /> |

### Chips

Pill-shaped chips wrap across the available width. Supports all eight card arrangements.

| Light Theme | Dark Theme |
|---|---|
| <img width="503" height="225" alt="image" src="https://github.com/user-attachments/assets/d54137be-ea3d-40f6-9fa5-24ef06b142f4" /> | <img width="505" height="226" alt="image" src="https://github.com/user-attachments/assets/ff679e36-9b57-48f2-abfc-05787058252f" /> |

### Bubble

Groups events by day. The day marker appears beside the event list. Time and relative date remain near the title; other details follow `display_order`.

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="407" alt="image" src="https://github.com/user-attachments/assets/ed04553f-fbe0-48f9-8d54-4d6954c04a25" /> | <img width="503" height="408" alt="image" src="https://github.com/user-attachments/assets/e3e572c8-b8d0-450a-afca-3007e889e774" /> |

### Pro

Groups events by day with a single date marker and dedicated icons for event details.

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="706" alt="image" src="https://github.com/user-attachments/assets/774b8d09-aae1-44b6-ae2a-8255860cceed" /> | <img width="501" height="708" alt="image" src="https://github.com/user-attachments/assets/e498ea7a-c439-4461-9e70-aa0c9d49d165" /> |

### Square

Responsive tiles automatically arrange across available columns. The card supports Home Assistant's native **Layout** sizing controls, including custom height.

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="480" alt="image" src="https://github.com/user-attachments/assets/516473d5-a714-4556-9c4c-7c9c6bed4625" /> | <img width="502" height="481" alt="image" src="https://github.com/user-attachments/assets/dd62c880-2d38-4ee4-9b01-42d71a42d35c" /> |

### Ticker

Displays two upcoming events at once. With more than two events, the ticker advances vertically every three seconds and updates the date circle to match the first visible event. When dates are hidden, the date circle is removed.

- `ticker_mushroom_shape` replaces the pill shape with the standard Mushroom radius.
- `ticker_invert_light_colors` changes the card/date-circle backgrounds only in light theme. The visual editor disables this toggle in dark theme without discarding its saved value.

| Light Theme | Dark Theme |
|---|---|
| <img width="500" height="162" alt="image" src="https://github.com/user-attachments/assets/49ee6baa-e7cb-4820-b0c3-9b2e3864a2b0" /> <img width="501" height="164" alt="image" src="https://github.com/user-attachments/assets/ad5d6821-e40e-42fe-8907-96ab5822fc62" /> | <img width="503" height="164" alt="image" src="https://github.com/user-attachments/assets/10d2ab17-9229-40ad-953e-75b049b88bff" /> <img width="503" height="166" alt="image" src="https://github.com/user-attachments/assets/aea685da-1a2f-49fb-bf2f-645f42bb5028" /> |

## Chips and Mushroom arrangements

Set `card_arrangement` only for `chips` or `mushroom`.

| Value | Behavior |
| --- | --- |
| `left` | Natural widths, aligned left |
| `center` | Natural widths, centered |
| `right` | Natural widths, aligned right |
| `justified` | Distribute free space between items |
| `stretched` | Share the full available width on each wrapped row |
| `list` | One full-width card per row |
| `2-columns` | Two equal-width columns; overflowing text is truncated |
| `3-columns` | Three equal-width columns; overflowing text is truncated |

```yaml
layout: mushroom
card_arrangement: stretched
```
