(function() {
  'use strict';

  var cookieBanner = document.getElementById('cookieBanner');
  var consent = null;
  try { consent = localStorage.getItem('cookieConsent'); } catch(e) {}

  function initMetrikaMock() { console.log('[DEMO] Metrika mock: consent given'); }

  if (consent === 'accepted') {
    initMetrikaMock();
  } else if (consent === null) {
    cookieBanner.classList.add('show');
  }

  document.getElementById('cookieAccept').addEventListener('click', function() {
    try { localStorage.setItem('cookieConsent', 'accepted'); } catch(e) {}
    initMetrikaMock();
    cookieBanner.classList.remove('show');
  });
  document.getElementById('cookieDecline').addEventListener('click', function() {
    try { localStorage.setItem('cookieConsent', 'declined'); } catch(e) {}
    cookieBanner.classList.remove('show');
  });

})();
