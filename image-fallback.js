(() => {
  const placeholder = 'images/product-placeholder.svg';

  const applyFallback = (image) => {
    if (image.dataset.fallbackReady === 'true') return;
    image.dataset.fallbackReady = 'true';
    image.addEventListener('error', () => {
      if (image.dataset.fallbackApplied === 'true') return;
      image.dataset.fallbackApplied = 'true';
      image.src = placeholder;
      image.alt = image.alt || 'Aroma Building Supplies product image coming soon';
      image.style.objectFit = 'contain';
    });
  };

  document.querySelectorAll('img').forEach(applyFallback);

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches('img')) applyFallback(node);
        node.querySelectorAll?.('img').forEach(applyFallback);
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();
