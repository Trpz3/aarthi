export function renderConcepts() {
  const container = document.createElement('div');
  container.className = 'concepts-showcase fade-in';

  const style = document.createElement('style');
  style.textContent = `
    .concepts-showcase {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .concept-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .concept-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .concept-section {
      margin-bottom: 80px;
    }
    .concept-title {
      font-family: var(--font-heading);
      font-size: 2rem;
      color: var(--color-primary);
      border-left: 10px solid var(--color-pure-gold);
      padding-left: 20px;
      margin-bottom: 30px;
    }
    .concept-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 30px;
    }
    .concept-box {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      padding: 30px;
      border-radius: var(--border-radius-xl);
      box-shadow: var(--shadow-sm);
      transition: all 0.3s ease;
    }
    .concept-box:hover {
      box-shadow: var(--shadow-lg);
      transform: translateY(-5px);
    }

    /* Tamas Toggle Preview */
    .tamas-preview-card {
      transition: all 0.5s ease;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    .tamas-preview-card[data-theme="tamas"] {
      background: #0a0e14 !important;
      color: #c9d1d9 !important;
      border-color: #30363d !important;
    }
    .tamas-preview-card h3 { color: inherit; }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'concept-header';
  header.innerHTML = `
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">सिद्धांत</p>
    <h1>The Digital Archetype</h1>
    <p style="color: var(--color-text-muted);">Core Heritage Concepts & Advanced Stylistic Sub-sets</p>
  `;
  container.appendChild(header);

  // 1. GHARANA SYSTEM
  const gharanaSec = document.createElement('div');
  gharanaSec.className = 'concept-section';
  gharanaSec.innerHTML = `
    <h2 class="concept-title">1. The Gharana System</h2>
    <div class="concept-grid">
      <div class="concept-box gharana-dravida">
        <h3>Dravida Gharana</h3>
        <p>Emphasis on stone textures, granite shadows, and pyramidal symmetry. Derived from South Indian temple architecture.</p>
        <div style="margin-top: 20px; padding: 10px; border: 2px solid var(--color-accent);">.gharana-dravida</div>
      </div>
      <div class="concept-box gharana-rajputana">
        <h3>Rajputana Gharana</h3>
        <p>Vibrant pigments, ornate jharokha borders, and delicate lattice (Jaali) overlays. Inspired by the forts of Rajasthan.</p>
        <div style="margin-top: 20px; padding: 10px; border: 2px solid var(--color-accent); border-radius: 20px;">.gharana-rajputana</div>
      </div>
      <div class="concept-box gharana-magadha">
        <h3>Magadha Gharana</h3>
        <p>Minimalist, monastic aesthetic with terracotta tones and wide, spacious layouts. Reflecting ancient Buddhist monasticism.</p>
        <div style="margin-top: 20px; padding: 10px; border: 2px solid var(--color-primary);">.gharana-magadha</div>
      </div>
    </div>
  `;
  container.appendChild(gharanaSec);

  // 2. TAMAS (DARK MODE)
  const tamasSec = document.createElement('div');
  tamasSec.className = 'concept-section';
  tamasSec.innerHTML = `
    <h2 class="concept-title">2. Tamas: The Night Museum</h2>
    <div class="concept-box tamas-preview-card" id="tamasPreview">
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <div>
           <h3>Moonlight Gallery</h3>
           <p>Click this card to toggle between Varna (Day) and Tamas (Night) modes.</p>
        </div>
        <div style="font-size: 2rem;">🌙</div>
      </div>
      <div style="margin-top: 30px; border: 1px dashed currentColor; padding: 20px; border-radius: 8px;">
        <h4 style="color: var(--color-primary);">Zari Gold Highlights</h4>
        <p style="font-size: 0.9rem; opacity: 0.8;">In Tamas mode, we avoid flat blacks. Instead, we use a deep <strong>Dharma Navy</strong> and luminous gold highlights that simulate spot lighting in a darkened museum.</p>
      </div>
    </div>
  `;
  container.appendChild(tamasSec);

  // Logic for Tamas Toggle
  setTimeout(() => {
    const preview = container.querySelector('#tamasPreview');
    if (preview) {
      preview.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'tamas';
        const newTheme = isDark ? 'light' : 'tamas';
        document.documentElement.setAttribute('data-theme', newTheme);
        preview.setAttribute('data-theme', newTheme);
      });
    }
  }, 0);

  // 3. PRĀNA (INTERACTIONS)
  const pranaSec = document.createElement('div');
  pranaSec.className = 'concept-section';
  pranaSec.innerHTML = `
    <h2 class="concept-title">3. Prāṇa: The Life Pulse</h2>
    <div class="concept-grid">
      <div class="concept-box">
        <h3>Bloom Toggle</h3>
        <p>A switch that unfurls with the softness of a blooming lotus.</p>
        <div style="margin-top: 20px; display: flex; justify-content: center;">
          <input type="checkbox" class="switch-bloom">
        </div>
      </div>
      <div class="concept-box diya-pulse" tabindex="0">
        <h3>Diya Pulse</h3>
        <p>Hover or focus this card to see a flicker-inspired glow (Diya Pulse) activate on the structure.</p>
        <div style="margin-top: 20px; font-size: 2rem; text-align: center;">🪔</div>
      </div>
      <div class="concept-box dhariya-transition">
        <h3>Dhariya Entry</h3>
        <p>This section uses a "Silk-Slide" entry animation. Refresh or re-render to see the draped transition.</p>
        <div style="margin-top: 20px; height: 4px; background: linear-gradient(90deg, var(--color-rani-pink), transparent);"></div>
      </div>
    </div>
  `;
  container.appendChild(pranaSec);

  return container;
}
