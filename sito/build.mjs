// Generatore del sito: legge site.config.json + servizi.json e crea la cartella dist/
import fs from 'node:fs';
import path from 'node:path';
const cfg = JSON.parse(fs.readFileSync('site.config.json', 'utf8'));
const sv = JSON.parse(fs.readFileSync('servizi.json', 'utf8'));
const out = 'dist';
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out + '/servizi', { recursive: true });
fs.mkdirSync(out + '/assets', { recursive: true });
for (const f of fs.readdirSync('assets')) fs.copyFileSync('assets/' + f, `${out}/assets/${f}`);

const c = cfg.contatti, col = cfg.colori;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const tel = c.telefono.replace(/[^+\d]/g, '');
const url = p => `https://${cfg.dominio}/${p}`;

const nav = (pre) => `
<header class="top"><div class="wrap bar">
  <a class="brand" href="${pre}index.html"><span class="logo">${esc(cfg.sigla)}</span><span>${esc(cfg.nome)}</span></a>
  <button class="burger" aria-label="Menu" onclick="document.body.classList.toggle('open')">Menu</button>
  <nav>
    <a href="${pre}caf.html">CAF</a><a href="${pre}patronato.html">Patronato</a>
    ${cfg.sedePrincipale ? `<a href="${pre}collabora.html">Collabora con noi</a>` : ''}
    <a href="${pre}contatti.html" class="btn small">Prenota un appuntamento</a>
  </nav></div></header>`;

const footer = (pre) => `
<footer><div class="wrap grid3">
  <div><strong>${esc(cfg.nome)}</strong><p>${esc(cfg.slogan)}</p><p class="muted">${esc(cfg.partitaIva)}</p></div>
  <div><strong>Servizi</strong><a href="${pre}caf.html">CAF</a><a href="${pre}patronato.html">Patronato</a><a href="${pre}contatti.html">Contatti</a><a href="${pre}privacy.html">Privacy</a></div>
  <div><strong>Contatti</strong><a href="tel:${tel}">${esc(c.telefono)}</a><a href="mailto:${c.email}">${esc(c.email)}</a><span>${esc(c.indirizzo)}</span><span>${esc(c.orari)}</span></div>
</div><div class="wrap muted small-t">${esc(cfg.enti)}</div></footer>
<a class="wa" href="https://wa.me/${c.whatsapp}" aria-label="WhatsApp" target="_blank" rel="noopener">Scrivici su WhatsApp</a>`;

const page = ({ file, title, desc, body, depth = 0, ld }) => {
  const pre = '../'.repeat(depth);
  const html = `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(file)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${url(file)}">
<style>:root{--p:${col.primario};--d:${col.scuro};--a:${col.accento};--bg:${col.sfondo}}</style>
<link rel="stylesheet" href="${pre}assets/style.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head><body>${nav(pre)}<main>${body}</main>${footer(pre)}<script src="${pre}assets/app.js"></script></body></html>`;
  fs.writeFileSync(path.join(out, file), html);
};

