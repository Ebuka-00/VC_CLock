(() => {
  const display = document.getElementById('stopwatchDisplay');
  const startBtn = document.getElementById('startBtn');
  const stopBtn  = document.getElementById('stopBtn');
  const resetBtn = document.getElementById('resetBtn');

  let intervalId = null;
  let elapsedSec = 0;

  function format2(n){ return String(n).padStart(2,'0'); }
  function render(){
    const h = Math.floor(elapsedSec / 3600);
    const m = Math.floor((elapsedSec % 3600) / 60);
    const s = elapsedSec % 60;
    display.textContent = `${format2(h)}:${format2(m)}:${format2(s)}`;
  }

  function start(){
    if (intervalId) return;
    intervalId = setInterval(() => {
      elapsedSec++;
      render();
    }, 1000);
  }
  function stop(){
    clearInterval(intervalId);
    intervalId = null;
  }
  function reset(){
    stop();
    elapsedSec = 0;
    render();
  }

  startBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', stop);
  resetBtn.addEventListener('click', reset);

  // Auto-start on page load as requested
  render();
  start();
})();
(() => {
  const d = document.getElementById('stopwatchDisplay');
  const startBtn = document.getElementById('startBtn');
  const stopBtn  = document.getElementById('stopBtn');
  const resetBtn = document.getElementById('resetBtn');

  let id = null, s = 0;
  const pad = n => String(n).padStart(2,'0');
  const render = () => {
    const h = Math.floor(s/3600), m = Math.floor((s%3600)/60), sec = s%60;
    d.textContent = `${pad(h)}:${pad(m)}:${pad(sec)}`;
  };

  const start = () => { if (!id) id = setInterval(()=>{ s++; render(); }, 1000); };
  const stop  = () => { clearInterval(id); id = null; };
  const reset = () => { stop(); s = 0; render(); };

  startBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', stop);
  resetBtn.addEventListener('click', reset);

  render();
  // auto-start on open if you want:
  // start();
})();
