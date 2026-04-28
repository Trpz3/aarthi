import { createCopyButton } from './CopyButton.js';

/**
 * Creates a code tab view.
 * @param {string} code - The code to display.
 */
export function createCodeTabs(code) {
  const container = document.createElement('div');
  container.className = 'code-tabs-container';
  container.style.position = 'relative';
  container.style.marginTop = 'var(--spacing-4)';
  container.style.backgroundColor = 'var(--color-surface)';
  container.style.border = 'var(--border-width) solid var(--color-border)';
  container.style.borderRadius = 'var(--border-radius-md)';
  container.style.overflow = 'hidden';

  const pre = document.createElement('pre');
  pre.style.margin = '0';
  pre.style.padding = 'var(--spacing-4)';
  pre.style.overflowX = 'auto';
  pre.style.fontSize = 'var(--font-size-sm)';
  pre.style.fontFamily = 'monospace';
  pre.style.color = 'var(--color-text)';
  pre.style.backgroundColor = 'var(--color-surface-hover)';

  const codeEl = document.createElement('code');
  codeEl.textContent = code;
  pre.appendChild(codeEl);
  
  const copyBtn = createCopyButton(code);
  
  container.appendChild(pre);
  container.appendChild(copyBtn);

  return container;
}
