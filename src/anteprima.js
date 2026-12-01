// Solo per l'anteprima: la barra per scegliere il sito e la vista privacy.
(function () {
  const { S, render } = window.QPM;
  const NOTA = 'Sei siti sul modello 1 e sei landing page per gli altri appartamenti, ognuno con domande frequenti e pagina privacy (link in fondo alla pagina). Le foto dei dintorni sono di Wikimedia Commons, con autore e licenza; la mappa è ancora un disegno. «Prenota» e «Verifica» per ora aprono WhatsApp: con i codici del booking engine porteranno direttamente alla prenotazione.';
  const scelta = document.querySelector('.scelta'), palco = document.getElementById('palco');
  const bt = s => `<button type="button" role="tab" data-vai="${s.id}" aria-selected="false">${render.esc(s.nome)}</button>`;
  scelta.insertAdjacentHTML('beforeend', S.filter(s => !s.landing).map(bt).join('') + '<b class="sep">Landing</b>' + S.filter(s => s.landing).map(bt).join(''));
  document.getElementById('nota').textContent = NOTA;
  function mostra() {
    const [, id, sub] = location.hash.match(/^#([a-z0-9]+)(?:-([a-z]+))?/) || [];
    const s = S.find(x => x.id === id) || S[0];
    palco.innerHTML = sub === 'privacy' ? render.privacy(s) : render.sito(s);
    scelta.querySelectorAll('[data-vai]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.vai === s.id)));
    window.scrollTo(0, 0);
  }
  document.addEventListener('click', e => {
    const v = e.target.closest('[data-vai]'); if (!v) return;
    e.preventDefault(); location.hash = v.dataset.vai;
  });
  window.addEventListener('hashchange', mostra); mostra();
})();
