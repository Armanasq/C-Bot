(function () {
  'use strict';
  const script = document.currentScript;
  const source = script && script.src ? new URL('.', script.src) : null;
  const modes = new Set(['inline', 'widget', 'full']);
  const contexts = new Set(['SKU-104', 'SKU-208', 'none']);
  const colors = { berry: '#762d43', ink: '#263342', green: '#20594b' };
  function mount(options) {
    const base = options.base ? new URL(options.base, document.baseURI) : source;
    if (!base || !['http:', 'https:'].includes(base.protocol)) throw new TypeError('A web deployment URL is required.');
    const mode = modes.has(options.mode) ? options.mode : 'inline';
    const service = ['delivery', 'pickup'].includes(options.service) ? options.service : null;
    const catalog = ['catalog', 'directory'].includes(options.catalog) ? options.catalog : null;
    const pageSize = [2, 3, 5, 8].includes(Number(options.pageSize)) ? Number(options.pageSize) : 3;
    let context = contexts.has(options.product) ? options.product : 'none';
    const color = Object.hasOwn(colors, options.color) ? options.color : 'berry';
    const root = new URL('./', base);
    function address() {
      const url = new URL(root);
      url.hash = (catalog ? ['catalog-embed', mode, catalog, String(pageSize)] : service ? ['service-embed', mode, service] : ['embed', mode, context, color]).join('/');
      return url.href;
    }
    if (mode === 'full') return { url: address() };
    const frame = document.createElement('iframe');
    frame.title = catalog ? 'C-Bot public sample search' : service ? 'Oriel Supply sample service' : 'Oriel Supply sample assistant';
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer';
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    frame.style.cssText = 'display:block;border:1px solid #aaa2a5;background:white;box-sizing:border-box;width:100%;height:480px;max-width:100%;';
    const wrapper = document.createElement('div');
    wrapper.setAttribute('data-cbot-installation', mode);
    let launcher = null;
    let panel = null;
    let media = null;
    let removeResize = () => {};
    let close = () => {};
    if (mode === 'inline') {
      const target = typeof options.target === 'string' ? document.getElementById(options.target) : options.target;
      if (!(target instanceof Element)) throw new TypeError('Inline C-Bot requires a target element.');
      frame.src = address();
      wrapper.append(frame);
      target.append(wrapper);
    } else {
      wrapper.style.cssText = 'position:fixed;bottom:16px;right:16px;z-index:2147483000;font:15px/1.4 system-ui,sans-serif;max-width:calc(100vw - 32px);';
      launcher = document.createElement('button');
      launcher.type = 'button';
      launcher.textContent = catalog ? 'Search' : service ? 'Start a request' : 'Ask a question';
      launcher.setAttribute('aria-expanded', 'false');
      launcher.style.cssText = 'border:1px solid '+colors[color]+';background:'+colors[color]+';color:white;padding:12px 18px;min-height:44px;border-radius:5px;font:600 15px/1.4 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 16px #0002;';
      panel = document.createElement('div');
      panel.hidden = true;
      panel.style.cssText = 'position:absolute;bottom:58px;right:0;width:min(380px,calc(100vw - 32px));background:#fff;box-shadow:0 8px 30px #0002;';
      frame.style.height = 'min(520px,calc(100dvh - 100px))';
      panel.append(frame);
      wrapper.append(panel, launcher);
      document.body.append(wrapper);
      close = () => { panel.hidden = true; launcher.setAttribute('aria-expanded', 'false'); launcher.focus(); };
      launcher.addEventListener('click', () => {
        if (!panel.hidden) { close(); return; }
        if (!frame.src) frame.src = address();
        panel.hidden = false;
        launcher.setAttribute('aria-expanded', 'true');
        frame.focus();
      });
      media = window.matchMedia('(max-width: 420px)');
      const resize = () => { wrapper.style.right = media.matches ? '10px' : '16px'; wrapper.style.bottom = media.matches ? '10px' : '16px'; };
      media.addEventListener('change', resize); resize();
      removeResize = () => media.removeEventListener('change', resize);
    }
    const onMessage = event => {
      if (event.origin !== root.origin || event.source !== frame.contentWindow || !event.data || event.data.type !== 'cbot:close' || mode !== 'widget') return;
      close();
    };
    const onKey = event => { if (event.key === 'Escape' && panel && !panel.hidden) close(); };
    window.addEventListener('message', onMessage);
    wrapper.addEventListener('keydown', onKey);
    return {
      element: wrapper,
      setContext(product) { context = contexts.has(product) ? product : 'none'; if (frame.hasAttribute('src')) frame.src = address(); },
      destroy() { window.removeEventListener('message', onMessage); removeResize(); wrapper.remove(); }
    };
  }
  if (!window.CBot) window.CBot = Object.freeze({ mount });
  if (script && script.dataset.cbot) {
    const init = () => mount({ mode: script.dataset.cbot, target: script.dataset.target, product: script.dataset.product, color: script.dataset.color, service: script.dataset.service, catalog: script.dataset.catalog, pageSize: script.dataset.pageSize });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
  }
})();
