# Horizontal Scroll Card

Custom card for Home Assistant that displays cards in a horizontally scrollable container.

## Installation

### HACS (Recommended)
1. Add this repository as a custom repository in HACS
2. Search for "Horizontal Scroll Card"
3. Install and restart Home Assistant

### Manual
1. Download `horizontal-scroll-card.js`
2. Copy to `/config/www/horizontal-scroll-card.js`
3. Add resource in Lovelace:
```yaml
resources:
  - url: /local/horizontal-scroll-card.js
    type: module
```

## Usage

```yaml
type: custom:horizontal-scroll-card
cards:
  - type: entity
    entity: light.sala
  - type: entity
    entity: light.quarto
  - type: button
    entity: switch.tv
```

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| cards | list | required | List of cards to display |
| gap | string | 8px | Gap between cards |
| padding | string | 4px 0 | Container padding |
| card_width | string | auto | Minimum card width |
| card_max_width | string | none | Maximum card width |
| scrollbar | boolean | true | Show scrollbar |

## Example

```yaml
type: custom:horizontal-scroll-card
gap: 12px
card_width: 150px
scrollbar: false
cards:
  - type: tile
    entity: light.living_room
  - type: tile
    entity: light.bedroom
  - type: tile
    entity: light.kitchen
```

## License
MIT
