export function renderButtons() {
  const container = document.createElement('div');
  container.className = 'button-showcase fade-in';

  const style = document.createElement('style');
  style.textContent = `
    .button-showcase {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .button-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .button-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .button-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: var(--spacing-6);
    }
    .button-card {
      background: var(--color-surface);
      padding: var(--spacing-6);
      border-radius: var(--border-radius-lg);
      border: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      transition: all 0.3s;
    }
    .button-card:hover {
      box-shadow: var(--shadow-lg);
      transform: translateY(-2px);
      border-color: var(--color-primary);
    }
    .btn-demo-wrapper {
      min-height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      margin-bottom: var(--spacing-5);
      border-bottom: 1px dashed var(--color-border);
    }
    .btn-name {
      font-size: var(--font-size-md);
      font-weight: bold;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
    }
    .btn-usecase {
      font-size: var(--font-size-sm);
      color: var(--color-danger);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: var(--spacing-3);
    }
    .btn-desc {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      font-style: italic;
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'button-header';
  header.innerHTML = `
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">प्रस्तावना</p>
    <h1>The Sutra Buttons</h1>
    <p style="color: var(--color-text-muted);">A comprehensive collection of button styles inspired by Indian culture</p>
  `;
  container.appendChild(header);

  // Button Data
  const buttons = [
    {
      id: "btn-kumkum",
      name: "Kumkum Red",
      classStr: "btn btn-kumkum",
      usecase: "Destructive / Alerts",
      desc: "Sacred Vermilion. Use this for primary destructive actions, or critical alerts like deleting forms or issuing warnings. Elevates on hover."
    },
    {
      id: "btn-turmeric",
      name: "Turmeric Glow",
      classStr: "btn btn-turmeric",
      usecase: "Highlights / Warnings",
      desc: "Auspicious Haldi. Perfect for non-destructive warnings, highlights, or secondary calls to action. Elevates on hover."
    },
    {
      id: "btn-indica",
      name: "Indica Blue",
      classStr: "btn btn-indica",
      usecase: "Primary Action",
      desc: "Ancient Indigo Dye. A strong, trustworthy blue ideal for standard submit buttons, saving data, or advancing wizard forms."
    },
    {
      id: "btn-marigold",
      name: "Marigold (Genda Phool)",
      classStr: "btn btn-marigold",
      usecase: "Call To Action (CTA)",
      desc: "Bright Orange. Designed with a hard CSS 3D shadow. Use this to encourage users to 'Buy Now' or 'Subscribe'. Presses down vividly on click."
    },
    {
      id: "btn-banarasi",
      name: "Banarasi Silk",
      classStr: "btn btn-banarasi",
      usecase: "Premium Upgrades",
      desc: "Royal Purple & Gold. Intended specifically for 'Pro' feature locks, upgrade paths, or luxury service selections. Glows gold on hover."
    },
    {
      id: "btn-western-ghats",
      name: "Western Ghats",
      classStr: "btn btn-western-ghats",
      usecase: "Success Confirmation",
      desc: "Evergreen Rainforest. Use exclusively when a process completes successfully, to verify a payment, or acknowledge terms."
    },
    {
      id: "btn-mysore-toy",
      name: "Mysore Toy",
      classStr: "btn btn-mysore-toy",
      usecase: "Playful Interactions",
      desc: "Channapatna Lacquer. A fully rounded, highly saturated button. Expands beautifully on hover. Ideal for gamification or whimsical UI paths."
    },
    {
      id: "btn-monsoon",
      name: "Monsoon Sky",
      classStr: "btn btn-monsoon",
      usecase: "Dark Modes / Terminals",
      desc: "Dark Nimbus Clouds. Features an asymmetrical hard bottom border. Used in code blocks, terminal mockups, or 'Tech' related panels."
    },
    {
      id: "btn-sahara",
      name: "Thar Desert",
      classStr: "btn btn-sahara",
      usecase: "Secondary Nav",
      desc: "Golden Sand Dunes. A warm, inviting secondary button for navigating backwards or dismissing non-critical dialogues."
    },
    {
      id: "btn-backwaters",
      name: "Kerala Waters",
      classStr: "btn btn-backwaters",
      usecase: "Calm Interactions",
      desc: "Calm Teal. Completely borderless. It stretches its letter spacing subtly on hover. Great for 'Read More' links or gentle info boxes."
    },
    {
      id: "btn-jaipur-pink",
      name: "Jaipur Pink",
      classStr: "btn btn-jaipur-pink",
      usecase: "Creative Choices",
      desc: "Terracotta City. Use for art, design, or lifestyle-centric selections. Friendly and soft."
    },
    {
      id: "btn-taj-marble",
      name: "Taj Marble",
      classStr: "btn btn-taj-marble",
      usecase: "Ghost / Outlines",
      desc: "Pristine Ivory White. The perfect default 'Cancel', 'Back', or 'Ghost' button. Barely there, letting the primary buttons shine."
    },
    {
      id: "btn-fab-diya",
      name: "Diya FAB",
      classStr: "btn-fab-diya",
      usecase: "Global Actions",
      type: "fab",
      desc: "Floating Diya. A sacred action button that stays fixed. Features a flickering flame animation and terracotta body."
    },
    {
      id: "btn-group-stone",
      name: "Stone Group",
      classStr: "btn-group-stone",
      usecase: "Architectural Nav",
      type: "group",
      desc: "Button grouping that mimics carved stone slabs. Ideal for related actions on a single monolithic interface."
    }
  ];

  const grid = document.createElement('div');
  grid.className = 'button-grid';

  buttons.forEach(btn => {
    const card = document.createElement('div');
    card.className = 'button-card';

    let btnHtml = `<button class="${btn.classStr}">${btn.name}</button>`;
    
    if (btn.type === 'fab') {
      btnHtml = `<div class="${btn.classStr}" style="position: static; margin: 0 auto;"><span>🪔</span></div>`;
    } else if (btn.type === 'group') {
      btnHtml = `
        <div class="btn-group-stone">
          <button class="btn active">One</button>
          <button class="btn">Two</button>
          <button class="btn">Three</button>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="btn-demo-wrapper">
        ${btnHtml}
      </div>
      <div class="btn-usecase">${btn.usecase}</div>
      <div class="btn-name">${btn.name}</div>
      <div class="btn-desc">${btn.desc}</div>
      <code style="margin-top: 15px; font-size: 0.7rem; background: var(--color-surface-hover); padding: 4px; border-radius: 4px;">.${btn.classStr}</code>
    `;

    grid.appendChild(card);
  });


  container.appendChild(grid);
  return container;
}
