import { createPreviewBox } from '../components/PreviewBox.js';

export function renderPlayground() {
  const container = document.createElement('div');
  
  const header = document.createElement('h1');
  header.textContent = 'Playground';
  container.appendChild(header);
  
  const desc = document.createElement('p');
  desc.textContent = 'Interactive component builder. Customize visually and copy the code.';
  desc.style.color = 'var(--color-text-muted)';
  desc.style.marginBottom = 'var(--spacing-8)';
  container.appendChild(desc);

  // Playground Layout
  const layout = document.createElement('div');
  layout.style.display = 'grid';
  layout.style.gridTemplateColumns = '300px 1fr';
  layout.style.gap = 'var(--spacing-6)';
  layout.style.alignItems = 'start';

  // Controls
  const controls = document.createElement('div');
  controls.className = 'playground-controls';
  controls.style.padding = 'var(--spacing-4)';
  controls.style.backgroundColor = 'var(--color-surface)';
  controls.style.border = 'var(--border-width) solid var(--color-border)';
  controls.style.borderRadius = 'var(--border-radius-lg)';

  controls.innerHTML = `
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
  `;

  layout.appendChild(controls);

  // Preview Area
  const previewWrapper = document.createElement('div');
  layout.appendChild(previewWrapper);

  container.appendChild(layout);

  // Initialize Logic
  // Wait a tick for DOM insertion to bind events in case
  setTimeout(() => {
    const varEl = document.getElementById('pg-variant');
    const sizeEl = document.getElementById('pg-size');
    const shapeEl = document.getElementById('pg-shape');
    const textEl = document.getElementById('pg-text');

    const updatePreview = () => {
      const variant = varEl.value;
      const size = sizeEl.value;
      const shape = shapeEl.value;
      const text = textEl.value;

      const classes = ['btn', variant, size, shape].filter(Boolean).join(' ');
      const htmlString = `<button class="${classes}">${text}</button>`;

      previewWrapper.innerHTML = '';
      previewWrapper.appendChild(createPreviewBox({
        title: 'Live Preview',
        component: htmlString,
        code: htmlString
      }));
    };

    varEl.addEventListener('change', updatePreview);
    sizeEl.addEventListener('change', updatePreview);
    shapeEl.addEventListener('change', updatePreview);
    textEl.addEventListener('input', updatePreview);

    // Initial render
    updatePreview();
  }, 0);

  return container;
}
