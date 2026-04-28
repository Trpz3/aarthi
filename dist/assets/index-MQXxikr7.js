(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){let e=document.createElement(`div`);return e.className=`home-page fade-in`,e.innerHTML=`
    <div style="max-width: 1000px; margin: 0 auto; padding-bottom: 100px;">
      <!-- Hero Section -->
      <section class="heritage-hero" style="padding: 80px 0; border-bottom: 2px solid var(--color-border); margin-bottom: 60px; text-align: center;">
        <p style="color: var(--color-kesari-saffron); font-weight: 900; letter-spacing: 8px; text-transform: uppercase; font-size: 0.8rem; margin-bottom: 20px;">The Soul of Bharat in Every Pixel</p>
        <h1 style="font-size: 5.5rem; color: var(--color-primary); margin: 0; line-height: 1; font-family: var(--font-heading);">AARTHI</h1>
        <p style="font-size: 1.5rem; color: var(--color-text-muted); margin-top: 30px; line-height: 1.6; max-width: 800px; margin-left: auto; margin-right: auto; font-family: var(--font-family); font-weight: 300;">
          Where ancient wisdom meets modern engineering. A UI system built on the philosophy of <span style="color: var(--color-kumkum-red); font-weight: 800;">Rasa</span>—the essence of experience.
        </p>
        <div style="margin-top: 50px; display: flex; gap: 20px; justify-content: center;">
           <button class="btn btn-silk" onclick="window.location.hash='darshanam'">Exhibition Hall</button>
           <button class="btn btn-sutra" onclick="window.location.hash='playground'">Lab / Prayoga</button>
        </div>
      </section>
      
      <!-- Philosophy Section: The Spice of Design -->
      <section style="margin-bottom: 100px;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;">
          <div>
            <h2 style="font-size: 2.5rem; color: var(--color-primary);">The Spice of UI</h2>
            <p style="font-size: 1.1rem; line-height: 1.8; color: var(--color-text-muted);">
              Just as a pinch of <span style="color: var(--color-turmeric-yellow); font-weight: 800;">Haldi</span> transforms a dish or the vibrant <span style="color: var(--color-kumkum-red); font-weight: 800;">Gulal</span> awakens a festival, 
              Aarthi treats design tokens as sacred ingredients. We don't just use colors; we use pigments. We don't just use borders; we use ornamentation.
            </p>
            <p style="font-size: 1.1rem; line-height: 1.8; color: var(--color-text-muted); margin-top: 20px;">
              Indian culture is "Loud & Bright" because we celebrate life. Aarthi brings this "Taste" to modern UI—uplifting the user's mood through visual rhythm and cultural resonance.
            </p>
          </div>
          <div style="background: var(--color-surface-textured); padding: 40px; border: 1px solid var(--color-border); border-radius: 8px; position: relative;">
             <div style="position: absolute; top: 10px; right: 20px; font-family: var(--font-heading); font-size: 0.7rem; color: var(--color-kesari-saffron); letter-spacing: 2px;">PROOF #01: THE SPICE MATRIX</div>
             <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 20px;">
                <div style="height: 60px; background: var(--color-turmeric-yellow); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 0.6rem; font-weight: 900; color: #444;">HALDI</div>
                <div style="height: 60px; background: var(--color-kumkum-red); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 0.6rem; font-weight: 900; color: white;">MIRCH</div>
                <div style="height: 60px; background: var(--color-indigo-blue); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 0.6rem; font-weight: 900; color: white;">NEEL</div>
                <div style="height: 60px; background: var(--color-sandstone); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 0.6rem; font-weight: 900; color: #666;">CHANDAN</div>
                <div style="height: 60px; background: var(--color-bharat-green); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 0.6rem; font-weight: 900; color: white;">NEEM</div>
                <div style="height: 60px; background: var(--color-temple-gold); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 0.6rem; font-weight: 900; color: white;">ZARI</div>
             </div>
             <div style="margin-top: 30px; font-size: 0.8rem; font-style: italic; color: var(--color-text-muted); text-align: center;">"UI shouldn't be bland. It should have Zayka (Taste)."</div>
          </div>
        </div>
      </section>

      <!-- Music & Rhythm Section -->
      <section style="margin-bottom: 100px; background: var(--color-shila-charcoal); color: white; padding: 80px 60px; border-radius: 4px; position: relative; overflow: hidden;">
        <div style="position: absolute; bottom: -50px; right: -50px; opacity: 0.05; width: 400px; height: 400px; border: 40px solid var(--color-temple-gold); border-radius: 50%;"></div>
        <div style="max-width: 600px; position: relative; z-index: 1;">
          <h2 style="color: var(--color-temple-gold); font-size: 2.5rem;">The Rhythm of Prāṇa</h2>
          <p style="font-size: 1.1rem; line-height: 1.8; opacity: 0.8;">
            Indian music is built on 'Taal'—rhythm. Festivals succeed because of the loud, uplifting beats of the Dhol. 
            Aarthi's micro-interactions follow a similar rhythmic pulse. Our buttons don't just hover; they breathe. Our loaders don't just spin; they bloom.
          </p>
          <div style="margin-top: 40px;">
             <button class="btn btn-banarasi" style="animation: pulse-gold 2s infinite;">The Rhythmic Pulse</button>
          </div>
        </div>
        <style>
          @keyframes pulse-gold {
            0% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.4); }
            70% { box-shadow: 0 0 0 20px rgba(212, 175, 55, 0); }
            100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0); }
          }
        </style>
      </section>

      <!-- Final Research Note -->
      <section style="text-align: center; max-width: 800px; margin: 0 auto;">
         <div style="width: 80px; height: 1px; background: var(--color-temple-gold); margin: 0 auto 30px;"></div>
         <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Designed for the Global Indian</h3>
         <p style="color: var(--color-text-muted); line-height: 1.8;">
            Aarthi is the result of deep research into Indic heritage—from the temple architectures of the South to the vibrant textiles of the North. 
            We've distilled these "tastes" into a modern, performative UI system that feels at home in a high-tech future while remaining rooted in 5,000 years of belief.
         </p>
      </section>
    </div>
  `,e}function t(){let e=document.createElement(`div`);e.className=`button-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`button-header`,n.innerHTML=`
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">प्रस्तावना</p>
    <h1>The Sutra Buttons</h1>
    <p style="color: var(--color-text-muted);">A comprehensive collection of button styles inspired by Indian culture</p>
  `,e.appendChild(n);let r=[{id:`btn-kumkum`,name:`Kumkum Red`,classStr:`btn btn-kumkum`,usecase:`Destructive / Alerts`,desc:`Sacred Vermilion. Use this for primary destructive actions, or critical alerts like deleting forms or issuing warnings. Elevates on hover.`},{id:`btn-turmeric`,name:`Turmeric Glow`,classStr:`btn btn-turmeric`,usecase:`Highlights / Warnings`,desc:`Auspicious Haldi. Perfect for non-destructive warnings, highlights, or secondary calls to action. Elevates on hover.`},{id:`btn-indica`,name:`Indica Blue`,classStr:`btn btn-indica`,usecase:`Primary Action`,desc:`Ancient Indigo Dye. A strong, trustworthy blue ideal for standard submit buttons, saving data, or advancing wizard forms.`},{id:`btn-marigold`,name:`Marigold (Genda Phool)`,classStr:`btn btn-marigold`,usecase:`Call To Action (CTA)`,desc:`Bright Orange. Designed with a hard CSS 3D shadow. Use this to encourage users to 'Buy Now' or 'Subscribe'. Presses down vividly on click.`},{id:`btn-banarasi`,name:`Banarasi Silk`,classStr:`btn btn-banarasi`,usecase:`Premium Upgrades`,desc:`Royal Purple & Gold. Intended specifically for 'Pro' feature locks, upgrade paths, or luxury service selections. Glows gold on hover.`},{id:`btn-western-ghats`,name:`Western Ghats`,classStr:`btn btn-western-ghats`,usecase:`Success Confirmation`,desc:`Evergreen Rainforest. Use exclusively when a process completes successfully, to verify a payment, or acknowledge terms.`},{id:`btn-mysore-toy`,name:`Mysore Toy`,classStr:`btn btn-mysore-toy`,usecase:`Playful Interactions`,desc:`Channapatna Lacquer. A fully rounded, highly saturated button. Expands beautifully on hover. Ideal for gamification or whimsical UI paths.`},{id:`btn-monsoon`,name:`Monsoon Sky`,classStr:`btn btn-monsoon`,usecase:`Dark Modes / Terminals`,desc:`Dark Nimbus Clouds. Features an asymmetrical hard bottom border. Used in code blocks, terminal mockups, or 'Tech' related panels.`},{id:`btn-sahara`,name:`Thar Desert`,classStr:`btn btn-sahara`,usecase:`Secondary Nav`,desc:`Golden Sand Dunes. A warm, inviting secondary button for navigating backwards or dismissing non-critical dialogues.`},{id:`btn-backwaters`,name:`Kerala Waters`,classStr:`btn btn-backwaters`,usecase:`Calm Interactions`,desc:`Calm Teal. Completely borderless. It stretches its letter spacing subtly on hover. Great for 'Read More' links or gentle info boxes.`},{id:`btn-jaipur-pink`,name:`Jaipur Pink`,classStr:`btn btn-jaipur-pink`,usecase:`Creative Choices`,desc:`Terracotta City. Use for art, design, or lifestyle-centric selections. Friendly and soft.`},{id:`btn-taj-marble`,name:`Taj Marble`,classStr:`btn btn-taj-marble`,usecase:`Ghost / Outlines`,desc:`Pristine Ivory White. The perfect default 'Cancel', 'Back', or 'Ghost' button. Barely there, letting the primary buttons shine.`},{id:`btn-fab-diya`,name:`Diya FAB`,classStr:`btn-fab-diya`,usecase:`Global Actions`,type:`fab`,desc:`Floating Diya. A sacred action button that stays fixed. Features a flickering flame animation and terracotta body.`},{id:`btn-group-stone`,name:`Stone Group`,classStr:`btn-group-stone`,usecase:`Architectural Nav`,type:`group`,desc:`Button grouping that mimics carved stone slabs. Ideal for related actions on a single monolithic interface.`}],i=document.createElement(`div`);return i.className=`button-grid`,r.forEach(e=>{let t=document.createElement(`div`);t.className=`button-card`;let n=`<button class="${e.classStr}">${e.name}</button>`;e.type===`fab`?n=`<div class="${e.classStr}" style="position: static; margin: 0 auto;"><span>🪔</span></div>`:e.type===`group`&&(n=`
        <div class="btn-group-stone">
          <button class="btn active">One</button>
          <button class="btn">Two</button>
          <button class="btn">Three</button>
        </div>
      `),t.innerHTML=`
      <div class="btn-demo-wrapper">
        ${n}
      </div>
      <div class="btn-usecase">${e.usecase}</div>
      <div class="btn-name">${e.name}</div>
      <div class="btn-desc">${e.desc}</div>
      <code style="margin-top: 15px; font-size: 0.7rem; background: var(--color-surface-hover); padding: 4px; border-radius: 4px;">.${e.classStr}</code>
    `,i.appendChild(t)}),e.appendChild(i),e}function n(){let e=document.createElement(`div`);e.className=`prarup-container fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);return n.className=`prarup-header`,n.innerHTML=`
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">प्ररूप</p>
    <h1>Prarup</h1>
    <p style="color: var(--color-text-muted);">Heritage Form Controls utilizing Soft-UI Principles</p>
  `,e.appendChild(n),[{title:`1. Lekhanam (Writing)`,data:[{title:`Sanskrit Script Input`,desc:`Floating italicized entry with Kumkum indicator.`,html:`<div class="form-group"><label class="form-label">Full Name</label><input type="text" class="input input-sanskrit" placeholder="e.g. Vikramaditya Singh"></div>`},{title:`Parchment Text`,desc:`Soft gradient overlay resembling ancient parchment cards.`,html:`<div class="form-group"><label class="form-label">Email Address</label><input type="email" class="input input-heritage" placeholder="user@ashoka.in"></div>`},{title:`Copper Plate Date Entry`,desc:`Deep inset styling reflecting etched Tamra Patra.`,html:`<div class="form-group"><label class="form-label">Date of Arrival</label><input type="date" class="input date-copper"></div>`}]},{title:`2. Nishchaya (Selection)`,data:[{title:`Brass Ornament Dropdown`,desc:`Extruded gold box-shadow with custom brass caret.`,html:`
            <div class="form-group">
              <label class="form-label">Choose Province</label>
              <select class="input select-brass">
                <option selected disabled>Select Heritage Site...</option>
                <option>Hampi, Karnataka</option>
                <option>Varanasi, Uttar Pradesh</option>
                <option>Ajanta, Maharashtra</option>
              </select>
            </div>
          `},{title:`Vastu Shastra Selector`,desc:`Angular clipped design representing directional geometry.`,html:`
            <div class="form-group">
              <label class="form-label">Directional Alignment</label>
              <select class="input select-vastu">
                <option selected disabled>Choose Directional Goal...</option>
                <option>Ishanya (Northeast) - Water Element</option>
                <option>Agneya (Southeast) - Fire Element</option>
              </select>
            </div>
          `}]},{title:`3. Kala (Choices)`,data:[{title:`Rangoli Checkmarks`,desc:`Soft rounded insets revealing vibrant Rani Pink.`,html:`
            <label class="form-label d-block">Decorative Elements</label>
            <label class="kala-group">
              <input class="check-rangoli" type="checkbox" checked>
              <span>Lotus Pattern Selection</span>
            </label>
            <label class="kala-group">
              <input class="check-rangoli" type="checkbox">
              <span>Geometric Mandala Selection</span>
            </label>
          `},{title:`Mehandi Radios`,desc:`Rotated Paisley/drop shapes reflecting organic art.`,html:`
            <label class="form-label d-block">Motif Type</label>
            <label class="kala-group">
              <input class="radio-mehandi" type="radio" name="mehandi_group" checked>
              <span>Floral Arabesque</span>
            </label>
            <label class="kala-group">
              <input class="radio-mehandi" type="radio" name="mehandi_group">
              <span>Peacock Pattern</span>
            </label>
          `}]},{title:`4. Yantra (Controls)`,data:[{title:`Temple Bell Switch`,desc:`Block toggle with Terracotta and Gold accents.`,html:`
            <label class="form-label d-block">Notifications</label>
            <div class="switch-group" onclick="this.querySelector('input').click()">
              <input class="switch-bell" type="checkbox" checked onclick="event.stopPropagation()">
              <span style="font-weight: 500; color: var(--color-text-muted);">Enable Temple Chimes</span>
            </div>
          `},{title:`Diya Flame Toggle`,desc:`Pill toggle sliding into a vibrant Palash Flame.`,html:`
            <label class="form-label d-block">Lighting State</label>
            <div class="switch-group" onclick="this.querySelector('input').click()">
              <input class="switch-diya" type="checkbox" onclick="event.stopPropagation()">
              <span style="font-weight: 500; color: var(--color-text-muted);">Enable Evening Lamps</span>
            </div>
          `},{title:`Sitar String Slider`,desc:`Fine copper knob over an inset groove.`,html:`
            <label class="form-label">Audio Volume</label>
            <input type="range" class="range-sitar">
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--color-text-muted);">
              <span>Shanti</span><span>Naad</span>
            </div>
          `},{title:`Gold Inlay Range`,desc:`Thick, luxurious metallic track with a heavy thumb.`,html:`
            <label class="form-label">Jewelry Clarity Offset</label>
            <input type="range" class="range-jewelry">
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: #b8860b;">
              <span>Kundan</span><span>Polki</span>
            </div>
          `}]},{title:`5. Lekhana Specialized`,data:[{title:`Palm-Leaf Scroll Select`,desc:`Vertical dropdown that 'unfurls' like a manuscript with parchment options.`,html:`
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
          `},{title:`Lunar Panchang Picker`,desc:`A traditional calendar interface with lunar phase indicators.`,html:`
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
          `}]},{title:`6. Prāṇa (Micro-interactions)`,data:[{title:`Bloom Toggle`,desc:`A switch that unfurls with the softness of a blooming lotus.`,html:`
            <div class="form-group" style="align-items: center;">
              <label class="form-label">System State</label>
              <input type="checkbox" class="switch-bloom">
              <p style="font-size: 0.7rem; color: var(--color-text-muted); margin-top: 10px;">✿ Unfurls on toggle</p>
            </div>
          `},{title:`Diya Pulse Focus`,desc:`Focus state that mimics the flicker of a classic flame.`,html:`
            <div class="form-group diya-pulse">
              <label class="form-label">Pulse Input</label>
              <input type="text" class="input" placeholder="Focus to see the glow...">
            </div>
          `}]}].forEach(t=>{let n=document.createElement(`h2`);n.className=`prarup-cat-title`,n.textContent=t.title,e.appendChild(n);let r=document.createElement(`div`);r.className=`prarup-grid`,t.data.forEach(e=>{let t=document.createElement(`div`);t.className=`prarup-box`,t.innerHTML=`
        <span class="prarup-label">${e.title}</span>
        <div style="flex-grow: 1; display: flex; flex-direction: column; justify-content: center;">${e.html}</div>
        <div class="prarup-desc">${e.desc}</div>
      `,r.appendChild(t)}),e.appendChild(r)}),e}async function r(e){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0;{let t=document.createElement(`textarea`);t.value=e,t.style.position=`fixed`,t.style.left=`-999999px`,t.style.top=`-999999px`,document.body.appendChild(t),t.focus(),t.select();let n=document.execCommand(`copy`);return t.remove(),n}}catch(e){return console.error(`Failed to copy text: `,e),!1}}function i(e){let t=document.createElement(`button`);return t.className=`btn btn-sm btn-outline copy-btn`,t.innerHTML=`Copy`,t.style.position=`absolute`,t.style.top=`0.5rem`,t.style.right=`0.5rem`,t.addEventListener(`click`,async()=>{if(await r(e)){let e=t.innerHTML;t.innerHTML=`Copied!`,t.style.backgroundColor=`var(--color-success)`,t.style.color=`white`,t.style.borderColor=`var(--color-success)`,setTimeout(()=>{t.innerHTML=e,t.style.backgroundColor=``,t.style.color=``,t.style.borderColor=``},2e3)}}),t}function a(e){let t=document.createElement(`div`);t.className=`code-tabs-container`,t.style.position=`relative`,t.style.marginTop=`var(--spacing-4)`,t.style.backgroundColor=`var(--color-surface)`,t.style.border=`var(--border-width) solid var(--color-border)`,t.style.borderRadius=`var(--border-radius-md)`,t.style.overflow=`hidden`;let n=document.createElement(`pre`);n.style.margin=`0`,n.style.padding=`var(--spacing-4)`,n.style.overflowX=`auto`,n.style.fontSize=`var(--font-size-sm)`,n.style.fontFamily=`monospace`,n.style.color=`var(--color-text)`,n.style.backgroundColor=`var(--color-surface-hover)`;let r=document.createElement(`code`);r.textContent=e,n.appendChild(r);let a=i(e);return t.appendChild(n),t.appendChild(a),t}function o({component:e,code:t,title:n}){let r=document.createElement(`div`);if(r.className=`preview-box`,r.style.marginBottom=`var(--spacing-8)`,n){let e=document.createElement(`h3`);e.textContent=n,e.style.marginBottom=`var(--spacing-4)`,r.appendChild(e)}let i=document.createElement(`div`);if(i.className=`preview-area`,i.style.padding=`var(--spacing-6)`,i.style.border=`var(--border-width) solid var(--color-border)`,i.style.borderRadius=`var(--border-radius-md)`,i.style.backgroundColor=`var(--color-background)`,i.style.display=`flex`,i.style.flexWrap=`wrap`,i.style.gap=`var(--spacing-4)`,i.style.alignItems=`center`,i.style.justifyContent=`center`,typeof e==`string`?i.innerHTML=e:e instanceof HTMLElement&&i.appendChild(e),r.appendChild(i),t){let e=a(t);r.appendChild(e)}return r}function s(){let e=document.createElement(`div`),t=document.createElement(`h1`);t.textContent=`Playground`,e.appendChild(t);let n=document.createElement(`p`);n.textContent=`Interactive component builder. Customize visually and copy the code.`,n.style.color=`var(--color-text-muted)`,n.style.marginBottom=`var(--spacing-8)`,e.appendChild(n);let r=document.createElement(`div`);r.style.display=`grid`,r.style.gridTemplateColumns=`300px 1fr`,r.style.gap=`var(--spacing-6)`,r.style.alignItems=`start`;let i=document.createElement(`div`);i.className=`playground-controls`,i.style.padding=`var(--spacing-4)`,i.style.backgroundColor=`var(--color-surface)`,i.style.border=`var(--border-width) solid var(--color-border)`,i.style.borderRadius=`var(--border-radius-lg)`,i.innerHTML=`
    <h3 style="margin-top: 0; margin-bottom: var(--spacing-4);">Settings</h3>
    
    <div style="margin-bottom: var(--spacing-4);">
      <label class="form-label">Variant</label>
      <select id="pg-variant" class="input">
        <option value="btn-primary">Primary</option>
        <option value="btn-saffron">Saffron</option>
        <option value="btn-outline">Outline</option>
        <option value="">Default</option>
      </select>
    </div>

    <div style="margin-bottom: var(--spacing-4);">
      <label class="form-label">Size</label>
      <select id="pg-size" class="input">
        <option value="">Default</option>
        <option value="btn-sm">Small</option>
        <option value="btn-lg">Large</option>
      </select>
    </div>

    <div style="margin-bottom: var(--spacing-4);">
      <label class="form-label">Shape</label>
      <select id="pg-shape" class="input">
        <option value="">Default (Rounded)</option>
        <option value="btn-pill">Pill</option>
      </select>
    </div>

    <div style="margin-bottom: var(--spacing-4);">
      <label class="form-label">Text Content</label>
      <input type="text" id="pg-text" class="input" value="Click Me">
    </div>
  `,r.appendChild(i);let a=document.createElement(`div`);return r.appendChild(a),e.appendChild(r),setTimeout(()=>{let e=document.getElementById(`pg-variant`),t=document.getElementById(`pg-size`),n=document.getElementById(`pg-shape`),r=document.getElementById(`pg-text`),i=()=>{let i=e.value,s=t.value,c=n.value,l=r.value,u=`<button class="${[`btn`,i,s,c].filter(Boolean).join(` `)}">${l}</button>`;a.innerHTML=``,a.appendChild(o({title:`Live Preview`,component:u,code:u}))};e.addEventListener(`change`,i),t.addEventListener(`change`,i),n.addEventListener(`change`,i),r.addEventListener(`input`,i),i()},0),e}var c={kesari:{hi:`केसरी`,en:`Kesari`,ta:`கேசரி`},shwet:{hi:`श्वेत`,en:`Shwet`,ta:`ஸ்வேத்`},hara:{hi:`हरा`,en:`Hara`,ta:`ஹரா`},neel:{hi:`नील`,en:`Neel`,ta:`நீல்`},swarn:{hi:`स्वर्ण`,en:`Swarn`,ta:`ஸ்வர்ண்`},laal:{hi:`लाल`,en:`Laal`,ta:`லால்`},balua:{hi:`बलुआ`,en:`Balua`,ta:`பலூவா`},mitti:{hi:`मिट्टी`,en:`Mitti`,ta:`மிட்டி`},gerua:{hi:`गेरुआ`,en:`Gerua`,ta:`கெருவா`},koyla:{hi:`कोयला`,en:`Koyla`,ta:`கோய்லா`},dhua:{hi:`धुआं`,en:`Dhua`,ta:`துவா`},chandan:{hi:`चन्दन`,en:`Chandan`,ta:`சந்தன்`},eent:{hi:`ईंट`,en:`Eent`,ta:`ஈண்ட்`},multani:{hi:`मुल्तानी`,en:`Multani`,ta:`முல்தானி`},aakash:{hi:`आकाश`,en:`Aakash`,ta:`ஆகாஷ்`},gulabi:{hi:`गुलाबी`,en:`Gulabi`,ta:`குலாபி`},jamuni:{hi:`बैंगनी`,en:`Baingani`,ta:`பெங்கனி`},rani:{hi:`रानी`,en:`Rani`,ta:`ராணி`},pitambar:{hi:`पीताम्बर`,en:`Peetambar`,ta:`பீதாம்பர்`},neel_darpan:{hi:`नील-दर्पण`,en:`Neel-Darpan`,ta:`நீல்-தர்பன்`},tota:{hi:`तोता`,en:`Tota`,ta:`தோத்தா`},sindoor:{hi:`सिन्दूर`,en:`Sindoor`,ta:`சிந்தூர்`},makhmali:{hi:`मखमली`,en:`Makhmali`,ta:`மக்மாலி`},moonga:{hi:`मूंगा`,en:`Moonga`,ta:`மூங்கா`},palash:{hi:`पलाश`,en:`Palash`,ta:`பலாஷ்`},neem:{hi:`नीम`,en:`Neem`,ta:`வேம்பு`},mayur:{hi:`मयूर`,en:`Mayur`,ta:`மயில்`},kamal:{hi:`कमल`,en:`Kamal`,ta:`தாமரை`},tulsi:{hi:`तुलसी`,en:`Tulsi`,ta:`துளசி`},bel:{hi:`बेल`,en:`Bel`,ta:`பேல்`},tamba:{hi:`तांबा`,en:`Tamba`,ta:`தாம்ரா`},kansa:{hi:`कांसा`,en:`Kansa`,ta:`கான்ஸா`},loha:{hi:`लोहा`,en:`Loha`,ta:`லோஹா`},rajat:{hi:`रजत`,en:`Rajat`,ta:`ரஜத்`},peetal:{hi:`पीतल`,en:`Peetal`,ta:`பீத்தல்`},kanchan:{hi:`कंचन`,en:`Kanchan`,ta:`கஞ்சன்`},kaali:{hi:`काली`,en:`Kaali`,ta:`காளி`},syahi:{hi:`स्याही`,en:`Syahi`,ta:`ஸ்யாஹி`},taad:{hi:`ताड़`,en:`Taad`,ta:`தாட்`},kagaz:{hi:`कागज़`,en:`Kaagaz`,ta:`காகஜ்`},bhojpatra:{hi:`भोजपत्र`,en:`Bhojpatra`,ta:`போஜபத்ரா`}},l=localStorage.getItem(`appLang`)||`hi`;function u(){return l}function d(e){let t=Object.keys(c)[0];return c[t]&&c[t][e]!==void 0?(l=e,localStorage.setItem(`appLang`,e),window.dispatchEvent(new CustomEvent(`languageChanged`,{detail:{lang:e}})),!0):!1}function f(e){return c[e]&&(c[e][l]||c[e].en)||e}var p,m=[261.63,293.66,329.63,392,440,523.25];function h(e,t){p||=new(window.AudioContext||window.webkitAudioContext),p.state===`suspended`&&p.resume();let n=1+t%2*.5,r=m[e%m.length]*n,i=p.createOscillator(),a=p.createGain();i.type=`sine`,i.frequency.setValueAtTime(r,p.currentTime),a.gain.setValueAtTime(0,p.currentTime),a.gain.linearRampToValueAtTime(.15,p.currentTime+.05),a.gain.exponentialRampToValueAtTime(.001,p.currentTime+1.2),i.connect(a),a.connect(p.destination),i.start(p.currentTime),i.stop(p.currentTime+1.2),setTimeout(()=>{i.disconnect(),a.disconnect()},1300)}function g(){let e=document.createElement(`div`);e.className=`varna-kosh-container`;let t=document.createElement(`style`);t.textContent=`
    .varna-kosh-container {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
      animation: fadeIn var(--transition-normal);
      will-change: transform, opacity;
    }
    .vk-header {
      text-align: center;
      border-bottom: 2px solid var(--color-kumkum-red);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .vk-header p.subtext {
      letter-spacing: 5px; 
      color: var(--color-text-muted);
      margin-bottom: var(--spacing-2);
      font-size: var(--font-size-sm);
    }
    .vk-header h1 {
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 4px;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .vk-group-title {
      background: var(--color-primary);
      color: var(--color-surface);
      padding: 10px 25px;
      display: inline-block;
      font-size: var(--font-size-sm);
      text-transform: uppercase;
      letter-spacing: 3px;
      margin-bottom: var(--spacing-6);
      margin-top: var(--spacing-8);
      border-radius: var(--border-radius-full);
      box-shadow: var(--shadow-md);
    }
    .vk-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: var(--spacing-6);
    }
    .vk-card {
      background: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--border-radius-lg);
      overflow: hidden;
      transition: transform var(--transition-fast), box-shadow var(--transition-fast);
      cursor: pointer;
      box-shadow: var(--shadow-sm);
      position: relative;
    }
    .vk-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
      border-color: var(--color-primary);
    }
    .vk-swatch {
      height: 140px;
      width: 100%;
      border-bottom: 1px solid var(--color-border);
    }
    .vk-info {
      padding: var(--spacing-4);
    }
    .vk-name-hi {
      font-weight: bold;
      display: block;
      font-size: var(--font-size-lg);
      color: var(--color-text);
      margin-bottom: 2px;
      font-family: var(--font-family);
    }
    .vk-name-en {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      display: block;
      margin-bottom: var(--spacing-2);
    }
    .vk-hex {
      font-family: monospace;
      font-size: var(--font-size-sm);
      color: var(--color-danger);
      background: var(--color-background);
      padding: 2px 6px;
      border-radius: 4px;
    }
    .vk-desc {
      font-size: 0.8rem;
      font-style: italic;
      color: var(--color-text-muted);
      margin-top: var(--spacing-3);
      line-height: 1.4;
    }
    .vk-play-icon {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(255,255,255,0.7);
      border-radius: 50%;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity var(--transition-fast);
      color: var(--color-text);
      font-size: 14px;
    }
    .vk-card:hover .vk-play-icon {
      opacity: 1;
    }
    .vk-hero-btn {
      display: inline-block;
      margin-top: var(--spacing-4);
      padding: var(--spacing-2) var(--spacing-4);
      background: var(--color-saffron);
      color: white;
      text-decoration: none;
      border-radius: var(--border-radius-md);
      font-weight: 600;
      transition: background var(--transition-fast);
      cursor: pointer;
      border: none;
    }
    .vk-hero-btn:hover {
      background: var(--color-saffron-hover);
    }
  `,e.appendChild(t);let n=document.createElement(`div`);return n.className=`vk-header`,n.innerHTML=`
    <p class="subtext">वर्ण-कोष</p>
    <h1>The Indian Color Index</h1>
    <p style="color: var(--color-text-muted);">A curated repository of heritage shades for the Indic Design System</p>
    <button id="enable-audio-btn" class="vk-hero-btn">Enable Interactive Audio</button>
  `,e.appendChild(n),[{title:`State & Identity`,data:[{k:`kesari`,e:`Kesari Saffron`,c:`#FF9933`,s:`National identity, primary action buttons`},{k:`shwet`,e:`Chaitanya White`,c:`#FFFFFF`,s:`Purity, clean backgrounds`},{k:`hara`,e:`Bharat Green`,c:`#138808`,s:`Growth, success states, agriculture`},{k:`neel`,e:`Dharma Navy`,c:`#000080`,s:`Ashoka Chakra, formal headers`},{k:`swarn`,e:`Temple Gold`,c:`#D4AF37`,s:`Prosperity, premium borders`},{k:`laal`,e:`Kumkum Red`,c:`#B71C1C`,s:`Vitality, critical alerts`}]},{title:`Earth & Architecture`,data:[{k:`balua`,e:`Sandstone`,c:`#E0D5C1`,s:`Delhi/Agra monuments, subtle cards`},{k:`mitti`,e:`Terracotta`,c:`#E2725B`,s:`Village crafts, folk elements`},{k:`gerua`,e:`Ochre Earth`,c:`#CC7722`,s:`Asceticism, traditional murals`},{k:`koyla`,e:`Shila Charcoal`,c:`#2C2C2C`,s:`Stone inscriptions, heavy footers`},{k:`dhua`,e:`Ash Grey`,c:`#8E8E8E`,s:`Himalayan mist, secondary text`},{k:`chandan`,e:`Sandalwood`,c:`#C19A6B`,s:`Sacred wood, divider lines`},{k:`eent`,e:`Harappan Brick`,c:`#8D4024`,s:`Archaeological heritage`},{k:`multani`,e:`Fuller's Earth`,c:`#E1C699`,s:`Natural clay, paper textures`},{k:`aakash`,e:`Sky over Thar`,c:`#87CEEB`,s:`Openness, digital connectivity`}]},{title:`Textiles & Pigments`,data:[{k:`gulabi`,e:`Jaipur Pink`,c:`#EF817D`,s:`Architecture of Jaipur, soft UI`},{k:`jamuni`,e:`Jamuni Purple`,c:`#4B0082`,s:`Royal silk, rich dropdowns`},{k:`rani`,e:`Rani Pink`,c:`#E91E63`,s:`Feminine strength, festivals`},{k:`pitambar`,e:`Turmeric Yellow`,c:`#FFC107`,s:`Auspicious, notifications`},{k:`neel_darpan`,e:`Indigo Blue`,c:`#1A237E`,s:`Traditional dye, depth`},{k:`tota`,e:`Parrot Green`,c:`#8BC34A`,s:`Mithila art, nature`},{k:`sindoor`,e:`Sindoor Orange`,c:`#FF4500`,s:`Rituals, energy`},{k:`makhmali`,e:`Velvet Maroon`,c:`#800000`,s:`Heritage borders`},{k:`moonga`,e:`Coral Reef`,c:`#FF7F50`,s:`Marine heritage`}]},{title:`Vana (The Forest Suite)`,data:[{k:`palash`,e:`Flame Forest`,c:`#FF5722`,s:`Flame of the forest flower`},{k:`neem`,e:`Neem Leaf`,c:`#2E7D32`,s:`Medicinal green, health portals`},{k:`mayur`,e:`Peacock Teal`,c:`#008080`,s:`National bird elegance`},{k:`kamal`,e:`Padma Pink`,c:`#F06292`,s:`National flower, organic cards`},{k:`tulsi`,e:`Basil Green`,c:`#4CAF50`,s:`Home & health`},{k:`bel`,e:`Aegle Green`,c:`#7CB342`,s:`Sacred fruit`}]},{title:`Dhaatu (Metallurgy)`,data:[{k:`tamba`,e:`Tamra Copper`,c:`#B87333`,s:`Ancient plates, search inputs`},{k:`kansa`,e:`Bronze Age`,c:`#CD7F32`,s:`Iconography, statues`},{k:`loha`,e:`Wootz Iron`,c:`#434343`,s:`Sword-making history`},{k:`rajat`,e:`Rajat Silver`,c:`#C0C0C0`,s:`Inlay work (Bidriware)`},{k:`peetal`,e:`Peetal Brass`,c:`#D1B26F`,s:`Kitchenware, daily life`},{k:`kanchan`,e:`Pure Gold`,c:`#FFD700`,s:`Sovereign value`}]},{title:`Pothi (Manuscript Tones)`,data:[{k:`kaali`,e:`Ink Black`,c:`#000000`,s:`Manuscript text`},{k:`syahi`,e:`Scribe Blue`,c:`#0D47A1`,s:`Formal signatures`},{k:`taad`,e:`Palm Leaf`,c:`#F5F5DC`,s:`Ancient scrolls`},{k:`kagaz`,e:`Handmade Paper`,c:`#FAF9F6`,s:`Khadi paper texture`},{k:`bhojpatra`,e:`Birch Bark`,c:`#F7E7CE`,s:`Himalayan manuscript base`}]},{title:`Tamas Mode (High Fidelity Highlights)`,data:[{k:`dharma_navy_deep`,e:`Dharma Navy (Base)`,c:`#0a0e14`,s:`Night Museum background base`},{k:`zari_gold`,e:`Zari Gold`,c:`#FFD700`,s:`Primary highlights in dark mode`},{k:`shila_obsidian`,e:`Stone Obsidian`,c:`#141a21`,s:`Elevated surfaces in dark mode`},{k:`moonlight_glow`,e:`Moonlight Glow`,c:`#C9D1D9`,s:`Soft luminous text`}]}].forEach((t,n)=>{let r=document.createElement(`div`);r.className=`vk-group-title`,r.textContent=t.title,e.appendChild(r);let i=document.createElement(`div`);i.className=`vk-grid`,t.data.forEach((e,t)=>{let r=document.createElement(`div`);r.className=`vk-card`,r.innerHTML=`
        <div class="vk-swatch" style="background-color: ${e.c};"></div>
        <div class="vk-info">
          <span class="vk-name-hi">${f(e.k)}</span>
          <span class="vk-name-en">${e.e}</span>
          <span class="vk-hex">${e.c}</span>
          <p class="vk-desc">${e.s}</p>
        </div>
        <div class="vk-play-icon">🎵</div>
      `,r.addEventListener(`mouseenter`,()=>{h(t,n)}),r.addEventListener(`click`,()=>{h(t,n)}),i.appendChild(r)}),e.appendChild(i)}),setTimeout(()=>{let t=e.querySelector(`#enable-audio-btn`);t&&t.addEventListener(`click`,()=>{p||=new(window.AudioContext||window.webkitAudioContext),p.state===`suspended`&&p.resume(),t.textContent=`Audio Enabled ✓`,t.style.background=`var(--color-success)`})},0),e}function _(){let e=document.createElement(`div`);e.className=`alankara-container fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);return n.className=`alankara-header`,n.innerHTML=`
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">अलंकार</p>
    <h1>Alaṅkāra</h1>
    <p style="color: var(--color-text-muted);">A Comprehensive Library of Indian Heritage Borders & Dividers</p>
  `,e.appendChild(n),[{title:`1. Temple Architecture (Stone)`,data:[{id:`border-gopuram`,title:`Temple Gopuram Frame`,desc:`Dravidian stepped pyramid gradient`,isBox:!0},{id:`border-pillar`,title:`Stone Pillar Border`,desc:`Dravidian carved aesthetic framework`,isBox:!0},{id:`div-shikhara`,title:`Shikhara Peak Divider`,desc:`Top arch stone geometry`,isBox:!1},{id:`border-lotus`,title:`Lotus Petal (Padma)`,desc:`Sacred curved boundaries`,isBox:!0}]},{title:`2. Textile Threads (Zari/Brocade)`,data:[{id:`border-banarasi-zari`,title:`Banarasi Zari`,desc:`Gold Brocade Silk Edge`,isBox:!0},{id:`div-zari`,title:`Pure Gold Zari Stitch`,desc:`Metallic shimmering line`,isBox:!1},{id:`div-kantha`,title:`Kantha Running Stitch`,desc:`Traditional Bengali weave`,isBox:!1}]},{title:`3. Mehandi & Rangoli (Fluid)`,data:[{id:`div-paisley`,title:`Paisley Divider`,desc:`Ambi/Kalka motifs`,isBox:!1},{id:`div-rangoli-wave`,title:`Rangoli Wave`,desc:`Hand-drawn chalk curves`,isBox:!1}]},{title:`4. Jewellery & Metalwork`,data:[{id:`border-double-gold`,title:`Double Gold Frame`,desc:`Classic temple jewellery inlay`,isBox:!0},{id:`div-copper-wire`,title:`Copper Wire Twist`,desc:`Metallic styling overlay`,isBox:!1}]},{title:`5. Folk Arts & Royals`,data:[{id:`border-madhubani`,title:`Madhubani Frame`,desc:`Mithila parallel block boundaries`,isBox:!0},{id:`border-warli`,title:`Warli Tribal Band`,desc:`Rhythmic geometric borders`,isBox:!0},{id:`border-ajrakh`,title:`Ajrakh Print Block`,desc:`Sindhi block stamping patterns`,isBox:!0},{id:`border-jaali`,title:`Hoysala Stone Lattice`,desc:`Intricate soapstone window screens from Belur & Halebidu`,isBox:!0},{id:`border-peacock`,title:`Peacock Plume (Mayura)`,desc:`Feathered royal gradients`,isBox:!0}]}].forEach(t=>{let n=document.createElement(`h2`);n.className=`alankara-cat-title`,n.textContent=t.title,e.appendChild(n);let r=document.createElement(`div`);r.className=`alankara-grid`,t.data.forEach(e=>{let t=document.createElement(`div`);t.className=`alankara-box`;let n=``;n=e.isBox?`<div class="${e.id} alankara-content-box">Inspiration Space</div>`:`<div class="${e.id}" style="margin: 20px 0;"></div>`,t.innerHTML=`
        <span class="alankara-label">${e.title}</span>
        <div>${n}</div>
        <div class="alankara-desc">${e.desc}</div>
      `,r.appendChild(t)}),e.appendChild(r)}),e}function v(){let e=document.createElement(`div`);e.className=`table-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
    .table-showcase {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .table-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .table-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .table-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: var(--spacing-8);
    }
    @media (min-width: 900px) {
      .table-grid {
        grid-template-columns: 1fr 1fr;
      }
    }
    .table-card {
      background: var(--color-surface);
      padding: var(--spacing-6);
      border-radius: var(--border-radius-xl);
      box-shadow: 10px 10px 30px var(--color-shadow), -10px -10px 30px var(--color-shadow-highlight);
      border: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      transition: all var(--transition-fast);
    }
    .table-card:hover {
      box-shadow: 15px 15px 40px var(--color-shadow), -15px -15px 40px var(--color-shadow-highlight);
    }
    
    /* Dedicated aesthetic wrapper for the Kutch table since it needs a background photo to show Glassmorphism */
    .kutch-wrapper {
      background: url('https://images.unsplash.com/photo-1549487222-1b6c7a723af8?auto=format&fit=crop&q=80&w=600') center/cover;
      padding: 20px;
      border-radius: 12px;
    }

    .table-label {
      font-size: var(--font-size-md);
      color: var(--color-text);
      text-transform: uppercase;
      margin-bottom: var(--spacing-4);
      display: block;
      font-weight: bold;
      letter-spacing: 2px;
      border-bottom: 2px solid var(--color-border);
      padding-bottom: var(--spacing-2);
    }
    .table-desc {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      font-style: italic;
      margin-top: var(--spacing-4);
    }
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`table-header`,n.innerHTML=`
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">सारणी</p>
    <h1>Data Sutra</h1>
    <p style="color: var(--color-text-muted);">13 Unique Heritage Data Presentation Architectures</p>
  `,e.appendChild(n);let r=[{title:`1. Temple Architecture (Gopuram)`,desc:`Stepped shadow layout with Kumkum red and pure gold accents.`,html:`
        <table class="table table-temple">
          <thead><tr><th>Level</th><th>Deity</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>01</td><td>Elephant Carving</td><td>Preserved</td></tr>
            <tr><td>02</td><td>Dancing Shiva</td><td>Restoring</td></tr>
          </tbody>
        </table>
      `},{title:`2. Paddy Fields`,desc:`Lush green gradients mimicking terraced farming.`,html:`
        <table class="table table-paddy">
          <thead><tr><th>Phase</th><th>Rice Variety</th><th>Yield</th></tr></thead>
          <tbody>
            <tr><td>I</td><td>Basmati Long Grain</td><td>High</td></tr>
            <tr><td>II</td><td>Sona Masuri</td><td>Stable</td></tr>
          </tbody>
        </table>
      `},{title:`3. Coconut Farm`,desc:`Coastal aesthetics with charcoal headers and dashed earthy borders.`,html:`
        <table class="table table-coconut">
          <thead><tr><th>Grove</th><th>Height</th><th>Quality</th></tr></thead>
          <tbody>
            <tr><td>KRL-09</td><td>45 Feet</td><td>Premium</td></tr>
            <tr><td>KRL-12</td><td>38 Feet</td><td>Standard</td></tr>
          </tbody>
        </table>
      `},{title:`4. Marigold Festival`,desc:`Vibrant orange header with top-rounded festive radii.`,html:`
        <table class="table table-marigold">
          <thead><tr><th>Item</th><th>Quantity</th></tr></thead>
          <tbody>
            <tr><td>Orange Genda</td><td>500 kg</td></tr>
            <tr><td>Yellow Genda</td><td>300 kg</td></tr>
          </tbody>
        </table>
      `},{title:`5. Indigo Block Print`,desc:`Ajrakh inspired deep blue background with double white borders.`,html:`
        <table class="table table-indigo">
          <thead><tr><th>Pattern</th><th>Dye Batch</th></tr></thead>
          <tbody>
            <tr><td>Mandala</td><td>#19A2</td></tr>
            <tr><td>Lotus Leaf</td><td>#19B5</td></tr>
          </tbody>
        </table>
      `},{title:`6. Himalayan Slate`,desc:`Monochrome, rocky greys providing extreme structural rigidity.`,html:`
        <table class="table table-himalaya">
          <thead><tr><th>Peak</th><th>Altitude</th></tr></thead>
          <tbody>
            <tr><td>Nanda Devi</td><td>7,816m</td></tr>
            <tr><td>Kanchenjunga</td><td>8,586m</td></tr>
          </tbody>
        </table>
      `},{title:`7. Mango Orchard`,desc:`Bright, airy summer yellows reflecting ripe Alphonso crops.`,html:`
        <table class="table table-mango">
          <thead><tr><th>Variety</th><th>Season</th></tr></thead>
          <tbody>
            <tr><td>Alphonso</td><td>Apr - Jun</td></tr>
            <tr><td>Langra</td><td>Jun - Jul</td></tr>
          </tbody>
        </table>
      `},{title:`8. Banarasi Silk`,desc:`Royal purple, heavy Palatino serif headers, and faint gold zari borders.`,html:`
        <table class="table table-banarasi">
          <thead><tr><th>Fabric</th><th>Zari</th><th>Price</th></tr></thead>
          <tbody>
            <tr><td>Katan Silk</td><td>100% Gold</td><td>Luxury</td></tr>
            <tr><td>Organza</td><td>50% Silver</td><td>Premium</td></tr>
          </tbody>
        </table>
      `},{title:`9. Thar Desert Sand`,desc:`Minimalist tan backgrounds reflecting wind-swept sand dunes.`,html:`
        <table class="table table-thar">
          <thead><tr><th>Region</th><th>Temp</th><th>Flora</th></tr></thead>
          <tbody>
            <tr><td>Jaisalmer</td><td>42°C</td><td>Khejri</td></tr>
            <tr><td>Bikaner</td><td>39°C</td><td>Ber</td></tr>
          </tbody>
        </table>
      `},{title:`10. Kerala Backwaters`,desc:`Rounded, flowing teal tables matching gentle water currents.`,html:`
        <table class="table table-backwaters">
          <thead><tr><th>Boat ID</th><th>Route</th><th>Capacity</th></tr></thead>
          <tbody>
            <tr><td>ALPY-01</td><td>Vembanad</td><td>08 People</td></tr>
            <tr><td>ALPY-05</td><td>Kumarakom</td><td>12 People</td></tr>
          </tbody>
        </table>
      `},{title:`11. Mysore Palace Inlay`,desc:`Marble white base with extremely delicate, multi-colored ruby and emerald inset frames.`,html:`
        <table class="table table-mysore">
          <thead><tr><th>Monuments</th><th>Material</th><th>Era</th></tr></thead>
          <tbody>
            <tr><td>Taj Mahal</td><td>Makrana Marble</td><td>1632</td></tr>
            <tr><td>Red Fort</td><td>Red Sandstone</td><td>1639</td></tr>
          </tbody>
        </table>
      `},{title:`12. Kathakali Mask`,desc:`Dramatic UX. Jet black background, vivid emerald header, surrounded by a thick crimson red stroke.`,html:`
        <table class="table table-kathakali">
          <thead><tr><th>Character Type</th><th>Color</th><th>Role</th></tr></thead>
          <tbody>
            <tr><td>Pacha (Green)</td><td>Emerald</td><td>Heroic/Divine</td></tr>
            <tr><td>Kathi (Knife)</td><td>Red & Black</td><td>Villainous</td></tr>
          </tbody>
        </table>
      `},{title:`14. Chronicle History (Vārttā)`,desc:`A linear timeline list inspired by ancient historical inscriptions and vertical logs.`,html:`
        <div class="chronicle-list">
          <div class="chronicle-item">
            <span class="year">1350 BCE</span>
            <div class="event">Discovery of the Sceptre of Truth in the northern foothills.</div>
          </div>
          <div class="chronicle-item">
            <span class="year">700 CE</span>
            <div class="event">The Golden Era of architectural expansion begins.</div>
          </div>
          <div class="chronicle-item">
            <span class="year">1947 CE</span>
            <div class="event">National Archive digitalization project initiated.</div>
          </div>
        </div>
      `},{title:`15. Scribe's Manuscript (Lipi)`,desc:`A dense data grid mimicking handwritten scribbles on aged parchment.`,html:`
        <table class="manuscript-grid">
          <thead>
            <tr><th>Region</th><th>Population</th><th>Resource</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Magadha</td>
              <td>1.2M</td>
              <td>Iron / Grain<br><span class="manuscript-notes">* Note: Supply lines stable</span></td>
            </tr>
            <tr>
              <td>Gandhara</td>
              <td>0.8M</td>
              <td>Lapis / Silk<br><span class="manuscript-notes">* Note: Winter delay expected</span></td>
            </tr>
          </tbody>
        </table>
      `}],i=document.createElement(`div`);return i.className=`table-grid`,r.forEach(e=>{let t=document.createElement(`div`);t.className=`table-card`,t.innerHTML=`
      <span class="table-label">${e.title}</span>
      <div style="flex-grow: 1; padding: 10px 0;">
        ${e.html}
      </div>
      <div class="table-desc">${e.desc}</div>
    `,i.appendChild(t)}),e.appendChild(i),e}function y(){let e=document.createElement(`div`);e.className=`card-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`card-header`,n.innerHTML=`
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">कला संरचना</p>
    <h1>Kala Sanrachna</h1>
    <p style="color: var(--color-text-muted);">Innovative Heritage Layouts & Structural Archetypes</p>
  `,e.appendChild(n);let r=document.createElement(`div`);r.className=`card-grid`;let i=document.createElement(`div`);i.className=`card-jali`,i.innerHTML=`
    <div class="card-jali-content">
      <span class="card-meta">Architecture</span>
      <h3 class="card-title">Fatehpur Lattice</h3>
      <p class="card-text">
        Inspired by the intricate stone-carved lattices of Indo-Islamic architecture. 
        Utilizes glassmorphism overlays against a geometric shadow-mask.
      </p>
      <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">.card-jali</div>
    </div>
  `,r.appendChild(i);let a=document.createElement(`div`);a.className=`card-kasavu`,a.innerHTML=`
    <span class="card-meta">Classical Dance</span>
    <h3 class="card-title">Mohiniyattam Swing</h3>
    <p class="card-text">
      Asymmetrical, fluid curves reflecting the modular grace of the "Dance of the Enchantress." 
      Wrapped in a Kasavu off-white silk texture with a rich Zari gold edge.
    </p>
    <div style="margin-top: auto; font-size: 0.7rem; font-family: monospace; color: #d4af37;">.card-kasavu</div>
  `,r.appendChild(a);let o=document.createElement(`div`);o.className=`card-baoli`,o.innerHTML=`
    <div class="card-baoli-inner">
      <span class="card-meta">Engineering</span>
      <h3 class="card-title">Rani Ki Vav</h3>
      <p class="card-text">
        A subterranean structural design utilizing multiple layered inset borders to simulate the psychological depth 
        of looking into a Gujarati Step-well.
      </p>
      <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">.card-baoli</div>
    </div>
  `,r.appendChild(o);let s=document.createElement(`div`);s.className=`card-kireeta`,s.innerHTML=`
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
  `,r.appendChild(s);let c=document.createElement(`div`);c.className=`card-tanjore`,c.innerHTML=`
    <div class="tanjore-inner">
      <span class="card-meta">Classical Art</span>
      <h3 class="card-title">Thanjavur Gilded</h3>
      <p class="card-text">
        A heavy-framed design mimicking the gold-leaf and gem work of Tanjore paintings. 
        Features embossed symbols and radial highlight backgrounds.
      </p>
      <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-pure-gold);">.card-tanjore</div>
    </div>
  `,r.appendChild(c);let l=document.createElement(`div`);l.className=`card-madhubani`,l.innerHTML=`
    <div class="madhubani-header">Mithila Folk</div>
    <span class="card-meta">Regional Art</span>
    <h3 class="card-title">Madhubani Border</h3>
    <p class="card-text">
      Inspired by the hand-painted folk art of Bihar. Features a repeating geometric border 
      and a vibrant, flat-color header typical of traditional mithila aesthetics.
    </p>
    <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">.card-madhubani</div>
  `,r.appendChild(l);let u=document.createElement(`div`);u.className=`card-rajput`,u.innerHTML=`
    <span class="card-meta">Architecture</span>
    <h3 class="card-title">Mewar Palace</h3>
    <p class="card-text">
      A royal aesthetic inspired by the fort architecture of Rajasthan. 
      Utilizes a diamond-inset (Shakti symbol) and a heavy saffron crown border.
    </p>
    <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-kesari-saffron);">.card-rajput</div>
  `,r.appendChild(u);let d=document.createElement(`div`);d.className=`card-artifact-flip`,d.innerHTML=`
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
  `,r.appendChild(d);let f=document.createElement(`div`);f.className=`card-glass-shila`,f.style.gridColumn=`span 1`,f.innerHTML=`
    <span class="card-meta">Material Design</span>
    <h3 class="card-title">Glass Shila</h3>
    <p class="card-text">
      A semi-transparent architectural element that blends the weight of stone with the lightness of glass. 
      Uses a custom noise filter to simulate etched rock surface.
    </p>
    <div style="margin-top: 20px; font-size: 0.7rem; font-family: monospace; color: var(--color-text-muted);">.card-glass-shila</div>
  `,r.appendChild(f),e.appendChild(r);let p=document.createElement(`h2`);p.style.cssText=`
    font-weight: 800;
    color: var(--color-primary);
    border-left: 10px solid var(--color-primary);
    padding-left: 20px;
    margin-bottom: var(--spacing-6);
    margin-top: 80px;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-family: var(--font-heading);
  `,p.textContent=`Vigraha (High-Fidelity Viewer)`,e.appendChild(p);let m=document.createElement(`div`);return m.style.cssText=`
    display: flex;
    flex-wrap: wrap;
    gap: 40px;
    align-items: center;
    justify-content: center;
    background: var(--color-surface-textured);
    padding: 60px;
    border-radius: var(--border-radius-xl);
    border: 1px solid var(--color-border);
  `,m.innerHTML=`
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
  `,e.appendChild(m),e}function b(){let e=document.createElement(`div`);e.className=`nav-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`nav-header`,n.innerHTML=`
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">पञ्चाङ्ग</p>
    <h1>Panchanga Nav</h1>
    <p style="color: var(--color-text-muted);">Heritage Systems for Information Lineage & Flow</p>
  `,e.appendChild(n);let r=document.createElement(`div`);r.className=`nav-section`,r.innerHTML=`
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
  `,e.appendChild(r);let i=document.createElement(`div`);i.className=`nav-section`,i.innerHTML=`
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
  `,e.appendChild(i);let a=document.createElement(`div`);a.className=`nav-section`,a.innerHTML=`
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
  `,e.appendChild(a);let o=document.createElement(`div`);o.className=`nav-section`,o.innerHTML=`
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
  `,e.appendChild(o);let s=document.createElement(`div`);s.className=`nav-section`,s.innerHTML=`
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
  `,e.appendChild(s);let c=document.createElement(`div`);c.className=`nav-section`,c.innerHTML=`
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
  `,e.appendChild(c);let l=document.createElement(`div`);return l.className=`nav-section`,l.innerHTML=`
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
  `,e.appendChild(l),e}function x(){let e=document.createElement(`div`);e.className=`typo-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
    .typo-showcase {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .typo-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .typo-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .typo-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: var(--spacing-4);
    }
    .typo-card {
      background: var(--color-surface);
      padding: var(--spacing-8);
      border-bottom: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      transition: all 0.3s ease;
    }
    .typo-card:hover {
      background: var(--color-surface-hover);
      transform: translateX(10px);
    }
    .typo-preview {
      flex: 1;
      font-size: 4rem;
      line-height: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      min-width: 300px;
    }
    .typo-info {
      flex: 1;
      padding-left: var(--spacing-8);
      border-left: 2px solid var(--color-border);
    }
    .typo-name {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: var(--font-size-xl);
      text-transform: uppercase;
      margin-bottom: var(--spacing-2);
      color: var(--color-kumkum-red);
    }
    .typo-desc {
      font-size: 0.9rem;
      color: var(--color-text-muted);
      margin-bottom: var(--spacing-4);
    }
    .typo-class {
      font-family: monospace;
      font-size: 0.75rem;
      background: var(--color-shila-charcoal);
      color: var(--color-pure-gold);
      padding: 4px 10px;
      border-radius: 4px;
      display: inline-block;
    }
    
    .typo-series-title {
      grid-column: 1 / -1;
      font-weight: 800;
      color: var(--color-shila-charcoal);
      border-left: 10px solid var(--color-pure-gold);
      padding-left: 20px;
      margin: var(--spacing-12) 0 var(--spacing-4);
      text-transform: uppercase;
      letter-spacing: 4px;
      font-size: 1.2rem;
    }
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`typo-header`,n.innerHTML=`
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">लिपि-सृष्टि</p>
    <h1>Lipi-Srishti</h1>
    <p style="color: var(--color-text-muted);">A Dictionary of 20 Heritage-Inspired Text Identities</p>
  `,e.appendChild(n);let r=document.createElement(`div`);return r.className=`typo-grid`,[{title:`Traditional Series`,items:[{name:`Mayura Sans`,class:`lipi-mayura`,desc:`Inspired by the peacock's curve, featuring terminal eye-dots.`,preview:`Mayur`},{name:`Gopuram Display`,class:`lipi-gopuram`,desc:`Pyramidal silhouettes mirroring Dravidian temple architecture.`,preview:`Dharma`},{name:`Talapatra Script`,class:`lipi-talapatra`,desc:`Stylus-scratch effects mimicking sun-dried palm leaf manuscripts.`,preview:`Veda`},{name:`Zari Mono`,class:`lipi-zari`,desc:`Golden medallions where letters are stitched with metallic thread.`,preview:`Gold`},{name:`Rang-Rekha`,class:`lipi-henna`,desc:`Organic, connected flow inspired by Mehendi (Henna) patterns.`,preview:`Henna`},{name:`Shila Inscription`,class:`lipi-shila`,desc:`Chiseled rock-cut shadows inspired by ancient Ashokan edicts.`,preview:`Shila`},{name:`Dharma Chakra`,class:`lipi-chakra`,desc:`Every character sits within a double-ringed wheel of law.`,preview:`Om`},{name:`Khadi Slab`,class:`lipi-khadi`,desc:`Textile-inspired cross-hatch texture mimicking hand-woven cotton.`,preview:`Weave`},{name:`Meenakari Enamel`,class:`lipi-meenakari`,desc:`High-gloss gradients and golden outlines like Rajasthani jewelry.`,preview:`Meena`},{name:`Jali Lattice`,class:`lipi-jali`,desc:`A stencil effect where letters are formed by light passing through stone.`,preview:`Lattice`}]},{title:`Luxury Series (Rājas-Lipi)`,items:[{name:`Rawsilk Serif`,class:`lipi-rawsilk`,desc:`High-fashion silk sheen gradients with condensed luxury spacing.`,preview:`Silk`},{name:`Hawa Airy Light`,class:`lipi-hawa`,desc:`Minimalist strokes inspired by the lattice winds of Jaipur.`,preview:`Airy`},{name:`Darbar Minimal`,class:`lipi-darbar`,desc:`Courtly sans-serif defined by a single golden vertical axis.`,preview:`Darb`},{name:`Nilgiri Haze`,class:`lipi-nilgiri`,desc:`Ethereal blur effects inspired by the misty southern mountains.`,preview:`Mist`},{name:`Manuscript Ivory`,class:`lipi-ivory`,desc:`Italicised forms sitting on architectural plinth shadows.`,preview:`Lipi`},{name:`Lotus Vertical`,class:`lipi-lotus`,desc:`Elongated, slender strokes representing the sacred padma stems.`,preview:`Padma`},{name:`Chandni Glow`,class:`lipi-chandni`,desc:`Moonlight-inspired luminosity that bleeds into the background.`,preview:`Glow`},{name:`Mughlai Script`,class:`lipi-mughlai`,desc:`Calligraphic serifs resting on a regal golden baseline.`,preview:`Shahi`},{name:`Cashmere Sans`,class:`lipi-cashmere`,desc:`Soft-shouldered, delicate forms with light-weighted crowns.`,preview:`Soft`},{name:`Inlay Bold`,class:`lipi-marble`,desc:`Solid black marble punctuated by a precious carnelian dot.`,preview:`Taj`}]},{title:`Lithic (Engraved) Series`,items:[{name:`Stone Engraved`,class:`lipi-lithic`,desc:`Solid rock-cut effect with high-contrast shadows simulating deep carving.`,preview:`SHILA`},{name:`Letterpress Engrave`,class:`lipi-lithic-soft`,desc:`A softer letterpress effect using white shadows to imply depth on paper.`,preview:`Lipi`}]},{title:`Editorial (Likhita)`,items:[{name:`Sanskrit Drop Cap`,class:`drop-cap-sanskrit`,desc:`Large ornamental first letter with a pure gold border.`,preview:`Veda`},{name:`Upasarga Divider`,class:`upasarga-divider`,desc:`Ornamental horizontal rule with a central cultural symbol.`,preview:`◈`},{name:`Parchment Text`,class:`parchment-text-bg`,desc:`Texture-rich background for block quotes and ancient scrolls.`,preview:`Lipi`}]}].forEach(e=>{let t=document.createElement(`h2`);t.className=`typo-series-title`,t.textContent=e.title,r.appendChild(t),e.items.forEach(e=>{let t=document.createElement(`div`);t.className=`typo-card`,t.innerHTML=`
        <div class="typo-preview">
          <span class="${e.class}">${e.preview}</span>
        </div>
        <div class="typo-info">
          <div class="typo-name">${e.name}</div>
          <div class="typo-desc">${e.desc}</div>
          <div class="typo-class">.${e.class}</div>
        </div>
      `,r.appendChild(t)})}),e.appendChild(r),e}function S(){let e=document.createElement(`div`);e.className=`loader-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`loader-header`,n.innerHTML=`
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">प्राण</p>
    <h1>Prāṇa Indicators</h1>
    <p style="color: var(--color-text-muted);">The Complete Suite of 50 Indian Cultural Loaders</p>
  `,e.appendChild(n);let r=document.createElement(`div`);return r.className=`loader-grid`,[{title:`Vanaspati (Botanical)`,items:[{name:`Lotus Bloom`,category:`Botanical`,class:`lotus-loader`,html:`
          <div class="lotus-loader">
            <div class="lotus-petal" style="--rot: 40deg; animation-delay: 0.1s"></div>
            <div class="lotus-petal" style="--rot: -40deg; animation-delay: 0.2s"></div>
            <div class="lotus-petal" style="--rot: 20deg; animation-delay: 0.3s"></div>
            <div class="lotus-petal" style="--rot: -20deg; animation-delay: 0.4s"></div>
            <div class="lotus-petal" style="--rot: 0deg; animation-delay: 0.5s"></div>
          </div>
        `},{name:`Peepal Sway`,category:`Botanical`,class:`peepal-sway`,html:`
          <svg class="peepal-sway" viewBox="0 0 24 24" width="60" style="fill: var(--color-neem-leaf);">
            <path d="M12,2C12,2 4,8 4,14C4,18.42 7.58,22 12,22C16.42,22 20,18.42 20,14C20,8 12,2 12,2Z" />
          </svg>
        `},{name:`Marigold Spin`,category:`Botanical`,class:`marigold-spin`,html:`<div class="marigold-spin">✿</div>`},{name:`Haldi Grind`,category:`Botanical`,class:`haldi-grind`,html:`<div class="haldi-grind"></div>`},{name:`Neem Drops`,category:`Botanical`,class:`rangoli-dots`,html:`
          <div class="rangoli-dots">
            <div class="rangoli-dot" style="background: var(--color-neem-leaf); animation-delay: 0.1s"></div>
            <div class="rangoli-dot" style="background: var(--color-basil-green); animation-delay: 0.2s"></div>
            <div class="rangoli-dot" style="background: var(--color-bharat-green); animation-delay: 0.3s"></div>
          </div>
        `}]},{title:`Anūṣṭhāna (Ritual)`,items:[{name:`Floating Diya`,category:`Ritual`,class:`diya-loader`,html:`
          <div class="diya-loader">
            <div class="diya-flame"></div>
          </div>
        `},{name:`Agarbatti Smoke`,category:`Ritual`,class:`agarbatti-smoke`,html:`
          <div class="agarbatti-smoke">
            <div class="smoke-line" style="animation-delay: 0s"></div>
            <div class="smoke-line" style="animation-delay: 0.5s"></div>
          </div>
        `},{name:`Rangoli Grid`,category:`Ritual`,class:`rangoli-dots`,html:`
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
        `},{name:`Spinning Charkha`,category:`Ritual`,class:`charkha-loader`,html:`<div class="charkha-loader"></div>`},{name:`Temple Bell`,category:`Ritual`,class:`bell-swing`,html:`<div style="font-size: 30px; animation: flicker 0.5s infinite">🕭</div>`}]},{title:`Vyavahāra (Daily Life)`,items:[{name:`Cutting Chai`,category:`Daily Life`,class:`chai-loader`,html:`
          <div class="chai-loader">
            <div class="chai-steam" style="left: 8px; animation-delay: 0s"></div>
            <div class="chai-steam" style="left: 17px; animation-delay: 0.5s"></div>
            <div class="chai-steam" style="left: 26px; animation-delay: 1s"></div>
          </div>
        `},{name:`Palm Leaf Fan`,category:`Daily Life`,class:`pankha-fan`,html:`<div class="pankha-fan"></div>`},{name:`Potter's Wheel`,category:`Daily Life`,class:`potter-wheel`,html:`<div class="potter-wheel"></div>`},{name:`Bangle Stack`,category:`Daily Life`,class:`bangle-bounce`,html:`
          <div class="bangle-bounce">
            <div class="bangle-ring" style="background: var(--color-rani-pink); animation-delay: 0.1s"></div>
            <div class="bangle-ring" style="background: var(--color-temple-gold); animation-delay: 0.2s"></div>
            <div class="bangle-ring" style="background: var(--color-bharat-green); animation-delay: 0.3s"></div>
            <div class="bangle-ring" style="background: var(--color-indigo-blue); animation-delay: 0.4s"></div>
          </div>
        `},{name:`Paper Boat`,category:`Daily Life`,class:`boat-sway`,html:`<div style="font-size: 40px; animation: sway 2s infinite">⛵</div>`}]},{title:`Ābharaṇa (Textile & Ornament)`,items:[{name:`Gold Zari`,category:`Textile`,class:`zari-thread`,html:`<div class="zari-thread" style="width: 50px;"></div>`},{name:`Bindi Spiral`,category:`Ornament`,class:`bindi-spiral`,html:`<div class="bindi-spiral"></div>`},{name:`Kajal Dots`,category:`Ornament`,class:`rangoli-dots`,html:`
          <div class="rangoli-dots" style="grid-template-columns: repeat(3, 8px);">
            <div class="rangoli-dot" style="background: #000; width: 8px; height: 8px;"></div>
            <div class="rangoli-dot" style="background: #000; width: 8px; height: 8px; animation-delay: 0.2s"></div>
            <div class="rangoli-dot" style="background: #000; width: 8px; height: 8px; animation-delay: 0.4s"></div>
          </div>
        `},{name:`Kumkum Mix`,category:`Ritual`,class:`kumkum-mix`,html:`<div class="kumkum-mix"></div>`},{name:`Silk Spool`,category:`Textile`,class:`charkha-loader`,html:`<div class="charkha-loader" style="border-style: dotted; border-color: var(--color-rani-pink);"></div>`}]},{title:`Ksetra (Architecture & Landscape)`,items:[{name:`Sunset Arch`,category:`Landscape`,class:`pankha-fan`,html:`<div class="pankha-fan" style="clip-path: circle(50% at 50% 100%); background: var(--color-kesari-saffron);"></div>`},{name:`Pyramid Grain`,category:`Architecture`,class:`potter-wheel`,html:`<div class="potter-wheel" style="clip-path: polygon(50% 0%, 0% 100%, 100% 100%); border-color: var(--color-shila-charcoal);"></div>`},{name:`Ghungroo`,category:`Dance`,class:`rangoli-dots`,html:`
           <div class="rangoli-dots" style="gap: 15px;">
            <div class="rangoli-dot" style="background: var(--color-temple-gold); width: 15px; height: 15px; box-shadow: 0 0 5px var(--color-pure-gold);"></div>
            <div class="rangoli-dot" style="background: var(--color-temple-gold); width: 15px; height: 15px; box-shadow: 0 0 5px var(--color-pure-gold); animation-delay: 0.2s"></div>
            <div class="rangoli-dot" style="background: var(--color-temple-gold); width: 15px; height: 15px; box-shadow: 0 0 5px var(--color-pure-gold); animation-delay: 0.4s"></div>
          </div>
        `},{name:`Monsoon Cloud`,category:`Nature`,class:`boat-sway`,html:`<div style="font-size: 30px; animation: rise 2s infinite">☁</div>`},{name:`Firefly`,category:`Nature`,class:`flash-pulse`,html:`<div style="width: 20px; height: 20px; background: var(--color-bharat-green); border-radius: 50%; box-shadow: 0 0 20px var(--color-bharat-green); animation: flicker 1s infinite"></div>`}]},{title:`Digital Heritage (High Fidelity)`,items:[{name:`Brass Temple Bell`,category:`Digital Heritage`,class:`loader-temple-bell`,html:`
          <div class="loader-temple-bell">
            <div class="bell-body">🕭</div>
          </div>
        `},{name:`Linear Smoke Trail`,category:`Digital Heritage`,class:`loader-agarbatti-linear`,html:`
          <div style="width: 200px;">
            <div class="loader-agarbatti-linear">
              <div class="agarbatti-progress" style="width: 60%;"></div>
            </div>
            <p style="font-size: 0.6rem; text-align: center; margin-top: 5px; color: var(--color-text-muted);">Processing Manuscript...</p>
          </div>
        `}]}].forEach(e=>{let t=document.createElement(`h2`);t.className=`series-title`,t.textContent=e.title,r.appendChild(t),e.items.forEach(e=>{let t=document.createElement(`div`);t.className=`loader-card-item`,t.innerHTML=`
        <div class="loader-preview">
          ${e.html}
        </div>
        <div class="loader-info">
          <div class="loader-category">${e.category}</div>
          <div class="loader-name">${e.name}</div>
          <div class="loader-code">.${e.class}</div>
        </div>
      `,r.appendChild(t)})}),e.appendChild(r),e}function C(){let e=document.createElement(`div`);e.className=`modal-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`modal-header-hero`,n.innerHTML=`
    <h1 style="font-family: var(--font-heading); font-weight: 800; letter-spacing: 4px;">CHIRA-KOSH</h1>
    <p style="color: var(--color-text-muted);">Heritage-Inspired Modal Windows & Digital Envelopes</p>
  `,e.appendChild(n);let r=document.createElement(`div`);r.className=`modal-grid`;let i=[{id:`wedding`,name:`Shubha Vivaha`,icon:`❈`,class:`modal-wedding`,desc:`Inspired by traditional Indian wedding invitations. Deep Kumkum red and Gold Zari.`,content:`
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
      `},{id:`postal`,name:`Dak Ghar`,icon:`📬`,class:`modal-postal`,desc:`The iconic vintage Inland Letter. Features classic postmarks and airmail borders.`,content:`
        <div class="postmark">BENGALURU GPO<br>APR 17 2026</div>
        <div class="body" style="padding: 20px 0;">
          <h3 style="margin-bottom: 15px;">To: The Curator,</h3>
          <p>This message has been dispatched via the digital dak system. We hope the heritage themes are to your liking.</p>
          <p style="margin-top: 20px;">Yours truly,<br><em>The Aarthi Team</em></p>
        </div>
        <div class="footer" style="text-align: right;">
          <button class="btn-trigger" style="background: var(--color-shila-charcoal); color: white;" onclick="closeModal()">CLOSE LETTER</button>
        </div>
      `},{id:`shastra`,name:`Dharma Shastra`,icon:`📜`,class:`modal-shastra`,desc:`A horizontal "Pothi" scroll format with wooden side bindings and parchment texture.`,content:`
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
      `},{id:`mysore`,name:`Mysore Royal`,icon:`🏛️`,class:`modal-mysore`,desc:`Inspired by the grandeur of the Amba Vilas Palace. Royal gold and rosewood elegance.`,content:`
        <div class="title" style="font-size: 1.6rem; font-weight: 800;">Palace Farman</div>
        <div class="body" style="text-align: center; color: var(--color-primary);">
          <p>By order of the Royal Palace of Mysore, you are granted access to the heritage archives.</p>
          <div style="font-size: 2rem; margin: 20px 0;">🏛️</div>
        </div>
        <div class="footer" style="text-align: center;">
          <button class="btn-trigger" style="background: var(--color-primary); color: #fcf6ba; border: 1px solid #bf953f;" onclick="closeModal()">VANAKKAM</button>
        </div>
      `},{id:`truck`,name:`Horn OK Please`,icon:`🚚`,class:`modal-truck`,desc:`Vibrant, high-contrast kitsch inspired by Indian Highway Truck Art.`,content:`
        <div class="title">DEKHO MAGAR PYAAR SE</div>
        <div class="body" style="text-align: center; margin: 30px 0;">
          <p style="font-size: 1.2rem; font-weight: 800;">BURI NAZAR WAALE TERA MOOH KAALA</p>
          <p style="margin-top: 10px;">Loud colors, bold patterns, and the spirit of the road.</p>
        </div>
        <div class="footer" style="text-align: center;">
          <button class="btn-trigger" style="background: var(--color-turmeric-yellow); color: #000;" onclick="closeModal()">CHALO! (MOVE)</button>
        </div>
      `},{id:`ajanta`,name:`Ajanta Lithic`,icon:`🗿`,class:`modal-ajanta`,desc:`Stone-carved aesthetic inspired by the rock-cut architecture of Ajanta & Ellora.`,content:`
        <div class="title">VOICE OF THE CAVES</div>
        <div class="body" style="line-height: 1.6;">
          <p>Frozen in time. This modal mimics the rugged texture and carved depth of ancient rock-cut monuments.</p>
          <p style="margin-top: 20px; color: var(--color-shila-charcoal); font-weight: 700;">STAMBHA (PILLAR) PROTOCOL</p>
        </div>
        <div class="footer" style="margin-top: 30px; text-align: right;">
          <button class="btn-trigger" style="background: var(--color-shila-charcoal); color: white;" onclick="closeModal()">BHIKSHU (EXIT)</button>
        </div>
      `},{id:`scroll-drawer`,name:`Sacred Scroll Drawer`,icon:`📜`,class:`sacred-scroll-drawer`,desc:`A side-opening parchment drawer for extended metadata or navigation.`,content:`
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
      `}],a=P,o=(e,t)=>{if(t===`sacred-scroll-drawer`){let t=document.querySelector(`.sacred-scroll-drawer.showcase-instance`);t||(t=document.createElement(`div`),t.className=`sacred-scroll-drawer showcase-instance`,document.body.appendChild(t)),t.innerHTML=`
        <div style="position: absolute; top: 10px; right: 20px; font-size: 2rem; cursor: pointer;" onclick="this.parentElement.classList.remove('open')">&times;</div>
        ${e}
      `,setTimeout(()=>t.classList.add(`open`),10)}else a(e,t)};i.forEach(e=>{let t=document.createElement(`div`);t.className=`modal-card`,t.innerHTML=`
      <div class="modal-icon">${e.icon}</div>
      <div class="modal-card-title">${e.name}</div>
      <div class="modal-card-desc">${e.desc}</div>
      <button class="btn-trigger" style="background: var(--color-primary); color: white;">PREVIEW MODAL</button>
    `,t.querySelector(`button`).addEventListener(`click`,()=>{o(e.content,e.class)}),r.appendChild(t)}),e.appendChild(r);let s=document.createElement(`h2`);s.style.cssText=`
    font-weight: 800;
    color: var(--color-primary);
    border-left: 10px solid var(--color-pure-gold);
    padding-left: 20px;
    margin: 80px 0 30px;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-family: var(--font-heading);
  `,s.textContent=`Soochana (Notifications)`,e.appendChild(s);let c=document.createElement(`div`);return c.style.cssText=`
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    justify-content: center;
    background: var(--color-surface-textured);
    padding: 60px;
    border-radius: var(--border-radius-xl);
    border: 1px solid var(--color-border);
  `,c.innerHTML=`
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
  `,e.appendChild(c),e}function w(){let e=document.createElement(`div`);e.className=`upakarana-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`bazaar-header`,n.innerHTML=`
    <h1 style="font-family: var(--font-heading); font-weight: 800; letter-spacing: 4px;">UPAKARAṆA</h1>
    <p style="color: var(--color-text-muted);">The Bazaar of Heritage Tokens, Avatars & Accessories</p>
  `,e.appendChild(n);let r=document.createElement(`div`);r.className=`bazaar-section`,r.innerHTML=`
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
  `,e.appendChild(r);let i=document.createElement(`div`);i.className=`bazaar-section`,i.innerHTML=`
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
  `,e.appendChild(i);let a=document.createElement(`div`);a.className=`bazaar-section`,a.innerHTML=`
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
  `,e.appendChild(a);let o=document.createElement(`div`);return o.className=`bazaar-section`,o.innerHTML=`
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
  `,e.appendChild(o),e}function T(){let e=document.createElement(`div`);e.className=`gov-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`national-mast`,n.innerHTML=`
    <div class="national-mast-inner">
      <span>GOVERNMENT OF INDIA portal.aarthi.gov.in</span>
      <div class="mast-links">
        <a href="#">Skip to content</a>
        <a href="#">Sitemap</a>
        <a href="#">Language</a>
      </div>
    </div>
  `,e.appendChild(n);let r=document.createElement(`div`);r.className=`brand-header`,r.innerHTML=`
    <div class="brand-inner">
      <div class="gov-emblem">🦁</div>
      <div class="gov-titles">
        <p>National Portal of Aarthi</p>
        <h1>BRADHAN DARŚAN</h1>
      </div>
    </div>
  `,e.appendChild(r);let i=document.createElement(`div`);i.className=`hero-toran`,i.innerHTML=`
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
  `,e.appendChild(i);let a=document.createElement(`div`);a.className=`imperial-stats`,a.innerHTML=`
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
  `,e.appendChild(a);let o=document.createElement(`div`);o.className=`services-section`,o.innerHTML=`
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
  `,e.appendChild(o);let s=document.createElement(`div`);s.className=`bottom-layout`;let c=document.createElement(`div`);c.className=`news-list`,c.innerHTML=`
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
  `;let l=document.createElement(`div`);return l.className=`directory-grid`,l.innerHTML=`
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
  `,s.appendChild(c),s.appendChild(l),e.appendChild(s),e}function E(){let e=document.createElement(`div`);e.className=`library-page fade-in`;let t=document.createElement(`style`);t.textContent=`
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
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`library-header`,n.innerHTML=`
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
  `,e.appendChild(n);let r=document.createElement(`div`);r.className=`lib-hero`,r.innerHTML=`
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
  `,e.appendChild(r);let i=document.createElement(`div`);i.className=`cat-section`;let a=document.createElement(`div`);a.className=`cat-grid`,[{title:`Judicial Resources`,icon:`⚖️`,items:[`Content Providers`,`Case Types`,`Laws/Acts`,`Jurisdictions`]},{title:`School Education`,icon:`🎒`,items:[`Educational Boards`,`Subjects`,`Resource Types`,`Languages`]},{title:`Higher Education`,icon:`🎓`,items:[`Subjects`,`Resource Types`,`Institutes`,`Languages`]},{title:`Research`,icon:`🔬`,items:[`Patents & Standards`,`Institutes`,`Journals`,`Thesis`]}].forEach(e=>{let t=document.createElement(`div`);t.className=`cat-pothi`,t.innerHTML=`
      <div class="cat-pothi-header">
        <h4>${e.title}</h4>
        <div class="cat-icon-circle">${e.icon}</div>
      </div>
      <div class="cat-pothi-body">
        <ul>
          ${e.items.map(e=>`<li>${e}</li>`).join(``)}
        </ul>
      </div>
      <div class="cat-footer">Explore More Contents</div>
    `,a.appendChild(t)}),i.appendChild(a),e.appendChild(i);let o=document.createElement(`div`);return o.className=`featured-section`,o.innerHTML=`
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
  `,e.appendChild(o),e}function D(){let e=document.createElement(`div`);e.className=`darshanam-page fade-in`;let t=document.createElement(`style`);t.textContent=`
    .darshanam-page {
      background: var(--color-background);
      padding-bottom: 100px;
    }

    /* 1. Hero Section: The Architectural Vision */
    .darshan-hero {
      height: 400px;
      background: var(--color-surface-textured);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      position: relative;
      border-bottom: 8px solid var(--color-temple-gold);
      overflow: hidden;
    }
    .darshan-hero::before {
      content: '';
      position: absolute;
      inset: 0;
      background: url('https://www.transparenttextures.com/patterns/natural-paper.png');
      opacity: 0.3;
    }
    .hero-title {
      font-family: var(--font-heading);
      font-size: 5rem;
      color: var(--color-primary);
      margin: 0;
      line-height: 1;
      position: relative;
      z-index: 1;
    }
    .hero-subtitle {
      font-size: 1.2rem;
      letter-spacing: 0.5em;
      text-transform: uppercase;
      color: var(--color-kesari-saffron);
      margin-top: 10px;
      font-weight: 800;
      position: relative;
      z-index: 1;
    }

    /* 2. Grid Sections */
    .darshan-grid {
      max-width: 1300px;
      margin: 50px auto;
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 30px;
      padding: 0 var(--spacing-6);
    }

    .darshan-section {
      background: white;
      border: 1px solid var(--color-border);
      padding: 40px;
      border-radius: 4px;
      box-shadow: var(--shadow-sm);
      position: relative;
    }
    .section-label {
      position: absolute;
      top: -15px;
      left: 20px;
      background: var(--color-temple-gold);
      color: white;
      padding: 4px 15px;
      font-size: 0.75rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    /* 3. Varna Showcase (Colors) */
    .varna-box {
      grid-column: span 8;
    }
    .color-matrix {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 15px;
      margin-top: 20px;
    }
    .color-swatch {
      height: 100px;
      border-radius: 4px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 10px;
      font-size: 0.65rem;
      font-weight: 800;
      color: white;
      text-shadow: 0 1px 2px rgba(0,0,0,0.5);
      border: 1px solid rgba(0,0,0,0.1);
      transition: transform 0.3s;
      cursor: pointer;
    }
    .color-swatch:hover {
      transform: scale(1.05);
      box-shadow: var(--shadow-md);
    }

    /* 4. Alankara (Borders) */
    .alankara-box {
      grid-column: span 4;
    }
    .border-demo {
      height: 100px;
      width: 100%;
      margin: 10px 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      color: var(--color-text-muted);
    }

    /* 5. Typography Matrix */
    .typography-box {
      grid-column: span 12;
      background: var(--color-surface-textured);
      border-left: 10px solid var(--color-primary);
    }
    .typo-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 40px;
      align-items: center;
    }

    /* 6. Interaction Hall */
    .interaction-box {
      grid-column: span 12;
    }
    .interaction-flex {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      justify-content: center;
      margin-top: 30px;
    }

    /* 7. Prana Showcase (Loaders/Flow) */
    .prana-box {
      grid-column: span 6;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .vastu-box {
      grid-column: span 6;
    }

    @media (max-width: 1000px) {
      .varna-box, .alankara-box, .prana-box, .vastu-box { grid-column: span 12; }
      .color-matrix { grid-template-columns: repeat(2, 1fr); }
      .hero-title { font-size: 3rem; }
    }
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`darshan-hero`,n.innerHTML=`
    <h1 class="hero-title">VĀSTU DARŚANA</h1>
    <p class="hero-subtitle">The Universal Design Showcase</p>
    <div style="margin-top: 40px; display: flex; gap: 20px;">
      <div style="width: 50px; height: 1px; background: var(--color-temple-gold); align-self: center;"></div>
      <span style="font-family: var(--font-heading); color: var(--color-primary); letter-spacing: 5px;">ESTD. 2024</span>
      <div style="width: 50px; height: 1px; background: var(--color-temple-gold); align-self: center;"></div>
    </div>
  `,e.appendChild(n);let r=document.createElement(`div`);r.className=`darshan-grid`;let i=document.createElement(`div`);i.className=`darshan-section varna-box`,i.innerHTML=`
    <div class="section-label">VARNA (COLORS)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Heritage Pigments</h3>
    <p style="color: var(--color-text-muted); font-size: 0.9rem;">A palette inspired by the earth, stone, and sacred pigments of Bharat.</p>
    <div class="color-matrix">
      <div class="color-swatch bg-kesari" title="Kesari Saffron">KESARI</div>
      <div class="color-swatch bg-kumkum-red" title="Kumkum Red">KUMKUM</div>
      <div class="color-swatch bg-temple-gold" title="Temple Gold">GOLD</div>
      <div class="color-swatch bg-bharat-green" title="Bharat Green">GREEN</div>
      <div class="color-swatch bg-dharma-navy" title="Dharma Navy">NAVY</div>
      <div class="color-swatch bg-sandstone" title="Sandstone">SANDSTONE</div>
      <div class="color-swatch bg-terracotta" title="Terracotta">TERRACOTTA</div>
      <div class="color-swatch bg-shila" title="Shila Charcoal">SHILA</div>
    </div>
  `,r.appendChild(i);let a=document.createElement(`div`);a.className=`darshan-section alankara-box`,a.innerHTML=`
    <div class="section-label">ALAṄKĀRA (BORDERS)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Sacred Frames</h3>
    <div class="border-demo border-temple-gold" style="border: 2px solid var(--color-temple-gold);">Temple Gold</div>
    <div class="border-demo border-kesari" style="border: 2px dashed var(--color-kesari-saffron);">Kesari Saffron</div>
    <div class="border-demo border-shila" style="border: 4px double var(--color-shila-charcoal);">Shila Double</div>
    <div class="border-demo border-kumkum" style="border-left: 10px solid var(--color-kumkum-red); background: var(--color-surface-textured);">Indu Pillar</div>
  `,r.appendChild(a);let o=document.createElement(`div`);o.className=`darshan-section typography-box`,o.innerHTML=`
    <div class="section-label">LIPĪ (TYPOGRAPHY)</div>
    <div class="typo-grid">
      <div>
        <h2 style="font-family: var(--font-heading); font-size: 3.5rem; color: var(--color-primary); margin: 0;">Aa</h2>
        <p style="font-family: var(--font-heading); margin: 0; opacity: 0.6;">Tenor Sans (Headings)</p>
      </div>
      <div>
        <h4 style="font-family: var(--font-heading); color: var(--color-primary); font-size: 1.5rem; margin-bottom: 10px;">The Marriage of Geometry & Grace</h4>
        <p style="line-height: 1.8; color: var(--color-text-muted);">
          Our primary heading font, Tenor Sans, brings a humanist touch that mirrors stone inscriptions. 
          Paired with <strong>Outfit</strong> for body text, it ensures maximum readability without losing its heritage soul.
        </p>
        <div style="font-family: 'Outfit'; margin-top: 20px; font-size: 0.9rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 800; color: var(--color-kesari-saffron);">
          QUICK BROWN FOX JUMPS OVER THE LAZY DOG
        </div>
      </div>
    </div>
  `,r.appendChild(o);let s=document.createElement(`div`);s.className=`darshan-section interaction-box`,s.innerHTML=`
    <div class="section-label">KRIYĀ (INTERACTION)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary); text-align: center;">Interactive Elements</h3>
    <div class="interaction-flex">
      <button class="btn btn-sutra">Sutra (Primary)</button>
      <button class="btn btn-silk">Silk (Secondary)</button>
      <button class="btn btn-banarasi">Banarasi Silk</button>
      <button class="btn btn-mysore-toy">Mysore Toy</button>
      <button class="btn btn-indica">Indica Blue</button>
      <div class="btn-fab-diya" style="position: static; transform: none;"><span>🪔</span></div>
    </div>
    <div class="interaction-flex" style="margin-top: 40px;">
      <div class="heritage-input-wrapper">
        <label>Archetype Name</label>
        <input type="text" class="heritage-input" placeholder="Type something...">
      </div>
      <div class="scroll-select-container" style="width: 250px;">
        <div class="scroll-select" onclick="this.classList.toggle('open')">Select Manuscript...</div>
        <div class="scroll-options">
          <div class="scroll-option">Rigveda</div>
          <div class="scroll-option">Yajurveda</div>
        </div>
      </div>
    </div>
  `,r.appendChild(s);let c=document.createElement(`div`);c.className=`darshan-section prana-box`,c.innerHTML=`
    <div class="section-label">PRĀṆA (ANIMATIONS)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Vital Breath</h3>
    <div style="margin-top: 30px; display: flex; gap: 40px; align-items: center;">
      <div class="lotus-loader active" style="position: relative; width: 60px; height: 60px;">
        <div class="lotus-petal" style="--rot: 40deg; animation-delay: 0.1s"></div>
        <div class="lotus-petal" style="--rot: -40deg; animation-delay: 0.2s"></div>
        <div class="lotus-petal" style="--rot: 20deg; animation-delay: 0.3s"></div>
        <div class="lotus-petal" style="--rot: -20deg; animation-delay: 0.4s"></div>
        <div class="lotus-petal" style="--rot: 0deg; animation-delay: 0.5s"></div>
      </div>
      <div style="flex: 1;">
         <p style="font-size: 0.85rem; color: var(--color-text-muted);">
            Animations in Aarthi are inspired by natural flows—the blooming of a lotus, the flicker of a diya, 
            and the steady pulse of rhythmic breathing.
         </p>
      </div>
    </div>
  `,r.appendChild(c);let l=document.createElement(`div`);return l.className=`darshan-section vastu-box`,l.innerHTML=`
    <div class="section-label">VĀSTU (STRUCTURE)</div>
    <h3 style="font-family: var(--font-heading); color: var(--color-primary);">Architectural Depth</h3>
    <div class="card-glass-shila" style="padding: 20px; border-radius: 8px; margin-top: 20px;">
        <h4 style="margin: 0; color: var(--color-primary);">The Glass Shila</h4>
        <p style="font-size: 0.8rem; color: var(--color-text-muted);">Translucency meeting stone-carved heritage.</p>
        <div style="margin-top: 15px; padding: 10px; background: rgba(255,255,255,0.1); border: 1px dashed var(--color-temple-gold); font-size: 0.7rem; font-family: monospace;">
            backdrop-filter: blur(12px) brightness(1.1);
        </div>
    </div>
  `,r.appendChild(l),e.appendChild(r),e}function O(){let e=document.createElement(`div`);e.className=`concepts-showcase fade-in`;let t=document.createElement(`style`);t.textContent=`
    .concepts-showcase {
      max-width: 1200px;
      margin: 0 auto;
      padding-bottom: 100px;
    }
    .concept-header {
      text-align: center;
      border-bottom: 4px double var(--color-pure-gold);
      padding-bottom: var(--spacing-6);
      margin-bottom: var(--spacing-8);
    }
    .concept-header h1 {
      font-weight: 800;
      letter-spacing: 6px;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--spacing-2);
      font-family: var(--font-heading);
    }
    .concept-section {
      margin-bottom: 80px;
    }
    .concept-title {
      font-family: var(--font-heading);
      font-size: 2rem;
      color: var(--color-primary);
      border-left: 10px solid var(--color-pure-gold);
      padding-left: 20px;
      margin-bottom: 30px;
    }
    .concept-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 30px;
    }
    .concept-box {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      padding: 30px;
      border-radius: var(--border-radius-xl);
      box-shadow: var(--shadow-sm);
      transition: all 0.3s ease;
    }
    .concept-box:hover {
      box-shadow: var(--shadow-lg);
      transform: translateY(-5px);
    }

    /* Tamas Toggle Preview */
    .tamas-preview-card {
      transition: all 0.5s ease;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    .tamas-preview-card[data-theme="tamas"] {
      background: #0a0e14 !important;
      color: #c9d1d9 !important;
      border-color: #30363d !important;
    }
    .tamas-preview-card h3 { color: inherit; }
  `,e.appendChild(t);let n=document.createElement(`div`);n.className=`concept-header`,n.innerHTML=`
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">सिद्धांत</p>
    <h1>The Digital Archetype</h1>
    <p style="color: var(--color-text-muted);">Core Heritage Concepts & Advanced Stylistic Sub-sets</p>
  `,e.appendChild(n);let r=document.createElement(`div`);r.className=`concept-section`,r.innerHTML=`
    <h2 class="concept-title">1. The Gharana System</h2>
    <div class="concept-grid">
      <div class="concept-box gharana-dravida">
        <h3>Dravida Gharana</h3>
        <p>Emphasis on stone textures, granite shadows, and pyramidal symmetry. Derived from South Indian temple architecture.</p>
        <div style="margin-top: 20px; padding: 10px; border: 2px solid var(--color-accent);">.gharana-dravida</div>
      </div>
      <div class="concept-box gharana-rajputana">
        <h3>Rajputana Gharana</h3>
        <p>Vibrant pigments, ornate jharokha borders, and delicate lattice (Jaali) overlays. Inspired by the forts of Rajasthan.</p>
        <div style="margin-top: 20px; padding: 10px; border: 2px solid var(--color-accent); border-radius: 20px;">.gharana-rajputana</div>
      </div>
      <div class="concept-box gharana-magadha">
        <h3>Magadha Gharana</h3>
        <p>Minimalist, monastic aesthetic with terracotta tones and wide, spacious layouts. Reflecting ancient Buddhist monasticism.</p>
        <div style="margin-top: 20px; padding: 10px; border: 2px solid var(--color-primary);">.gharana-magadha</div>
      </div>
    </div>
  `,e.appendChild(r);let i=document.createElement(`div`);i.className=`concept-section`,i.innerHTML=`
    <h2 class="concept-title">2. Tamas: The Night Museum</h2>
    <div class="concept-box tamas-preview-card" id="tamasPreview">
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <div>
           <h3>Moonlight Gallery</h3>
           <p>Click this card to toggle between Varna (Day) and Tamas (Night) modes.</p>
        </div>
        <div style="font-size: 2rem;">🌙</div>
      </div>
      <div style="margin-top: 30px; border: 1px dashed currentColor; padding: 20px; border-radius: 8px;">
        <h4 style="color: var(--color-primary);">Zari Gold Highlights</h4>
        <p style="font-size: 0.9rem; opacity: 0.8;">In Tamas mode, we avoid flat blacks. Instead, we use a deep <strong>Dharma Navy</strong> and luminous gold highlights that simulate spot lighting in a darkened museum.</p>
      </div>
    </div>
  `,e.appendChild(i),setTimeout(()=>{let t=e.querySelector(`#tamasPreview`);t&&t.addEventListener(`click`,()=>{let e=document.documentElement.getAttribute(`data-theme`)===`tamas`?`light`:`tamas`;document.documentElement.setAttribute(`data-theme`,e),t.setAttribute(`data-theme`,e)})},0);let a=document.createElement(`div`);return a.className=`concept-section`,a.innerHTML=`
    <h2 class="concept-title">3. Prāṇa: The Life Pulse</h2>
    <div class="concept-grid">
      <div class="concept-box">
        <h3>Bloom Toggle</h3>
        <p>A switch that unfurls with the softness of a blooming lotus.</p>
        <div style="margin-top: 20px; display: flex; justify-content: center;">
          <input type="checkbox" class="switch-bloom">
        </div>
      </div>
      <div class="concept-box diya-pulse" tabindex="0">
        <h3>Diya Pulse</h3>
        <p>Hover or focus this card to see a flicker-inspired glow (Diya Pulse) activate on the structure.</p>
        <div style="margin-top: 20px; font-size: 2rem; text-align: center;">🪔</div>
      </div>
      <div class="concept-box dhariya-transition">
        <h3>Dhariya Entry</h3>
        <p>This section uses a "Silk-Slide" entry animation. Refresh or re-render to see the draped transition.</p>
        <div style="margin-top: 20px; height: 4px; background: linear-gradient(90deg, var(--color-rani-pink), transparent);"></div>
      </div>
    </div>
  `,e.appendChild(a),e}var k={theme:`light`};function A(){document.documentElement.setAttribute(`data-theme`,k.theme)}var j={home:e,colors:g,borders:_,buttons:t,inputs:n,tables:v,cards:y,navigation:b,typography:x,loaders:S,modals:C,upakarana:w,"gov-showcase":T,library:E,darshanam:D,playground:s,concepts:O};function M(){let e=document.getElementById(`global-loader`);e&&e.classList.add(`active`)}function N(){let e=document.getElementById(`global-loader`);e&&setTimeout(()=>{e.classList.remove(`active`)},300)}function P(e,t=`modal-wedding`){let n=document.getElementById(`aarthi-modal-overlay`),r=document.getElementById(`aarthi-modal-container`);n&&r&&(r.className=`aarthi-modal-container ${t}`,r.innerHTML=`
      <div class="modal-close-trigger" onclick="closeModal()">&times;</div>
      ${e}
    `,n.classList.add(`active`),document.body.style.overflow=`hidden`)}function F(){let e=document.getElementById(`aarthi-modal-overlay`);e&&(e.classList.remove(`active`),document.body.style.overflow=``)}window.closeModal=F;var I;function L(e){M(),I&&clearTimeout(I),I=setTimeout(()=>{let t=document.getElementById(`content`);if(!t)return;t.innerHTML=``;let n=j[e]||j.home;try{let e=n();e&&(e.classList.add(`fade-in`),t.appendChild(e),window.scrollTo(0,0))}catch(e){console.error(`Render Error:`,e),t.innerHTML=`<div style="padding: 50px; text-align: center;"><h1>Error Loading Heritage Archive</h1><p>Returning to sanctuary...</p></div>`,setTimeout(()=>L(`home`),2e3)}R(e),N(),document.querySelectorAll(`.nav-link`).forEach(t=>{t.classList.remove(`active`),t.dataset.page===e&&t.classList.add(`active`)}),e===`home`?history.pushState(null,``,window.location.pathname):history.pushState(null,``,`#${e}`),I=null},300)}function R(e){let t=document.getElementById(`breadcrumb-container`);if(!t)return;if(e===`home`){t.innerHTML=``;return}let n=document.createElement(`ul`);n.className=`breadcrumb-heritage`,n.innerHTML=`
    <li><a href="#" onclick="window.location.hash=''; return false;">Home</a></li>
    <li class="active">${e.charAt(0).toUpperCase()+e.slice(1)}</li>
  `,t.innerHTML=``,t.appendChild(n)}function z(){document.querySelectorAll(`.nav-link`).forEach(e=>{e.addEventListener(`click`,e=>{if(e.currentTarget.getAttribute(`target`)===`_blank`||!e.currentTarget.dataset.page)return;e.preventDefault();let t=e.currentTarget.dataset.page;L(t)})});let e=window.location.hash.substring(1);e&&j[e]?L(e):L(`home`)}function B(){let e=document.getElementById(`lang-select`);e&&(e.value=u(),e.addEventListener(`change`,e=>{d(e.target.value)})),window.addEventListener(`languageChanged`,()=>{let e=document.querySelector(`.nav-link.active`);e&&L(e.dataset.page)})}document.addEventListener(`DOMContentLoaded`,()=>{A(),B(),z()});