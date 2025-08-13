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
