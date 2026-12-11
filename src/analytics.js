// Paste the IDs here once the accounts exist; while empty, nothing loads.
export const GA_ID = ''; // Google Analytics 4, e.g. 'G-ABC123XYZ9'
export const CLARITY_ID = ''; // Microsoft Clarity project id, e.g. 'abcd1234ef'

const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);

function loadScript(src) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function setupGA() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
}

function setupClarity() {
  window.clarity =
    window.clarity ||
    function clarity() {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };
  loadScript(`https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`);
}

function classify(href) {
  if (/wa\.me|api\.whatsapp\.com/.test(href)) return 'whatsapp_click';
  if (href.startsWith('tel:')) return 'call_click';
  if (/google\.[a-z.]+\/maps|maps\.google/.test(href)) return 'directions_click';
  if (/instagram\.com/.test(href)) return 'instagram_click';
  return null;
}

export function track(event, params = {}) {
  if (window.gtag) window.gtag('event', event, params);
  if (window.clarity) window.clarity('event', event);
}

// One listener for every contact button, including catalog cards rendered later.
function trackContactClicks() {
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const event = classify(a.href);
      if (!event) return;
      const card = a.closest('.card');
      const section = a.closest('section[id], header, footer, .dock, .menu');
      track(event, {
        section: section ? section.id || section.className.split(' ')[0] : 'page',
        model: card ? `${card.querySelector('.card__brand')?.textContent} ${card.querySelector('.card__name')?.textContent}`.trim() : undefined,
      });
    },
    { capture: true }
  );
}

export function initAnalytics() {
  if (isLocal) return;
  if (GA_ID) setupGA();
  if (CLARITY_ID) setupClarity();
  if (GA_ID || CLARITY_ID) trackContactClicks();
}
