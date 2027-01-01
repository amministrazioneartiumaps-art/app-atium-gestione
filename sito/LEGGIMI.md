# Sito CAF e Patronato

## Creare / aggiornare il sito
1. Modifica `site.config.json` (nome, contatti, colori, dominio).
2. Esegui `node build.mjs` → il sito completo è nella cartella `dist/`.
3. Carica il contenuto di `dist/` sull'hosting del dominio (es. Cloudflare Pages, Netlify, FTP).

## Dare il sito a un collaboratore
Copia tutta questa cartella (senza `dist/`) e fagli cambiare solo `site.config.json`:
- `dominio`, `nome`, `sigla`, `colori`, `contatti` con i suoi dati
- `"sedePrincipale": false` → nasconde la pagina "Collabora con noi"
I testi dei servizi sono in `servizi.json` e restano uguali per tutti (aggiornandoli una volta, li aggiorni a tutti).
