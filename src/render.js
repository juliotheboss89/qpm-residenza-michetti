// Gruppo QPM · come si disegna una pagina. Uguale per l'anteprima e per i siti veri.
(function (W) {
const { S, CRED, DIR, EMAIL, faqDi, privacyDi } = W.QPM;
const MODE = W.QPM_MODE || 'anteprima';
const BASE = W.QPM_BASE || '';
// Testi fissi nella lingua della pagina (src/lingue.js); in italiano restano com'erano.
const T = k => { const L = W.QPM_LANG && W.QPM_LINGUE && W.QPM_LINGUE[W.QPM_LANG]; return L && L.ui[k] != null ? L.ui[k] : k; };
const LP = () => W.QPM_LANG ? '/' + W.QPM_LANG : '';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let uid = 0;
const mare = (k, lbl = 'Il mare (immagine segnaposto)') => { const i = 's' + (uid++); return `<svg class="scena" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${lbl}">
  <defs><linearGradient id="c${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k[0]}"/><stop offset="1" stop-color="${k[1]}"/></linearGradient><linearGradient id="m${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k[2]}"/><stop offset="1" stop-color="#0f4c5c"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#c${i})"/><circle cx="560" cy="250" r="62" fill="${k[3]}" opacity=".9"/><rect y="280" width="800" height="220" fill="url(#m${i})"/>
  <g class="onda" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3">${[320, 360, 410, 460].map(y => `<path d="M-40 ${y} q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0"/>`).join('')}</g>
  ${k[4] ? `<g fill="#21343a"><rect x="90" y="262" width="210" height="6"/><rect x="100" y="268" width="5" height="40"/><rect x="160" y="268" width="5" height="40"/><rect x="220" y="268" width="5" height="40"/><rect x="280" y="268" width="5" height="40"/><path d="M150 262 l40 -60 l40 60z" fill-opacity=".85"/><path d="M190 202 l-120 50 M190 202 l140 40" stroke="#21343a" stroke-width="2"/></g>` : ''}</svg>`; };
const KM = { giorno: ['#f6c27a', '#f9e3c2', '#1b7a8c', '#ffe08a', 1], cielo: ['#9ad0d8', '#e8f3f2', '#1b7a8c', '#ffe08a', 0], sera: ['#2b4a63', '#e9a77a', '#16484a', '#ffd9a8', 1] };
const interno = (tipo, lbl) => `<svg class="scena" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(lbl)} (immagine segnaposto)">
  <rect width="600" height="450" fill="${tipo === 'vasca' ? '#1d3a44' : '#efe6d6'}"/><rect y="330" width="600" height="120" fill="${tipo === 'vasca' ? '#122a31' : '#c9b79a'}"/>
  <rect x="360" y="70" width="170" height="200" fill="${tipo === 'vasca' ? '#5b3a7a' : '#bfe3ea'}" stroke="#0f4c5c" stroke-width="8"/><line x1="445" y1="70" x2="445" y2="270" stroke="#0f4c5c" stroke-width="6"/>
  ${tipo === 'scala' ? `<g fill="none" stroke="#0f4c5c" stroke-width="7"><line x1="150" y1="60" x2="150" y2="340"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M150 ${330 - i * 40} q${i % 2 ? -70 : 70} -10 ${i % 2 ? -80 : 80} -26"/>`).join('')}</g><rect x="40" y="60" width="240" height="10" fill="#0f4c5c"/>`
  : tipo === 'soggiorno' ? `<rect x="60" y="260" width="240" height="80" rx="18" fill="#e76f51"/><rect x="60" y="230" width="240" height="50" rx="18" fill="#e76f51" opacity=".8"/><rect x="330" y="300" width="90" height="40" rx="6" fill="#0f4c5c"/>`
  : tipo === 'vasca' ? `<ellipse cx="190" cy="300" rx="150" ry="46" fill="#7fd1c1" opacity=".9"/><path d="M40 300 q150 90 300 0 v20 q-150 80 -300 0z" fill="#e8dcc4"/><g fill="#c8b6ff" opacity=".7"><circle cx="150" cy="290" r="6"/><circle cx="210" cy="296" r="5"/><circle cx="250" cy="288" r="4"/></g>`
  : tipo === 'bagno' ? `<rect x="70" y="150" width="120" height="190" rx="6" fill="#bfe3ea" opacity=".8"/><rect x="230" y="120" width="90" height="120" rx="10" fill="#fff" stroke="#e8dcc4" stroke-width="8"/><rect x="215" y="260" width="120" height="70" rx="8" fill="#fff"/>`
  : `<rect x="70" y="250" width="260" height="90" rx="10" fill="#fff"/><rect x="70" y="200" width="260" height="60" rx="10" fill="#e76f51"/><rect x="90" y="215" width="80" height="34" rx="8" fill="#fff" opacity=".9"/><rect x="200" y="215" width="80" height="34" rx="8" fill="#fff" opacity=".9"/>`}
  <circle cx="470" cy="300" r="22" fill="#e76f51" opacity=".6"/></svg>`;
const src = (s, f) => `${BASE}img/${DIR[s.id]}/${f}.jpg`;
const altDi = (s, f) => ((s.foto || []).find(x => x[0] === f) || [f, s.nome])[1];
const img = (s, f, lazy = true) => `<img class="scena" src="${src(s, f)}" alt="${esc(altDi(s, f) + ' · ' + s.nome)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
const waLink = (s, txt) => `https://wa.me/${s.wa}?text=${encodeURIComponent(txt)}`;
const prenota = s => waLink(s, `${T('Ciao, vorrei prenotare')} ${s.nome}.`);
const icoWa = '<svg width="32" height="32" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm0 1.8a7.2 7.2 0 1 1-3.7 13.4l-.3-.2-2.7.7.7-2.6-.2-.3A7.2 7.2 0 0 1 12 4.8z"/><path d="M9.2 8.2c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.1-.1.3 0 .4.6 1 1.4 1.8 2.4 2.4.1.1.3.1.4 0l.6-.5c.1-.1.3-.2.5-.1l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .4-.4.6-.5.3-1.2.5-1.8.4-2.8-.6-5-2.8-5.6-5.6-.1-.6.1-1.3.4-1.8z"/></svg>';

// Link verso un'altra pagina del gruppo: nell'anteprima cambia vista, nei siti veri porta al dominio.
const vai = (x, sub, da) => MODE === 'anteprima'
  ? `href="#${x.id}${sub ? '-' + sub : ''}" data-vai="${x.id}${sub ? '-' + sub : ''}"`
  : da && x.id === da.id && LP() ? `href="${LP()}${sub === 'privacy' ? '/privacy-policy' : ''}"` // il server toglie la barra finale: la home in lingua è /en
  : `href="${da && x.id === da.id ? '' : x.dominio}/${sub === 'privacy' ? 'privacy-policy' : ''}"`;

function testata(s, menu) {
  return `<div class="top"><a class="logo" ${vai(s, '', s)}>${esc(s.nome)}<small>${T('Gruppo QPM')} · ${esc(s.citta)}</small></a>${menu ? `<nav class="menu" aria-label="${T('Menu')}">${menu.map(([h, t]) => `<a href="#${h}" data-sez="${h}">${t}</a>`).join('')}</nav>` : ''}<!--LINGUE--><a class="btn" href="${esc(prenota(s))}">${T('Prenota')}</a></div>`;
}

function piede(s) {
  const altri = S.filter(x => !x.landing).map(x => `<li class="${x.id === s.id ? 'qui' : ''}"><a ${vai(x, '', s)}${x.id === s.id ? ' aria-current="page"' : ''}><div class="ph">${x.foto ? img(x, x.foto[0][0]) : mare(KM.cielo, x.nome)}</div><b>${esc(x.nome)}</b><span>${esc(T(x.breve))}</span><em>${x.id === s.id ? T('Sei qui') : T('Scopri →')}</em></a></li>`).join('');
  return `<footer class="pq"><a class="wa" href="${esc(waLink(s, `${T('Ciao, vorrei informazioni su')} ${s.nome}.`))}" aria-label="${T('Scrivici su WhatsApp')}">${icoWa}</a>
    <div class="pq-gruppo"><div class="pq-marchio" aria-hidden="true">QPM</div><div><p class="pq-titolo">${T('Gruppo QPM')}<i>.</i></p><p>${T("Appartamenti e camere in Abruzzo, tra Pescara, Montesilvano, Francavilla e Città Sant'Angelo: stessa cura, stessa accoglienza, prenotazione diretta in ognuno.")}</p></div></div>
    <ul class="pq-rete" aria-label="${T('Le strutture del Gruppo QPM')}">${altri}</ul>
    <p class="pq-altri">${T('Altri appartamenti del gruppo:')} ${S.filter(x => x.landing).map(x => `<a ${vai(x, '', s)}${x.id === s.id ? ' aria-current="page"' : ''}>${esc(x.nome)}</a>`).join(' · ')}</p>
    <div class="pq-in">${s.logo ? `<img class="pq-logo" src="${BASE}${s.logo}" alt="${T('Logo')} ${esc(s.nome)}">` : ''}<div><div class="pq-nome">${esc(s.nome)}</div><address>${esc(s.ind)}<br>WhatsApp ${esc(s.tel)}<br><a href="mailto:${EMAIL}">${EMAIL}</a></address></div>
      <div>${s.cin ? `CIN ${esc(s.cin)}<br>CIR ${esc(s.cir)}` : T('CIN e CIR da inserire')}</div></div>
    <p class="pq-legale">${esc(s.soc.nome)} · ${T('P.IVA')} ${esc(s.soc.piva)}${s.soc.sede ? ' · ' + esc(s.soc.sede) : ''} · <a ${vai(s, 'privacy', s)}>${T('Privacy e cookie')}</a> · ${T('Gestionale:')} <a href="https://www.hotelmatrix.it/">Hotel Matrix</a>${s.ga && MODE !== 'anteprima' ? ' · <button type="button" class="pq-cookie" data-consenso-apri>' + T('Preferenze cookie') + '</button>' : ''}</p>
  <!--LINGUE:piede-->
  </footer>`;
}

function sito(s) {
  uid = 0;
  const faq = W.QPM_LANG ? W.QPM_LINGUE[W.QPM_LANG].faq(s) : faqDi(s);
  const menu = [['struttura', T('La struttura')], [s.unita ? 'unita' : 'spazi', T(s.tipo === 'Affittacamere' ? 'Camere' : s.tipo === 'Appartamenti' ? 'Appartamenti' : s.tipo === 'Suite' ? 'Gli spazi' : "L'appartamento")], ...(s.foto ? [['foto', T('Foto')]] : []), ['servizi', T('Servizi')], ...(s.luoghi ? [['dintorni', T('Dintorni')]] : []), ['faq', T('Domande')], ['contatti', T('Contatti')]];
  const scenaHero = s.id === 'acquaroom' ? KM.sera : s.id === 'acquacorrente' ? KM.cielo : KM.giorno;
  const unita = s.unita ? `<section class="sez" id="unita"><h2 class="h3">${T(s.tipo === 'Suite' ? 'Gli spazi' : s.tipo === 'Affittacamere' ? 'Le camere' : 'Gli appartamenti')}<i>.</i></h2><p class="lead">${esc(s.intro)}</p>
    <div class="griglia">${s.unita.map(u => `<article class="bigl">${u.f && s.foto ? img(s, u.f) : interno(u.s, u.n)}<div class="in"><div class="et">${esc(u.e)}</div><h3 class="n">${esc(u.n)}</h3><div class="d">${esc(u.d)}</div>${u.p ? `<div class="p"><b>${T('da')} ${u.p} €</b><small>${T('a notte')}</small></div>` : ''}${s.tipo !== 'Suite' ? `<a class="btn vai" href="${esc(prenota(s))}">${T('Prenota')}</a>` : ''}</div></article>`).join('')}</div></section>`
    : `<section class="sez" id="spazi"><div class="spazi"><div class="ph">${s.foto ? img(s, s.foto[1][0]) : interno(s.s, s.nome)}</div><div><h2 class="h3">${T("L'appartamento")}<i>.</i></h2><p class="lead">${esc(s.intro)}</p><ul class="lista">${s.spazi.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p style="margin:22px 0 0"><a class="btn" href="${esc(prenota(s))}">${T('Prenota')}</a></p></div></div></section>`;
  const esp = s.esperienze ? `<section class="sez sabbia"><h2 class="h3">${T("L'esperienza")}<i>.</i></h2><div class="griglia">${s.esperienze.map(([n, d]) => `<div class="luogo"><div class="in"><b>${esc(n)}</b><span>${esc(d)}</span><p style="margin:14px 0 0"><a class="btn" href="${esc(waLink(s, `Ciao, vorrei informazioni sul pacchetto «${n}».`))}">${T('Chiedi il prezzo')}</a></p></div></div>`).join('')}</div></section>` : '';
  const arrivo = s.arrivo ? `<section class="sez sabbia" id="arrivo"><h2 class="h3">${T('Come arrivare')}<i>.</i></h2><div class="arrivo">${s.arrivo.map(([a, b]) => `<div><b>${esc(a)}</b>${esc(b)}</div>`).join('')}</div></section>` : '';
  const foto = !s.foto ? '' : `<section class="sez" id="foto"><h2 class="h3">${T('Le foto')}<i>.</i></h2>${s.carosello
    ? `<div class="caro"><div class="caro-in" tabindex="0" aria-label="${T('Foto di')} ${esc(s.nome)}">${s.foto.map(([f, a], i) => `<figure data-i="${i}">${img(s, f, i > 0).replace('class="scena" ', '')}<figcaption>${esc(a)}<span>${i + 1} / ${s.foto.length}</span></figcaption></figure>`).join('')}</div><button type="button" class="caro-fr sx" data-caro="-1" aria-label="${T('Foto precedente')}">‹</button><button type="button" class="caro-fr dx" data-caro="1" aria-label="${T('Foto successiva')}">›</button></div><div class="caro-mini">${s.foto.map(([f, a], i) => `<button type="button" data-mini="${i}" aria-label="${esc(a)}"${i === 0 ? ' aria-current="true"' : ''}><img src="${src(s, f)}" alt="" loading="lazy"></button>`).join('')}</div>`
    : `<div class="galleria">${s.foto.map(([f, a]) => `<figure>${img(s, f).replace('class="scena" ', '')}<figcaption>${esc(a)}</figcaption></figure>`).join('')}</div>`}</section>`;
  const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.ind);
  return `<div class="sito">
  <header class="hero">${s.video ? `<video class="scena" src="${BASE}img/${DIR[s.id]}/${s.video}.mp4" poster="${BASE}img/${DIR[s.id]}/${s.video}.jpg" autoplay muted loop playsinline aria-label="${T('La Water Room con la cromoterapia')}"></video>` : s.foto ? img(s, s.foto[0][0], false) : mare(scenaHero, s.nome + ': il mare (immagine segnaposto)') + '<span class="segnaposto">foto in arrivo</span>'}
    ${testata(s, menu)}
    <div class="txt"><h1 class="h2">${esc(s.titolo[0])}<br>${esc(s.titolo[1])}<i>.</i><span class="vh"> ${esc(s.nome)}, ${esc(W.QPM_LANG === 'de' ? T(s.tipo) : T(s.tipo).toLowerCase())} ${T('a')} ${esc(s.citta)}</span></h1><p>${esc(s.frase)}</p></div>
    <form class="barra" data-wa="${s.wa}" data-nome="${esc(s.nome)}"><label>${T('Arrivo')}<input type="date" name="ci" required></label><label>${T('Partenza')}<input type="date" name="co" required></label><label>${T('Ospiti')}<select name="ad">${[1, 2, 3, 4, 5].map(n => `<option ${n === 2 ? 'selected' : ''}>${n}</option>`).join('')}</select></label><button class="btn">${T('Verifica')}</button></form>
  </header>
  <main>
  <div class="numeri" id="struttura">${s.numeri.map(([a, b]) => `<div><b>${esc(a)}</b>${esc(b)}</div>`).join('')}</div>
  ${unita}${foto}${esp}
  <section class="sez sabbia" id="servizi"><h2 class="h3">${T('Sempre incluso')}<i>.</i></h2><ul class="chips">${s.incl.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${s.orari ? `<p style="margin:22px 0 0;font-weight:700">${esc(s.orari)}</p>` : ''}${s.sapere ? `<h2 class="h3" style="margin-top:36px">${T('Da sapere')}<i>.</i></h2><ul class="lista">${s.sapere.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</section>
  ${s.luoghi ? `<section class="sez" id="dintorni"><h2 class="h3">${T('Nei dintorni')}<i>.</i></h2><div class="griglia">${s.luoghi.map(([n, d, k]) => `<article class="luogo"><div class="ph">${k ? `<img class="scena" src="${BASE}img/dintorni/${k}.jpg" alt="${esc(n)}" loading="lazy" decoding="async">` : mare(KM.cielo, n)}</div><div class="in"><h3>${esc(n)}</h3><span>${esc(d)}</span>${k && CRED[k] ? `<a class="cred" href="${CRED[k][2]}" target="_blank" rel="noopener">${W.QPM_LANG ? T('Foto (credito)') : 'Foto'} ${esc(CRED[k][0])} · ${esc(CRED[k][1])} · Wikimedia Commons</a>` : ''}</div></article>`).join('')}</div></section>` : ''}
  ${arrivo}
  <section class="sez" id="faq"><h2 class="h3">${T('Domande frequenti')}<i>.</i></h2><div class="faq">${faq.map(([d, r], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(d)}</summary><p>${esc(r)}</p></details>`).join('')}</div></section>
  <section class="sez sabbia" id="contatti"><div class="contatti"><div><h2 class="h3">${T('Dove siamo')}<i>.</i></h2><address><b>${esc(s.nome)}</b><br>${esc(s.ind)}<br>WhatsApp ${esc(s.tel)}<br><a href="mailto:${EMAIL}">${EMAIL}</a></address>
    <div class="btns"><a class="btn" href="${esc(prenota(s))}">${T('Prenota')}</a><a class="btn chiaro" style="border:1px solid #10232a" href="${esc(waLink(s, `${T('Ciao, vorrei informazioni su')} ${s.nome}.`))}">${T('Scrivici su WhatsApp')}</a></div></div>
    <div class="mappa">${mare(KM.cielo, T('Mappa (segnaposto)'))}<a class="btn chiaro" href="${esc(maps)}" target="_blank" rel="noopener">${T('Apri in Google Maps')}</a></div></div></section>
  </main>
  ${piede(s)}</div>`;
}

function privacy(s) {
  uid = 0;
  return `<div class="sito">
  <header class="hero corta">${s.foto ? img(s, s.foto[0][0], false) : mare(KM.cielo, s.nome)}${testata(s)}</header>
  <main class="sez testo"><nav class="briciole" aria-label="${T('Sei qui')}"><a ${vai(s, '', s)}>${esc(s.nome)}</a> › <span aria-current="page">${T('Privacy e cookie')}</span></nav>
    <h1 class="h2">${T('Privacy e cookie')}<i>.</i></h1>
    ${T('[Bozza da far verificare al vostro consulente privacy prima della pubblicazione]') ? `<p class="bozza">${T('[Bozza da far verificare al vostro consulente privacy prima della pubblicazione]')}</p>` : ''}
    ${(W.QPM_LANG ? W.QPM_LINGUE[W.QPM_LANG].privacy(s) : privacyDi(s)).map(([t, ps]) => `<h2 class="h3">${esc(t)}</h2>${ps.map(p => `<p>${esc(p)}</p>`).join('')}`).join('')}
    <p><a class="btn" ${vai(s, '', s)}>${T('Torna a')} ${esc(s.nome)}</a></p>
  </main>
  ${piede(s)}</div>`;
}

W.QPM.render = { sito, privacy, esc, src, prenota, waLink, T };
})(typeof window !== 'undefined' ? window : globalThis);
