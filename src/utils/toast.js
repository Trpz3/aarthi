export function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `aarthi-toast aarthi-toast-${type} fade-in`;
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">${type === 'success' ? '✦' : '⚠'}</span>
      <span class="toast-message">${message}</span>
    </div>
  `;
  
  // Create container if not exists
  let container = document.getElementById('aarthi-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'aarthi-toast-container';
    container.className = 'aarthi-toast-container';
    document.body.appendChild(container);
  }
  
  container.appendChild(toast);
  
  // Auto remove
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 3000);
}

// Global copy helper
export async function copyToClipboard(text, successMessage = 'Copied to clipboard!') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage);
    return true;
  } catch (err) {
    console.error('Failed to copy: ', err);
    showToast('Failed to copy.', 'error');
    return false;
  }
}
