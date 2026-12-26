// Gruppo QPM · costruisce UN sito (quello indicato in sito.json) nella cartella dist/, con SEO e GEO.
// Uso: node genera.mjs
//   QPM_BASE_PATH=/nome-repository/  per pubblicarlo in una sottocartella (GitHub Pages senza dominio proprio).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const R = dirname(fileURLToPath(import.meta.url)), SRC = join(R, 'src'), PUB = join(R, 'pub'), OUT = join(R, 'dist');
const SOLO = JSON.parse(readFileSync(join(R, 'sito.json'), 'utf8')).id;
const leggi = f => readFileSync(join(SRC, f), 'utf8');
const css = leggi('stile.css'), datiJs = leggi('dati.js'), renderJs = leggi('render.js'), vivoJs = leggi('vivo.js'), antJs = leggi('anteprima.js');
const consensoJs = leggi('consenso.js');
require(join(SRC, 'lingue.js')); // versioni in altre lingue (src/lingue.js)
const LINGUE = { it: ['it_IT', 'it-IT', 'Italiano'], en: ['en_GB', 'en', 'English'], fr: ['fr_FR', 'fr', 'Français'], es: ['es_ES', 'es', 'Español'], nl: ['nl_NL', 'nl', 'Nederlands'], de: ['de_DE', 'de', 'Deutsch'] };
const STRANIERE = (globalThis.QPM_LINGUE_SITI || []).includes(SOLO) ? ['en', 'fr', 'es', 'nl', 'de'] : [];
// Verifica di Google Search Console (file HTML dell'account Google di Dario, lo stesso per tutti i siti).
const GSC_FILE = 'google78d320835d9a01fa.html';
const FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800&family=DM+Sans:wght@400;500;700&display=swap">';
const oggi = new Date().toISOString().slice(0, 10);

// ---------- 2. Siti veri ----------
require(join(SRC, 'dati.js'));
globalThis.QPM_MODE = 'sito'; globalThis.QPM_BASE = '/';
require(join(SRC, 'render.js'));
const Q = globalThis.QPM, { S, DIR, EMAIL, TEL1, faqDi } = Q, { esc } = Q.render;

