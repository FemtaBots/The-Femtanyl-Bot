(() => {
  const config = window.FEMTA_CONFIG || {};
  const toast = document.querySelector('.toast');
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.main-nav');
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3900);
  };

  // DISCORD INVITE PLACEHOLDER
  // Add your Discord OAuth2 authorization redirect inside this function.
  // The buttons intentionally do nothing until you add that logic.
  const handleInviteClick = () => {
    // TODO: Add your Discord OAuth2 authorization redirect here.
  };

  document.querySelectorAll('[data-invite-button]').forEach((button) => {
    button.addEventListener('click', handleInviteClick);
  });

  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  // A real status service can later populate the monitor. No fake live data is shown.
  if (config.statusApi) {
    fetch(config.statusApi, { headers: { Accept: 'application/json' } })
      .then((response) => {
        if (!response.ok) throw new Error('Status endpoint unavailable');
        return response.json();
      })
      .then((data) => {
        const status = document.querySelector('.status-pill');
        const title = document.querySelector('.signal-copy h3');
        const copy = document.querySelector('.signal-copy p');
        const feed = document.querySelector('.signal-meta');
        if (status && data.status) status.textContent = String(data.status).toUpperCase();
        if (title && data.title) title.textContent = String(data.title).slice(0, 90);
        if (copy && data.message) copy.textContent = String(data.message).slice(0, 240);
        if (feed && data.meta) {
          feed.replaceChildren(...Object.entries(data.meta).slice(0, 3).map(([key, value]) => {
            const item = document.createElement('span');
            item.textContent = `${String(key).toUpperCase()}: ${String(value)}`;
            return item;
          }));
        }
      })
      .catch(() => showToast('The status feed is offline. The website itself is still up.'));
  }
})();
