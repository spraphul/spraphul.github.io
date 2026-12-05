(() => {
  'use strict';

  const toggle = document.querySelector('.nav-toggle');
  const navigation = document.getElementById('site-navigation');
  if (toggle && navigation) {
    const setOpen = open => {
      navigation.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    navigation.removeAttribute('hidden');
    document.documentElement.classList.add('js');
    setOpen(false);
    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    navigation.addEventListener('click', event => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', event => {
      if (!navigation.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  const filters = document.querySelector('.filters');
  if (filters) {
    const buttons = [...filters.querySelectorAll('button[data-filter]')];
    const papers = [...document.querySelectorAll('.paper')];
    const status = document.querySelector('.filter-status');
    filters.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      papers.forEach(paper => {
        paper.hidden = filter !== 'all' && !(paper.dataset.topics || '').split(/\s+/).includes(filter);
      });
      document.querySelectorAll('.year-group').forEach(group => {
        group.hidden = [...group.querySelectorAll('.paper')].every(paper => paper.hidden);
      });
      const count = papers.filter(paper => !paper.hidden).length;
      if (status) status.textContent = `${count} publication${count === 1 ? '' : 's'} shown.`;
    }));
  }

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = new Date().getFullYear();

  const dialog = document.getElementById('figure-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const figure = dialog.querySelector('.enlarged-figure');
  const title = dialog.querySelector('#figure-title');
  const paperLink = dialog.querySelector('.figure-paper-link');
  const closeButton = dialog.querySelector('.figure-close');
  if (!figure || !title || !paperLink || !closeButton) return;

  let lastTrigger;
  document.querySelectorAll('.figure-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      figure.src = trigger.dataset.figure;
      figure.alt = trigger.dataset.alt || '';
      title.textContent = trigger.dataset.title || '';
      paperLink.href = trigger.dataset.paper;
      lastTrigger = trigger;
      dialog.showModal();
    });
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus();
  });
})();
