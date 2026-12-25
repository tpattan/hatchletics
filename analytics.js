(() => {
  const id = 'G-SWWSXSM6ZR';
  if (!/^G-[A-Z0-9]+$/.test(id) || location.hostname !== 'hatchletics.com') return;
  const key = 'hatchletics-analytics-v1';
  const get = () => { try { return localStorage.getItem(key); } catch { return null; } };
  let enabled = false;
  let loaded = false;
  function enable() {
    if (enabled) return;
    enabled = true;
    if (loaded) { location.reload(); return; }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function tag() { window.dataLayer.push(arguments); }
    tag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied'});
    tag('js', new Date());
    let referrer = '';
    try { referrer = new URL(document.referrer).origin; } catch {}
    const page = new URL(location.pathname,location.origin);
    for (const [k,v] of new URLSearchParams(location.search)) {
      if (/^utm_(source|medium|campaign|content)$/.test(k) && /^[a-z0-9_-]{1,64}$/i.test(v)) page.searchParams.set(k,v);
    }
    tag('config', id, {allow_google_signals:false, allow_ad_personalization_signals:false,
      page_location:page.href, page_referrer:referrer});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      if (enabled && link && link.hostname === 'apps.apple.com' && link.pathname.includes('id6830719939')) {
        tag('event','app_store_click',{placement:link.closest('header')?'header':link.closest('footer')?'footer':'body'});
      }
    },true);
  }
  function disable() {
    window['ga-disable-' + id] = true;
    enabled = false;
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.trim().split('=')[0];
      if (/^_ga(?:_|$)/.test(name)) for (const domain of ['','; Domain=hatchletics.com']) {
        document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
  }
  const settings = document.createElement('button');
  settings.textContent = 'Cookie settings';
  settings.style.cssText = 'display:block;margin:16px auto;padding:10px 16px;background:#fff5dc;color:#392444;border:2px solid #392444;border-radius:10px;font:600 15px system-ui;cursor:pointer';
  document.body.append(settings);
  const box = document.createElement('section');
  box.setAttribute('aria-label','Website analytics');
  box.style.cssText = 'position:fixed;bottom:max(12px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:9999;width:min(420px,94vw);max-height:70vh;overflow:auto;padding:16px;box-sizing:border-box;background:#fff5dc;color:#392444;border:2px solid #392444;border-radius:16px;font:15px/1.45 system-ui;text-align:left;box-shadow:0 8px 28px #0004';
  box.innerHTML = '<strong>Help improve Hatchletics?</strong><p style="margin:6px 0;color:inherit">Allow Google Analytics cookies to measure website visits and App Store clicks? This choice only affects the website. <a style="color:inherit;text-decoration:underline" href="/privacy.html#website">Privacy details</a></p>';
  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
  for (const choice of ['Decline','Allow']) {
    const button = settings.cloneNode(false);
    button.style.cssText += ';flex:1;margin:4px 0;background:#392444;color:white;min-height:44px';
    button.textContent = choice;
    button.onclick = () => {
      try { localStorage.setItem(key,choice); } catch {}
      box.remove();
      if (choice === 'Allow') {window['ga-disable-' + id] = false; if (!enabled) enable();}
      else disable();
    };
    actions.append(button);
  }
  box.append(actions);
  settings.onclick = () => {document.body.append(box); actions.firstChild.focus();};
  addEventListener('storage',e => {if(e.key===key && e.newValue!=='Allow') disable();});
  if (get()==='Allow') enable();
  else if (get()!=='Decline' && location.pathname!=='/privacy.html') document.body.append(box);
})();
