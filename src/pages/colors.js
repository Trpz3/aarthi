import { t } from '../utils/i18n.js';

// Audio Context Singleton to prevent memory leaks on navigation
let audioCtx;
const baseFreqs = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // Raag Bhupali pentatonic

function playNoteForColor(index, suiteIndex) {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const scaleOctave = 1 + (suiteIndex % 2) * 0.5; // Slight octave variation
  let noteFreq = baseFreqs[index % baseFreqs.length] * scaleOctave;

  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  osc.type = 'sine'; // Flute/bell like sound
  osc.frequency.setValueAtTime(noteFreq, audioCtx.currentTime);

  gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 0.05); // Balanced gain
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);

  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 1.2);

  // Explicitly disconnect nodes after playback to ensure garbage collection
  setTimeout(() => {
    osc.disconnect();
    gainNode.disconnect();
  }, 1300);
}

export function renderColors() {
  const container = document.createElement('div');
  container.className = 'varna-kosh-container';
  
  // Custom Styles scoped to this view
  const style = document.createElement('style');
  style.textContent = `
    .varna-kosh-container {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
      animation: fadeIn var(--transition-normal);
      will-change: transform, opacity;
    }
    .vk-header {
      text-align: center;
      border-bottom: 2px solid var(--color-kumkum-red);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .vk-header p.subtext {
      letter-spacing: 5px; 
      color: var(--color-text-muted);
      margin-bottom: var(--spacing-2);
      font-size: var(--font-size-sm);
    }
    .vk-header h1 {
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 4px;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .vk-group-title {
      background: var(--color-primary);
      color: var(--color-surface);
      padding: 10px 25px;
      display: inline-block;
      font-size: var(--font-size-sm);
      text-transform: uppercase;
      letter-spacing: 3px;
      margin-bottom: var(--spacing-6);
      margin-top: var(--spacing-8);
      border-radius: var(--border-radius-full);
      box-shadow: var(--shadow-md);
    }
    .vk-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: var(--spacing-6);
    }
    .vk-card {
      background: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--border-radius-lg);
      overflow: hidden;
      transition: transform var(--transition-fast), box-shadow var(--transition-fast);
      cursor: pointer;
      box-shadow: var(--shadow-sm);
      position: relative;
    }
    .vk-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
      border-color: var(--color-primary);
    }
    .vk-swatch {
      height: 140px;
      width: 100%;
      border-bottom: 1px solid var(--color-border);
    }
    .vk-info {
      padding: var(--spacing-4);
    }
    .vk-name-hi {
      font-weight: bold;
      display: block;
      font-size: var(--font-size-lg);
      color: var(--color-text);
      margin-bottom: 2px;
      font-family: var(--font-family);
    }
    .vk-name-en {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      display: block;
      margin-bottom: var(--spacing-2);
    }
    .vk-hex {
      font-family: monospace;
      font-size: var(--font-size-sm);
      color: var(--color-danger);
      background: var(--color-background);
      padding: 2px 6px;
      border-radius: 4px;
    }
    .vk-desc {
      font-size: 0.8rem;
      font-style: italic;
      color: var(--color-text-muted);
      margin-top: var(--spacing-3);
      line-height: 1.4;
    }
    .vk-play-icon {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(255,255,255,0.7);
      border-radius: 50%;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity var(--transition-fast);
      color: var(--color-text);
      font-size: 14px;
    }
    .vk-card:hover .vk-play-icon {
      opacity: 1;
    }
    .vk-hero-btn {
      display: inline-block;
      margin-top: var(--spacing-4);
      padding: var(--spacing-2) var(--spacing-4);
      background: var(--color-saffron);
      color: white;
      text-decoration: none;
      border-radius: var(--border-radius-md);
      font-weight: 600;
      transition: background var(--transition-fast);
      cursor: pointer;
      border: none;
    }
    .vk-hero-btn:hover {
      background: var(--color-saffron-hover);
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'vk-header';
  header.innerHTML = `
    <p class="subtext">वर्ण-कोष</p>
    <h1>The Indian Color Index</h1>
    <p style="color: var(--color-text-muted);">A curated repository of heritage shades for the Indic Design System</p>
    <button id="enable-audio-btn" class="vk-hero-btn">Enable Interactive Audio</button>
  `;
  container.appendChild(header);

  const suites = [
    {
      title: "State & Identity",
      data: [
        { k: "kesari", e: "Kesari Saffron", c: "#FF9933", s: "National identity, primary action buttons" },
        { k: "shwet", e: "Chaitanya White", c: "#FFFFFF", s: "Purity, clean backgrounds" },
        { k: "hara", e: "Bharat Green", c: "#138808", s: "Growth, success states, agriculture" },
        { k: "neel", e: "Dharma Navy", c: "#000080", s: "Ashoka Chakra, formal headers" },
        { k: "swarn", e: "Temple Gold", c: "#D4AF37", s: "Prosperity, premium borders" },
        { k: "laal", e: "Kumkum Red", c: "#B71C1C", s: "Vitality, critical alerts" }
      ]
    },
    {
      title: "Earth & Architecture",
      data: [
        { k: "balua", e: "Sandstone", c: "#E0D5C1", s: "Delhi/Agra monuments, subtle cards" },
        { k: "mitti", e: "Terracotta", c: "#E2725B", s: "Village crafts, folk elements" },
        { k: "gerua", e: "Ochre Earth", c: "#CC7722", s: "Asceticism, traditional murals" },
        { k: "koyla", e: "Shila Charcoal", c: "#2C2C2C", s: "Stone inscriptions, heavy footers" },
        { k: "dhua", e: "Ash Grey", c: "#8E8E8E", s: "Himalayan mist, secondary text" },
        { k: "chandan", e: "Sandalwood", c: "#C19A6B", s: "Sacred wood, divider lines" },
        { k: "eent", e: "Harappan Brick", c: "#8D4024", s: "Archaeological heritage" },
        { k: "multani", e: "Fuller's Earth", c: "#E1C699", s: "Natural clay, paper textures" },
        { k: "aakash", e: "Sky over Thar", c: "#87CEEB", s: "Openness, digital connectivity" }
      ]
    },
    {
      title: "Textiles & Pigments",
      data: [
        { k: "gulabi", e: "Jaipur Pink", c: "#EF817D", s: "Architecture of Jaipur, soft UI" },
        { k: "jamuni", e: "Jamuni Purple", c: "#4B0082", s: "Royal silk, rich dropdowns" },
        { k: "rani", e: "Rani Pink", c: "#E91E63", s: "Feminine strength, festivals" },
        { k: "pitambar", e: "Turmeric Yellow", c: "#FFC107", s: "Auspicious, notifications" },
        { k: "neel_darpan", e: "Indigo Blue", c: "#1A237E", s: "Traditional dye, depth" },
        { k: "tota", e: "Parrot Green", c: "#8BC34A", s: "Mithila art, nature" },
        { k: "sindoor", e: "Sindoor Orange", c: "#FF4500", s: "Rituals, energy" },
        { k: "makhmali", e: "Velvet Maroon", c: "#800000", s: "Heritage borders" },
        { k: "moonga", e: "Coral Reef", c: "#FF7F50", s: "Marine heritage" }
      ]
    },
    {
      title: "Vana (The Forest Suite)",
      data: [
        { k: "palash", e: "Flame Forest", c: "#FF5722", s: "Flame of the forest flower" },
        { k: "neem", e: "Neem Leaf", c: "#2E7D32", s: "Medicinal green, health portals" },
        { k: "mayur", e: "Peacock Teal", c: "#008080", s: "National bird elegance" },
        { k: "kamal", e: "Padma Pink", c: "#F06292", s: "National flower, organic cards" },
        { k: "tulsi", e: "Basil Green", c: "#4CAF50", s: "Home & health" },
        { k: "bel", e: "Aegle Green", c: "#7CB342", s: "Sacred fruit" }
      ]
    },
    {
      title: "Dhaatu (Metallurgy)",
      data: [
        { k: "tamba", e: "Tamra Copper", c: "#B87333", s: "Ancient plates, search inputs" },
        { k: "kansa", e: "Bronze Age", c: "#CD7F32", s: "Iconography, statues" },
        { k: "loha", e: "Wootz Iron", c: "#434343", s: "Sword-making history" },
        { k: "rajat", e: "Rajat Silver", c: "#C0C0C0", s: "Inlay work (Bidriware)" },
        { k: "peetal", e: "Peetal Brass", c: "#D1B26F", s: "Kitchenware, daily life" },
        { k: "kanchan", e: "Pure Gold", c: "#FFD700", s: "Sovereign value" }
      ]
    },
    {
      title: "Pothi (Manuscript Tones)",
      data: [
        { k: "kaali", e: "Ink Black", c: "#000000", s: "Manuscript text" },
        { k: "syahi", e: "Scribe Blue", c: "#0D47A1", s: "Formal signatures" },
        { k: "taad", e: "Palm Leaf", c: "#F5F5DC", s: "Ancient scrolls" },
        { k: "kagaz", e: "Handmade Paper", c: "#FAF9F6", s: "Khadi paper texture" },
        { k: "bhojpatra", e: "Birch Bark", c: "#F7E7CE", s: "Himalayan manuscript base" }
      ]
    },
    {
      title: "Tamas Mode (High Fidelity Highlights)",
      data: [
        { k: "dharma_navy_deep", e: "Dharma Navy (Base)", c: "#0a0e14", s: "Night Museum background base" },
        { k: "zari_gold", e: "Zari Gold", c: "#FFD700", s: "Primary highlights in dark mode" },
        { k: "shila_obsidian", e: "Stone Obsidian", c: "#141a21", s: "Elevated surfaces in dark mode" },
        { k: "moonlight_glow", e: "Moonlight Glow", c: "#C9D1D9", s: "Soft luminous text" }
      ]
    }
  ];


  suites.forEach((suite, sIndex) => {
    const title = document.createElement('div');
    title.className = 'vk-group-title';
    title.textContent = suite.title;
    container.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'vk-grid';

    suite.data.forEach((item, iIndex) => {
      const card = document.createElement('div');
      card.className = 'vk-card';
      
      card.innerHTML = `
        <div class="vk-swatch" style="background-color: ${item.c};"></div>
        <div class="vk-info">
          <span class="vk-name-hi">${t(item.k)}</span>
          <span class="vk-name-en">${item.e}</span>
          <span class="vk-hex">${item.c}</span>
          <p class="vk-desc">${item.s}</p>
        </div>
        <div class="vk-play-icon">🎵</div>
      `;

      // Play note on hover
      card.addEventListener('mouseenter', () => {
        playNoteForColor(iIndex, sIndex);
      });
      // Optionally play on click for mobile
      card.addEventListener('click', () => {
        playNoteForColor(iIndex, sIndex);
      });

      grid.appendChild(card);
    });

    container.appendChild(grid);
  });

  // Attach audio enabler
  setTimeout(() => {
    const btn = container.querySelector('#enable-audio-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        if (!audioCtx) {
          audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        btn.textContent = "Audio Enabled ✓";
        btn.style.background = "var(--color-success)";
      });
    }
  }, 0);

  return container;
}
