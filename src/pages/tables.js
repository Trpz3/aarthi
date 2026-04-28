export function renderTables() {
  const container = document.createElement('div');
  container.className = 'table-showcase fade-in';

  const style = document.createElement('style');
  style.textContent = `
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
  `;
  container.appendChild(style);

  // Header
  const header = document.createElement('div');
  header.className = 'table-header';
  header.innerHTML = `
    <p style="letter-spacing: 5px; color: var(--color-text-muted); font-size: var(--font-size-sm); margin-bottom: var(--spacing-2);">सारणी</p>
    <h1>Data Sutra</h1>
    <p style="color: var(--color-text-muted);">13 Unique Heritage Data Presentation Architectures</p>
  `;
  container.appendChild(header);

  // Table Data
  const tables = [
    {
      title: "1. Temple Architecture (Gopuram)",
      desc: "Stepped shadow layout with Kumkum red and pure gold accents.",
      html: `
        <table class="table table-temple">
          <thead><tr><th>Level</th><th>Deity</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>01</td><td>Elephant Carving</td><td>Preserved</td></tr>
            <tr><td>02</td><td>Dancing Shiva</td><td>Restoring</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "2. Paddy Fields",
      desc: "Lush green gradients mimicking terraced farming.",
      html: `
        <table class="table table-paddy">
          <thead><tr><th>Phase</th><th>Rice Variety</th><th>Yield</th></tr></thead>
          <tbody>
            <tr><td>I</td><td>Basmati Long Grain</td><td>High</td></tr>
            <tr><td>II</td><td>Sona Masuri</td><td>Stable</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "3. Coconut Farm",
      desc: "Coastal aesthetics with charcoal headers and dashed earthy borders.",
      html: `
        <table class="table table-coconut">
          <thead><tr><th>Grove</th><th>Height</th><th>Quality</th></tr></thead>
          <tbody>
            <tr><td>KRL-09</td><td>45 Feet</td><td>Premium</td></tr>
            <tr><td>KRL-12</td><td>38 Feet</td><td>Standard</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "4. Marigold Festival",
      desc: "Vibrant orange header with top-rounded festive radii.",
      html: `
        <table class="table table-marigold">
          <thead><tr><th>Item</th><th>Quantity</th></tr></thead>
          <tbody>
            <tr><td>Orange Genda</td><td>500 kg</td></tr>
            <tr><td>Yellow Genda</td><td>300 kg</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "5. Indigo Block Print",
      desc: "Ajrakh inspired deep blue background with double white borders.",
      html: `
        <table class="table table-indigo">
          <thead><tr><th>Pattern</th><th>Dye Batch</th></tr></thead>
          <tbody>
            <tr><td>Mandala</td><td>#19A2</td></tr>
            <tr><td>Lotus Leaf</td><td>#19B5</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "6. Himalayan Slate",
      desc: "Monochrome, rocky greys providing extreme structural rigidity.",
      html: `
        <table class="table table-himalaya">
          <thead><tr><th>Peak</th><th>Altitude</th></tr></thead>
          <tbody>
            <tr><td>Nanda Devi</td><td>7,816m</td></tr>
            <tr><td>Kanchenjunga</td><td>8,586m</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "7. Mango Orchard",
      desc: "Bright, airy summer yellows reflecting ripe Alphonso crops.",
      html: `
        <table class="table table-mango">
          <thead><tr><th>Variety</th><th>Season</th></tr></thead>
          <tbody>
            <tr><td>Alphonso</td><td>Apr - Jun</td></tr>
            <tr><td>Langra</td><td>Jun - Jul</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "8. Banarasi Silk",
      desc: "Royal purple, heavy Palatino serif headers, and faint gold zari borders.",
      html: `
        <table class="table table-banarasi">
          <thead><tr><th>Fabric</th><th>Zari</th><th>Price</th></tr></thead>
          <tbody>
            <tr><td>Katan Silk</td><td>100% Gold</td><td>Luxury</td></tr>
            <tr><td>Organza</td><td>50% Silver</td><td>Premium</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "9. Thar Desert Sand",
      desc: "Minimalist tan backgrounds reflecting wind-swept sand dunes.",
      html: `
        <table class="table table-thar">
          <thead><tr><th>Region</th><th>Temp</th><th>Flora</th></tr></thead>
          <tbody>
            <tr><td>Jaisalmer</td><td>42°C</td><td>Khejri</td></tr>
            <tr><td>Bikaner</td><td>39°C</td><td>Ber</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "10. Kerala Backwaters",
      desc: "Rounded, flowing teal tables matching gentle water currents.",
      html: `
        <table class="table table-backwaters">
          <thead><tr><th>Boat ID</th><th>Route</th><th>Capacity</th></tr></thead>
          <tbody>
            <tr><td>ALPY-01</td><td>Vembanad</td><td>08 People</td></tr>
            <tr><td>ALPY-05</td><td>Kumarakom</td><td>12 People</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "11. Mysore Palace Inlay",
      desc: "Marble white base with extremely delicate, multi-colored ruby and emerald inset frames.",
      html: `
        <table class="table table-mysore">
          <thead><tr><th>Monuments</th><th>Material</th><th>Era</th></tr></thead>
          <tbody>
            <tr><td>Taj Mahal</td><td>Makrana Marble</td><td>1632</td></tr>
            <tr><td>Red Fort</td><td>Red Sandstone</td><td>1639</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "12. Kathakali Mask",
      desc: "Dramatic UX. Jet black background, vivid emerald header, surrounded by a thick crimson red stroke.",
      html: `
        <table class="table table-kathakali">
          <thead><tr><th>Character Type</th><th>Color</th><th>Role</th></tr></thead>
          <tbody>
            <tr><td>Pacha (Green)</td><td>Emerald</td><td>Heroic/Divine</td></tr>
            <tr><td>Kathi (Knife)</td><td>Red & Black</td><td>Villainous</td></tr>
          </tbody>
        </table>
      `
    },

    {
      title: "14. Chronicle History (Vārttā)",
      desc: "A linear timeline list inspired by ancient historical inscriptions and vertical logs.",
      html: `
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
      `
    },
    {
      title: "15. Scribe's Manuscript (Lipi)",
      desc: "A dense data grid mimicking handwritten scribbles on aged parchment.",
      html: `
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
      `
    }
  ];


  const grid = document.createElement('div');
  grid.className = 'table-grid';

  tables.forEach(tbl => {
    const card = document.createElement('div');
    card.className = 'table-card';

    // No backslashes used here to prevent VITE escape issue
    const htmlString = `
      <span class="table-label">${tbl.title}</span>
      <div style="flex-grow: 1; padding: 10px 0;">
        ${tbl.html}
      </div>
      <div class="table-desc">${tbl.desc}</div>
    `;

    card.innerHTML = htmlString;
    grid.appendChild(card);
  });

  container.appendChild(grid);
  return container;
}
