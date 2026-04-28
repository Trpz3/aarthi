import { openModal } from '../main.js';

export function renderLibrary() {
  const container = document.createElement('div');
  container.className = 'library-page fade-in';
  
  const style = document.createElement('style');
  style.textContent = `
    .library-page {
      background: var(--color-background);
      padding-bottom: 100px;
    }

    /* 1. Header with Logos (NDLI Style) */
    .library-header {
      background: white;
      padding: 15px 0;
      border-bottom: 1px solid var(--color-border);
    }
    .lib-header-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 var(--spacing-4);
    }
    .logo-cluster {
      display: flex;
      gap: 20px;
      align-items: center;
    }
    .logo-item {
      height: 60px;
      opacity: 0.8;
    }

    /* 2. Banner Hero (One Library All of India) */
    .lib-hero {
      background: url('/Users/yuvarajd/.gemini/antigravity/brain/a09ae45c-6b30-4e64-8b2e-15d7ee38a68d/heritage_library_bg_1776436119129.png');
      background-size: cover;
      background-position: center;
      height: 450px;
      position: relative;
      display: flex;
      align-items: center;
      color: white;
      border-bottom: 8px solid var(--color-temple-gold);
    }
    .lib-hero::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%);
    }
    .lib-hero-inner {
      position: relative;
      z-index: 1;
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
      padding: 0 var(--spacing-4);
    }
    .lib-hero h2 {
      font-size: 4rem;
      font-family: var(--font-heading);
      margin: 0;
      line-height: 1.1;
    }
    .lib-hero h2 span {
      color: var(--color-bharat-green);
    }
    .lib-hero p {
      font-size: 1.5rem;
      margin: 10px 0 40px 0;
      opacity: 0.9;
    }

    .lib-search-cluster {
      display: flex;
      background: white;
      border-radius: 4px;
      overflow: hidden;
      max-width: 800px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.4);
    }
    .lang-selector {
      background: var(--color-neem-leaf);
      color: white;
      padding: 10px 20px;
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
    }
    .lib-search-input {
      flex: 1;
      border: none;
      padding: 15px 25px;
      font-size: 1.1rem;
      outline: none;
    }
    .lib-search-btn {
      background: var(--color-neem-leaf);
      color: white;
      border: none;
      padding: 0 30px;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      font-weight: 800;
    }

    /* 3. Category Carousel Cards */
    .cat-section {
      max-width: 1200px;
      margin: -60px auto 0;
      position: relative;
      z-index: 2;
      padding: 0 var(--spacing-4);
    }
    .cat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    .cat-pothi {
      background: white;
      border: 1px solid var(--color-border);
      border-radius: 4px;
      overflow: hidden;
      box-shadow: var(--shadow-md);
      transition: all 0.3s;
    }
    .cat-pothi:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-xl);
      border-color: var(--color-temple-gold);
    }
    .cat-pothi-header {
      background: var(--color-surface-textured);
      padding: 30px 20px;
      text-align: center;
      border-bottom: 4px solid var(--color-primary);
      position: relative;
    }
    .cat-pothi-header h4 {
      margin: 0;
      font-family: var(--font-heading);
      font-size: 1.2rem;
      color: var(--color-primary);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .cat-icon-circle {
      width: 50px;
      height: 50px;
      background: white;
      border: 1px solid var(--color-border);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      bottom: -25px;
      left: 50%;
      transform: translateX(-50%);
      box-shadow: var(--shadow-sm);
    }
    .cat-pothi-body {
      padding: 40px 20px 20px;
    }
    .cat-pothi-body ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .cat-pothi-body li {
      padding: 8px 0;
      border-bottom: 1px solid var(--color-background);
      font-size: 0.9rem;
      color: var(--color-text-muted);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .cat-pothi-body li::before {
      content: '▸';
      color: var(--color-temple-gold);
      font-weight: 800;
    }
    .cat-footer {
      background: var(--color-neem-leaf);
      color: white;
      text-align: center;
      padding: 10px;
      font-size: 0.8rem;
      font-weight: 800;
      text-transform: uppercase;
    }

    /* 4. Featured Section */
    .featured-section {
      max-width: 1200px;
      margin: 80px auto;
      padding: 0 var(--spacing-4);
    }
    .featured-card-lux {
      display: grid;
      grid-template-columns: 1fr 1fr;
      background: white;
      border: 1px solid var(--color-border);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: var(--shadow-lg);
    }
    .featured-img {
      background: #eee url('https://images.unsplash.com/photo-1512820666243-e5949ff8302c?auto=format&fit=crop&q=80&w=1000') center/cover;
    }
    .featured-content {
      padding: var(--spacing-12);
    }

    @media (max-width: 1000px) {
      .lib-hero h2 { font-size: 2.5rem; }
      .featured-card-lux { grid-template-columns: 1fr; }
      .cat-grid { grid-template-columns: 1fr 1fr; }
    }
  `;
  container.appendChild(style);

  // 1. Library Header
  const header = document.createElement('div');
  header.className = 'library-header';
  header.innerHTML = `
    <div class="lib-header-inner">
      <div class="logo-cluster">
        <span style="font-weight: 900; color: var(--color-primary); font-size: 1.5rem;">GRANTHĀGAR</span>
        <div style="width: 2px; height: 40px; background: var(--color-border);"></div>
        <span style="font-size: 0.8rem; color: var(--color-text-muted); width: 150px; border-left: 2px solid var(--color-kesari-saffron); padding-left: 10px;">National Digital Library of Aarthi</span>
      </div>
      <div style="display: flex; gap: 30px; font-size: 0.85rem; font-weight: 700; color: var(--color-primary);">
        <span>LOGIN</span>
        <span>FULLSCREEN</span>
      </div>
    </div>
  `;
  container.appendChild(header);

  // 2. Banner Hero
  const hero = document.createElement('div');
  hero.className = 'lib-hero';
  hero.innerHTML = `
    <div class="lib-hero-inner">
      <p style="text-transform: uppercase; letter-spacing: 5px; margin-bottom: 0;">Anant Jnana</p>
      <h2>One Library <span>All of India</span></h2>
      <p>A Single-Source Knowledge Repository for the Digital Era.</p>
      <div class="lib-search-cluster">
        <div class="lang-selector">
          <span>文/A</span>
          <span>English</span>
          <span>▾</span>
        </div>
        <input type="text" class="lib-search-input" placeholder="Enter your search key... (Archives, Books, Manuscripts)">
        <button class="lib-search-btn">
          <span>🔍</span>
          <span>SEARCH</span>
        </button>
      </div>
    </div>
  `;
  container.appendChild(hero);

  // 3. Category Pothis
  const catSec = document.createElement('div');
  catSec.className = 'cat-section';
  
  const catGrid = document.createElement('div');
  catGrid.className = 'cat-grid';

  const categories = [
    { 
      title: 'Judicial Resources', 
      icon: '⚖️',
      items: ['Content Providers', 'Case Types', 'Laws/Acts', 'Jurisdictions']
    },
    { 
      title: 'School Education', 
      icon: '🎒',
      items: ['Educational Boards', 'Subjects', 'Resource Types', 'Languages']
    },
    { 
      title: 'Higher Education', 
      icon: '🎓',
      items: ['Subjects', 'Resource Types', 'Institutes', 'Languages']
    },
    { 
      title: 'Research', 
      icon: '🔬',
      items: ['Patents & Standards', 'Institutes', 'Journals', 'Thesis']
    }
  ];

  categories.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'cat-pothi';
    card.innerHTML = `
      <div class="cat-pothi-header">
        <h4>${cat.title}</h4>
        <div class="cat-icon-circle">${cat.icon}</div>
      </div>
      <div class="cat-pothi-body">
        <ul>
          ${cat.items.map(i => `<li>${i}</li>`).join('')}
        </ul>
      </div>
      <div class="cat-footer">Explore More Contents</div>
    `;
    catGrid.appendChild(card);
  });

  catSec.appendChild(catGrid);
  container.appendChild(catSec);

  // 4. Featured Section
  const featured = document.createElement('div');
  featured.className = 'featured-section';
  featured.innerHTML = `
    <div class="section-title-lux">
      <h3>MANUSCRIPT RATNA</h3>
      <p>Featured Heritage Treasures</p>
    </div>
    <div class="featured-card-lux">
      <div class="featured-img" style="background-image: url('https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Arthashastra_Manuscript.jpg/1200px-Arthashastra_Manuscript.jpg');"></div>
      <div class="featured-content">
        <h4 style="font-family: var(--font-heading); font-size: 2rem; color: var(--color-primary); margin-bottom: 15px;">Kautilya Arthaśāstra</h4>
        <p style="color: var(--color-text-muted); line-height: 1.8; margin-bottom: 30px;">
          The oldest and most complete treatise on statecraft, economic policy, and military strategy. Experience the digitized version in high-fidelity lithic typography.
        </p>
        <button class="btn-sutra btn-silk">Unlock Manuscript</button>
      </div>
    </div>
  `;
  container.appendChild(featured);

  return container;
}
