export function renderUpakarana() {
  const container = document.createElement('div');
  container.className = 'upakarana-showcase fade-in';
  
  const style = document.createElement('style');
  style.textContent = `
    .upakarana-showcase {
      max-width: 1000px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .bazaar-header {
      text-align: center;
      margin-bottom: var(--spacing-12);
      border-bottom: 2px solid var(--color-sandstone);
      padding-bottom: var(--spacing-8);
    }
    .bazaar-section {
      margin-bottom: var(--spacing-16);
    }
    .section-title {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: 1.5rem;
      color: var(--color-primary);
      margin-bottom: var(--spacing-8);
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .section-title::after {
      content: '';
      flex-grow: 1;
      height: 2px;
      background: linear-gradient(to right, var(--color-pure-gold), transparent);
    }
    
    .upakarana-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: var(--spacing-6);
      align-items: start;
    }
    
    .upakarana-item {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      padding: var(--spacing-6);
      border-radius: var(--border-radius-lg);
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: all 0.3s ease;
    }
    .upakarana-item:hover {
      box-shadow: var(--shadow-md);
      border-color: var(--color-pure-gold);
    }
    .upakarana-preview {
      margin-bottom: var(--spacing-4);
      height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .upakarana-name {
      font-weight: 700;
      font-size: 0.9rem;
      margin-bottom: 4px;
      color: var(--color-text);
    }
    .upakarana-class {
      font-family: monospace;
      font-size: 0.7rem;
      color: var(--color-text-muted);
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'bazaar-header';
  header.innerHTML = `
    <h1 style="font-family: var(--font-heading); font-weight: 800; letter-spacing: 4px;">UPAKARAṆA</h1>
    <p style="color: var(--color-text-muted);">The Bazaar of Heritage Tokens, Avatars & Accessories</p>
  `;
  container.appendChild(header);

  // 1. Avatars
  const avatarSection = document.createElement('div');
  avatarSection.className = 'bazaar-section';
  avatarSection.innerHTML = `
    <h2 class="section-title">Nartaka Avatars</h2>
    <div class="upakarana-grid">
      <div class="upakarana-item">
        <div class="upakarana-preview"><div class="avatar-heritage avatar-kathakali">K</div></div>
        <div class="upakarana-name">Kathakali</div>
        <div class="upakarana-class">.avatar-kathakali</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><div class="avatar-heritage avatar-pagri">P</div></div>
        <div class="upakarana-name">Saffron Pagri</div>
        <div class="upakarana-class">.avatar-pagri</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><div class="avatar-heritage avatar-kundan">S</div></div>
        <div class="upakarana-name">Kundan Pearl</div>
        <div class="upakarana-class">.avatar-kundan</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><div class="avatar-heritage avatar-tiranga">T</div></div>
        <div class="upakarana-name">Tiranga Band</div>
        <div class="upakarana-class">.avatar-tiranga</div>
      </div>
    </div>
  `;
  container.appendChild(avatarSection);

  // 2. Badges
  const badgeSection = document.createElement('div');
  badgeSection.className = 'bazaar-section';
  badgeSection.innerHTML = `
    <h2 class="section-title">Lanchana Badges</h2>
    <div class="upakarana-grid">
      <div class="upakarana-item">
        <div class="upakarana-preview"><span class="badge-heritage badge-tamra">Ancient Relic</span></div>
        <div class="upakarana-name">Tamra (Bronze)</div>
        <div class="upakarana-class">.badge-tamra</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><span class="badge-heritage badge-haldi">Pure Turmeric</span></div>
        <div class="upakarana-name">Haldi Ribbon</div>
        <div class="upakarana-class">.badge-haldi</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><span class="badge-heritage badge-indigo">Natural Dye</span></div>
        <div class="upakarana-name">Indigo Print</div>
        <div class="upakarana-class">.badge-indigo</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><span class="badge-heritage badge-zari">Zari Silk</span></div>
        <div class="upakarana-name">Royal Zari</div>
        <div class="upakarana-class">.badge-zari</div>
      </div>
    </div>
  `;
  container.appendChild(badgeSection);

  // 3. Chips
  const chipSection = document.createElement('div');
  chipSection.className = 'bazaar-section';
  chipSection.innerHTML = `
    <h2 class="section-title">Mudriha Tags</h2>
    <div class="upakarana-grid">
      <div class="upakarana-item">
        <div class="upakarana-preview"><div class="chip-heritage chip-paan">Betel Leaf</div></div>
        <div class="upakarana-name">Paan Leaf</div>
        <div class="upakarana-class">.chip-paan</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><div class="chip-heritage chip-saffron">Top Grade</div></div>
        <div class="upakarana-name">Saffron Band</div>
        <div class="upakarana-class">.chip-saffron</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><div class="chip-heritage chip-jutti">Leather Craft</div></div>
        <div class="upakarana-name">Jutti (Leather)</div>
        <div class="upakarana-class">.chip-jutti</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><div class="chip-heritage chip-gulaab">Rose Petal</div></div>
        <div class="upakarana-name">Gulaab (Rose)</div>
        <div class="upakarana-class">.chip-gulaab</div>
      </div>
      <div class="upakarana-item">
        <div class="upakarana-preview"><div class="chip-heritage chip-clay">Clay Pot</div></div>
        <div class="upakarana-name">Teracotta Clay</div>
        <div class="upakarana-class">.chip-clay</div>
      </div>
    </div>
  `;
  container.appendChild(chipSection);

  // 4. Mandala Geometry
  const mandalaSection = document.createElement('div');
  mandalaSection.className = 'bazaar-section';
  mandalaSection.innerHTML = `
    <h2 class="section-title">Mandala (Radial Geometry)</h2>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 40px; background: var(--color-surface-textured); padding: 80px 20px; border-radius: var(--border-radius-xl); border: 1px solid var(--color-border);">
      
      <div class="mandala-grid">
        <div class="mandala-center">AARTHI</div>
        <div class="radial-menu-item">☸</div>
        <div class="radial-menu-item">🕉</div>
        <div class="radial-menu-item">ॐ</div>
        <div class="radial-menu-item">🪔</div>
        <div class="radial-menu-item">🌸</div>
        <div class="radial-menu-item">💠</div>
      </div>

      <div style="max-width: 600px; text-align: center;">
        <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Radial Interaction Hall</h3>
        <p style="font-size: 0.9rem; color: var(--color-text-muted); line-height: 1.6;">
          Inspired by the sacred geometry of Mandalas, this layout distributes secondary actions in a symmetrical 
          orbit around a central focus point. Ideal for dashboards, dashboards, and immersive menus.
        </p>
        <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">
          .mandala-grid / .radial-menu-item
        </div>
      </div>
    </div>
  `;
  container.appendChild(mandalaSection);

  return container;
}

