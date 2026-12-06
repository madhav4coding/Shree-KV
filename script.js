/* ==========================================================================
   Shri Krishna Vastralay — Interactive Storefront Script
   Zero-dependency vanilla JavaScript
   ========================================================================== */

/**
 * EDITABLE STORE CONFIGURATION
 * Update your store opening hours here.
 */
const STORE_CONFIG = {
  hoursText: 'Open Daily: 10:00 AM – 9:00 PM',
};

(function initStorefront() {
  // 1. Sync editable store hours across the page
  document.querySelectorAll('[data-store-hours]').forEach((el) => {
    el.textContent = STORE_CONFIG.hoursText;
  });

  // 2. Mobile Navigation Drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-menu');

  if (menuToggle && mobileDrawer) {
    const setMenuOpen = (isOpen) => {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.classList.toggle('is-open', isOpen);
    };

    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // 3. Collection Filter Tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const collectionCards = document.querySelectorAll('.collection-card');
  const activeCountEl = document.getElementById('collection-count');

  const applyFilter = (category) => {
    let visibleCount = 0;

    collectionCards.forEach((card) => {
      const cardCategory = card.getAttribute('data-category');
      const matches = category === 'all' || cardCategory === category;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    filterTabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-filter') === category;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    if (activeCountEl) {
      activeCountEl.textContent = `Showing ${visibleCount} store ${visibleCount === 1 ? 'item' : 'items'}`;
    }
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filterValue = tab.getAttribute('data-filter') || 'all';
      applyFilter(filterValue);
    });
  });
})();
