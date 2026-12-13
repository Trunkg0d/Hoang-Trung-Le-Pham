(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('#ssure-theme-toggle');
  const dialog = document.querySelector('#ssure-citation-dialog');
  const openButton = document.querySelector('#ssure-open-citation');
  const closeButton = document.querySelector('#ssure-close-citation');
  const copyButton = document.querySelector('#ssure-copy-citation');
  const citation = document.querySelector('#ssure-bibtex code');

  themeButton?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    localStorage.setItem('ssure-theme', nextTheme);
  });

  openButton?.addEventListener('click', () => dialog?.showModal());
  closeButton?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  copyButton?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copyButton.textContent = 'Copied';
      window.setTimeout(() => { copyButton.textContent = 'Copy BibTeX'; }, 1500);
    } catch (_) {
      copyButton.textContent = 'Select the BibTeX above';
    }
  });

  const tocLinks = [...document.querySelectorAll('.ssure-toc a')];
  const sections = tocLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      tocLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${visible.target.id}`);
      });
    }, { rootMargin: '-20% 0px -70% 0px', threshold: [0, 0.2, 0.8] });
    sections.forEach((section) => observer.observe(section));
  }
})();
