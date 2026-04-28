import { openModal } from '../main.js';

export function renderGovShowcase() {
  const container = document.createElement('div');
  container.className = 'gov-showcase fade-in';
  
  const style = document.createElement('style');
  style.textContent = `
    .gov-showcase {
      padding: 0 0 100px 0;
      background: var(--color-background);
    }

    /* 1. National Masthead (india.gov.in style) */
    .national-mast {
      background: var(--color-dharma-navy);
      color: white;
      padding: 5px 0;
      font-size: 0.75rem;
      border-bottom: 2px solid var(--color-kesari-saffron);
    }
    .national-mast-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 var(--spacing-4);
    }
    .mast-links {
      display: flex;
      gap: 20px;
    }
    .mast-links a {
      color: white;
      text-decoration: none;
      opacity: 0.8;
      transition: opacity 0.2s;
    }
    .mast-links a:hover {
      opacity: 1;
    }

    /* 2. Brand Header */
    .brand-header {
      background: white;
      padding: var(--spacing-6) 0;
      border-bottom: 1px solid var(--color-border);
      box-shadow: var(--shadow-sm);
    }
    .brand-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 30px;
      padding: 0 var(--spacing-4);
    }
    .gov-emblem {
      width: 70px;
      height: 70px;
      background: var(--color-bone-white);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      border: 2px solid var(--color-kesari-saffron);
    }
    .gov-titles h1 {
      font-family: var(--font-heading);
      font-size: 1.8rem;
      color: var(--color-primary);
      margin: 0;
      line-height: 1.2;
    }
    .gov-titles p {
      margin: 0;
      font-size: 0.8rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--color-text-muted);
    }

    /* 3. Hero Toran Search */
    .hero-toran {
      background: url('/Users/yuvarajd/.gemini/antigravity/brain/a09ae45c-6b30-4e64-8b2e-15d7ee38a68d/gov_arch_bg_1776436136529.png');
      background-size: cover;
      background-position: center;
      padding: 100px 0;
      position: relative;
      text-align: center;
      color: white;
      border-bottom: 10px solid var(--color-bharat-green);
    }
    .hero-toran::before {
      content: '';
      position: absolute;
      inset: 0;
      background: rgba(0,0,128,0.4); /* Navy tint */
      backdrop-filter: blur(2px);
    }
    .hero-toran-inner {
      position: relative;
      z-index: 1;
      max-width: 800px;
      margin: 0 auto;
    }
    .hero-toran h2 {
      font-size: 3.5rem;
      font-family: var(--font-heading);
      margin-bottom: 10px;
      text-shadow: 0 4px 10px rgba(0,0,0,0.5);
    }
    .hero-toran p {
      font-size: 1.2rem;
      margin-bottom: 40px;
      opacity: 0.9;
    }
    .main-search-wrapper {
      background: white;
      padding: 5px;
      border-radius: 60px;
      display: flex;
      max-width: 700px;
      margin: 0 auto;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }
    .main-search-input {
      flex: 1;
      border: none;
      padding: 15px 30px;
      border-radius: 60px;
      font-size: 1.1rem;
      outline: none;
    }
    .main-search-btn {
      background: var(--color-kesari-saffron);
      color: white;
      border: none;
      padding: 0 40px;
      border-radius: 60px;
      font-weight: 800;
      cursor: pointer;
      transition: background 0.3s;
    }
    .main-search-btn:hover {
      background: var(--color-saffron-hover);
    }

    /* 4. Imperial Stats Bar */
    .imperial-stats {
      background: var(--color-shila-charcoal);
      color: white;
      padding: var(--spacing-8) 0;
    }
    .stats-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
      padding: 0 var(--spacing-4);
    }
    .stat-item {
      text-align: center;
      border-right: 1px solid rgba(255,255,255,0.1);
    }
    .stat-item:last-child { border-right: none; }
    .stat-val {
      font-family: var(--font-heading);
      font-size: 2.2rem;
      color: var(--color-kesari-saffron);
      display: block;
    }
    .stat-label {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      opacity: 0.7;
    }

    /* 5. Rajya Sewa (Services) */
    .services-section {
      padding: var(--spacing-20) 0;
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--spacing-20) var(--spacing-4);
    }
    .section-title-lux {
      text-align: center;
      margin-bottom: var(--spacing-12);
    }
    .section-title-lux h3 {
      font-family: var(--font-heading);
      font-size: 2.5rem;
      color: var(--color-primary);
      margin: 0;
    }
    .section-title-lux::after {
      content: '';
      display: block;
      width: 60px;
      height: 4px;
      background: var(--color-kesari-saffron);
      margin: 15px auto;
    }
    .services-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }
    .service-card {
      background: var(--color-kumkum-red);
      color: white;
      padding: var(--spacing-8);
      text-align: center;
      border-radius: var(--border-radius-md);
      transition: all 0.3s;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      box-shadow: var(--shadow-md);
    }
    .service-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
      background: var(--color-velvet-maroon);
    }
    .service-card i {
      font-size: 2.5rem;
      display: block;
      margin-bottom: 15px;
    }
    .service-count {
      display: block;
      font-size: 1.8rem;
      font-weight: 800;
      margin-bottom: 5px;
    }
    .service-label {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    /* 6. Varta (News) & Sūchi (Directories) */
    .bottom-layout {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 40px;
      padding: var(--spacing-20) var(--spacing-4);
    }
    .news-list {
      background: white;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-lg);
      padding: var(--spacing-8);
      box-shadow: var(--shadow-sm);
    }
    .news-item {
      padding: var(--spacing-4) 0;
      border-bottom: 1px solid var(--color-border);
      display: flex;
      gap: 20px;
      transition: background 0.2s;
    }
    .news-item:last-child { border-bottom: none; }
    .news-date {
      width: 80px;
      text-align: center;
      border-right: 3px solid var(--color-primary);
      padding-right: 15px;
    }
    .news-day { font-weight: 800; font-size: 1.2rem; color: var(--color-primary); display: block; }
    .news-month { font-size: 0.7rem; text-transform: uppercase; color: var(--color-text-muted); }
    .news-content h4 { margin: 0 0 5px 0; color: var(--color-text); font-size: 1.1rem; }
    .news-content p { margin: 0; font-size: 0.9rem; color: var(--color-text-muted); }

    .directory-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }
    .dir-card {
      background: var(--color-surface-textured);
      padding: var(--spacing-6);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-md);
      text-align: center;
      transition: all 0.3s;
    }
    .dir-card:hover {
      background: white;
      border-color: var(--color-kesari-saffron);
      box-shadow: var(--shadow-md);
    }
    .dir-card i { font-size: 2rem; color: var(--color-primary); margin-bottom: 10px; display: block; }
    .dir-card h5 { margin: 0; font-family: var(--font-heading); font-size: 1.2rem; }

    @media (max-width: 1000px) {
      .services-grid { grid-template-columns: 1fr 1fr; }
      .bottom-layout { grid-template-columns: 1fr; }
      .stats-inner { grid-template-columns: 1fr 1fr; }
    }
  `;
  container.appendChild(style);

  // 1. National Masthead
  const mast = document.createElement('div');
  mast.className = 'national-mast';
  mast.innerHTML = `
    <div class="national-mast-inner">
      <span>GOVERNMENT OF INDIA portal.aarthi.gov.in</span>
      <div class="mast-links">
        <a href="#">Skip to content</a>
        <a href="#">Sitemap</a>
        <a href="#">Language</a>
      </div>
    </div>
  `;
  container.appendChild(mast);

  // 2. Brand Header
  const header = document.createElement('div');
  header.className = 'brand-header';
  header.innerHTML = `
    <div class="brand-inner">
      <div class="gov-emblem">🦁</div>
      <div class="gov-titles">
        <p>National Portal of Aarthi</p>
        <h1>BRADHAN DARŚAN</h1>
      </div>
    </div>
  `;
  container.appendChild(header);

  // 3. Hero Search
  const hero = document.createElement('div');
  hero.className = 'hero-toran';
  hero.innerHTML = `
    <div class="hero-toran-inner">
      <h2>The Sovereign Gateway</h2>
      <p>Your unified access to all digital government services of Bharat.</p>
      <div class="main-search-wrapper">
        <input type="text" class="main-search-input" placeholder="Search for Services, Schemes, Departments...">
        <button class="main-search-btn">KHOJ</button>
      </div>
      <div style="margin-top: 20px; font-size: 0.9rem; opacity: 0.8;">
        Trending: Apply Aadhaar, Digilocker, Passport Service, PM-Kisan
      </div>
    </div>
  `;
  container.appendChild(hero);

  // 4. Stats Bar
  const statsBar = document.createElement('div');
  statsBar.className = 'imperial-stats';
  statsBar.innerHTML = `
    <div class="stats-inner">
      <div class="stat-item">
        <span class="stat-val">14,366</span>
        <span class="stat-label">Online Services</span>
      </div>
      <div class="stat-item">
        <span class="stat-val">5,092</span>
        <span class="stat-label">State Projects</span>
      </div>
      <div class="stat-item">
        <span class="stat-val">2,187</span>
        <span class="stat-label">Central Schemes</span>
      </div>
      <div class="stat-item">
        <span class="stat-val">18</span>
        <span class="stat-label">Union Portals</span>
      </div>
    </div>
  `;
  container.appendChild(statsBar);

  // 5. Services Grid
  const servicesSec = document.createElement('div');
  servicesSec.className = 'services-section';
  servicesSec.innerHTML = `
    <div class="section-title-lux">
      <h3>RAJYA SEWA</h3>
      <p>Prominent Citizen Services</p>
    </div>
    <div class="services-grid">
      <div class="service-card" onclick="openModal('<h3>Central Services</h3><p>Accessing the high-speed gateway...</p>', 'modal-wedding')">
        <i>🏛️</i>
        <span class="service-count">1,195+</span>
        <span class="service-label">Central Govt</span>
      </div>
      <div class="service-card" style="background: var(--color-kesari-saffron);">
        <i>🏘️</i>
        <span class="service-count">12,621+</span>
        <span class="service-label">State Govt</span>
      </div>
      <div class="service-card" style="background: var(--color-bharat-green);">
        <i>🤝</i>
        <span class="service-count">33</span>
        <span class="service-label">User Services</span>
      </div>
      <div class="service-card" style="background: var(--color-dharma-navy);">
        <i>📂</i>
        <span class="service-count">18</span>
        <span class="service-label">Categories</span>
      </div>
    </div>
  `;
  container.appendChild(servicesSec);

  // 6. Bottom Layout (News + Directory)
  const bottomLayout = document.createElement('div');
  bottomLayout.className = 'bottom-layout';
  
  const newsCol = document.createElement('div');
  newsCol.className = 'news-list';
  newsCol.innerHTML = `
    <h3 style="margin-bottom: 25px; font-family: var(--font-heading); color: var(--color-primary);">VARTA: NEWS & RELEASES</h3>
    <div class="news-item">
      <div class="news-date"><span class="news-day">17</span><span class="news-month">APR</span></div>
      <div class="news-content">
        <h4>Prime Minister launches Viksit Bharat Sankalp Yatra 2.0</h4>
        <p>A new milestone in the journey of digital sovereignty and rural empowerment.</p>
      </div>
    </div>
    <div class="news-item">
      <div class="news-date"><span class="news-day">15</span><span class="news-month">APR</span></div>
      <div class="news-content">
        <h4>Cabinet approves major expansion of Digital India programme</h4>
        <p>Allocation of ₹14,903 crore for AI and cyber security initiatives.</p>
      </div>
    </div>
    <div class="news-item">
      <div class="news-date"><span class="news-day">12</span><span class="news-month">APR</span></div>
      <div class="news-content">
        <h4>New guidelines for Heritage Restoration Projects issued</h4>
        <p>Focusing on sustainable sandstone replication and digital archiving.</p>
      </div>
    </div>
    <button class="btn-sutra btn-silk" style="margin-top: 30px; width: 100%;">View All News</button>
  `;

  const dirCol = document.createElement('div');
  dirCol.className = 'directory-grid';
  dirCol.innerHTML = `
    <h3 style="margin-bottom: 25px; font-family: var(--font-heading); color: var(--color-primary);">SŪCHI</h3>
    <div class="dir-card">
      <i>📞</i>
      <h5>Contact Directory</h5>
    </div>
    <div class="dir-card">
      <i>🌐</i>
      <h5>Web Directory</h5>
    </div>
    <div class="dir-card">
      <i>🏛️</i>
      <h5>Public Utilities</h5>
    </div>
  `;

  bottomLayout.appendChild(newsCol);
  bottomLayout.appendChild(dirCol);
  container.appendChild(bottomLayout);

  return container;
}
