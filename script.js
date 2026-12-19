(() => {
  'use strict';
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
      mainNav.classList.toggle('is-open', !expanded);
    });
    mainNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      mainNav.classList.remove('is-open');
    }));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
        menuToggle.focus();
      }
    });
  }
  const filters = [...document.querySelectorAll('.filter-button')];
  const search = document.getElementById('pubSearch');
  const pubs = [...document.querySelectorAll('.pub-item')];
  const count = document.getElementById('pubCount');
  const empty = document.getElementById('emptyState');
  let selectedYear = 'all';
  const updatePubs = () => {
    const query = (search?.value || '').trim().toLocaleLowerCase();
    let visible = 0;
    pubs.forEach((entry) => {
      const yearMatches = selectedYear === 'all' || entry.dataset.year === selectedYear;
      const searchMatches = !query || (entry.textContent + ' ' + entry.dataset.search).toLocaleLowerCase().includes(query);
      entry.hidden = !(yearMatches && searchMatches);
      if (!entry.hidden) visible++;
    });
    if (count) count.textContent = `${visible} selected publication${visible === 1 ? '' : 's'} shown`;
    if (empty) empty.hidden = visible !== 0;
  };
  filters.forEach((button) => button.addEventListener('click', () => {
    selectedYear = button.dataset.filter;
    filters.forEach((other) => {
      const isActive = other === button;
      other.classList.toggle('is-active', isActive);
      other.setAttribute('aria-pressed', String(isActive));
    });
    updatePubs();
  }));
  search?.addEventListener('input', updatePubs);
  updatePubs();
  document.getElementById('currentYear').textContent = String(new Date().getFullYear());
})();
