# Le mie tessere

App web installabile per tenere le tessere fedeltà e mostrarne il codice in cassa.

- Sito statico, nessuna build: su Vercel si importa la repo e si preme Deploy.
- Le tessere restano solo sul telefono (localStorage), non in questa repo.
- Funziona anche senza internet dopo la prima apertura (`sw.js`).

| File | A cosa serve |
| --- | --- |
| `index.html` | Tutta l'app: aspetto, elenco, scansione, cassa. I colori dei negozi sono in `SHOPS` |
| `bwip.js` | Disegna i codici (bwip-js 4.5.1) |
| `zxing-reader.js`, `zxing-wasm.js` | Leggono i codici da fotocamera e foto (zxing-wasm 2.2.4) |
| `manifest.webmanifest`, `icon-*.png` | Nome e icona sulla schermata Home |
| `sw.js` | Uso offline e aggiornamenti. A ogni modifica cambia la versione in `const C`, qui, e in `VER` dentro `index.html`: così i telefoni la rilevano |