// Icone a linea (24x24)
const P = {
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0"/>',
  family: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.2"/><path d="M2.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5M15 15c3 0 6 1.5 6 5"/>',
  house: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
  bag: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  baby: '<circle cx="12" cy="10" r="6"/><path d="M9.5 11h0M14.5 11h0M10 14c1 1 3 1 4 0M12 4c1-2 3-2 4-1"/>',
  scroll: '<path d="M7 4h11v13a3 3 0 01-3 3H6a3 3 0 003-3V6a2 2 0 00-2-2zM11 9h5M11 13h5"/>',
};
const iconFor = { 'modello-730': 'doc', 'redditi-persone-fisiche': 'calc', isee: 'family', 'imu-tasi': 'house', 'assegno-unico': 'baby', 'contratti-locazione': 'key', 'colf-badanti': 'heart', successioni: 'scroll', naspi: 'bag', pensioni: 'chart', 'estratto-conto-contributi': 'doc', 'invalidita-civile': 'shield', 'maternita-congedi': 'baby', 'assegno-inclusione': 'family', 'infortuni-malattie-professionali': 'shield', 'servizi-stranieri': 'globe' };
const svg = (slug) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[iconFor[slug] || 'doc']}</svg>`;
const arrow = '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const cards = (list, pre, tag = false) => `<div class="cards">${list.map(s => `
  <a class="card" ${tag ? `data-tipo="${s.tipo}" data-q="${esc((s.titolo + ' ' + s.breve).toLowerCase())}"` : ''} href="${pre}servizi/${s.slug}.html"><span class="icbox">${svg(s.slug)}</span><h3>${esc(s.titolo)}</h3><p>${esc(s.breve)}</p><span class="more">Scopri di più ${arrow}</span></a>`).join('')}</div>`;

for (const k of ['caf', 'patronato']) sv[k].forEach(s => s.tipo = k);
const FAQ = [
  ['Devo prendere appuntamento?', 'Per la maggior parte delle pratiche sì, così riduci l\'attesa. Per informazioni rapide puoi anche scriverci su WhatsApp o chiamarci.'],
  ['Posso inviare i documenti senza venire in sede?', 'In molti casi sì: puoi mandarci foto o scansioni dei documenti via WhatsApp o email. Ti diremo se serve la tua presenza per la firma.'],
  ['Quanto costa il servizio?', 'Alcune pratiche del Patronato sono gratuite per il cittadino; per i servizi del CAF il costo dipende dalla pratica. Chiedici un preventivo: te lo diciamo prima di iniziare.'],
  ['Come faccio a sapere quali documenti portare?', 'Ogni scheda servizio riporta l\'elenco indicativo. Se hai dubbi, scrivici: ti confermiamo l\'elenco esatto per il tuo caso.'],
];

const cta = (pre = '') => `<section class="cta"><div class="wrap"><h2>Hai bisogno di una mano con una pratica?</h2><p>Scrivici o chiamaci: ti diciamo subito quali documenti portare.</p>
<a class="btn" href="${pre}contatti.html">Prenota un appuntamento</a> <a class="btn ghost" href="tel:${tel}">Chiama ${esc(c.telefono)}</a></div></section>`;

// HOME
page({ file: 'index.html', title: `${cfg.nome} – CAF e Patronato`, desc: cfg.descrizione,
  ld: { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: cfg.nome, url: url(''), telephone: c.telefono, email: c.email, address: c.indirizzo, openingHours: c.orari, description: cfg.descrizione },
  body: `
<section class="hero"><div class="wrap herogrid"><div>
<span class="eyebrow">CAF · Patronato · Consulenza</span>
<h1>${esc(cfg.slogan)}</h1><p>${esc(cfg.descrizione)}</p>
<div class="actions"><a class="btn amber" href="contatti.html">Prenota un appuntamento</a><a class="btn ghost" href="https://wa.me/${c.whatsapp}">Scrivici su WhatsApp</a></div>
<ul class="ticks"><li>Appuntamenti anche online</li><li>Documenti anche via WhatsApp</li><li>Un unico referente per la tua pratica</li></ul></div>
<div class="quick"><h2>Di cosa hai bisogno?</h2>
${[['modello-730', 'Fare il 730', 'caf'], ['isee', 'Richiedere l\'ISEE', 'caf'], ['naspi', 'Chiedere la NASpI', 'patronato'], ['pensioni', 'Andare in pensione', 'patronato'], ['invalidita-civile', 'Invalidità e Legge 104', 'patronato'], ['assegno-unico', 'Assegno unico', 'caf']].map(([sl, t]) => `<a href="servizi/${sl}.html"><span class="icbox sm">${svg(sl)}</span><span>${t}</span>${arrow}</a>`).join('')}
</div></div></section>
<section class="band"><div class="wrap two">
 <a class="split" href="caf.html"><span class="tag">CAF</span><h2>Fisco e famiglia</h2><p>Dichiarazioni dei redditi, ISEE, IMU, locazioni, colf e successioni.</p><span class="more">Vedi i servizi CAF ${arrow}</span></a>
 <a class="split dark" href="patronato.html"><span class="tag">Patronato</span><h2>Lavoro e previdenza</h2><p>Pensioni, NASpI, invalidità, maternità, infortuni e contributi.</p><span class="more">Vedi i servizi Patronato ${arrow}</span></a></div></section>
