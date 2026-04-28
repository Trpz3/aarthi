export function renderHome() {
  const container = document.createElement('div');
  container.className = 'home-page fade-in';
  
  container.innerHTML = `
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
  `;
  
  return container;
}
