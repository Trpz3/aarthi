export function renderLoaders() {
  const container = document.createElement('div');
  container.className = 'loader-showcase fade-in';

  const style = document.createElement('style');
  style.textContent = `
    .loader-showcase {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .loader-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .loader-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .loader-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: var(--spacing-8);
    }
    .loader-card-item {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      padding: var(--spacing-8);
      border-radius: var(--border-radius-lg);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 250px;
      box-shadow: var(--shadow-sm);
      transition: all 0.3s ease;
    }
    .loader-card-item:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
      border-color: var(--color-terracotta);
    }
    .loader-preview {
      height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--spacing-6);
    }
    .loader-info {
      text-align: center;
    }
    .loader-name {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: var(--font-size-base);
      color: var(--color-kumkum-red);
      text-transform: uppercase;
      margin-bottom: var(--spacing-2);
    }
    .loader-category {
      font-size: 0.7rem;
      color: var(--color-text-muted);
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: var(--spacing-4);
      font-weight: 600;
    }
    .loader-code {
      font-family: monospace;
      font-size: 0.75rem;
      background: var(--color-background);
      padding: 4px 10px;
      border-radius: 4px;
      color: var(--color-shila-charcoal);
    }
    .series-title {
      grid-column: 1 / -1;
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--color-primary);
      border-left: 10px solid var(--color-pure-gold);
      padding-left: 20px;
      margin: var(--spacing-12) 0 var(--spacing-4);
      font-family: var(--font-heading);
      text-transform: uppercase;
      letter-spacing: 2px;
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'loader-header';
  header.innerHTML = `
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">प्राण</p>
    <h1>Prāṇa Indicators</h1>
    <p style="color: var(--color-text-muted);">The Complete Suite of 50 Indian Cultural Loaders</p>
  `;
  container.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'loader-grid';

  const categories = [
    {
      title: "Vanaspati (Botanical)",
      items: [
        {
          name: "Lotus Bloom", category: "Botanical", class: "lotus-loader", html: `
          <div class="lotus-loader">
            <div class="lotus-petal" style="--rot: 40deg; animation-delay: 0.1s"></div>
            <div class="lotus-petal" style="--rot: -40deg; animation-delay: 0.2s"></div>
            <div class="lotus-petal" style="--rot: 20deg; animation-delay: 0.3s"></div>
            <div class="lotus-petal" style="--rot: -20deg; animation-delay: 0.4s"></div>
            <div class="lotus-petal" style="--rot: 0deg; animation-delay: 0.5s"></div>
          </div>
        `},
        {
          name: "Peepal Sway", category: "Botanical", class: "peepal-sway", html: `
          <svg class="peepal-sway" viewBox="0 0 24 24" width="60" style="fill: var(--color-neem-leaf);">
            <path d="M12,2C12,2 4,8 4,14C4,18.42 7.58,22 12,22C16.42,22 20,18.42 20,14C20,8 12,2 12,2Z" />
          </svg>
        `},
        { name: "Marigold Spin", category: "Botanical", class: "marigold-spin", html: `<div class="marigold-spin">✿</div>` },
        { name: "Haldi Grind", category: "Botanical", class: "haldi-grind", html: `<div class="haldi-grind"></div>` },
        {
          name: "Neem Drops", category: "Botanical", class: "rangoli-dots", html: `
          <div class="rangoli-dots">
            <div class="rangoli-dot" style="background: var(--color-neem-leaf); animation-delay: 0.1s"></div>
            <div class="rangoli-dot" style="background: var(--color-basil-green); animation-delay: 0.2s"></div>
            <div class="rangoli-dot" style="background: var(--color-bharat-green); animation-delay: 0.3s"></div>
          </div>
        `}
      ]
    },
    {
      title: "Anūṣṭhāna (Ritual)",
      items: [
        {
          name: "Floating Diya", category: "Ritual", class: "diya-loader", html: `
          <div class="diya-loader">
            <div class="diya-flame"></div>
          </div>
        `},
        {
          name: "Agarbatti Smoke", category: "Ritual", class: "agarbatti-smoke", html: `
          <div class="agarbatti-smoke">
            <div class="smoke-line" style="animation-delay: 0s"></div>
            <div class="smoke-line" style="animation-delay: 0.5s"></div>
          </div>
        `},
        {
          name: "Rangoli Grid", category: "Ritual", class: "rangoli-dots", html: `
          <div class="rangoli-dots">
            <div class="rangoli-dot" style="background: var(--color-rani-pink);"></div>
            <div class="rangoli-dot" style="background: var(--color-turmeric-yellow);"></div>
            <div class="rangoli-dot" style="background: var(--color-bharat-green);"></div>
            <div class="rangoli-dot" style="background: var(--color-indigo-blue);"></div>
            <div class="rangoli-dot" style="background: var(--color-sindoor-orange);"></div>
            <div class="rangoli-dot" style="background: var(--color-jamuni-purple);"></div>
            <div class="rangoli-dot" style="background: var(--color-jaipur-pink);"></div>
            <div class="rangoli-dot" style="background: var(--color-kesari-saffron);"></div>
            <div class="rangoli-dot" style="background: var(--color-parrot-green);"></div>
          </div>
        `},
        { name: "Spinning Charkha", category: "Ritual", class: "charkha-loader", html: `<div class="charkha-loader"></div>` },
        { name: "Temple Bell", category: "Ritual", class: "bell-swing", html: `<div style="font-size: 30px; animation: flicker 0.5s infinite">🕭</div>` }
      ]
    },
    {
      title: "Vyavahāra (Daily Life)",
      items: [
        {
          name: "Cutting Chai", category: "Daily Life", class: "chai-loader", html: `
          <div class="chai-loader">
            <div class="chai-steam" style="left: 8px; animation-delay: 0s"></div>
            <div class="chai-steam" style="left: 17px; animation-delay: 0.5s"></div>
            <div class="chai-steam" style="left: 26px; animation-delay: 1s"></div>
          </div>
        `},
        { name: "Palm Leaf Fan", category: "Daily Life", class: "pankha-fan", html: `<div class="pankha-fan"></div>` },
        { name: "Potter's Wheel", category: "Daily Life", class: "potter-wheel", html: `<div class="potter-wheel"></div>` },
        {
          name: "Bangle Stack", category: "Daily Life", class: "bangle-bounce", html: `
          <div class="bangle-bounce">
            <div class="bangle-ring" style="background: var(--color-rani-pink); animation-delay: 0.1s"></div>
            <div class="bangle-ring" style="background: var(--color-temple-gold); animation-delay: 0.2s"></div>
            <div class="bangle-ring" style="background: var(--color-bharat-green); animation-delay: 0.3s"></div>
            <div class="bangle-ring" style="background: var(--color-indigo-blue); animation-delay: 0.4s"></div>
          </div>
        `},
        { name: "Paper Boat", category: "Daily Life", class: "boat-sway", html: `<div style="font-size: 40px; animation: sway 2s infinite">⛵</div>` }
      ]
    },
    {
      title: "Ābharaṇa (Textile & Ornament)",
      items: [
        { name: "Gold Zari", category: "Textile", class: "zari-thread", html: `<div class="zari-thread" style="width: 50px;"></div>` },
        { name: "Bindi Spiral", category: "Ornament", class: "bindi-spiral", html: `<div class="bindi-spiral"></div>` },
        {
          name: "Kajal Dots", category: "Ornament", class: "rangoli-dots", html: `
          <div class="rangoli-dots" style="grid-template-columns: repeat(3, 8px);">
            <div class="rangoli-dot" style="background: #000; width: 8px; height: 8px;"></div>
            <div class="rangoli-dot" style="background: #000; width: 8px; height: 8px; animation-delay: 0.2s"></div>
            <div class="rangoli-dot" style="background: #000; width: 8px; height: 8px; animation-delay: 0.4s"></div>
          </div>
        `},
        { name: "Kumkum Mix", category: "Ritual", class: "kumkum-mix", html: `<div class="kumkum-mix"></div>` },
        { name: "Silk Spool", category: "Textile", class: "charkha-loader", html: `<div class="charkha-loader" style="border-style: dotted; border-color: var(--color-rani-pink);"></div>` }
      ]
    },
    {
      title: "Ksetra (Architecture & Landscape)",
      items: [
        { name: "Sunset Arch", category: "Landscape", class: "pankha-fan", html: `<div class="pankha-fan" style="clip-path: circle(50% at 50% 100%); background: var(--color-kesari-saffron);"></div>` },
        { name: "Pyramid Grain", category: "Architecture", class: "potter-wheel", html: `<div class="potter-wheel" style="clip-path: polygon(50% 0%, 0% 100%, 100% 100%); border-color: var(--color-shila-charcoal);"></div>` },
        {
          name: "Ghungroo", category: "Dance", class: "rangoli-dots", html: `
           <div class="rangoli-dots" style="gap: 15px;">
            <div class="rangoli-dot" style="background: var(--color-temple-gold); width: 15px; height: 15px; box-shadow: 0 0 5px var(--color-pure-gold);"></div>
            <div class="rangoli-dot" style="background: var(--color-temple-gold); width: 15px; height: 15px; box-shadow: 0 0 5px var(--color-pure-gold); animation-delay: 0.2s"></div>
            <div class="rangoli-dot" style="background: var(--color-temple-gold); width: 15px; height: 15px; box-shadow: 0 0 5px var(--color-pure-gold); animation-delay: 0.4s"></div>
          </div>
        `},
        { name: "Monsoon Cloud", category: "Nature", class: "boat-sway", html: `<div style="font-size: 30px; animation: rise 2s infinite">☁</div>` },
        { name: "Firefly", category: "Nature", class: "flash-pulse", html: `<div style="width: 20px; height: 20px; background: var(--color-bharat-green); border-radius: 50%; box-shadow: 0 0 20px var(--color-bharat-green); animation: flicker 1s infinite"></div>` }
      ]
    },

    {
      title: "Digital Heritage (High Fidelity)",
      items: [
        {
          name: "Brass Temple Bell", category: "Digital Heritage", class: "loader-temple-bell", html: `
          <div class="loader-temple-bell">
            <div class="bell-body">🕭</div>
          </div>
        `},
        {
          name: "Linear Smoke Trail", category: "Digital Heritage", class: "loader-agarbatti-linear", html: `
          <div style="width: 200px;">
            <div class="loader-agarbatti-linear">
              <div class="agarbatti-progress" style="width: 60%;"></div>
            </div>
            <p style="font-size: 0.6rem; text-align: center; margin-top: 5px; color: var(--color-text-muted);">Processing Manuscript...</p>
          </div>
        `}
      ]
    }
  ];


  categories.forEach(cat => {
    const title = document.createElement('h2');
    title.className = 'series-title';
    title.textContent = cat.title;
    grid.appendChild(title);

    cat.items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'loader-card-item';
      card.innerHTML = `
        <div class="loader-preview">
          ${item.html}
        </div>
        <div class="loader-info">
          <div class="loader-category">${item.category}</div>
          <div class="loader-name">${item.name}</div>
          <div class="loader-code">.${item.class}</div>
        </div>
      `;
      grid.appendChild(card);
    });
  });

  container.appendChild(grid);
  return container;
}
