import { copyToClipboard } from '../utils/copy.js';

export function createCopyButton(textToCopy) {
  const btn = document.createElement('button');
  btn.className = 'btn btn-sm btn-outline copy-btn';
  btn.innerHTML = 'Copy';
  btn.style.position = 'absolute';
  btn.style.top = '0.5rem';
  btn.style.right = '0.5rem';

  btn.addEventListener('click', async () => {
    const success = await copyToClipboard(textToCopy);
    if (success) {
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Copied!';
      btn.style.backgroundColor = 'var(--color-success)';
      btn.style.color = 'white';
      btn.style.borderColor = 'var(--color-success)';
      
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.backgroundColor = '';
        btn.style.color = '';
        btn.style.borderColor = '';
      }, 2000);
    }
  });

  return btn;
}
