/**
 * Horizontal Scroll Card
 * Like horizontal-stack but with horizontal scrolling
 * 
 * Usage:
 * type: custom:horizontal-scroll-card
 * cards:
 *   - type: entity
 *     entity: light.sala
 *   - type: entity
 *     entity: light.quarto
 *   ...
 */

class HorizontalScrollCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  set hass(hass) {
    this._hass = hass;
    
    // Update hass on all child cards
    if (this._cards) {
      this._cards.forEach(card => {
        card.hass = hass;
      });
    }
  }

  setConfig(config) {
    if (!config.cards || !Array.isArray(config.cards)) {
      throw new Error('Please define cards');
    }
    
    this._config = config;
    this._cards = [];
    
    // Create shadow DOM structure
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }
        .scroll-container {
          display: flex;
          overflow-x: auto;
          overflow-y: hidden;
          gap: ${config.gap || '8px'};
          padding: ${config.padding || '4px 0'};
          scroll-behavior: smooth;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: ${config.scrollbar === false ? 'none' : 'thin'};
        }
        .scroll-container::-webkit-scrollbar {
          height: ${config.scrollbar === false ? '0' : '6px'};
        }
        .scroll-container::-webkit-scrollbar-track {
          background: var(--secondary-background-color, #f0f0f0);
          border-radius: 3px;
        }
        .scroll-container::-webkit-scrollbar-thumb {
          background: var(--primary-color, #03a9f4);
          border-radius: 3px;
        }
        .card-wrapper {
          flex: 0 0 auto;
          min-width: ${config.card_width || 'auto'};
          max-width: ${config.card_max_width || 'none'};
        }
      </style>
      <div class="scroll-container"></div>
    `;
    
    const container = this.shadowRoot.querySelector('.scroll-container');
    
    // Create child cards
    config.cards.forEach(cardConfig => {
      const wrapper = document.createElement('div');
      wrapper.className = 'card-wrapper';
      
      const cardElement = this._createCard(cardConfig);
      wrapper.appendChild(cardElement);
      container.appendChild(wrapper);
      
      this._cards.push(cardElement);
    });
  }

  _createCard(cardConfig) {
    const cardHelpers = window.loadCardHelpers ? window.loadCardHelpers() : null;
    
    // Try to create card using helpers (preferred method)
    if (cardHelpers && cardHelpers.then) {
      const card = document.createElement('div');
      card.style.minWidth = this._config.card_width || '150px';
      
      cardHelpers.then(helpers => {
        const element = helpers.createCardElement(cardConfig);
        element.hass = this._hass;
        card.innerHTML = '';
        card.appendChild(element);
        
        // Replace in _cards array
        const idx = this._cards.indexOf(card);
        if (idx !== -1) {
          this._cards[idx] = element;
        }
      });
      
      return card;
    }
    
    // Fallback: create card manually
    const tag = cardConfig.type.startsWith('custom:') 
      ? cardConfig.type.substr(7) 
      : `hui-${cardConfig.type}-card`;
    
    const element = document.createElement(tag);
    element.setConfig(cardConfig);
    element.hass = this._hass;
    
    return element;
  }

  getCardSize() {
    return 1;
  }

  static getConfigElement() {
    return document.createElement('horizontal-scroll-card-editor');
  }

  static getStubConfig() {
    return {
      cards: [
        { type: 'entity', entity: '' }
      ]
    };
  }
}

// Simple editor for UI config
class HorizontalScrollCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this.innerHTML = `
      <div style="padding: 16px;">
        <p><strong>Horizontal Scroll Card</strong></p>
        <p style="color: var(--secondary-text-color);">
          Configure cards in YAML mode. Options:
        </p>
        <ul style="color: var(--secondary-text-color); font-size: 0.9em;">
          <li><code>cards</code>: List of cards (required)</li>
          <li><code>gap</code>: Space between cards (default: 8px)</li>
          <li><code>padding</code>: Container padding (default: 4px 0)</li>
          <li><code>card_width</code>: Min width per card (default: auto)</li>
          <li><code>card_max_width</code>: Max width per card (default: none)</li>
          <li><code>scrollbar</code>: Show scrollbar (default: true)</li>
        </ul>
      </div>
    `;
  }

  get _config() {
    return this.__config || {};
  }

  set _config(config) {
    this.__config = config;
  }
}

// Register the cards
customElements.define('horizontal-scroll-card', HorizontalScrollCard);
customElements.define('horizontal-scroll-card-editor', HorizontalScrollCardEditor);

// Register with Home Assistant
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'horizontal-scroll-card',
  name: 'Horizontal Scroll Card',
  description: 'A horizontal-stack with scroll support',
  preview: true
});

console.info('%c HORIZONTAL-SCROLL-CARD %c v1.0.0 ', 
  'color: white; background: #03a9f4; font-weight: bold;', 
  'color: #03a9f4; background: white; font-weight: bold;'
);
