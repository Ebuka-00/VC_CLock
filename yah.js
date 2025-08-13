const alarmTimeInput = document.getElementById('alarmTime');
const setAlarmBtn = document.getElementById('setAlarmBtn');
const statusText = document.getElementById('status');
const alarmSound = document.getElementById('alarmSound');
const stopAlarmBtn = document.getElementById('stopAlarmBtn');

let alarmTime = null;
let alarmTimeout = null;

setAlarmBtn.addEventListener('click', () => {
  if (!alarmTimeInput.value) {
    alert('Please select a time before setting the alarm.');
    return;
  }

  alarmTime = alarmTimeInput.value;
  statusText.textContent = `⏰ Alarm set for ${alarmTime}`;
  statusText.style.color = "green";

  // Calculate time difference
  const now = new Date();
  const [hours, minutes] = alarmTime.split(':');
  let alarmDate = new Date();
  alarmDate.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);

  if (alarmDate < now) {
    // If selected time is earlier than now, set for tomorrow
    alarmDate.setDate(alarmDate.getDate() + 1);
  }

  const timeToAlarm = alarmDate.getTime() - now.getTime();

  alarmTimeout = setTimeout(() => {
    playAlarm();
  }, timeToAlarm);
});

function playAlarm() {
  alarmSound.play();
  stopAlarmBtn.style.display = "inline-block";
  statusText.textContent = "🚨 Alarm ringing!";
  statusText.style.color = "red";
}

stopAlarmBtn.addEventListener('click', () => {
  alarmSound.pause();
  alarmSound.currentTime = 0;
  stopAlarmBtn.style.display = "none";
  statusText.textContent = "✅ Alarm stopped.";
  statusText.style.color = "black";
  clearTimeout(alarmTimeout);
});
(() => {
  const timeInput = document.getElementById('alarmTime');
  const fileInput = document.getElementById('alarmFile');
  const setBtn = document.getElementById('setAlarmBtn');
  const clearBtn = document.getElementById('clearAlarmBtn');
  const stopBtn = document.getElementById('stopSoundBtn');
  const statusEl = document.getElementById('alarmStatus');
  const audioEl = document.getElementById('alarmAudio');

  let checkInterval = null;
  let alarmHHMM = null;
  let objectURL = null;

  const setStatus = m => statusEl.textContent = m;
  const pad = n => String(n).padStart(2,'0');
  const nowHHMM = () => {
    const d = new Date();
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  function startPolling() {
    if (checkInterval) return;
    checkInterval = setInterval(() => {
      if (!alarmHHMM) return;
      if (nowHHMM() === alarmHHMM) {
        audioEl.loop = true;
        audioEl.currentTime = 0;
        audioEl.play().catch(()=>{});
        stopBtn.hidden = false;
        setStatus(`⏰ Alarm ringing (${alarmHHMM})`);
        alarmHHMM = null;
      }
    }, 1000);
  }

  function stopSound() {
    audioEl.pause();
    audioEl.currentTime = 0;
    audioEl.loop = false;
    stopBtn.hidden = true;
  }

  setBtn.addEventListener('click', async () => {
    const t = timeInput.value; // "HH:MM"
    if (!t) { setStatus('Please choose a time.'); return; }

    // Attach custom audio if provided
    const f = fileInput.files?.[0];
    if (objectURL) URL.revokeObjectURL(objectURL);
    if (f) {
      objectURL = URL.createObjectURL(f);
      audioEl.src = objectURL;
    } else {
      audioEl.removeAttribute('src'); // use default silent if none
    }

    alarmHHMM = t;
    setStatus(`✅ Alarm set for ${alarmHHMM}. Keep app open for local ring.`);

    // Ask for notification permission & subscribe (so backend can push)
    try {
      if (Notification.permission !== 'granted') {
        await Notification.requestPermission();
      }
      // Try to create a push subscription (handled in push.js if available)
      if ('serviceWorker' in navigator && 'PushManager' in window) {
        const reg = await navigator.serviceWorker.ready;
        // push.js handles actual subscription with VAPID key
        if (window.ensurePushSubscription) {
          await window.ensurePushSubscription(reg);
        }
      }
    } catch { /* ignore */ }

    startPolling();
  });

  clearBtn.addEventListener('click', () => {
    alarmHHMM = null;
    setStatus('Alarm cleared.');
  });

  stopBtn.addEventListener('click', stopSound);

  window.addEventListener('beforeunload', () => {
    if (objectURL) URL.revokeObjectURL(objectURL);
    if (checkInterval) clearInterval(checkInterval);
  });
})();
