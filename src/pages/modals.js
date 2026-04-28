import { openModal } from '../main.js';

export function renderModals() {
  const container = document.createElement('div');
  container.className = 'modal-showcase fade-in';

  const style = document.createElement('style');
  style.textContent = `
    .modal-showcase {
      max-width: 1000px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .modal-header-hero {
      text-align: center;
      margin-bottom: var(--spacing-12);
      border-bottom: 1px solid var(--color-border);
      padding-bottom: var(--spacing-8);
    }
    .modal-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: var(--spacing-8);
    }
    .modal-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      padding: var(--spacing-8);
      border-radius: var(--border-radius-lg);
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: all 0.3s ease;
    }
    .modal-card:hover {
      box-shadow: var(--shadow-lg);
    }
    .modal-icon {
      font-size: 3rem;
      margin-bottom: var(--spacing-4);
    }
    .modal-card-title {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: 1.25rem;
      margin-bottom: var(--spacing-2);
      color: var(--color-primary);
    }
    .modal-card-desc {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
      text-align: center;
      margin-bottom: var(--spacing-6);
    }
    .btn-trigger {
      padding: 10px 20px;
      border: none;
      border-radius: var(--border-radius-md);
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'modal-header-hero';
  header.innerHTML = `
    <h1 style="font-family: var(--font-heading); font-weight: 800; letter-spacing: 4px;">CHIRA-KOSH</h1>
    <p style="color: var(--color-text-muted);">Heritage-Inspired Modal Windows & Digital Envelopes</p>
  `;
  container.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'modal-grid';

  const modalTypes = [
    {
      id: 'wedding',
      name: 'Shubha Vivaha',
      icon: '❈',
      class: 'modal-wedding',
      desc: 'Inspired by traditional Indian wedding invitations. Deep Kumkum red and Gold Zari.',
      content: `
        <div class="header">
          <div class="symbol">❈</div>
          <div class="title">Subha Vivaham</div>
        </div>
        <div class="body" style="text-align: center; color: var(--color-text);">
          <p>We cordially invite you to explore the depths of Indic design through our curated component library.</p>
          <p style="margin-top: 20px; font-weight: bold; color: var(--color-kumkum-red);">Colors of Auspiciousness</p>
        </div>
        <div class="footer" style="padding-top: 20px; text-align: center;">
          <button class="btn-trigger" style="background: var(--color-kumkum-red); color: white;" onclick="closeModal()">AVIKASH (ENTER)</button>
        </div>
      `
    },
    {
      id: 'postal',
      name: 'Dak Ghar',
      icon: '📬',
      class: 'modal-postal',
      desc: 'The iconic vintage Inland Letter. Features classic postmarks and airmail borders.',
      content: `
        <div class="postmark">BENGALURU GPO<br>APR 17 2026</div>
        <div class="body" style="padding: 20px 0;">
          <h3 style="margin-bottom: 15px;">To: The Curator,</h3>
          <p>This message has been dispatched via the digital dak system. We hope the heritage themes are to your liking.</p>
          <p style="margin-top: 20px;">Yours truly,<br><em>The Aarthi Team</em></p>
        </div>
        <div class="footer" style="text-align: right;">
          <button class="btn-trigger" style="background: var(--color-shila-charcoal); color: white;" onclick="closeModal()">CLOSE LETTER</button>
        </div>
      `
    },
    {
      id: 'shastra',
      name: 'Dharma Shastra',
      icon: '📜',
      class: 'modal-shastra',
      desc: 'A horizontal "Pothi" scroll format with wooden side bindings and parchment texture.',
      content: `
        <div class="title" style="font-size: 1.5rem;">Ancient Wisdom</div>
        <div class="body" style="font-style: italic; line-height: 1.8;">
          <p>तस्मादसक्तः सततं कार्यं कर्म समाचर ।<br>
          असक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ॥</p>
          <hr style="border: none; border-top: 1px solid rgba(0,0,0,0.1); margin: 20px 0;">
          <p style="font-size: 0.9rem; color: #5d4037;">This manuscript-style modal reflects the horizontal flow of traditional palm-leaf texts (Granth).</p>
        </div>
        <div class="footer" style="margin-top: 20px; text-align: center;">
          <button class="btn-trigger" style="background: var(--color-harappan-brick); color: white;" onclick="closeModal()">SVIKAR (ACCEPT)</button>
        </div>
      `
    },
    {
      id: 'mysore',
      name: 'Mysore Royal',
      icon: '🏛️',
      class: 'modal-mysore',
      desc: 'Inspired by the grandeur of the Amba Vilas Palace. Royal gold and rosewood elegance.',
      content: `
        <div class="title" style="font-size: 1.6rem; font-weight: 800;">Palace Farman</div>
        <div class="body" style="text-align: center; color: var(--color-primary);">
          <p>By order of the Royal Palace of Mysore, you are granted access to the heritage archives.</p>
          <div style="font-size: 2rem; margin: 20px 0;">🏛️</div>
        </div>
        <div class="footer" style="text-align: center;">
          <button class="btn-trigger" style="background: var(--color-primary); color: #fcf6ba; border: 1px solid #bf953f;" onclick="closeModal()">VANAKKAM</button>
        </div>
      `
    },
    {
      id: 'truck',
      name: 'Horn OK Please',
      icon: '🚚',
      class: 'modal-truck',
      desc: 'Vibrant, high-contrast kitsch inspired by Indian Highway Truck Art.',
      content: `
        <div class="title">DEKHO MAGAR PYAAR SE</div>
        <div class="body" style="text-align: center; margin: 30px 0;">
          <p style="font-size: 1.2rem; font-weight: 800;">BURI NAZAR WAALE TERA MOOH KAALA</p>
          <p style="margin-top: 10px;">Loud colors, bold patterns, and the spirit of the road.</p>
        </div>
        <div class="footer" style="text-align: center;">
          <button class="btn-trigger" style="background: var(--color-turmeric-yellow); color: #000;" onclick="closeModal()">CHALO! (MOVE)</button>
        </div>
      `
    },
    {
      id: 'ajanta',
      name: 'Ajanta Lithic',
      icon: '🗿',
      class: 'modal-ajanta',
      desc: 'Stone-carved aesthetic inspired by the rock-cut architecture of Ajanta & Ellora.',
      content: `
        <div class="title">VOICE OF THE CAVES</div>
        <div class="body" style="line-height: 1.6;">
          <p>Frozen in time. This modal mimics the rugged texture and carved depth of ancient rock-cut monuments.</p>
          <p style="margin-top: 20px; color: var(--color-shila-charcoal); font-weight: 700;">STAMBHA (PILLAR) PROTOCOL</p>
        </div>
        <div class="footer" style="margin-top: 30px; text-align: right;">
          <button class="btn-trigger" style="background: var(--color-shila-charcoal); color: white;" onclick="closeModal()">BHIKSHU (EXIT)</button>
        </div>
      `
    },
    {
      id: 'scroll-drawer',
      name: 'Sacred Scroll Drawer',
      icon: '📜',
      class: 'sacred-scroll-drawer',
      desc: 'A side-opening parchment drawer for extended metadata or navigation.',
      content: `
        <div class="scroll-handle"><span>📜</span></div>
        <h2 style="font-family: var(--font-heading); color: var(--color-primary);">Manuscript Archive</h2>
        <div style="margin-top: 30px; border-top: 1px solid var(--color-border); padding-top: 20px;">
          <p style="font-style: italic; color: var(--color-text-muted);">This side-drawer unfurls with a parchment-like texture, ideal for detailed artifact histories.</p>
          <ul style="list-style: none; padding: 0; margin-top: 40px; display: flex; flex-direction: column; gap: 20px;">
             <li style="padding: 15px; background: var(--color-surface-hover); border-radius: 4px;">Chapter I: The Bronze Age</li>
             <li style="padding: 15px; background: var(--color-surface-hover); border-radius: 4px;">Chapter II: Architectural Marvels</li>
             <li style="padding: 15px; background: var(--color-surface-hover); border-radius: 4px;">Chapter III: Epigraphical Evidence</li>
          </ul>
        </div>
      `
    }
  ];

  // Logic to handle drawer specifically if class matches
  const originalOpenModal = openModal;
  const customModalOpener = (content, className) => {
    if (className === 'sacred-scroll-drawer') {
      // For the showcase, we'll inject it into the body directly to test the transition
      let drawer = document.querySelector('.sacred-scroll-drawer.showcase-instance');
      if (!drawer) {
        drawer = document.createElement('div');
        drawer.className = 'sacred-scroll-drawer showcase-instance';
        document.body.appendChild(drawer);
      }
      drawer.innerHTML = `
        <div style="position: absolute; top: 10px; right: 20px; font-size: 2rem; cursor: pointer;" onclick="this.parentElement.classList.remove('open')">&times;</div>
        ${content}
      `;
      setTimeout(() => drawer.classList.add('open'), 10);
    } else {
      originalOpenModal(content, className);
    }
  };


  modalTypes.forEach(modal => {
    const card = document.createElement('div');
    card.className = 'modal-card';
    card.innerHTML = `
      <div class="modal-icon">${modal.icon}</div>
      <div class="modal-card-title">${modal.name}</div>
      <div class="modal-card-desc">${modal.desc}</div>
      <button class="btn-trigger" style="background: var(--color-primary); color: white;">PREVIEW MODAL</button>
    `;

    card.querySelector('button').addEventListener('click', () => {
      customModalOpener(modal.content, modal.class);
    });

    grid.appendChild(card);
  });

  container.appendChild(grid);

  // --- Notification Showcase ---
  const notifTitle = document.createElement('h2');
  notifTitle.style.cssText = `
    font-weight: 800;
    color: var(--color-primary);
    border-left: 10px solid var(--color-pure-gold);
    padding-left: 20px;
    margin: 80px 0 30px;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-family: var(--font-heading);
  `;
  notifTitle.textContent = "Soochana (Notifications)";
  container.appendChild(notifTitle);

  const notifDemo = document.createElement('div');
  notifDemo.style.cssText = `
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    justify-content: center;
    background: var(--color-surface-textured);
    padding: 60px;
    border-radius: var(--border-radius-xl);
    border: 1px solid var(--color-border);
  `;
  
  notifDemo.innerHTML = `
    <div class="notification-tulsi" style="position: static; transform: none; box-shadow: var(--shadow-xl);">
      <div class="notif-icon-wrapper">🌿</div>
      <div class="notif-content">
        <div class="notif-title">Panchang Alert</div>
        <div class="notif-message">The Vaisakha Festival begins tomorrow. Ensure all rituals are prepared.</div>
      </div>
    </div>

    <div style="max-width: 300px; text-align: left;">
      <h3 style="font-family: var(--font-heading); color: var(--color-primary); margin-top: 0;">Tulsi Notifications</h3>
      <p style="font-size: 0.9rem; color: var(--color-text-muted); line-height: 1.6;">
        Inspired by the sacred Tulsi plant, these toasts feature organic floral borders and a green-saffron gradient 
        that signifies freshness and alertness.
      </p>
      <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">
        .notification-tulsi
      </div>
    </div>
  `;
  container.appendChild(notifDemo);

  return container;
}

