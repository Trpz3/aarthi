export function renderNavigation() {
  const container = document.createElement('div');
  container.className = 'nav-showcase fade-in';

  const style = document.createElement('style');
  style.textContent = `
    .nav-showcase {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .nav-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .nav-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .nav-section {
      margin-bottom: var(--spacing-12);
      padding: var(--spacing-8);
      background: var(--color-surface);
      border-radius: var(--border-radius-xl);
      box-shadow: 10px 10px 30px rgba(0,0,0,0.02);
      border: 1px solid var(--color-border);
    }
    .section-meta {
      font-size: var(--font-size-sm);
      color: var(--color-danger);
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: var(--spacing-2);
      display: block;
    }
    .section-title {
      font-weight: 800;
      font-size: var(--font-size-2xl);
      margin-bottom: var(--spacing-6);
    }
    .demo-container {
      padding: var(--spacing-8);
      background: var(--color-surface-hover);
      border-radius: var(--border-radius-lg);
      margin-bottom: var(--spacing-6);
      overflow: hidden;
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'nav-header';
  header.innerHTML = `
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">पञ्चाङ्ग</p>
    <h1>Panchanga Nav</h1>
    <p style="color: var(--color-text-muted);">Heritage Systems for Information Lineage & Flow</p>
  `;
  container.appendChild(header);

  // 1. Navbar (Toran)
  const sec1 = document.createElement('div');
  sec1.className = 'nav-section';
  sec1.innerHTML = `
    <span class="section-meta">Global Control</span>
    <h2 class="section-title">Temple Toran (Navbar)</h2>
    <div class="demo-container">
      <nav class="navbar-panchanga">
        <a class="navbar-brand" href="#">पञ्चाङ्ग (AARTHI)</a>
        <div class="nav-links">
          <a class="nav-link" href="#">MUHURTA</a>
          <a class="nav-link" href="#">VARA</a>
          <a class="nav-link" href="#">NAKSHATRA</a>
          <a class="nav-link" href="#">YOGA</a>
        </div>
      </nav>
    </div>
    <p class="card-text">
      Inspired by the decorative hangings (Toran) of temple entrances. Uses deep <strong>Kumkum Red</strong> backgrounds 
      and a <strong>Pure Gold</strong> threshold to define the primary gate of the application.
    </p>
  `;
  container.appendChild(sec1);

  // 2. Sidebar (Scroll)
  const sec2 = document.createElement('div');
  sec2.className = 'nav-section';
  sec2.innerHTML = `
    <span class="section-meta">Contextual Flow</span>
    <h2 class="section-title">Sacred Scroll (Sidebar)</h2>
    <div class="demo-container" style="display: flex; justify-content: center;">
      <div class="sidebar-heritage" style="height: 300px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
        <a class="nav-link" href="#">Vedic Introduction</a>
        <a class="nav-link" href="#">Rishi Astronomy</a>
        <a class="nav-link" href="#">Math Treatises</a>
        <a class="nav-link" href="#">Ayurvedic Lexicon</a>
      </div>
    </div>
    <p class="card-text">
      A heavy, lithic navigation drawer mimicking a <strong>Grantha (Sacred Scroll)</strong>. 
      Features a dotted parchment texture and a thick <strong>Shila Charcoal</strong> binding.
    </p>
  `;
  container.appendChild(sec2);

  // 3. Breadcrumbs (Vamshavali)
  const sec3 = document.createElement('div');
  sec3.className = 'nav-section';
  sec3.innerHTML = `
    <span class="section-meta">Lineage</span>
    <h2 class="section-title">Vamshavali (Breadcrumbs)</h2>
    <div class="demo-container">
      <ul class="breadcrumb-heritage">
        <li><a href="#">Library</a></li>
        <li><a href="#">Sanskrit Texts</a></li>
        <li class="active">Rigveda Samhita</li>
      </ul>
    </div>
    <p class="card-text">
      Represents the <strong>Vamshavali (Lineage)</strong> of the user's path. 
      Utilizes the directional arrow (➔) as a pointer through the cultural hierarchy.
    </p>
  `;
  container.appendChild(sec3);

  // 4. Tabs (Pothi)
  const sec4 = document.createElement('div');
  sec4.className = 'nav-section';
  sec4.innerHTML = `
    <span class="section-meta">State Switching</span>
    <h2 class="section-title">Pothi Layout (Tabs)</h2>
    <div class="demo-container">
      <ul class="tabs-pothi">
        <li class="tab-link active">SHLOKA</li>
        <li class="tab-link">BHASHYA</li>
        <li class="tab-link">VYAKARANA</li>
      </ul>
      <div class="pothi-content">
        <p style="font-style: italic; font-family: serif; font-size: 1.1rem; color: var(--color-kumkum-red);">"अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् । होतारं रत्नधातमम् ॥"</p>
        <p style="margin-top: 15px; color: var(--color-text-muted);">Stacked manuscript cards representing layers of a single text.</p>
      </div>
    </div>
    <p class="card-text">
      Modeled after <strong>Pothi (Stacked Leaf Manuscripts)</strong>. 
      Cards sit atop each other with the active sheet lifting towards the reader.
    </p>
  `;
  container.appendChild(sec4);

  // 5. Pagination (Tithi)
  const sec5 = document.createElement('div');
  sec5.className = 'nav-section';
  sec5.innerHTML = `
    <span class="section-meta">Progression</span>
    <h2 class="section-title">Tithi Counters (Pagination)</h2>
    <div class="demo-container">
      <div class="pagination-tithi">
        <a href="#" class="tithi-item">१</a>
        <a href="#" class="tithi-item active">२</a>
        <a href="#" class="tithi-item">३</a>
        <a href="#" class="tithi-item">४</a>
        <a href="#" class="tithi-item">५</a>
      </div>
    </div>
    <p class="card-text">
      Circular counters representing the <strong>Tithis (Lunar days)</strong>. 
      Vibrant terracotta borders glow with a shadow when active, marking the current phase of progression.
    </p>
  `;
  container.appendChild(sec5);

  // 6. Stepper (Yātrā)
  const sec6 = document.createElement('div');
  sec6.className = 'nav-section';
  sec6.innerHTML = `
    <span class="section-meta">Journey Progression</span>
    <h2 class="section-title">Yātrā (Step Progression)</h2>
    <div class="demo-container">
      <div class="stepper-yatra">
        <div class="yatra-step completed">
          <div class="yatra-icon">✓</div>
          <span class="yatra-label">Saṅkalpa</span>
        </div>
        <div class="yatra-step active">
          <div class="yatra-icon">2</div>
          <span class="yatra-label">Abhyāsa</span>
        </div>
        <div class="yatra-step">
          <div class="yatra-icon">3</div>
          <span class="yatra-label">Siddhi</span>
        </div>
        <div class="yatra-step">
          <div class="yatra-icon">4</div>
          <span class="yatra-label">Mokṣa</span>
        </div>
      </div>
    </div>
    <p class="card-text">
      A spiritual journey (Yātrā) stepper. Features double-bordered icons that transition from 
      Shila Charcoal to Kumkum Red when active, symbolizing transformation.
    </p>
    <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">
      .stepper-yatra / .yatra-step
    </div>
  `;
  container.appendChild(sec6);

  // 7. Ornate Breadcrumbs
  const sec7 = document.createElement('div');
  sec7.className = 'nav-section';
  sec7.innerHTML = `
    <span class="section-meta">Artifact Lineage</span>
    <h2 class="section-title">Heritage Ornate Breadcrumbs</h2>
    <div class="demo-container">
      <ul class="heritage-breadcrumbs-ornate">
        <li class="ornate-breadcrumb-item"><a href="#">Museum</a></li>
        <li class="ornate-breadcrumb-item"><a href="#">Sculptures</a></li>
        <li class="ornate-breadcrumb-item"><a href="#">Bronze</a></li>
        <li class="ornate-breadcrumb-item active"><span>Nataraja</span></li>
      </ul>
    </div>
    <p class="card-text">
      Premium breadcrumbs using the <strong>◈ (Diamond)</strong> ornamental separator. 
      Features a copper-accented active state and sandstone-textured hover effects.
    </p>
    <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">
      .heritage-breadcrumbs-ornate
    </div>
  `;
  container.appendChild(sec7);

  return container;
}