<section class="wrap" id="servizi"><h2 class="sec">Tutti i servizi</h2>
<div class="filters"><input id="q" type="search" placeholder="Cerca un servizio (es. pensione, ISEE, affitto…)" aria-label="Cerca un servizio"><div class="tabs"><button class="on" data-f="all">Tutti</button><button data-f="caf">CAF</button><button data-f="patronato">Patronato</button></div></div>
${cards([...sv.caf, ...sv.patronato], '', true)}<p id="nores" class="muted" hidden>Nessun servizio trovato: scrivici, ti aiutiamo comunque.</p></section>
<section class="band alt"><div class="wrap steps"><h2 class="sec">Come funziona</h2><ol><li><b>Contattaci</b>Telefono, WhatsApp o modulo online.</li><li><b>Consegna i documenti</b>Ti indichiamo cosa portare, anche per via digitale.</li><li><b>Alla pratica pensiamo noi</b>La gestiamo e ti aggiorniamo fino alla fine.</li></ol></div></section>
<section class="wrap faq"><h2 class="sec">Domande frequenti</h2>${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>${cta()}` });

// CAF / PATRONATO
for (const [k, T, d] of [['caf', 'Servizi CAF', 'Tutti i servizi fiscali del CAF: 730, Redditi, ISEE, IMU, locazioni, colf e successioni.'], ['patronato', 'Servizi Patronato', 'Tutti i servizi del Patronato: pensioni, NASpI, invalidità, maternità, infortuni e contributi.']])
  page({ file: k + '.html', title: `${T} – ${cfg.nome}`, desc: d, body: `<section class="pagehead"><div class="wrap"><h1>${T}</h1><p>${d}</p></div></section><section class="wrap">${cards(sv[k], '')}</section>${cta()}` });

// DETTAGLIO SERVIZI
for (const k of ['caf', 'patronato']) for (const s of sv[k]) {
  const label = k === 'caf' ? 'CAF' : 'Patronato';
  page({ file: `servizi/${s.slug}.html`, depth: 1, title: `${s.titolo} – ${label} | ${cfg.nome}`, desc: s.breve,
    ld: { '@context': 'https://schema.org', '@type': 'Service', name: s.titolo, description: s.breve, provider: { '@type': 'LocalBusiness', name: cfg.nome } },
    body: `<section class="pagehead"><div class="wrap"><a class="crumb" href="../${k}.html">&lsaquo; ${label}</a><h1>${esc(s.titolo)}</h1><p>${esc(s.breve)}</p></div></section>
<section class="wrap two-col"><article><h2>Di cosa si tratta</h2><p>${esc(s.dettaglio)}</p>
<h2>Documenti necessari</h2><ul class="check">${s.documenti.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<p class="muted">L'elenco è indicativo: in base al tuo caso potremmo chiederti altri documenti.</p></article>
<aside class="box"><h3>Richiedi questo servizio</h3><form class="req" data-service="${esc(s.titolo)}">
<input name="nome" placeholder="Nome e cognome" required><input name="tel" placeholder="Telefono" required><textarea name="msg" placeholder="Note (facoltativo)" rows="3"></textarea>
<button class="btn" data-via="wa" type="submit">Invia su WhatsApp</button><button class="btn ghost" data-via="mail" type="submit">Invia per email</button></form></aside></section>${cta('../')}` });
}

// CONTATTI
page({ file: 'contatti.html', title: `Contatti e appuntamenti – ${cfg.nome}`, desc: `Prenota un appuntamento presso ${cfg.nome}. Telefono, WhatsApp, email e orari.`, body: `
<section class="pagehead"><div class="wrap"><h1>Contatti e appuntamenti</h1><p>Scegli come preferisci metterti in contatto.</p></div></section>
<section class="wrap two-col"><div><h2>Dove siamo</h2><p>${esc(c.indirizzo)}</p><h2>Orari</h2><p>${esc(c.orari)}</p>
<h2>Recapiti</h2><p><a href="tel:${tel}">${esc(c.telefono)}</a><br><a href="mailto:${c.email}">${esc(c.email)}</a><br><a href="https://wa.me/${c.whatsapp}">WhatsApp</a></p></div>
<div class="box"><h3>Prenota un appuntamento</h3><form class="req" data-service="Richiesta appuntamento">
<input name="nome" placeholder="Nome e cognome" required><input name="tel" placeholder="Telefono" required>
<select name="servizio"><option value="">Servizio richiesto</option>${[...sv.caf, ...sv.patronato].map(s => `<option>${esc(s.titolo)}</option>`).join('')}</select>
<textarea name="msg" placeholder="Giorno/orario preferito e note" rows="3"></textarea>
<label class="chk"><input type="checkbox" required> Ho letto l'<a href="privacy.html">informativa privacy</a></label>
<button class="btn" data-via="wa" type="submit">Invia su WhatsApp</button><button class="btn ghost" data-via="mail" type="submit">Invia per email</button></form></div></section>` });

// COLLABORA (solo sede principale)
if (cfg.sedePrincipale) page({ file: 'collabora.html', title: `Collabora con noi – ${cfg.nome}`, desc: 'Diventa collaboratore CAF e Patronato: formazione, assistenza e un sito web già pronto con i tuoi contatti.', body: `
<section class="pagehead"><div class="wrap"><h1>Collabora con noi</h1><p>${esc(cfg.collaboraConNoi.testo)}</p></div></section>
<section class="wrap"><div class="cards">
<div class="card"><h3>Il tuo sito pronto</h3><p>Stesso sito di ${esc(cfg.nome)}, con logo, colori, contatti e orari tuoi.</p></div>
<div class="card"><h3>Formazione</h3><p>Ti formiamo su CAF e Patronato e ti affianchiamo nelle prime pratiche.</p></div>
<div class="card"><h3>Assistenza continua</h3><p>Un riferimento per i casi complessi, aggiornamenti normativi e scadenze.</p></div>
<div class="card"><h3>Crescita</h3><p>Materiale, modulistica e supporto per far conoscere il tuo sportello.</p></div></div></section>
<section class="wrap two-col"><div><h2>Come si diventa collaboratori</h2><ol class="num"><li>Ci scrivi una breve presentazione.</li><li>Ci sentiamo per valutare requisiti e zona.</li><li>Firmi la convenzione di collaborazione.</li><li>Attiviamo formazione e sito personalizzato.</li></ol></div>
<div class="box"><h3>Candidati</h3><form class="req" data-service="Candidatura collaboratore" data-mail="${esc(cfg.collaboraConNoi.email)}">
<input name="nome" placeholder="Nome e cognome / attività" required><input name="tel" placeholder="Telefono" required><input name="citta" placeholder="Città">
<textarea name="msg" placeholder="Raccontaci della tua attività" rows="3"></textarea>
<button class="btn" data-via="mail" type="submit">Invia candidatura</button></form></div></section>` });

// PRIVACY
page({ file: 'privacy.html', title: `Privacy – ${cfg.nome}`, desc: 'Informativa sul trattamento dei dati personali.', body: `
<section class="pagehead"><div class="wrap"><h1>Informativa privacy</h1></div></section>
<section class="wrap prose"><p><b>Titolare del trattamento:</b> ${esc(cfg.nome)}, ${esc(c.indirizzo)}, ${esc(c.email)}.</p>
<p>Questo sito non usa cookie di profilazione e non salva i dati dei moduli: i messaggi vengono inviati direttamente via WhatsApp o email dal tuo dispositivo. I dati forniti sono usati solo per rispondere alla tua richiesta e per gestire le pratiche richieste, nel rispetto del Regolamento UE 2016/679 (GDPR).</p>
<p>Puoi esercitare i tuoi diritti (accesso, rettifica, cancellazione, opposizione) scrivendo a ${esc(c.email)}.</p>
<p class="muted">Testo di esempio: da far verificare e completare dal titolare prima della pubblicazione.</p></section>` });

// SEO
const pages = fs.readdirSync(out, { recursive: true }).filter(f => f.endsWith('.html')).map(f => f.replace(/\\/g, '/'));
fs.writeFileSync(out + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p => `<url><loc>${url(p === 'index.html' ? '' : p)}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync(out + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url('sitemap.xml')}\n`);
console.log(`Creato ${pages.length} pagine in ${out}/`);
