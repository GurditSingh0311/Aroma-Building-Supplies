(() => {
  const header = document.querySelector('header');
  const nav = header?.querySelector('nav');
  if (!header || !nav || header.querySelector('.mobile-menu-toggle')) return;

  const style = document.createElement('style');
  style.textContent = `
    .mobile-menu-toggle{display:none;width:44px;height:44px;flex:0 0 44px;align-items:center;justify-content:center;border:1px solid #d0d5dd;border-radius:5px;background:#fff;color:#101828;cursor:pointer}
    .mobile-menu-toggle .material-symbols-outlined{font-size:25px}
    .mobile-menu-panel{display:none;position:absolute;left:0;right:0;top:100%;z-index:100;background:#fff;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;box-shadow:0 12px 24px rgba(16,24,40,.14);padding:10px max(16px,calc((100vw - 1180px)/2)) 16px;max-height:calc(100vh - 110px);overflow:auto}
    .mobile-menu-panel.open{display:grid}
    .mobile-menu-link{display:flex;align-items:center;min-height:46px;padding:0 10px;border-bottom:1px solid #eef2f6;color:#344054;font:600 14px/1.3 "Space Grotesk",sans-serif;text-decoration:none}
    .mobile-menu-link:hover,.mobile-menu-link[aria-current="page"]{color:#007abf;background:#f7f9fc}
    .mobile-menu-link.quote-link{justify-content:center;margin-top:12px;border:0;border-radius:4px;background:#007abf;color:#fff;text-transform:uppercase}
    @media(max-width:1023px){
      header{position:sticky;top:0}
      header>div:last-of-type>div,.header-inner{position:relative}
      .mobile-menu-toggle{display:flex}
    }
    @media(max-width:520px){
      [data-mobile-header-action="true"]{display:none!important}
      .header-actions{gap:8px}
      .mobile-menu-panel{max-height:calc(100vh - 96px)}
    }
  `;
  document.head.append(style);

  const headerRow = nav.parentElement;
  const toggle = document.createElement('button');
  toggle.className = 'mobile-menu-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Open navigation menu');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.innerHTML = '<span class="material-symbols-outlined">menu</span>';

  const panel = document.createElement('div');
  panel.className = 'mobile-menu-panel';
  panel.setAttribute('aria-hidden', 'true');

  const seen = new Set();
  [...nav.querySelectorAll('a')].forEach((link) => {
    const label = link.textContent.trim();
    if (!label || label.toLowerCase() === 'roofing') return;
    const key = `${label}|${link.getAttribute('href')}|${link.dataset.path || ''}`;
    if (seen.has(key)) return;
    seen.add(key);
    const clone = link.cloneNode(true);
    clone.className = 'mobile-menu-link';
    clone.removeAttribute('style');
    panel.append(clone);
  });

  const actionLinks = [...header.querySelectorAll('a')].filter((link) => /quote/i.test(link.textContent));
  const headerAction = actionLinks.at(-1);
  if (headerAction) {
    headerAction.dataset.mobileHeaderAction = 'true';
    const quoteLink = headerAction.cloneNode(true);
    quoteLink.className = 'mobile-menu-link quote-link';
    quoteLink.removeAttribute('id');
    panel.append(quoteLink);
  }

  headerRow.append(toggle);
  header.append(panel);

  const closeMenu = () => {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    toggle.querySelector('.material-symbols-outlined').textContent = 'menu';
  };

  toggle.addEventListener('click', () => {
    const opening = !panel.classList.contains('open');
    if (opening) {
      panel.classList.add('open');
      panel.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
      toggle.querySelector('.material-symbols-outlined').textContent = 'close';
    } else closeMenu();
  });
  panel.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('click', (event) => { if (!header.contains(event.target)) closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth >= 1024) closeMenu(); });
})();
