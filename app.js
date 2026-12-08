(() => {
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const groups = [...document.querySelectorAll('[data-group]')];
  const status = document.getElementById('filter-status');
  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    buttons.forEach(other => {
      const selected = other === button;
      other.classList.toggle('active', selected);
      other.setAttribute('aria-pressed', String(selected));
    });
    groups.forEach(group => { group.hidden = filter !== 'all' && group.dataset.group !== filter; });
    if (status) status.textContent = filter === 'all' ? 'Showing all 6 projects.' : filter === 'empirical' ? 'Showing 3 empirical research projects.' : 'Showing 3 research design and conceptual projects.';
  }));
})();
