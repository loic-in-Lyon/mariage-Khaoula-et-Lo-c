
const TARGET = new Date('2026-07-25T10:30:00');

function pad(n) { return String(n).padStart(2, '0'); }

function tick() {
  const now  = new Date();
  const diff = TARGET - now;

  if (diff <= 0) {
    ['days','hours','minutes','seconds'].forEach(id => {
      document.getElementById(id).closest('.count-item').style.display = 'none';
    });
    document.getElementById('pastMessage').style.display = 'block';
    document.querySelector('.countdown-label').style.display = 'none';
    return;
  }

  const d  = Math.floor(diff / 86400000);
  const h  = Math.floor((diff % 86400000) / 3600000);
  const m  = Math.floor((diff % 3600000)  / 60000);
  const s  = Math.floor((diff % 60000)    / 1000);

  document.getElementById('days').textContent    = pad(d);
  document.getElementById('hours').textContent   = pad(h);
  document.getElementById('minutes').textContent = pad(m);
  document.getElementById('seconds').textContent = pad(s);
}

tick();
setInterval(tick, 1000);

// ── PWA install ──
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}