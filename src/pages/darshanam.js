import { openModal } from '../main.js';

export function renderDarshanam() {
  const container = document.createElement('div');
  container.className = 'darshanam-page fade-in';
  
  const style = document.createElement('style');
  style.textContent = `
    .darshanam-page {
      background: var(--color-background);
      padding-bottom: 100px;
    }

    /* 1. Hero Section: The Architectural Vision */
    .darshan-hero {
      height: 400px;
      background: var(--color-surface-textured);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      position: relative;
      border-bottom: 8px solid var(--color-temple-gold);
      overflow: hidden;
    }
    .darshan-hero::before {
      content: '';
      position: absolute;
      inset: 0;
      background: url('https://www.transparenttextures.com/patterns/natural-paper.png');
      opacity: 0.3;
    }
    .hero-title {
      font-family: var(--font-heading);
      font-size: 5rem;
      color: var(--color-primary);
      margin: 0;
      line-height: 1;
      position: relative;
      z-index: 1;
    }
    .hero-subtitle {
      font-size: 1.2rem;
      letter-spacing: 0.5em;
      text-transform: uppercase;
      color: var(--color-kesari-saffron);
      margin-top: 10px;
      font-weight: 800;
      position: relative;
      z-index: 1;
    }

    /* 2. Grid Sections */
    .darshan-grid {
      max-width: 1300px;
      margin: 50px auto;
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 30px;
      padding: 0 var(--spacing-6);
    }

    .darshan-section {
      background: white;
      border: 1px solid var(--color-border);
      padding: 40px;
      border-radius: 4px;
      box-shadow: var(--shadow-sm);
      position: relative;
    }
    .section-label {
      position: absolute;
      top: -15px;
      left: 20px;
      background: var(--color-temple-gold);
      color: white;
      padding: 4px 15px;
      font-size: 0.75rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    /* 3. Varna Showcase (Colors) */
    .varna-box {
      grid-column: span 8;
    }
    .color-matrix {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 15px;
      margin-top: 20px;
    }
    .color-swatch {
      height: 100px;
      border-radius: 4px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 10px;
      font-size: 0.65rem;
      font-weight: 800;
      color: white;
      text-shadow: 0 1px 2px rgba(0,0,0,0.5);
      border: 1px solid rgba(0,0,0,0.1);
      transition: transform 0.3s;
      cursor: pointer;
    }
    .color-swatch:hover {
      transform: scale(1.05);
      box-shadow: var(--shadow-md);
    }

    /* 4. Alankara (Borders) */
    .alankara-box {
      grid-column: span 4;
    }
    .border-demo {
      height: 100px;
      width: 100%;
      margin: 10px 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      color: var(--color-text-muted);
    }

    /* 5. Typography Matrix */
    .typography-box {
      grid-column: span 12;
      background: var(--color-surface-textured);
      border-left: 10px solid var(--color-primary);
    }
    .typo-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 40px;
      align-items: center;
    }

    /* 6. Interaction Hall */
    .interaction-box {
      grid-column: span 12;
    }
    .interaction-flex {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      justify-content: center;
      margin-top: 30px;
    }

    /* 7. Prana Showcase (Loaders/Flow) */
    .prana-box {
      grid-column: span 6;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .vastu-box {
      grid-column: span 6;
    }

    @media (max-width: 1000px) {
      .varna-box, .alankara-box, .prana-box, .vastu-box { grid-column: span 12; }
      .color-matrix { grid-template-columns: repeat(2, 1fr); }
      .hero-title { font-size: 3rem; }
    }
  `;
  container.appendChild(style);

  // 1. Hero
  const hero = document.createElement('div');
  hero.className = 'darshan-hero';
  hero.innerHTML = `
    <h1 class="hero-title">VĀSTU DARŚANA</h1>
    <p class="hero-subtitle">The Universal Design Showcase</p>
    <div style="margin-top: 40px; display: flex; gap: 20px;">
      <div style="width: 50px; height: 1px; background: var(--color-temple-gold); align-self: center;"></div>
      <span style="font-family: var(--font-heading); color: var(--color-primary); letter-spacing: 5px;">ESTD. 2024</span>
      <div style="width: 50px; height: 1px; background: var(--color-temple-gold); align-self: center;"></div>
    </div>
  `;
  container.appendChild(hero);

  // 2. Grid Layout
  const grid = document.createElement('div');
  grid.className = 'darshan-grid';

  // --- Varna (Colors) ---
  const varnaBox = document.createElement('div');
  varnaBox.className = 'darshan-section varna-box';
  varnaBox.innerHTML = `
    <div class="section-label">VARNA (COLORS)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Heritage Pigments</h3>
    <p style="color: var(--color-text-muted); font-size: 0.9rem;">A palette inspired by the earth, stone, and sacred pigments of Bharat.</p>
    <div class="color-matrix">
      <div class="color-swatch bg-kesari" title="Kesari Saffron">KESARI</div>
      <div class="color-swatch bg-kumkum-red" title="Kumkum Red">KUMKUM</div>
      <div class="color-swatch bg-temple-gold" title="Temple Gold">GOLD</div>
      <div class="color-swatch bg-bharat-green" title="Bharat Green">GREEN</div>
      <div class="color-swatch bg-dharma-navy" title="Dharma Navy">NAVY</div>
      <div class="color-swatch bg-sandstone" title="Sandstone">SANDSTONE</div>
      <div class="color-swatch bg-terracotta" title="Terracotta">TERRACOTTA</div>
      <div class="color-swatch bg-shila" title="Shila Charcoal">SHILA</div>
    </div>
  `;
  grid.appendChild(varnaBox);

  // --- Alankara (Borders) ---
  const alankaraBox = document.createElement('div');
  alankaraBox.className = 'darshan-section alankara-box';
  alankaraBox.innerHTML = `
    <div class="section-label">ALAṄKĀRA (BORDERS)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Sacred Frames</h3>
    <div class="border-demo border-temple-gold" style="border: 2px solid var(--color-temple-gold);">Temple Gold</div>
    <div class="border-demo border-kesari" style="border: 2px dashed var(--color-kesari-saffron);">Kesari Saffron</div>
    <div class="border-demo border-shila" style="border: 4px double var(--color-shila-charcoal);">Shila Double</div>
    <div class="border-demo border-kumkum" style="border-left: 10px solid var(--color-kumkum-red); background: var(--color-surface-textured);">Indu Pillar</div>
  `;
  grid.appendChild(alankaraBox);

  // --- Typography ---
  const typoBox = document.createElement('div');
  typoBox.className = 'darshan-section typography-box';
  typoBox.innerHTML = `
    <div class="section-label">LIPĪ (TYPOGRAPHY)</div>
    <div class="typo-grid">
      <div>
        <h2 style="font-family: var(--font-heading); font-size: 3.5rem; color: var(--color-primary); margin: 0;">Aa</h2>
        <p style="font-family: var(--font-heading); margin: 0; opacity: 0.6;">Tenor Sans (Headings)</p>
      </div>
      <div>
        <h4 style="font-family: var(--font-heading); color: var(--color-primary); font-size: 1.5rem; margin-bottom: 10px;">The Marriage of Geometry & Grace</h4>
        <p style="line-height: 1.8; color: var(--color-text-muted);">
          Our primary heading font, Tenor Sans, brings a humanist touch that mirrors stone inscriptions. 
          Paired with <strong>Outfit</strong> for body text, it ensures maximum readability without losing its heritage soul.
        </p>
        <div style="font-family: 'Outfit'; margin-top: 20px; font-size: 0.9rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 800; color: var(--color-kesari-saffron);">
          QUICK BROWN FOX JUMPS OVER THE LAZY DOG
        </div>
      </div>
    </div>
  `;
  grid.appendChild(typoBox);

  // --- Interaction Hall ---
  const interactionBox = document.createElement('div');
  interactionBox.className = 'darshan-section interaction-box';
  interactionBox.innerHTML = `
    <div class="section-label">KRIYĀ (INTERACTION)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary); text-align: center;">Interactive Elements</h3>
    <div class="interaction-flex">
      <button class="btn btn-sutra">Sutra (Primary)</button>
      <button class="btn btn-silk">Silk (Secondary)</button>
      <button class="btn btn-banarasi">Banarasi Silk</button>
      <button class="btn btn-mysore-toy">Mysore Toy</button>
      <button class="btn btn-indica">Indica Blue</button>
      <div class="btn-fab-diya" style="position: static; transform: none;"><span>🪔</span></div>
    </div>
    <div class="interaction-flex" style="margin-top: 40px;">
      <div class="heritage-input-wrapper">
        <label>Archetype Name</label>
        <input type="text" class="heritage-input" placeholder="Type something...">
      </div>
      <div class="scroll-select-container" style="width: 250px;">
        <div class="scroll-select" onclick="this.classList.toggle('open')">Select Manuscript...</div>
        <div class="scroll-options">
          <div class="scroll-option">Rigveda</div>
          <div class="scroll-option">Yajurveda</div>
        </div>
      </div>
    </div>
  `;

  grid.appendChild(interactionBox);

  // --- Prana (Loaders) ---
  const pranaBox = document.createElement('div');
  pranaBox.className = 'darshan-section prana-box';
  pranaBox.innerHTML = `
    <div class="section-label">PRĀṆA (ANIMATIONS)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Vital Breath</h3>
    <div style="margin-top: 30px; display: flex; gap: 40px; align-items: center;">
      <div class="lotus-loader active" style="position: relative; width: 60px; height: 60px;">
        <div class="lotus-petal" style="--rot: 40deg; animation-delay: 0.1s"></div>
        <div class="lotus-petal" style="--rot: -40deg; animation-delay: 0.2s"></div>
        <div class="lotus-petal" style="--rot: 20deg; animation-delay: 0.3s"></div>
        <div class="lotus-petal" style="--rot: -20deg; animation-delay: 0.4s"></div>
        <div class="lotus-petal" style="--rot: 0deg; animation-delay: 0.5s"></div>
      </div>
      <div style="flex: 1;">
         <p style="font-size: 0.85rem; color: var(--color-text-muted);">
            Animations in Aarthi are inspired by natural flows—the blooming of a lotus, the flicker of a diya, 
            and the steady pulse of rhythmic breathing.
         </p>
      </div>
    </div>
  `;
  grid.appendChild(pranaBox);

  // --- Vastu (Cards) ---
  const vastuBox = document.createElement('div');
  vastuBox.className = 'darshan-section vastu-box';
  vastuBox.innerHTML = `
    <div class="section-label">VĀSTU (STRUCTURE)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Architectural Depth</h3>
    <div class="card-glass-shila" style="padding: 20px; border-radius: 8px; margin-top: 20px;">
        <h4 style="margin: 0; color: var(--color-primary);">The Glass Shila</h4>
        <p style="font-size: 0.8rem; color: var(--color-text-muted);">Translucency meeting stone-carved heritage.</p>
        <div style="margin-top: 15px; padding: 10px; background: rgba(255,255,255,0.1); border: 1px dashed var(--color-temple-gold); font-size: 0.7rem; font-family: monospace;">
            backdrop-filter: blur(12px) brightness(1.1);
        </div>
    </div>
  `;

  grid.appendChild(vastuBox);

  container.appendChild(grid);

  return container;
}