const TIPO = { Appartamenti: 'Appartamenti', Appartamento: 'Appartamento', Affittacamere: 'Affittacamere', Suite: 'Affittacamere con Water Room', Monolocale: 'Monolocale' };
const titolo = s => globalThis.QPM_LANG ? `${s.nome} · ${globalThis.QPM_LINGUE[globalThis.QPM_LANG].tipo[s.tipo] || TIPO[s.tipo]} ${Q.render.T('a')} ${s.citta}` : `${s.nome} · ${TIPO[s.tipo]} a ${s.citta}`;
const corta = (t, n = 158) => t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n - 1)) + '…';
const abs = (s, p) => s.dominio + p;
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
function indirizzo(s) {
  const [via, ...resto] = s.ind.split(', ');
  const r = resto.join(', '), cap = (r.match(/\b\d{5}\b/) || [])[0], prov = (r.match(/\(([A-Z]{2})\)/) || [])[1];
  const comune = r.replace(/\b\d{5}\b/, '').replace(/\([A-Z]{2}\)/, '').trim();
  return { '@type': 'PostalAddress', streetAddress: via, ...(cap ? { postalCode: cap } : {}), addressLocality: comune, ...(prov ? { addressRegion: prov } : {}), addressCountry: 'IT' };
}
const ID_GRUPPO = 'https://www.residenzamichetti.it/#gruppo-qpm';
const gruppo = () => ({ '@context': 'https://schema.org', '@type': 'Organization', '@id': ID_GRUPPO, name: 'Gruppo QPM', legalName: 'QPM Società a responsabilità limitata semplificata', vatID: 'IT02444630681', address: { '@type': 'PostalAddress', streetAddress: 'Via Valeria Tiburtina 132', postalCode: '65128', addressLocality: 'Pescara', addressRegion: 'PE', addressCountry: 'IT' }, description: "Appartamenti e camere in Abruzzo, tra Pescara, Montesilvano, Francavilla al Mare e Città Sant'Angelo.", email: EMAIL, telephone: TEL1.tel.replace(/ /g, ''), areaServed: 'Abruzzo', subOrganization: S.map(x => ({ '@type': 'LodgingBusiness', name: x.nome, url: x.dominio + '/' })) });
function struttura(s) {
  const foto = (s.foto || []).slice(0, 5).map(([f]) => abs(s, `/img/${DIR[s.id]}/${f}.jpg`));
  return {
    '@context': 'https://schema.org', '@type': 'LodgingBusiness', '@id': abs(s, '/#struttura'),
    name: s.nome, description: s.frase, url: abs(s, "/"), telephone: s.tel.replace(/ /g, ''), email: EMAIL,
    ...(foto.length ? { image: foto } : {}), logo: abs(s, '/icon-512.png'),
    address: indirizzo(s), hasMap: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.ind),
    currenciesAccepted: 'EUR', knowsLanguage: ['it'], areaServed: s.citta,
    ...(s.orari ? { checkinTime: '15:00', checkoutTime: '11:00' } : {}),
    ...(s.ospiti ? { maximumAttendeeCapacity: s.ospiti } : {}),
    amenityFeature: s.incl.map(n => ({ '@type': 'LocationFeatureSpecification', name: n, value: true })),
    ...(s.unita ? { containsPlace: s.unita.map(u => ({ '@type': s.tipo === 'Affittacamere' && u.e === 'Camera' ? 'HotelRoom' : 'Accommodation', name: u.n, description: u.d })) } : {}),
    ...(s.cin ? { identifier: [{ '@type': 'PropertyValue', propertyID: 'CIN', value: s.cin }, { '@type': 'PropertyValue', propertyID: 'CIR', value: s.cir }] } : {}),
    legalName: s.soc.esteso, vatID: 'IT' + s.soc.piva, taxID: s.soc.cf,
    parentOrganization: { '@id': ID_GRUPPO }
  };
}
const faqLd = s => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqDi(s).map(([d, r]) => ({ '@type': 'Question', name: d, acceptedAnswer: { '@type': 'Answer', text: r } })) });
const sitoWeb = s => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: s.nome, url: abs(s, globalThis.QPM_LANG ? '/' + globalThis.QPM_LANG : '/'), inLanguage: LINGUE[globalThis.QPM_LANG || 'it'][1], publisher: { '@id': ID_GRUPPO } });
const briciole = s => { const lp = globalThis.QPM_LANG ? '/' + globalThis.QPM_LANG : ''; return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: s.nome, item: abs(s, lp || '/') }, { '@type': 'ListItem', position: 2, name: Q.render.T('Privacy e cookie'), item: abs(s, lp + '/privacy-policy') }] }; };

