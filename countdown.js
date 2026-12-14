const countdownTarget = new Date(2027, 0, 1, 0, 0, 0, 0);
const clock = document.getElementById("countdown-clock");
const countdownMessage = document.getElementById("countdown-message");
const localTime = document.getElementById("local-time");

function formatArabicNumber(value) {
  const digits = "٠١٢٣٤٥٦٧٨٩";
  return String(value).replace(/\d/g, (digit) => digits[Number(digit)]);
}

function updateCountdown() {
  const now = new Date();
  const remaining = countdownTarget.getTime() - now.getTime();
  localTime.textContent = `الوقت الآن على جهازكِ: ${new Intl.DateTimeFormat("ar", {
    dateStyle: "long",
    timeStyle: "medium"
  }).format(now)}`;

  if (remaining <= 0) {
    clock.hidden = true;
    countdownMessage.textContent = "كل عام وإنتِ أجمل بداية وأحلى حكاية.";
    return;
  }

  const units = [
    Math.floor(remaining / 86400000),
    Math.floor((remaining % 86400000) / 3600000),
    Math.floor((remaining % 3600000) / 60000),
    Math.floor((remaining % 60000) / 1000)
  ];
  ["days", "hours", "minutes", "seconds"].forEach((id, index) => {
    document.getElementById(id).textContent = formatArabicNumber(String(units[index]).padStart(2, "0"));
  });
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
