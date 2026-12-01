// Gruppo QPM · cosa si muove nella pagina: foto a schermo intero, carosello, barra delle date, menu.
(function () {
  const lb = document.createElement('div');
  lb.className = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Foto ingrandita');
  lb.innerHTML = '<button type="button" data-lb="chiudi" aria-label="Chiudi">×</button><button type="button" class="fr" data-lb="-1" aria-label="Foto precedente">‹</button><button type="button" class="fr dx" data-lb="1" aria-label="Foto successiva">›</button><figure style="margin:0"><img alt=""><p></p></figure>';
  document.body.appendChild(lb);
  let lbI = 0;
  const lbFoto = () => [...document.querySelectorAll('.galleria figure, .caro-in figure')];
  function lbApri(i) {
    const f = lbFoto(); if (!f.length) return;
    lbI = (i + f.length) % f.length;
    const im = f[lbI].querySelector('img');
    lb.querySelector('img').src = im.currentSrc || im.src; lb.querySelector('img').alt = im.alt;
    lb.querySelector('p').textContent = f[lbI].querySelector('figcaption').firstChild.textContent;
    lb.hidden = false; lb.querySelector('[data-lb="chiudi"]').focus();
  }
  function caro(passo, verso) {
    const box = document.querySelector('.caro-in'); if (!box) return;
    const n = box.children.length, cur = Math.round(box.scrollLeft / box.clientWidth);
    const i = verso != null ? verso : (cur + passo + n) % n;
    box.scrollTo({ left: i * box.clientWidth });
  }
  document.addEventListener('keydown', e => {
    if (!lb.hidden) {
      if (e.key === 'Escape') lb.hidden = true;
      if (e.key === 'ArrowRight') lbApri(lbI + 1);
      if (e.key === 'ArrowLeft') lbApri(lbI - 1);
      return;
    }
    if (e.target.classList && e.target.classList.contains('caro-in') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); caro(e.key === 'ArrowRight' ? 1 : -1); }
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lb]'); if (b) { if (b.dataset.lb === 'chiudi') lb.hidden = true; else lbApri(lbI + Number(b.dataset.lb)); return; }
    if (e.target === lb) { lb.hidden = true; return; }
    const cb = e.target.closest('[data-caro]'); if (cb) { caro(Number(cb.dataset.caro)); return; }
    const mb = e.target.closest('[data-mini]'); if (mb) { caro(0, Number(mb.dataset.mini)); return; }
    const fg = e.target.closest('.galleria figure, .caro-in figure'); if (fg) { lbApri(lbFoto().indexOf(fg)); return; }
    const m = e.target.closest('[data-sez]'); if (m) { const t = document.getElementById(m.dataset.sez); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); } }
  });
  document.addEventListener('scroll', e => {
    const box = e.target; if (!(box instanceof Element) || !box.classList.contains('caro-in')) return;
    clearTimeout(box._t);
    box._t = setTimeout(() => {
      const i = Math.round(box.scrollLeft / box.clientWidth);
      document.querySelectorAll('.caro-mini button').forEach((b, j) => b.toggleAttribute('aria-current', j === i));
      const m = document.querySelector(`.caro-mini [data-mini="${i}"]`); if (m) m.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }, 80);
  }, true);
  document.addEventListener('submit', e => {
    const f = e.target.closest('.barra'); if (!f) return; e.preventDefault();
    const d = new FormData(f);
    const fmt = v => v ? new Date(v + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }) : '';
    location.href = `https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(`Ciao, vorrei prenotare ${f.dataset.nome} dal ${fmt(d.get('ci'))} al ${fmt(d.get('co'))}, per ${d.get('ad')} persone.`)}`;
  });
})();
