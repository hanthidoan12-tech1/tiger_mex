(() => {
  const config = window.TIGER_CONFIG || {};
  const stickyStorageKey = 'tiger100xbetStickyClosed';
  let unlocked = false;
  const isLocalPreview = window.location.protocol === 'file:';

  const resolveInternalHref = (href) => {
    if (!href || !href.startsWith('/')) return href;
    if (!isLocalPreview) return href;
    if (href === '/') return './index.html';
    return `.${href}.html`;
  };

  const unlock = () => {
    if (unlocked) return;
    unlocked = true;

    document.querySelectorAll('[data-cta]').forEach((node) => {
      if (node.tagName === 'A') {
        node.setAttribute('href', config.outboundUrl || '#');
        node.setAttribute('rel', 'nofollow sponsored noopener');
      }
      node.setAttribute('data-locked', 'false');
      node.removeAttribute('aria-disabled');
    });

    const status = document.querySelector('[data-cta-status]');
    if (status) {
      status.textContent = 'Listo para continuar al registro principal.';
    }
  };

  ['pointerdown', 'mousemove', 'touchstart', 'keydown', 'focusin', 'scroll'].forEach((eventName) => {
    window.addEventListener(eventName, unlock, { once: true, passive: true });
  });

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-cta]');
    if (!trigger) return;

    if (!unlocked) {
      if (event.isTrusted) {
        unlock();
        window.location.href = config.outboundUrl || '#';
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (trigger.tagName !== 'A') {
      window.location.href = config.outboundUrl || '#';
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-brand]').forEach((node) => {
      node.textContent = config.brandName || 'tiger100xBet';
    });

    document.querySelectorAll('[data-year]').forEach((node) => {
      node.textContent = String(new Date().getFullYear());
    });

    document.querySelectorAll('a[href^="/"]').forEach((node) => {
      const href = node.getAttribute('href');
      node.setAttribute('href', resolveInternalHref(href));
    });

    document.querySelectorAll('[data-cta]').forEach((node) => {
      node.setAttribute('href', '#');
      node.setAttribute('data-locked', 'true');
      node.setAttribute('aria-disabled', 'true');
    });

    const stickyClosed = window.localStorage.getItem(stickyStorageKey) === '1';

    document.querySelectorAll('.sticky-cta').forEach((sticky) => {
      if (stickyClosed) {
        sticky.classList.add('sticky-cta--hidden');
      }

      if (!sticky.querySelector('[data-sticky-close]')) {
        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'sticky-cta__close';
        closeButton.setAttribute('data-sticky-close', 'true');
        closeButton.setAttribute('aria-label', 'Cerrar barra flotante');
        closeButton.textContent = 'x';

        const stickyInner = sticky.querySelector('.sticky-cta__inner');
        if (stickyInner) {
          stickyInner.appendChild(closeButton);
        }
      }
    });
  });

  document.addEventListener('click', (event) => {
    const closeButton = event.target.closest('[data-sticky-close]');
    if (!closeButton) return;

    event.preventDefault();
    event.stopPropagation();

    const sticky = closeButton.closest('.sticky-cta');
    if (sticky) {
      sticky.classList.add('sticky-cta--hidden');
    }

    window.localStorage.setItem(stickyStorageKey, '1');
  });
})();
