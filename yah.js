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
