// Invio moduli senza server: apre WhatsApp o il client email con il testo precompilato.
const CFG = window.__SITE__ || {};
document.querySelectorAll('form.req').forEach(f => {
  let via = 'wa';
  f.querySelectorAll('button').forEach(b => b.addEventListener('click', () => via = b.dataset.via));
  f.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    const txt = `${f.dataset.service}${d.servizio ? ' – ' + d.servizio : ''}\nNome: ${d.nome}\nTel: ${d.tel}${d.citta ? '\nCittà: ' + d.citta : ''}${d.msg ? '\nNote: ' + d.msg : ''}`;
    if (via === 'mail') {
      const to = f.dataset.mail || document.querySelector('footer a[href^="mailto:"]').getAttribute('href').slice(7);
      location.href = `mailto:${to}?subject=${encodeURIComponent(f.dataset.service)}&body=${encodeURIComponent(txt)}`;
    } else {
      const wa = document.querySelector('a.wa').getAttribute('href');
      window.open(`${wa}?text=${encodeURIComponent(txt)}`, '_blank');
    }
  });
});

// Filtro servizi in home
(() => {
  const q = document.getElementById('q'); if (!q) return;
  const cards = [...document.querySelectorAll('#servizi .card')], tabs = [...document.querySelectorAll('.tabs button')];
  let f = 'all';
  const run = () => {
    const t = q.value.trim().toLowerCase(); let n = 0;
    cards.forEach(c => { const ok = (f === 'all' || c.dataset.tipo === f) && c.dataset.q.includes(t); c.hidden = !ok; n += ok; });
    document.getElementById('nores').hidden = n > 0;
  };
  q.addEventListener('input', run);
  tabs.forEach(b => b.addEventListener('click', () => { tabs.forEach(x => x.classList.remove('on')); b.classList.add('on'); f = b.dataset.f; run(); }));
})();
