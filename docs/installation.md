# 📦 Installation

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Layouts](./layouts.md) · [Display rules](./rules.md) · [Examples](./examples.md) · [Translations](./translations.md)

#### Marketplace (HA 2026.11 and newer)
 
[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=KroFR&repository=event-spotlight-ha-card)

or

- Open the Marketplace
- Search for **Event Spotlight Card**
- Select the card and install it
- The Marketplace installs the plugin and adds it as a dashboard resource

#### HACS (HA before 2026.11)

- Install HACS if it is not already installed
- Open HACS in Home Assistant
- Search for **Event Spotlight Card**
- Select the card and download it
- Reload the browser after installation

#### Manual

- Download `event-spotlight-card.js` from the `dist` folder of this repository
- Copy it to `/config/www/event-spotlight-card.js`
- Open **Settings > Dashboards > Resources**
- Add `/local/event-spotlight-card.js` as a **JavaScript module**
- Refresh the browser
