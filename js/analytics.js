/**
 * analytics.js — Google Tag Manager + Google tag (gtag.js)
 *
 * Load this in the <head> of every page, as early as possible:
 *   <script src="js/analytics.js"></script>      (root pages)
 *   <script src="../js/analytics.js"></script>   (pages in /projects)
 *
 * The GTM <noscript> iframe can't live here (it only matters when JS is off),
 * so it stays inline right after the opening <body> tag on each page.
 */

(function () {
  const GTM_ID = 'GTM-MC74JZ33';
  const GA_ID = 'G-0QKM8GD4EC';

  window.dataLayer = window.dataLayer || [];

  // ── Google Tag Manager ───────────────────────────────────────
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  const gtmScript = document.createElement('script');
  gtmScript.async = true;
  gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(gtmScript);

  // ── Google tag (gtag.js) ─────────────────────────────────────
  const gtagScript = document.createElement('script');
  gtagScript.async = true;
  gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(gtagScript);

  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);
})();
