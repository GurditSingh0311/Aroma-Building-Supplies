(() => {
  const header = document.querySelector('header');
  const nav = header?.querySelector('nav');
  if (!header || !nav || header.querySelector('.mobile-menu-toggle')) return;

  const utilityBar = document.querySelector('.topbar') || header.firstElementChild;
  const hours = [...(utilityBar?.querySelectorAll('span') || [])]
    .find((item) => !item.children.length && /^Mon[–-]Sat:/i.test(item.textContent.trim()));
  if (hours) {
    hours.parentElement.classList.add('mobile-utility-contact');
    hours.classList.add('mobile-utility-hours');
    const divider = hours.previousElementSibling;
    if (divider?.textContent.trim() === '|') divider.classList.add('mobile-utility-hours');
    hours.parentElement.parentElement.classList.add('mobile-utility-row');
  }

  const style = document.createElement('style');
  style.textContent = `
    .mobile-menu-panel.open{max-height:calc(100dvh - var(--mobile-header-height, 110px));overscroll-behavior:contain}
    .mobile-menu-toggle:focus-visible,.mobile-menu-link:focus-visible{outline:2px solid #007abf;outline-offset:-2px}
    .mobile-menu-toggle{display:none;width:44px;height:44px;flex:0 0 44px;align-items:center;justify-content:center;border:1px solid #d0d5dd;border-radius:5px;background:#fff;color:#101828;cursor:pointer}
    .mobile-menu-toggle .material-symbols-outlined{font-size:25px}
    .mobile-menu-panel{display:none;position:absolute;left:0;right:0;top:100%;z-index:100;background:#fff;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;box-shadow:0 12px 24px rgba(16,24,40,.14);padding:10px max(16px,calc((100vw - 1180px)/2)) 16px;max-height:calc(100vh - 110px);overflow:auto}
    .mobile-menu-panel.open{display:grid}
    .mobile-menu-link{display:flex;align-items:center;min-height:46px;padding:0 10px;border-bottom:1px solid #eef2f6;color:#344054;font:600 14px/1.3 "Space Grotesk",sans-serif;text-decoration:none}
    .mobile-menu-link:hover,.mobile-menu-link[aria-current="page"]{color:#007abf;background:#f7f9fc}
    .mobile-menu-link.quote-link{justify-content:center;margin-top:12px;border:0;border-radius:4px;background:#007abf;color:#fff;text-transform:uppercase}
    @media(max-width:1023px){
      header{position:sticky;top:0}
      header nav:first-of-type{display:none!important}
      header>div:last-of-type>div,.header-inner{position:relative}
      .mobile-menu-toggle{display:flex}
    }
    @media(max-width:520px){
      [data-mobile-header-action="true"]{display:none!important}
      .header-actions{gap:8px}
      .mobile-menu-panel{max-height:calc(100vh - 96px)}
    }
    @media(max-width:767px){
      body:has(.hero-slideshow) main section:is(:first-of-type,:nth-of-type(4),:nth-of-type(6)) .grid.grid-cols-1 > div + div{border-left:0!important}
      .mobile-utility-hours{display:none!important}
      .mobile-utility-contact{display:flex!important;white-space:nowrap}
      .mobile-utility-row{gap:6px;font-size:11px;letter-spacing:0}
      #mobile-category{grid-area:select;width:100%;min-width:0;font-size:16px}
      label[for="mobile-category"]{grid-area:label}
      #product-count{grid-area:count;justify-self:end}
      div:has(> #mobile-category){display:grid;grid-template:"label count" auto "select select" auto / minmax(0,1fr) auto;gap:8px 12px}
      #quote-launcher{bottom:calc(12px + env(safe-area-inset-bottom, 0px));min-height:44px}
      body:has(#quote-launcher) footer{padding-bottom:calc(72px + env(safe-area-inset-bottom, 0px))}
      #quote-drawer{max-height:100dvh;overscroll-behavior:contain}
      #quote-drawer > :last-child{padding-bottom:max(1rem,env(safe-area-inset-bottom))}
      .quote-modal{max-height:calc(100dvh - 20px);overscroll-behavior:contain}
      main :is(input,textarea,select), #quote-drawer :is(input,textarea,select), .quote-modal :is(input,textarea,select){font-size:16px}
      .contact-item a,.footer-links a{overflow-wrap:anywhere}
      .quote-stepper{height:46px;grid-template-columns:44px minmax(0,1fr) 44px}
      .quote-line input,.remove-item,.modal-close{min-height:44px}
      .modal-close{min-width:44px}
      main .quantity-stepper{grid-template-columns:44px minmax(0,1fr) 44px}
      main .quantity-stepper button{min-height:44px}
      .product-card div:has(> .add-to-quote){grid-template-columns:minmax(0,1fr)}
    }
    @media(max-width:640px){
      .hero-actions,.hero-copy .flex-wrap:has(> a + a),main .flex-wrap:has(> a[class*="rounded"] + a[class*="rounded"]){display:grid;grid-template-columns:minmax(0,1fr);width:100%;max-width:28rem}
      .hero-actions > .button,.hero-copy .flex-wrap:has(> a + a) > a,main .flex-wrap:has(> a[class*="rounded"] + a[class*="rounded"]) > a{display:flex;align-items:center;justify-content:center;width:100%;min-height:46px;text-align:center}
      .hero-slideshow .hero-copy h1{font-size:clamp(1.9rem,8vw,2.5rem)}
      main section.hero-slideshow{min-height:clamp(380px,72svh,520px);padding-block:3rem!important}
      .page-hero-grid,.story-grid,.contact-layout{gap:24px}
      .hero-image,.story-image{min-height:0;height:auto;aspect-ratio:4 / 3}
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
  panel.id = 'mobile-navigation';
  toggle.setAttribute('aria-controls', panel.id);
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
      panel.style.setProperty('--mobile-header-height', `${header.offsetHeight}px`);
      panel.classList.add('open');
      panel.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
      toggle.querySelector('.material-symbols-outlined').textContent = 'close';
    } else closeMenu();
  });
  panel.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('click', (event) => { if (!header.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !panel.classList.contains('open')) return;
    closeMenu();
    toggle.focus();
  });
  window.addEventListener('resize', () => { if (window.innerWidth >= 1024) closeMenu(); });
})();
