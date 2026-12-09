(() => {
  if (window.location.origin !== 'https://adriivette92.github.io') return;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.dataset.goatcounter = 'https://adriivette92.goatcounter.com/count';
  document.head.append(script);
})();
