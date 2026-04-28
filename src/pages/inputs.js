export function renderInputs() {
  const container = document.createElement('div');
  container.className = 'prarup-container fade-in';

  const style = document.createElement('style');
  style.textContent = `
    .prarup-container {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .prarup-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .prarup-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .prarup-cat-title {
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
    .prarup-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: var(--spacing-8);
    }
    .prarup-box {
      background: var(--color-surface);
      padding: var(--spacing-6);
      border-radius: var(--border-radius-xl);
      box-shadow: 10px 10px 30px var(--color-shadow), -10px -10px 30px var(--color-shadow-highlight);
      border: 1px solid var(--color-border);
      transition: all var(--transition-fast);
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }
    .prarup-box:hover {
      box-shadow: 15px 15px 40px var(--color-shadow), -15px -15px 40px var(--color-shadow-highlight);
      transform: translateY(-2px);
    }
    .prarup-label {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
      text-transform: uppercase;
      margin-bottom: var(--spacing-6);
      display: block;
      font-weight: bold;
      letter-spacing: 1px;
      border-bottom: 1px dashed var(--color-border);
      padding-bottom: var(--spacing-2);
    }
    .prarup-desc {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      font-style: italic;
      margin-top: var(--spacing-6);
      text-align: center;
    }
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'prarup-header';
  header.innerHTML = `
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">प्ररूप</p>
    <h1>Prarup</h1>
    <p style="color: var(--color-text-muted);">Heritage Form Controls utilizing Soft-UI Principles</p>
  `;
  container.appendChild(header);

  // Control Data Mapping
  const controlSuites = [
    {
      title: "1. Lekhanam (Writing)",
      data: [
        {
          title: "Sanskrit Script Input",
          desc: "Floating italicized entry with Kumkum indicator.",
          html: `<div class="form-group"><label class="form-label">Full Name</label><input type="text" class="input input-sanskrit" placeholder="e.g. Vikramaditya Singh"></div>`
        },
        {
          title: "Parchment Text",
          desc: "Soft gradient overlay resembling ancient parchment cards.",
          html: `<div class="form-group"><label class="form-label">Email Address</label><input type="email" class="input input-heritage" placeholder="user@ashoka.in"></div>`
        },
        {
          title: "Copper Plate Date Entry",
          desc: "Deep inset styling reflecting etched Tamra Patra.",
          html: `<div class="form-group"><label class="form-label">Date of Arrival</label><input type="date" class="input date-copper"></div>`
        }
      ]
    },
    {
      title: "2. Nishchaya (Selection)",
      data: [
        {
          title: "Brass Ornament Dropdown",
          desc: "Extruded gold box-shadow with custom brass caret.",
          html: `
            <div class="form-group">
              <label class="form-label">Choose Province</label>
              <select class="input select-brass">
                <option selected disabled>Select Heritage Site...</option>
                <option>Hampi, Karnataka</option>
                <option>Varanasi, Uttar Pradesh</option>
                <option>Ajanta, Maharashtra</option>
              </select>
            </div>
          `
        },
        {
          title: "Vastu Shastra Selector",
          desc: "Angular clipped design representing directional geometry.",
          html: `
            <div class="form-group">
              <label class="form-label">Directional Alignment</label>
              <select class="input select-vastu">
                <option selected disabled>Choose Directional Goal...</option>
                <option>Ishanya (Northeast) - Water Element</option>
                <option>Agneya (Southeast) - Fire Element</option>
              </select>
            </div>
          `
        }
      ]
    },
    {
      title: "3. Kala (Choices)",
      data: [
        {
          title: "Rangoli Checkmarks",
          desc: "Soft rounded insets revealing vibrant Rani Pink.",
          html: `
            <label class="form-label d-block">Decorative Elements</label>
            <label class="kala-group">
              <input class="check-rangoli" type="checkbox" checked>
              <span>Lotus Pattern Selection</span>
            </label>
            <label class="kala-group">
              <input class="check-rangoli" type="checkbox">
              <span>Geometric Mandala Selection</span>
            </label>
          `
        },
        {
          title: "Mehandi Radios",
          desc: "Rotated Paisley/drop shapes reflecting organic art.",
          html: `
            <label class="form-label d-block">Motif Type</label>
            <label class="kala-group">
              <input class="radio-mehandi" type="radio" name="mehandi_group" checked>
              <span>Floral Arabesque</span>
            </label>
            <label class="kala-group">
              <input class="radio-mehandi" type="radio" name="mehandi_group">
              <span>Peacock Pattern</span>
            </label>
          `
        }
      ]
    },
    {
      title: "4. Yantra (Controls)",
      data: [
        {
          title: "Temple Bell Switch",
          desc: "Block toggle with Terracotta and Gold accents.",
          html: `
            <label class="form-label d-block">Notifications</label>
            <div class="switch-group" onclick="this.querySelector('input').click()">
              <input class="switch-bell" type="checkbox" checked onclick="event.stopPropagation()">
              <span style="font-weight: 500; color: var(--color-text-muted);">Enable Temple Chimes</span>
            </div>
          `
        },
        {
          title: "Diya Flame Toggle",
          desc: "Pill toggle sliding into a vibrant Palash Flame.",
          html: `
            <label class="form-label d-block">Lighting State</label>
            <div class="switch-group" onclick="this.querySelector('input').click()">
              <input class="switch-diya" type="checkbox" onclick="event.stopPropagation()">
              <span style="font-weight: 500; color: var(--color-text-muted);">Enable Evening Lamps</span>
            </div>
          `
        },
        {
          title: "Sitar String Slider",
          desc: "Fine copper knob over an inset groove.",
          html: `
            <label class="form-label">Audio Volume</label>
            <input type="range" class="range-sitar">
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--color-text-muted);">
              <span>Shanti</span><span>Naad</span>
            </div>
          `
        },
        {
          title: "Gold Inlay Range",
          desc: "Thick, luxurious metallic track with a heavy thumb.",
          html: `
            <label class="form-label">Jewelry Clarity Offset</label>
            <input type="range" class="range-jewelry">
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: #b8860b;">
              <span>Kundan</span><span>Polki</span>
            </div>
          `
        }
      ]
    },

    {
      title: "5. Lekhana Specialized",
      data: [
        {
          title: "Palm-Leaf Scroll Select",
          desc: "Vertical dropdown that 'unfurls' like a manuscript with parchment options.",
          html: `
            <div class="scroll-select-container">
              <div class="scroll-select" onclick="this.classList.toggle('open')">
                Select Manuscript Path...
              </div>
              <div class="scroll-options">
                <div class="scroll-option">Rigveda Samhita</div>
                <div class="scroll-option">Sama Gana</div>
                <div class="scroll-option">Yajurveda Vidya</div>
                <div class="scroll-option">Atharva Rahasya</div>
              </div>
            </div>
          `
        },
        {
          title: "Lunar Panchang Picker",
          desc: "A traditional calendar interface with lunar phase indicators.",
          html: `
            <div class="panchang-picker">
              <div class="panchang-header">
                <span class="panchang-title">Vaiśākha</span>
                <span style="font-size: 0.8rem; opacity: 0.6;">2024</span>
              </div>
              <div class="panchang-grid">
                <div class="panchang-day-header">S</div>
                <div class="panchang-day-header">M</div>
                <div class="panchang-day-header">T</div>
                <div class="panchang-day-header">W</div>
                <div class="panchang-day-header">T</div>
                <div class="panchang-day-header">F</div>
                <div class="panchang-day-header">S</div>
                <div class="panchang-date">28</div>
                <div class="panchang-date">29</div>
                <div class="panchang-date">30</div>
                <div class="panchang-date active">1</div>
                <div class="panchang-date">2</div>
                <div class="panchang-date">3</div>
                <div class="panchang-date lunar-phase">4</div>
                <div class="panchang-date">5</div>
                <div class="panchang-date">6</div>
              </div>
              <div class="panchang-footer">Tithi: Shukla Pratipada</div>
            </div>
          `
        }
      ]
    },
    {
      title: "6. Prāṇa (Micro-interactions)",
      data: [
        {
          title: "Bloom Toggle",
          desc: "A switch that unfurls with the softness of a blooming lotus.",
          html: `
            <div class="form-group" style="align-items: center;">
              <label class="form-label">System State</label>
              <input type="checkbox" class="switch-bloom">
              <p style="font-size: 0.7rem; color: var(--color-text-muted); margin-top: 10px;">✿ Unfurls on toggle</p>
            </div>
          `
        },
        {
          title: "Diya Pulse Focus",
          desc: "Focus state that mimics the flicker of a classic flame.",
          html: `
            <div class="form-group diya-pulse">
              <label class="form-label">Pulse Input</label>
              <input type="text" class="input" placeholder="Focus to see the glow...">
            </div>
          `
        }
      ]
    }
  ];



  // Render Engine
  controlSuites.forEach(suite => {
    const title = document.createElement('h2');
    title.className = 'prarup-cat-title';
    title.textContent = suite.title;
    container.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'prarup-grid';

    suite.data.forEach(item => {
      const box = document.createElement('div');
      box.className = 'prarup-box';

      box.innerHTML = `
        <span class="prarup-label">${item.title}</span>
        <div style="flex-grow: 1; display: flex; flex-direction: column; justify-content: center;">${item.html}</div>
        <div class="prarup-desc">${item.desc}</div>
      `;

      grid.appendChild(box);
    });

    container.appendChild(grid);
  });

  return container;
}
