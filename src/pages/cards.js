export function renderCards() {
  const container = document.createElement('div');
  container.className = 'card-showcase fade-in';

  const style = document.createElement('style');
  style.textContent = `
    .card-showcase {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .card-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .card-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: var(--spacing-8);
      align-items: stretch;
    }
    .card-meta {
      font-size: var(--font-size-sm);
      color: var(--color-danger);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: var(--spacing-2);
      display: block;
    }
    .card-title {
      font-weight: 800;
      font-size: var(--font-size-lg);
      margin-bottom: var(--spacing-4);
      color: var(--color-text);
    }
    .card-text {
      font-size: 0.9rem;
      color: var(--color-text-muted);
      line-height: 1.6;
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'card-header';
  header.innerHTML = `
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">कला संरचना</p>
    <h1>Kala Sanrachna</h1>
    <p style="color: var(--color-text-muted);">Innovative Heritage Layouts & Structural Archetypes</p>
  `;
  container.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'card-grid';

  // 1. Jali
  const card1 = document.createElement('div');
  card1.className = 'card-jali';
  card1.innerHTML = `
    <div class="card-jali-content">
      <span class="card-meta">Architecture</span>
      <h3 class="card-title">Fatehpur Lattice</h3>
      <p class="card-text">
        Inspired by the intricate stone-carved lattices of Indo-Islamic architecture. 
        Utilizes glassmorphism overlays against a geometric shadow-mask.
      </p>
      <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">.card-jali</div>
    </div>
  `;
  grid.appendChild(card1);

  // 2. Kasavu
  const card2 = document.createElement('div');
  card2.className = 'card-kasavu';
  card2.innerHTML = `
    <span class="card-meta">Classical Dance</span>
    <h3 class="card-title">Mohiniyattam Swing</h3>
    <p class="card-text">
      Asymmetrical, fluid curves reflecting the modular grace of the "Dance of the Enchantress." 
      Wrapped in a Kasavu off-white silk texture with a rich Zari gold edge.
    </p>
    <div style="margin-top: auto; font-size: 0.7rem; font-family: monospace; color: #d4af37;">.card-kasavu</div>
  `;
  grid.appendChild(card2);

  // 3. Baoli
  const card3 = document.createElement('div');
  card3.className = 'card-baoli';
  card3.innerHTML = `
    <div class="card-baoli-inner">
      <span class="card-meta">Engineering</span>
      <h3 class="card-title">Rani Ki Vav</h3>
      <p class="card-text">
        A subterranean structural design utilizing multiple layered inset borders to simulate the psychological depth 
        of looking into a Gujarati Step-well.
      </p>
      <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">.card-baoli</div>
    </div>
  `;
  grid.appendChild(card3);

  // 4. Kireeta
  const card4 = document.createElement('div');
  card4.className = 'card-kireeta';
  card4.innerHTML = `
    <div class="kireeta-header">YAKSHAGANA</div>
    <div class="kireeta-body">
      <span class="card-meta">Folk Theatre</span>
      <h3 class="card-title">Crown of Heroes</h3>
      <p class="card-text">
        A peaked, high-contrast header design inspired by the elaborate Kireeta (Headgear) of coastal Karnataka theatre. 
        Vivid and dramatic.
      </p>
      <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">.card-kireeta</div>
    </div>
  `;
  grid.appendChild(card4);

  // 5. Tanjore
  const card5 = document.createElement('div');
  card5.className = 'card-tanjore';
  card5.innerHTML = `
    <div class="tanjore-inner">
      <span class="card-meta">Classical Art</span>
      <h3 class="card-title">Thanjavur Gilded</h3>
      <p class="card-text">
        A heavy-framed design mimicking the gold-leaf and gem work of Tanjore paintings. 
        Features embossed symbols and radial highlight backgrounds.
      </p>
      <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-pure-gold);">.card-tanjore</div>
    </div>
  `;
  grid.appendChild(card5);

  // 6. Madhubani
  const card6 = document.createElement('div');
  card6.className = 'card-madhubani';
  card6.innerHTML = `
    <div class="madhubani-header">Mithila Folk</div>
    <span class="card-meta">Regional Art</span>
    <h3 class="card-title">Madhubani Border</h3>
    <p class="card-text">
      Inspired by the hand-painted folk art of Bihar. Features a repeating geometric border 
      and a vibrant, flat-color header typical of traditional mithila aesthetics.
    </p>
    <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">.card-madhubani</div>
  `;
  grid.appendChild(card6);

  // 7. Rajputana
  const card7 = document.createElement('div');
  card7.className = 'card-rajput';
  card7.innerHTML = `
    <span class="card-meta">Architecture</span>
    <h3 class="card-title">Mewar Palace</h3>
    <p class="card-text">
      A royal aesthetic inspired by the fort architecture of Rajasthan. 
      Utilizes a diamond-inset (Shakti symbol) and a heavy saffron crown border.
    </p>
    <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-kesari-saffron);">.card-rajput</div>
  `;
  grid.appendChild(card7);

  // 8. Artifact Flip
  const card8 = document.createElement('div');
  card8.className = 'card-artifact-flip';
  card8.innerHTML = `
    <div class="flip-inner">
      <div class="flip-front">
        <img src="https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?q=80&w=500&auto=format&fit=crop" style="width: 100%; height: 100%; object-fit: cover;">
        <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(0,0,0,0.8)); color: white; padding: 20px; text-align: left;">
          <h4 style="margin: 0;">Nataraja Bronze</h4>
          <span style="font-size: 0.7rem; opacity: 0.8;">Hover to reveal metadata</span>
        </div>
      </div>
      <div class="flip-back">
        <h3 style="color: var(--color-kumkum-red); margin-top: 0;">Metadata</h3>
        <p style="font-size: 0.8rem; line-height: 1.4;">
          <strong>Period:</strong> Chola Dynasty, 11th Century<br>
          <strong>Material:</strong> Lost-wax Bronze<br>
          <strong>Significance:</strong> Represents the cosmic dance of creation and destruction.
        </p>
        <button class="btn btn-sutra" style="margin-top: 10px; width: 100%;">View in Catalogue</button>
      </div>
    </div>
  `;
  grid.appendChild(card8);

  // 9. Glass Shila
  const card9 = document.createElement('div');
  card9.className = 'card-glass-shila';
  card9.style.gridColumn = "span 1";
  card9.innerHTML = `
    <span class="card-meta">Material Design</span>
    <h3 class="card-title">Glass Shila</h3>
    <p class="card-text">
      A semi-transparent architectural element that blends the weight of stone with the lightness of glass. 
      Uses a custom noise filter to simulate etched rock surface.
    </p>
    <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">.card-glass-shila</div>
  `;
  grid.appendChild(card9);

  container.appendChild(grid);

  // --- Vigraha Viewer Section ---
  const vigrahaTitle = document.createElement('h2');
  vigrahaTitle.style.cssText = `
    font-weight: 800;
    color: var(--color-primary);
    border-left: 10px solid var(--color-primary);
    padding-left: 20px;
    margin-bottom: var(--spacing-6);
    margin-top: 80px;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-family: var(--font-heading);
  `;
  vigrahaTitle.textContent = "Vigraha (High-Fidelity Viewer)";
  container.appendChild(vigrahaTitle);

  const vigrahaSection = document.createElement('div');
  vigrahaSection.style.cssText = `
    display: flex;
    flex-wrap: wrap;
    gap: 40px;
    align-items: center;
    justify-content: center;
    background: var(--color-surface-textured);
    padding: 60px;
    border-radius: var(--border-radius-xl);
    border: 1px solid var(--color-border);
  `;
  
  vigrahaSection.innerHTML = `
    <div class="vigraha-jharokha">
      <div class="jharokha-frame">
        <img src="https://images.unsplash.com/photo-1590050752117-23aae2971184?q=80&w=600&auto=format&fit=crop" style="width: 100%; height: 400px; object-fit: cover;">
      </div>
    </div>
    <div style="max-width: 400px; text-align: left;">
      <h3 style="font-family: var(--font-heading); color: var(--color-primary); margin-top: 0;">Structural Focal Point</h3>
      <p class="card-text">
        The Jharokha (window) frame acts as a secondary structural layer, bringing the artifact into sharp focus 
        while maintaining the palace-museum context.
      </p>
      <div class="lithic-caption">
        Sculptural Detail from the South Portal of the Sun Temple, Konark. 13th Century.
      </div>
      <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">
        .vigraha-jharokha / .lithic-caption
      </div>
    </div>
  `;
  container.appendChild(vigrahaSection);

  return container;
}

