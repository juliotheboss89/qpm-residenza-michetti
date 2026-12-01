# Residenza Michetti · sito

Sito di **Residenza Michetti** (Gruppo QPM). Una pagina statica con privacy, domande frequenti, SEO e GEO, costruita con Node senza dipendenze.

## Come si usa

Serve Node 20 o più recente.

```
node genera.mjs          # costruisce il sito in dist/
```

## Dove si cambia cosa

| Cosa | Dove |
|---|---|
| Testi, camere, servizi, contatti, CIN e CIR, dominio | `src/dati.js` (dati di tutte le strutture del gruppo: il footer le collega) |
| Impaginazione | `src/render.js` |
| Stile | `src/stile.css` |
| Foto e video | `pub/img/` |
| Icone del sito | `icone/` |

Quale struttura costruire è scritto in `sito.json`.

## Pubblicazione (GitHub Pages)

A ogni modifica su `main` le GitHub Actions costruiscono il sito e lo pubblicano su GitHub Pages:
https://juliotheboss89.github.io/qpm-residenza-michetti/

Per usare il dominio vero:
1. Settings › Pages › Custom domain: il dominio (es. `www.dominio.it`), poi «Enforce HTTPS».
2. Settings › Secrets and variables › Actions › Variables: `DOMINIO` = lo stesso dominio.
3. Dal gestore del dominio: record CNAME di `www` verso `juliotheboss89.github.io`.
