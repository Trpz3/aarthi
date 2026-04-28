export function renderBorders() {
  const container = document.createElement('div');
  container.className = 'alankara-container fade-in';
  
  const style = document.createElement('style');
  style.textContent = `
    .alankara-container {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .alankara-header {
      text-align: center;
      border-bottom: 4px double var(--color-temple-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .alankara-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .alankara-cat-title {
      font-weight: 800;
      color: var(--color-danger);
      border-left: 10px solid var(--color-danger);
      padding-left: 20px;
      margin-bottom: var(--spacing-6);
      margin-top: var(--spacing-8);
      text-transform: uppercase;
      letter-spacing: 2px;
      font-family: var(--font-heading);
    }
    .alankara-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: var(--spacing-8);
    }
    .alankara-box {
      background: var(--color-surface);
      padding: var(--spacing-6);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-lg);
      transition: all var(--transition-fast);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .alankara-box:hover {
      box-shadow: var(--shadow-lg);
      transform: translateY(-2px);
      border-color: var(--color-primary);
    }
    .alankara-label {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
      text-transform: uppercase;
      margin-bottom: var(--spacing-5);
      display: block;
      font-weight: bold;
      letter-spacing: 1px;
    }
    .alankara-desc {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      font-style: italic;
      margin-top: var(--spacing-5);
    }
    .alankara-content-box {
      min-height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-surface);
      color: var(--color-text);
      font-family: var(--font-family);
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'alankara-header';
  header.innerHTML = `
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">अलंकार</p>
    <h1>Alaṅkāra</h1>
    <p style="color: var(--color-text-muted);">A Comprehensive Library of Indian Heritage Borders & Dividers</p>
  `;
  container.appendChild(header);

  // Border Data Mapping
  const borderSuites = [
    {
      title: "1. Temple Architecture (Stone)",
      data: [
        { id: "border-gopuram", title: "Temple Gopuram Frame", desc: "Dravidian stepped pyramid gradient", isBox: true },
        { id: "border-pillar", title: "Stone Pillar Border", desc: "Dravidian carved aesthetic framework", isBox: true },
        { id: "div-shikhara", title: "Shikhara Peak Divider", desc: "Top arch stone geometry", isBox: false },
        { id: "border-lotus", title: "Lotus Petal (Padma)", desc: "Sacred curved boundaries", isBox: true }
      ]
    },
    {
      title: "2. Textile Threads (Zari/Brocade)",
      data: [
        { id: "border-banarasi-zari", title: "Banarasi Zari", desc: "Gold Brocade Silk Edge", isBox: true },
        { id: "div-zari", title: "Pure Gold Zari Stitch", desc: "Metallic shimmering line", isBox: false },
        { id: "div-kantha", title: "Kantha Running Stitch", desc: "Traditional Bengali weave", isBox: false }
      ]
    },
    {
      title: "3. Mehandi & Rangoli (Fluid)",
      data: [
        { id: "div-paisley", title: "Paisley Divider", desc: "Ambi/Kalka motifs", isBox: false },
        { id: "div-rangoli-wave", title: "Rangoli Wave", desc: "Hand-drawn chalk curves", isBox: false }
      ]
    },
    {
      title: "4. Jewellery & Metalwork",
      data: [
        { id: "border-double-gold", title: "Double Gold Frame", desc: "Classic temple jewellery inlay", isBox: true },
        { id: "div-copper-wire", title: "Copper Wire Twist", desc: "Metallic styling overlay", isBox: false }
      ]
    },
    {
      title: "5. Folk Arts & Royals",
      data: [
        { id: "border-madhubani", title: "Madhubani Frame", desc: "Mithila parallel block boundaries", isBox: true },
        { id: "border-warli", title: "Warli Tribal Band", desc: "Rhythmic geometric borders", isBox: true },
        { id: "border-ajrakh", title: "Ajrakh Print Block", desc: "Sindhi block stamping patterns", isBox: true },
        { id: "border-jaali", title: "Hoysala Stone Lattice", desc: "Intricate soapstone window screens from Belur & Halebidu", isBox: true },
        { id: "border-peacock", title: "Peacock Plume (Mayura)", desc: "Feathered royal gradients", isBox: true }
      ]
    }
  ];

  // Render Engine
  borderSuites.forEach(suite => {
    const title = document.createElement('h2');
    title.className = 'alankara-cat-title';
    title.textContent = suite.title;
    container.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'alankara-grid';

    suite.data.forEach(item => {
      const box = document.createElement('div');
      box.className = 'alankara-box';
      
      let innerPreview = '';
      if (item.isBox) {
        innerPreview = `<div class="${item.id} alankara-content-box">Inspiration Space</div>`;
      } else {
        innerPreview = `<div class="${item.id}" style="margin: 20px 0;"></div>`;
      }

      box.innerHTML = `
        <span class="alankara-label">${item.title}</span>
        <div>${innerPreview}</div>
        <div class="alankara-desc">${item.desc}</div>
      `;

      grid.appendChild(box);
    });

    container.appendChild(grid);
  });

  return container;
}
