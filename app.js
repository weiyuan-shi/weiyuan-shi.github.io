(() => {
  const views = [...document.querySelectorAll('[data-view]')];
  const navTabs = [...document.querySelectorAll('[data-tab]')];
  const tabTriggers = [...document.querySelectorAll('[data-tab-target]')];

  function activateView(targetName, pushHash = true) {
    const valid = views.some(v => v.dataset.view === targetName) ? targetName : 'overview';

    views.forEach(view => {
      const active = view.dataset.view === valid;
      view.hidden = !active;
      view.classList.toggle('is-active', active);
      if (active && pushHash) {
        view.classList.remove('is-switching');
        void view.offsetWidth;
        view.classList.add('is-switching');
      }
    });

    navTabs.forEach(tab => {
      const active = tab.dataset.tab === valid;
      tab.classList.toggle('is-active', active);
      if (active) {
        tab.setAttribute('aria-current', 'page');
      } else {
        tab.removeAttribute('aria-current');
      }
    });

    if (pushHash) {
      const nextHash = valid === 'overview' ? '#overview' : `#${valid}`;
      if (window.location.hash !== nextHash) {
        try {
          history.pushState(null, '', nextHash);
        } catch (_) {
          window.location.hash = nextHash;
        }
      }
      window.scrollTo(0, 0);
    }
  }

  function resolveInitialView() {
    const raw = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    if (raw === 'research' || raw === 'visual-presentation' || raw === 'ewcs' || raw === 'trust-ai' || raw === 'unitree' || raw === 'choice-design' || raw === 'bundling') {
      return 'research';
    }
    return 'overview';
  }

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => activateView(tab.dataset.tab, true));
  });

  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', event => {
      event.preventDefault();
      activateView(trigger.dataset.tabTarget, true);
    });
  });

  window.addEventListener('hashchange', () => {
    activateView(resolveInitialView(), false);
  });

  activateView(resolveInitialView(), false);

  // Research category filter
  const filterChips = [...document.querySelectorAll('[data-filter]')];
  const groups = [...document.querySelectorAll('[data-group]')];
  const status = document.getElementById('filter-status');

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      filterChips.forEach(other => {
        const selected = other === chip;
        other.classList.toggle('is-active', selected);
        other.setAttribute('aria-pressed', String(selected));
      });
      groups.forEach(group => {
        group.hidden = filter !== 'all' && group.dataset.group !== filter;
      });
      if (status) {
        status.textContent =
          filter === 'all'
            ? 'Showing all 6 projects.'
            : filter === 'empirical'
            ? 'Showing 3 empirical research projects.'
            : 'Showing 3 research design and case analysis projects.';
      }
    });
  });
})();
