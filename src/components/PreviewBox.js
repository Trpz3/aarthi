import { createCodeTabs } from './CodeTabs.js';

/**
 * Creates a preview box that shows the component and its code.
 * @param {object} options 
 * @param {string|HTMLElement} options.component - HTML string or HTMLElement to render.
 * @param {string} options.code - Code string to show.
 * @param {string} [options.title] - Title of the preview.
 */
export function createPreviewBox({ component, code, title }) {
  const container = document.createElement('div');
  container.className = 'preview-box';
  container.style.marginBottom = 'var(--spacing-8)';

  if (title) {
    const titleEl = document.createElement('h3');
    titleEl.textContent = title;
    titleEl.style.marginBottom = 'var(--spacing-4)';
    container.appendChild(titleEl);
  }

  const previewArea = document.createElement('div');
  previewArea.className = 'preview-area';
  previewArea.style.padding = 'var(--spacing-6)';
  previewArea.style.border = 'var(--border-width) solid var(--color-border)';
  previewArea.style.borderRadius = 'var(--border-radius-md)';
  previewArea.style.backgroundColor = 'var(--color-background)';
  previewArea.style.display = 'flex';
  previewArea.style.flexWrap = 'wrap';
  previewArea.style.gap = 'var(--spacing-4)';
  previewArea.style.alignItems = 'center';
  previewArea.style.justifyContent = 'center';

  if (typeof component === 'string') {
    previewArea.innerHTML = component;
  } else if (component instanceof HTMLElement) {
    previewArea.appendChild(component);
  }
  
  container.appendChild(previewArea);

  if (code) {
    const codeTabs = createCodeTabs(code);
    container.appendChild(codeTabs);
  }

  return container;
}
