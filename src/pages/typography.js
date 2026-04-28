export function renderTypography() {
  const container = document.createElement('div');
  container.className = 'typo-showcase fade-in';
  
  const style = document.createElement('style');
  style.textContent = `
    .typo-showcase {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .typo-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .typo-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .typo-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: var(--spacing-4);
    }
    .typo-card {
      background: var(--color-surface);
      padding: var(--spacing-8);
      border-bottom: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      transition: all 0.3s ease;
    }
    .typo-card:hover {
      background: var(--color-surface-hover);
      transform: translateX(10px);
    }
    .typo-preview {
      flex: 1;
      font-size: 4rem;
      line-height: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      min-width: 300px;
    }
    .typo-info {
      flex: 1;
      padding-left: var(--spacing-8);
      border-left: 2px solid var(--color-border);
    }
    .typo-name {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: var(--font-size-xl);
      text-transform: uppercase;
      margin-bottom: var(--spacing-2);
      color: var(--color-kumkum-red);
    }
    .typo-desc {
      font-size: 0.9rem;
      color: var(--color-text-muted);
      margin-bottom: var(--spacing-4);
    }
    .typo-class {
      font-family: monospace;
      font-size: 0.75rem;
      background: var(--color-shila-charcoal);
      color: var(--color-pure-gold);
      padding: 4px 10px;
      border-radius: 4px;
      display: inline-block;
    }
    
    .typo-series-title {
      grid-column: 1 / -1;
      font-weight: 800;
      color: var(--color-shila-charcoal);
      border-left: 10px solid var(--color-pure-gold);
      padding-left: 20px;
      margin: var(--spacing-12) 0 var(--spacing-4);
      text-transform: uppercase;
      letter-spacing: 4px;
      font-size: 1.2rem;
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'typo-header';
  header.innerHTML = `
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">लिपि-सृष्टि</p>
    <h1>Lipi-Srishti</h1>
    <p style="color: var(--color-text-muted);">A Dictionary of 20 Heritage-Inspired Text Identities</p>
  `;
  container.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'typo-grid';

  const fonts = [
    { title: "Traditional Series", items: [
      { name: "Mayura Sans", class: "lipi-mayura", desc: "Inspired by the peacock's curve, featuring terminal eye-dots.", preview: "Mayur" },
      { name: "Gopuram Display", class: "lipi-gopuram", desc: "Pyramidal silhouettes mirroring Dravidian temple architecture.", preview: "Dharma" },
      { name: "Talapatra Script", class: "lipi-talapatra", desc: "Stylus-scratch effects mimicking sun-dried palm leaf manuscripts.", preview: "Veda" },
      { name: "Zari Mono", class: "lipi-zari", desc: "Golden medallions where letters are stitched with metallic thread.", preview: "Gold" },
      { name: "Rang-Rekha", class: "lipi-henna", desc: "Organic, connected flow inspired by Mehendi (Henna) patterns.", preview: "Henna" },
      { name: "Shila Inscription", class: "lipi-shila", desc: "Chiseled rock-cut shadows inspired by ancient Ashokan edicts.", preview: "Shila" },
      { name: "Dharma Chakra", class: "lipi-chakra", desc: "Every character sits within a double-ringed wheel of law.", preview: "Om" },
      { name: "Khadi Slab", class: "lipi-khadi", desc: "Textile-inspired cross-hatch texture mimicking hand-woven cotton.", preview: "Weave" },
      { name: "Meenakari Enamel", class: "lipi-meenakari", desc: "High-gloss gradients and golden outlines like Rajasthani jewelry.", preview: "Meena" },
      { name: "Jali Lattice", class: "lipi-jali", desc: "A stencil effect where letters are formed by light passing through stone.", preview: "Lattice" }
    ]},
    { title: "Luxury Series (Rājas-Lipi)", items: [
      { name: "Rawsilk Serif", class: "lipi-rawsilk", desc: "High-fashion silk sheen gradients with condensed luxury spacing.", preview: "Silk" },
      { name: "Hawa Airy Light", class: "lipi-hawa", desc: "Minimalist strokes inspired by the lattice winds of Jaipur.", preview: "Airy" },
      { name: "Darbar Minimal", class: "lipi-darbar", desc: "Courtly sans-serif defined by a single golden vertical axis.", preview: "Darb" },
      { name: "Nilgiri Haze", class: "lipi-nilgiri", desc: "Ethereal blur effects inspired by the misty southern mountains.", preview: "Mist" },
      { name: "Manuscript Ivory", class: "lipi-ivory", desc: "Italicised forms sitting on architectural plinth shadows.", preview: "Lipi" },
      { name: "Lotus Vertical", class: "lipi-lotus", desc: "Elongated, slender strokes representing the sacred padma stems.", preview: "Padma" },
      { name: "Chandni Glow", class: "lipi-chandni", desc: "Moonlight-inspired luminosity that bleeds into the background.", preview: "Glow" },
      { name: "Mughlai Script", class: "lipi-mughlai", desc: "Calligraphic serifs resting on a regal golden baseline.", preview: "Shahi" },
      { name: "Cashmere Sans", class: "lipi-cashmere", desc: "Soft-shouldered, delicate forms with light-weighted crowns.", preview: "Soft" },
      { name: "Inlay Bold", class: "lipi-marble", desc: "Solid black marble punctuated by a precious carnelian dot.", preview: "Taj" }
    ]},
    { title: "Lithic (Engraved) Series", items: [
      { name: "Stone Engraved", class: "lipi-lithic", desc: "Solid rock-cut effect with high-contrast shadows simulating deep carving.", preview: "SHILA" },
      { name: "Letterpress Engrave", class: "lipi-lithic-soft", desc: "A softer letterpress effect using white shadows to imply depth on paper.", preview: "Lipi" }
    ]},
    { title: "Editorial (Likhita)", items: [
      { name: "Sanskrit Drop Cap", class: "drop-cap-sanskrit", desc: "Large ornamental first letter with a pure gold border.", preview: "Veda" },
      { name: "Upasarga Divider", class: "upasarga-divider", desc: "Ornamental horizontal rule with a central cultural symbol.", preview: "◈" },
      { name: "Parchment Text", class: "parchment-text-bg", desc: "Texture-rich background for block quotes and ancient scrolls.", preview: "Lipi" }
    ]}
  ];


  fonts.forEach(series => {
    const seriesTitle = document.createElement('h2');
    seriesTitle.className = 'typo-series-title';
    seriesTitle.textContent = series.title;
    grid.appendChild(seriesTitle);

    series.items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'typo-card';
      card.innerHTML = `
        <div class="typo-preview">
          <span class="${item.class}">${item.preview}</span>
        </div>
        <div class="typo-info">
          <div class="typo-name">${item.name}</div>
          <div class="typo-desc">${item.desc}</div>
          <div class="typo-class">.${item.class}</div>
        </div>
      `;
      grid.appendChild(card);
    });
  });

  container.appendChild(grid);
  return container;
}
