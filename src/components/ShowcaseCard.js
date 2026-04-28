import { copyToClipboard } from '../utils/toast.js';

/**
 * ShowcaseCard component factory
 * @param {Object} options 
 * @param {string} options.title - Component title
 * @param {string} options.desc - Component description
 * @param {string} options.html - HTML snippet
 * @param {string} options.css - CSS snippet
 * @param {string} [options.usage] - Optional usage context
 * @returns {HTMLElement}
 */
export function createShowcaseCard({ title, desc, html, css, usage }) {
  const card = document.createElement('div');
  card.className = 'aarthi-showcase-card';
  
  card.innerHTML = `
    <div class="showcase-header">
      <div class="showcase-info">
        <h3 class="showcase-title">${title}</h3>
        ${usage ? `<span class="showcase-usage">${usage}</span>` : ''}
      </div>
      <div class="showcase-actions">
        <button class="showcase-btn copy-html" title="Copy HTML">
          <svg viewBox="0 0 24 24"><path d="M16 1L4 1c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
          HTML
        </button>
        <button class="showcase-btn copy-css" title="Copy CSS">
          <svg viewBox="0 0 24 24"><path d="M16 1L4 1c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
          CSS
        </button>
        <button class="showcase-btn toggle-code" title="Show Code">
          <svg viewBox="0 0 24 24"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>
        </button>
      </div>
    </div>
    
    <div class="showcase-preview">
      <div class="preview-content">
        ${html}
      </div>
    </div>
    
    <div class="showcase-details">
      <p class="showcase-desc">${desc}</p>
    </div>
    
    <div class="showcase-code-panel" style="display: none;">
      <div class="code-tabs">
        <button class="code-tab active" data-tab="html">HTML</button>
        <button class="code-tab" data-tab="css">CSS</button>
      </div>
      <div class="code-content">
        <pre class="code-block html-code active"><code>${escapeHtml(html)}</code></pre>
        <pre class="code-block css-code"><code>${css}</code></pre>
      </div>
    </div>
  `;
  
  // Event Listeners
  const copyHtmlBtn = card.querySelector('.copy-html');
  const copyCssBtn = card.querySelector('.copy-css');
  const toggleCodeBtn = card.querySelector('.toggle-code');
  const codePanel = card.querySelector('.showcase-code-panel');
  const tabs = card.querySelectorAll('.code-tab');
  const codeBlocks = card.querySelectorAll('.code-block');
  
  copyHtmlBtn.addEventListener('click', () => {
    copyToClipboard(html, 'HTML copied to clipboard!');
  });
  
  copyCssBtn.addEventListener('click', () => {
    copyToClipboard(css, 'CSS copied to clipboard!');
  });
  
  toggleCodeBtn.addEventListener('click', () => {
    const isVisible = codePanel.style.display !== 'none';
    codePanel.style.display = isVisible ? 'none' : 'block';
    toggleCodeBtn.classList.toggle('active', !isVisible);
  });
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      codeBlocks.forEach(block => {
        block.classList.toggle('active', block.classList.contains(`${target}-code`));
      });
    });
  });
  
  return card;
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
