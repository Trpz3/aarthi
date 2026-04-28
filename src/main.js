import './style.css';
import { renderHome } from './pages/home.js';
import { renderButtons } from './pages/buttons.js';
import { renderInputs } from './pages/inputs.js';
import { renderPlayground } from './pages/playground.js';
import { renderColors } from './pages/colors.js';
import { renderBorders } from './pages/borders.js';
import { renderTables } from './pages/tables.js';
import { renderCards } from './pages/cards.js';
import { renderNavigation } from './pages/navigation.js';
import { renderTypography } from './pages/typography.js';
import { renderLoaders } from './pages/loaders.js';
import { renderModals } from './pages/modals.js';
import { renderUpakarana } from './pages/upakarana.js';
import { renderGovShowcase } from './pages/gov_showcase.js';
import { renderLibrary } from './pages/library.js';
import { renderDarshanam } from './pages/darshanam.js';
import { renderConcepts } from './pages/concepts.js';
import { getLanguage, setLanguage } from './utils/i18n.js';

const appConfig = {
  theme: 'light' // Strictly Light Theme based on Indic Colors
};

function initTheme() {
  document.documentElement.setAttribute('data-theme', appConfig.theme);
  // Removed dark theme toggling as per requirements
}

// Router map
const routes = {
  home: renderHome,
  colors: renderColors,
  borders: renderBorders,
  buttons: renderButtons,
  inputs: renderInputs,
  tables: renderTables,
  cards: renderCards,
  navigation: renderNavigation,
  typography: renderTypography,
  loaders: renderLoaders,
  modals: renderModals,
  upakarana: renderUpakarana,
  'gov-showcase': renderGovShowcase,
  library: renderLibrary,
  darshanam: renderDarshanam,
  playground: renderPlayground,
  concepts: renderConcepts
};

function showGlobalLoader() {
  const loader = document.getElementById('global-loader');
  if (loader) loader.classList.add('active');
}

function hideGlobalLoader() {
  const loader = document.getElementById('global-loader');
  if (loader) {
    // Add a slight delay for aesthetic flow
    setTimeout(() => {
      loader.classList.remove('active');
    }, 300);
  }
}

// Modal System
export function openModal(content, archetypeClass = 'modal-wedding') {
  const overlay = document.getElementById('aarthi-modal-overlay');
  const container = document.getElementById('aarthi-modal-container');
  
  if (overlay && container) {
    container.className = `aarthi-modal-container ${archetypeClass}`;
    container.innerHTML = `
      <div class="modal-close-trigger" onclick="closeModal()">&times;</div>
      ${content}
    `;
    overlay.classList.add('active');
    // Lock scroll
    document.body.style.overflow = 'hidden';
  }
}

export function closeModal() {
  const overlay = document.getElementById('aarthi-modal-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    // Unlock scroll
    document.body.style.overflow = '';
  }
}

// Expose to window for inline onclick handlers if needed
window.closeModal = closeModal;

let navigationTimeout;

function navigateTo(pageId) {
  showGlobalLoader();
  
  // Clear any existing navigation timeout to prevent stacking and race conditions
  if (navigationTimeout) {
    clearTimeout(navigationTimeout);
  }
  
  // Use a small delay to allow the loader animation to start before rendering
  navigationTimeout = setTimeout(() => {
    const contentEl = document.getElementById('content');
    if (!contentEl) return;

    // Render page
    contentEl.innerHTML = '';
    const renderFn = routes[pageId] || routes.home;
    
    try {
      const pageContent = renderFn();
      
      if (pageContent) {
        pageContent.classList.add('fade-in');
        contentEl.appendChild(pageContent);
        // Scroll to top on navigation
        window.scrollTo(0, 0);
      }
    } catch (err) {
      console.error('Render Error:', err);
      // Fallback
      contentEl.innerHTML = '<div style="padding: 50px; text-align: center;"><h1>Error Loading Heritage Archive</h1><p>Returning to sanctuary...</p></div>';
      setTimeout(() => navigateTo('home'), 2000);
    }

    updateBreadcrumbs(pageId);
    hideGlobalLoader();

    // Update nav active state
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.dataset.page === pageId) {
        link.classList.add('active');
      }
    });

    // Update hash safely
    if (pageId !== 'home') {
      history.pushState(null, '', `#${pageId}`);
    } else {
      history.pushState(null, '', window.location.pathname);
    }
    
    navigationTimeout = null;
  }, 300); // 300ms delay to ensure the Lotus Bloom is seen
}


function updateBreadcrumbs(pageId) {
  const container = document.getElementById('breadcrumb-container');
  if (!container) return;

  if (pageId === 'home') {
    container.innerHTML = '';
    return;
  }

  const breadcrumb = document.createElement('ul');
  breadcrumb.className = 'breadcrumb-heritage';
  
  const formattedPageName = pageId.charAt(0).toUpperCase() + pageId.slice(1);
  
  breadcrumb.innerHTML = `
    <li><a href="#" onclick="window.location.hash=''; return false;">Home</a></li>
    <li class="active">${formattedPageName}</li>
  `;
  
  container.innerHTML = '';
  container.appendChild(breadcrumb);
}

function initRouter() {
  // Handle click on nav items
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      // If it's an external link or has target="_blank", let the browser handle it
      if (e.currentTarget.getAttribute('target') === '_blank' || !e.currentTarget.dataset.page) {
        return;
      }

      e.preventDefault();
      const pageId = e.currentTarget.dataset.page;
      navigateTo(pageId);
    });
  });

  // Handle initial route based on hash
  const initialHash = window.location.hash.substring(1);
  if (initialHash && routes[initialHash]) {
    navigateTo(initialHash);
  } else {
    navigateTo('home');
  }
}

function initI18n() {
  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.value = getLanguage();
    langSelect.addEventListener('change', (e) => {
      setLanguage(e.target.value);
    });
  }

  // Re-render current page on language change
  window.addEventListener('languageChanged', () => {
    const activeLink = document.querySelector('.nav-link.active');
    if (activeLink) {
      navigateTo(activeLink.dataset.page);
    }
  });
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initI18n();
  initRouter();
});
