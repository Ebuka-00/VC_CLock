(() => {
  const clockEl = document.getElementById('clock');

  function format2(n){ return String(n).padStart(2,'0'); }

  function renderClock(){
    const now = new Date();
    const h = format2(now.getHours());
    const m = format2(now.getMinutes());
    const s = format2(now.getSeconds());
    clockEl.textContent = `${h}:${m}:${s}`;
  }

  renderClock();
  setInterval(renderClock, 1000);
})();
