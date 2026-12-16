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
    window.gtag('config', GA);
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
  function apri() {
    if (banner) return;
    banner = document.createElement('section');
    banner.className = 'consenso';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-labelledby', 'consenso-titolo');
    banner.innerHTML =
      '<div class="consenso-in">' +
        '<div class="consenso-testo">' +
          '<p id="consenso-titolo" class="consenso-titolo">La vostra privacy<i>.</i></p>' +
          '<p>Il sito usa solo cookie tecnici. Con il vostro consenso attiviamo Google Analytics, per capire in forma aggregata come viene usato il sito. Potete cambiare idea quando volete da «Preferenze cookie», in fondo alla pagina. <a href="' + PRIVACY + '">Informativa privacy</a></p>' +
        '</div>' +
        '<div class="consenso-azioni">' +
          '<button type="button" class="btn chiaro" data-scelta="no">Rifiuta</button>' +
          '<button type="button" class="btn" data-scelta="si">Accetta</button>' +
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