function pagina(s, { tit, desc, path, corpo, dati, index = true, lingua = 'it', base = path }) {
  // base = indirizzo della stessa pagina in italiano: servono le versioni nelle altre lingue (hreflang e selettore).
  const inL = (l, p) => l === 'it' ? p : '/' + l + (p === '/' ? '' : p); // il server toglie la barra finale: /en, non /en/
  const versioni = STRANIERE.length && index ? ['it', ...STRANIERE] : [];
  const alt = versioni.length ? versioni.map(l => `<link rel="alternate" hreflang="${l}" href="${abs(s, inL(l, base))}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${abs(s, base)}">\n` : '';
  const sel = cls => versioni.length ? `<nav class="lingue ${cls}" aria-label="${{ it: 'Lingua', en: 'Language', fr: 'Langue', es: 'Idioma', nl: 'Taal', de: 'Sprache' }[lingua]}">${versioni.map(l => l === lingua ? `<span class="lingua attiva" lang="${l}">${l.toUpperCase()}</span>` : `<a class="lingua" href="${inL(l, base)}" hreflang="${l}" lang="${l}" title="${LINGUE[l][2]}">${l.toUpperCase()}</a>`).join('')}</nav>` : '';
  const tendina = versioni.length ? `<details class="lingue-tendina"><summary aria-label="${LINGUE[lingua][2]}">${lingua.toUpperCase()}<span aria-hidden="true">▾</span></summary>${sel('lingue-elenco')}</details>` : '';
  corpo = corpo.replace('<!--LINGUE-->', tendina).replace('<!--LINGUE:piede-->', sel('lingue-piede'));
  // Anteprima per WhatsApp/Facebook: social.jpg (1200x630) se c'è, altrimenti la prima foto.
  const soc = existsSync(join(PUB, 'img', DIR[s.id], 'social.jpg'));
  const imm = soc ? abs(s, `/img/${DIR[s.id]}/social.jpg`) : s.foto ? abs(s, `/img/${DIR[s.id]}/${s.foto[0][0]}.jpg`) : '';
  return `<!DOCTYPE html>
<html lang="${lingua}">
<head>
<meta name="msvalidate.01" content="BBC84DDDB1977C92FBC1A2C93B932F52">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tit)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(s, path)}">
${index ? '' : '<meta name="robots" content="noindex">\n'}<meta name="theme-color" content="#0f4c5c">
<meta property="og:type" content="website">
<meta property="og:locale" content="${LINGUE[lingua][0]}">
${alt}
<meta property="og:site_name" content="${esc(s.nome)}">
<meta property="og:title" content="${esc(tit)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(s, path)}">
${imm ? `<meta property="og:image" content="${imm}">${soc ? '\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">' : ''}\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="${imm}">` : '<meta name="twitter:card" content="summary">'}
<meta name="geo.region" content="IT-${indirizzo(s).addressRegion || 'PE'}">
<meta name="geo.placename" content="${esc(s.citta)}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="text/plain" href="${lingua === 'it' ? '' : '/' + lingua}/llms.txt" title="${esc(s.nome)} in breve per i motori a IA">
${FONT}
<link rel="stylesheet" href="/css/stile.css">
${dati.map(ld).join('\n')}
</head>
<body>
${corpo}
${s.ga ? `<script src="/js/consenso.js" data-ga="${s.ga}" data-struttura="${esc(s.nome)}"${lingua === 'it' ? '' : ` data-privacy="/${lingua}/privacy-policy"`} defer></script>\n` : ''}<script src="/js/vivo.js" defer></script>
</body>
</html>
`;
}

function llms(s) {
  const r = [`# ${s.nome}`, '', `> ${s.frase}`, '', `${TIPO[s.tipo]} del Gruppo QPM a ${s.citta}. Indirizzo: ${s.ind}.`, s.dove, ''];
  r.push('## Gli spazi', '');
  if (s.unita) s.unita.forEach(u => r.push(`- ${u.n}: ${u.d}`)); else s.spazi.forEach(x => r.push(`- ${x}`));
  r.push('', '## Sempre incluso', '', ...s.incl.map(x => `- ${x}`));
  if (s.sapere) r.push('', '## Da sapere', '', ...s.sapere.map(x => `- ${x}`));
  if (s.esperienze) r.push('', '## Pacchetti', '', ...s.esperienze.map(([n, d]) => `- ${n}: ${d}`));
  if (s.luoghi) r.push('', '## Nei dintorni', '', ...s.luoghi.map(([n, d]) => `- ${n}: ${d}`));
  r.push('', '## Domande frequenti', '', ...faqDi(s).flatMap(([d, a]) => [`### ${d}`, a, '']));
  r.push('## Prenotazioni e contatti', '', `- WhatsApp: ${s.tel}`, `- Email: ${EMAIL}`, ...(s.cin ? [`- CIN ${s.cin}, CIR ${s.cir}`] : []), `- Privacy: ${abs(s, '/privacy-policy')}`);
  r.push('', '## Le altre strutture del Gruppo QPM', '', ...S.filter(x => x.id !== s.id).map(x => `- [${x.nome}](${x.dominio}/): ${x.breve}`), '');
  return r.join('\n');
}
const robots = s => `# ${s.nome}: tutto il sito è aperto ai motori di ricerca e ai motori a intelligenza artificiale.
User-agent: *
Allow: /

${['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended'].map(b => `User-agent: ${b}\nAllow: /`).join('\n')}

Sitemap: ${abs(s, '/sitemap.xml')}
`;
const sitemap = s => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['/', '/privacy-policy'].flatMap(p => ['it', ...STRANIERE].map(l => `  <url><loc>${abs(s, l === 'it' ? p : '/' + l + (p === '/' ? '' : p))}</loc><lastmod>${oggi}</lastmod>${STRANIERE.length ? ['it', ...STRANIERE].map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${abs(s, x === 'it' ? p : '/' + x + (p === '/' ? '' : p))}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(s, p)}"/>` : ''}</url>`)).join('\n')}
</urlset>
`;
const favicon = s => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#0f4c5c"/><text x="32" y="42" text-anchor="middle" font-family="Impact,Arial Narrow,sans-serif" font-size="30" font-weight="800" fill="#e8dcc4">${esc(s.nome.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase())}</text><circle cx="49" cy="44" r="4" fill="#e76f51"/></svg>`;
const sicurezza = s => `Contact: mailto:${EMAIL}\nExpires: ${new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10)}T00:00:00.000Z\nPreferred-Languages: it, en\nCanonical: ${abs(s, '/.well-known/security.txt')}\n`;
const nginx = s => `# ${s.nome}: indirizzi puliti (/privacy-policy) e pagina 404.
location / {
    try_files $uri $uri/ $uri.html =404;
}
error_page 404 /404.html;
location ~* \\.(jpg|jpeg|png|svg|mp4|css|js)$ { expires 30d; add_header Cache-Control "public"; }
`;

const copia = (da, a) => { mkdirSync(dirname(a), { recursive: true }); copyFileSync(da, a); };
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
for (const s of S.filter(x => x.id === SOLO)) {
  const d = OUT;
  const corpoHome = Q.render.sito(s), corpoPriv = Q.render.privacy(s);
  const scriviF = (f, t) => { mkdirSync(dirname(join(d, f)), { recursive: true }); writeFileSync(join(d, f), t); };
  scriviF('index.html', pagina(s, { tit: titolo(s), desc: corta(s.frase + ' ' + s.dove), path: '/', corpo: corpoHome, dati: [struttura(s), gruppo(), sitoWeb(s), faqLd(s)] }));
  scriviF('privacy-policy.html', pagina(s, { tit: `Privacy e cookie · ${s.nome}`, desc: `Come ${s.nome} tratta i dati personali e quali cookie usa il sito.`, path: '/privacy-policy', corpo: corpoPriv, dati: [briciole(s)] }));
  scriviF('404.html', pagina(s, { tit: `Pagina non trovata · ${s.nome}`, desc: s.frase, path: '/404', index: false, corpo: `<main class="sez testo"><h1 class="h2">Pagina non trovata<i>.</i></h1><p>La pagina che cercate non c'è più. Tornate alla home di ${esc(s.nome)}.</p><p><a class="btn" href="/">Vai alla home</a></p></main>`, dati: [] }));
  // Le versioni in inglese, francese, spagnolo e olandese (solo le strutture in src/lingue.js): /en/, /fr/…
  for (const l of STRANIERE) {
    globalThis.QPM_LANG = l;
    const L = globalThis.QPM_LINGUE[l], sL = L.siti[s.id](s), T = Q.render.T;
    scriviF(`${l}.html`, pagina(sL, { lingua: l, base: '/', tit: titolo(sL), desc: corta(sL.frase + ' ' + sL.dove), path: `/${l}`, corpo: Q.render.sito(sL), dati: [{ ...struttura(sL), knowsLanguage: ['it', 'en'] }, gruppo(), sitoWeb(sL), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: L.faq(sL).map(([d, r]) => ({ '@type': 'Question', name: d, acceptedAnswer: { '@type': 'Answer', text: r } })) }] }));
    scriviF(`${l}/privacy-policy.html`, pagina(sL, { lingua: l, base: '/privacy-policy', tit: `${T('Privacy e cookie')} · ${s.nome}`, desc: `${T('Privacy e cookie')} · ${s.nome}, ${s.citta}.`, path: `/${l}/privacy-policy`, corpo: Q.render.privacy(sL), dati: [briciole(sL)] }));
    scriviF(`${l}/llms.txt`, [`# ${s.nome}`, '', `> ${sL.frase}`, '', sL.dove, `${s.ind}`, '', `## ${T('Gli appartamenti')}`, '', ...sL.unita.map(u => `- ${u.n}: ${u.d}`), '', `## ${T('Sempre incluso')}`, '', ...sL.incl.map(x => `- ${x}`), '', `## ${T('Nei dintorni')}`, '', ...sL.luoghi.map(([n, d]) => `- ${n}: ${d}`), '', `## ${T('Domande frequenti')}`, '', ...L.faq(sL).flatMap(([d, a]) => [`### ${d}`, a, '']), `## ${T('Contatti')}`, '', `- WhatsApp: ${s.tel}`, `- Email: ${EMAIL}`, `- CIN ${s.cin}, CIR ${s.cir}`, `- ${abs(s, '/' + l)}`, ''].join('\n'));
    globalThis.QPM_LANG = undefined;
  }
  scriviF('llms.txt', llms(s) + (STRANIERE.length ? `\n## Altre lingue\n\n${STRANIERE.map(l => `- ${LINGUE[l][2]}: ${abs(s, '/' + l)} · ${abs(s, '/' + l + '/llms.txt')}`).join('\n')}\n` : '')); scriviF('robots.txt', robots(s)); scriviF('sitemap.xml', sitemap(s)); for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'site.webmanifest']) copia(join(R, 'icone', s.id, f), join(d, f));
  scriviF('.well-known/security.txt', sicurezza(s)); scriviF('nginx-' + s.id + '.conf', nginx(s));
  scriviF('css/stile.css', css + '\nbody{background:var(--carta)}\n'); scriviF('js/vivo.js', vivoJs);
  if (s.ga) scriviF('js/consenso.js', consensoJs);
  scriviF(GSC_FILE, `google-site-verification: ${GSC_FILE}`);
  // immagini: le proprie, quelle dei dintorni usate, la prima foto delle altre strutture (footer), il logo
  const imgs = new Set();
  (s.foto || []).forEach(([f]) => imgs.add(`img/${DIR[s.id]}/${f}.jpg`));
  if (s.video) { imgs.add(`img/${DIR[s.id]}/${s.video}.mp4`); imgs.add(`img/${DIR[s.id]}/${s.video}.jpg`); }
  (s.luoghi || []).forEach(l => l[2] && imgs.add(`img/dintorni/${l[2]}.jpg`));
  S.filter(x => !x.landing && x.foto).forEach(x => imgs.add(`img/${DIR[x.id]}/${x.foto[0][0]}.jpg`));
  if (s.logo) imgs.add(s.logo);
  imgs.forEach(f => copia(join(PUB, f), join(d, f)));
}
// Sottocartella (es. GitHub Pages su juliotheboss89.github.io/qpm-…/): i percorsi «/…» diventano «/qpm-…/…».
const BASE = process.env.QPM_BASE_PATH;
if (BASE && BASE !== '/') {
  const { readdirSync, statSync } = await import('node:fs');
  const giro = dir => readdirSync(dir).forEach(n => { const p = join(dir, n); if (statSync(p).isDirectory()) return giro(p);
    if (!/\.(html|css|js|webmanifest)$/.test(n)) return;
    const t = readFileSync(p, 'utf8').replace(/((?:href|src|poster)=["'])\/(?!\/)/g, '$1' + BASE).replace(/url\(\/(?!\/)/g, 'url(' + BASE).replace(/("(?:src|start_url|scope)":\s*")\/(?!\/)/g, '$1' + BASE);
    writeFileSync(p, t); });
  giro(OUT);
}
console.log('Fatto:', SOLO, 'in', OUT, BASE ? '(base ' + BASE + ')' : '');
