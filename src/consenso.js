// Gruppo QPM · consenso ai cookie (GDPR) e Google Analytics 4.
// Il sito da solo usa solo cookie tecnici. Google Analytics parte SOLO dopo «Accetta» nel banner.
// Con «Rifiuta» non si carica nulla. La scelta si ricorda 6 mesi nel browser (memoria tecnica).
// L'ID di Analytics arriva dal tag <script data-ga="G-…"> (in src/dati.js › EXTRA › ga).
// Eventi misurati (tutti con il nome della struttura):
//   clic_prenota   pulsanti «Prenota» e barra delle date «Verifica» (aprono WhatsApp con il messaggio pronto)
//   clic_whatsapp  «Scrivici su WhatsApp» e il pulsante verde fisso
//   clic_email     link all'email
//   clic_mappa     «Apri in Google Maps»
//   clic_altra_struttura  link alle altre strutture del Gruppo QPM in fondo alla pagina
(function () {
  var CHIAVE = 'qpm-consenso';
  var DURATA = 182 * 24 * 3600 * 1000;
  var tag = document.querySelector('script[data-ga]');
  var GA = ((tag && tag.getAttribute('data-ga')) || '').trim();
  var STRUTTURA = (tag && tag.getAttribute('data-struttura')) || document.title.split(' · ')[0];
  var PRIVACY = (tag && tag.getAttribute('data-privacy')) || '/privacy-policy';
  if (!/^G-[A-Z0-9]+$/.test(GA)) return;

  function leggi() {
    try {
      var v = JSON.parse(localStorage.getItem(CHIAVE) || 'null');
      return v && Date.now() - v.data < DURATA ? v.scelta : null;
    } catch (e) { return null; }
  }
  function salva(scelta) {
    try { localStorage.setItem(CHIAVE, JSON.stringify({ scelta: scelta, data: Date.now() })); } catch (e) { /* memoria bloccata: si richiede alla prossima visita */ }
  }

  // ---------- Google Analytics 4 ----------
  var attivo = false;
  function carica() {
    if (attivo) return;
    attivo = true;
    window['ga-disable-' + GA] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA, { content_group: (document.documentElement.lang || 'it').slice(0, 2) }); // la lingua della pagina, per dividere le visite per lingua
    var s = document.createElement('script');
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; s.async = true;
    document.head.appendChild(s);
  }
  function spegni() {
    window['ga-disable-' + GA] = true;
    attivo = false;
    // Cancella i cookie di Analytics già messi (_ga, _ga_XXXX).
    var dominio = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map(function (c) { return c.trim().split('=')[0]; }).filter(function (n) { return n.indexOf('_ga') === 0; }).forEach(function (n) {
      ['', '; domain=' + dominio, '; domain=.' + dominio].forEach(function (d) { document.cookie = n + '=; Max-Age=0; path=/' + d; });
    });
  }
  function evento(nome, par) {
    if (!attivo || typeof window.gtag !== 'function') return;
    par = par || {};
    par.struttura = STRUTTURA;
    par.pagina = location.pathname;
    par.transport_type = 'beacon'; // il clic apre WhatsApp o un altro sito: l'evento parte lo stesso
    window.gtag('event', nome, par);
  }
  function sezione(el) {
    var s = el.closest('section[id], footer, header, .top');
    return s ? (s.id || (s.classList.contains('top') ? 'testata' : s.tagName.toLowerCase())) : 'pagina';
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('a');
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var testo = (el.textContent || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 100);
    if (/wa\.me\//.test(href)) {
      evento(/prenota/i.test(testo) ? 'clic_prenota' : 'clic_whatsapp', { testo_pulsante: testo, sezione: sezione(el) });
    } else if (/^mailto:/.test(href)) {
      evento('clic_email', { sezione: sezione(el) });
    } else if (/google\.[a-z.]+\/maps/.test(href)) {
      evento('clic_mappa', { sezione: sezione(el) });
    } else if (el.closest('.pq-rete, .pq-altri') && !el.hasAttribute('aria-current')) {
      evento('clic_altra_struttura', { destinazione: href.slice(0, 200), testo_pulsante: testo });
    }
  });
  // Barra delle date: «Verifica» apre WhatsApp con arrivo, partenza e ospiti.
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('.barra');
    if (!f) return;
    var d = new FormData(f);
    evento('clic_prenota', { testo_pulsante: 'Verifica', sezione: 'barra', ospiti: String(d.get('ad') || '') });
  });

  // ---------- Banner ----------
  var banner = null;
  function chiudi() { if (banner) { banner.remove(); banner = null; } }
  function scegli(scelta) {
    salva(scelta);
    chiudi();
    if (scelta === 'si') carica(); else spegni();
  }
  // Testi del banner nella lingua della pagina (<html lang>).
  var LG = (document.documentElement.lang || 'it').slice(0, 2);
  var TX = {
    it: ['La vostra privacy', 'Il sito usa solo cookie tecnici. Con il vostro consenso attiviamo Google Analytics, per capire in forma aggregata come viene usato il sito. Potete cambiare idea quando volete da «Preferenze cookie», in fondo alla pagina.', 'Informativa privacy', 'Rifiuta', 'Accetta'],
    en: ['Your privacy', 'This site only uses technical cookies. With your consent we turn on Google Analytics, to understand in aggregate how the site is used. You can change your mind at any time from “Cookie preferences” at the bottom of the page.', 'Privacy policy', 'Decline', 'Accept'],
    fr: ['Votre vie privée', 'Ce site n’utilise que des cookies techniques. Avec votre accord, nous activons Google Analytics pour comprendre, de façon agrégée, comment le site est utilisé. Vous pouvez changer d’avis à tout moment depuis « Préférences cookies », en bas de page.', 'Politique de confidentialité', 'Refuser', 'Accepter'],
    es: ['Su privacidad', 'Este sitio solo utiliza cookies técnicas. Con su consentimiento activamos Google Analytics, para entender de forma agregada cómo se usa el sitio. Puede cambiar de opinión cuando quiera desde «Preferencias de cookies», al final de la página.', 'Política de privacidad', 'Rechazar', 'Aceptar'],
    de: ['Ihre Privatsphäre', 'Diese Website verwendet nur technische Cookies. Mit Ihrer Zustimmung aktivieren wir Google Analytics, um in zusammengefasster Form zu verstehen, wie die Website genutzt wird. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ unten auf der Seite ändern.', 'Datenschutzerklärung', 'Ablehnen', 'Akzeptieren'],
    nl: ['Uw privacy', 'Deze site gebruikt alleen technische cookies. Met uw toestemming zetten we Google Analytics aan, om in totaalcijfers te begrijpen hoe de site wordt gebruikt. U kunt uw keuze altijd wijzigen via ‘Cookievoorkeuren’ onderaan de pagina.', 'Privacybeleid', 'Weigeren', 'Accepteren']
  }[LG] || null;
  function apri() {
    if (banner) return;
    var T = TX || ['La vostra privacy', 'Il sito usa solo cookie tecnici. Con il vostro consenso attiviamo Google Analytics, per capire in forma aggregata come viene usato il sito. Potete cambiare idea quando volete da «Preferenze cookie», in fondo alla pagina.', 'Informativa privacy', 'Rifiuta', 'Accetta'];
    banner = document.createElement('section');
    banner.className = 'consenso';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-labelledby', 'consenso-titolo');
    banner.innerHTML =
      '<div class="consenso-in">' +
        '<div class="consenso-testo">' +
          '<p id="consenso-titolo" class="consenso-titolo">' + T[0] + '<i>.</i></p>' +
          '<p>' + T[1] + ' <a href="' + PRIVACY + '">' + T[2] + '</a></p>' +
        '</div>' +
        '<div class="consenso-azioni">' +
          '<button type="button" class="btn chiaro" data-scelta="no">' + T[3] + '</button>' +
          '<button type="button" class="btn" data-scelta="si">' + T[4] + '</button>' +
        '</div>' +
      '</div>';
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('[data-scelta]');
      if (b) scegli(b.getAttribute('data-scelta'));
    });
    document.body.appendChild(banner);
  }

  var scelta = leggi();
  if (scelta === 'si') carica(); else if (!scelta) apri();
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-consenso-apri]')) { e.preventDefault(); apri(); }
  });
})();
