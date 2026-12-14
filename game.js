const truthCards = [
  "قولي لزعمران: شو أحلى تفصيل فينا بينحفر ببالك؟",
  "شو أول لحظة حسيتِ فيها إن زعمران فرق بحياتكِ؟",
  "شو الشي اللي بتخبّيه لزعمران بس بتفضلي يتفهمه من غير ما تحكي؟",
  "إذا قدرتِ ترجعي لحظة إلنا، أي لحظة بتختاري؟ وليش؟",
  "شو أكتر شي بتضحكي عليه لما تتذكري زعمران؟",
  "اعترفي بشي صغير ما قلتِه لزعمران من قبل.",
  "شو أول كلمة بتجي ببالك لما تسمعي اسم زعمران؟",
  "شو أكتر وصف حقيقي بتحبي زعمران يناديكِ فيه؟",
  "شو الشي اللي بتستحيل تعمليه بحياة زعمران وتتبنّيه أنتِ؟",
  "شو تصرف بسيط من زعمران بيخلي يومكِ أحلى؟",
  "شو أغرب حلم مشترك بتتمني يتحقق؟",
  "شو أكتر هدية من زعمران ما بنساها قلبك؟",
  "إيه أكتر شي بخوفكِ من بعدي؟",
  "شو أكتر موقف بيأكدلكِ إنكم فريق؟",
  "شو الشي اللي بتتمني زعمران يذكركِ فيه كل سنة؟"
];

const dareCards = [
  "قولي لزعمران جملة حب بتضحكي فيها وانتِ جدية.",
  "ابعتوا لقلبكم بعض رقصة 10 ثواني بدون موسيقى.",
  "اعملي صوت البحر وصفـي لزعمران قديش هو قريب لقلبك.",
  "اعملوا نُكتة عن الهاللحظة، وصوّروا ضحكتكم من دون كلام.",
  "قلِّدي زعمران لشوية وخليه يحزر شو عم تعملي.",
  "قولوا لبعض 3 أشياء بتحبوا فيها قلب الطرف الثاني.",
  "اكتبوا على كفّكم حرف من اسم الطرف الآخر وخلوه يغني له.",
  "قولي لزعمران كلمة بتفرح قلبه ومرّريها مرة بصوت عالي.",
  "اعملوا سلام بيتحكوا عنه قدّام الكل بعدين.",
  "ضلّوا ساكتين 20 ثانية، أول شخص يضحك يخسر.",
  "شوّهوا ضحكتكم واقعدوا بسدّتوا عليها ضحكة زعمران.",
  "قلي لزعمران كلمة كلها شوق، وصوروا اللحظة.",
  "اعملوا حكاية حب من 3 جمل بس، وخلوا الثانية تكون مفاجأة.",
  "ابعثوا قلبًا سحريًا ببعض، بدون أي نص."
];

const playerButtons = document.querySelectorAll(".player-button");
const truthButton = document.getElementById("truth-button");
const dareButton = document.getElementById("dare-button");
const randomButton = document.getElementById("random-button");
const gameCard = document.getElementById("game-card");
const gameType = document.getElementById("game-type");
const gameText = document.getElementById("game-text");
const gamePlayer = document.getElementById("game-player");
const gameMessage = document.getElementById("game-message");
let currentPlayer = "أبرار";
let lastKind = "";

function showCard(kind) {
  const cards = kind === "truth" ? truthCards : dareCards;
  let index = Math.floor(Math.random() * cards.length);
  if (kind === lastKind && cards.length > 1) index = (index + 1) % cards.length;
  lastKind = kind;
  const nextText = cards[index];

  gameCard.classList.remove("card-turn");
  void gameCard.offsetWidth;
  gameCard.classList.add("card-turn");
  gameType.textContent = kind === "truth" ? "صراحة" : "جرأة";
  gameText.textContent = nextText;
  gamePlayer.textContent = `دور ${currentPlayer}`;
  gameMessage.textContent = kind === "truth"
    ? "جاوبوا بصدق… القلوب هي اللي بتحكم."
    : "جرأة حلوة، لا تلزقوا بالاكتفاء!";
}

playerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playerButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    currentPlayer = button.dataset.player;
    gamePlayer.textContent = `دور ${currentPlayer}`;
    gameMessage.textContent = `انتهى الدور التالي لـ${currentPlayer} ♥`;
  });
});

truthButton.addEventListener("click", () => showCard("truth"));
dareButton.addEventListener("click", () => showCard("dare"));
randomButton.addEventListener("click", () => showCard(Math.random() > 0.5 ? "truth" : "dare"));

const wheelCanvas = document.getElementById("luck-wheel");
const wheelContext = wheelCanvas.getContext("2d");
const wheelButton = document.getElementById("wheel-button");
const wheelLabels = ["أبرار", "زعمران", "أبرار", "زعمران"];
const wheelColors = ["#873648", "#c9ab72", "#b77a83", "#3f2a29"];
let wheelRotation = 0;
let wheelSpinning = false;

function drawWheel() {
  const center = wheelCanvas.width / 2;
  const radius = center - 8;
  const slice = (Math.PI * 2) / wheelLabels.length;
  wheelContext.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);
  wheelContext.save();
  wheelContext.translate(center, center);
  wheelContext.rotate(wheelRotation);
  wheelLabels.forEach((label, index) => {
    const start = index * slice - Math.PI / 2;
    wheelContext.beginPath();
    wheelContext.moveTo(0, 0);
    wheelContext.arc(0, 0, radius, start, start + slice);
    wheelContext.closePath();
    wheelContext.fillStyle = wheelColors[index];
    wheelContext.fill();
    wheelContext.save();
    wheelContext.rotate(start + slice / 2);
    wheelContext.fillStyle = index % 2 === 0 ? "#fff4ef" : "#17100d";
    wheelContext.font = "600 22px Cairo, sans-serif";
    wheelContext.textAlign = "center";
    wheelContext.textBaseline = "middle";
    wheelContext.fillText(label, radius * 0.64, 0);
    wheelContext.restore();
  });
  wheelContext.restore();
  wheelContext.beginPath();
  wheelContext.arc(center, center, 24, 0, Math.PI * 2);
  wheelContext.fillStyle = "#f1e8dc";
  wheelContext.fill();
  wheelContext.fillStyle = "#873648";
  wheelContext.font = "700 18px Cairo, sans-serif";
  wheelContext.textAlign = "center";
  wheelContext.textBaseline = "middle";
  wheelContext.fillText("♥", center, center);
}

function animateWheel(targetRotation, winnerIndex) {
  const start = wheelRotation;
  const difference = targetRotation - start;
  const started = performance.now();
  const duration = 2600;
  function step(now) {
    const elapsed = Math.min(1, (now - started) / duration);
    const eased = 1 - Math.pow(1 - elapsed, 4);
    wheelRotation = start + difference * eased;
    drawWheel();
    if (elapsed < 1) {
      requestAnimationFrame(step);
      return;
    }
    wheelSpinning = false;
    const player = wheelLabels[winnerIndex];
    playerButtons.forEach((button) => {
      const active = button.dataset.player === player;
      button.classList.toggle("active", active);
    });
    currentPlayer = player;
    gamePlayer.textContent = `دور ${currentPlayer}`;
    gameType.textContent = "اختارت العجلة";
    gameText.textContent = `دور ${currentPlayer}`;
    gameMessage.textContent = player === "أبرار"
      ? "العجلة اختارت أبرار 🤍"
      : "العجلة اختارت زعمران ◆";
  }
  requestAnimationFrame(step);
}

wheelButton.addEventListener("click", () => {
  if (wheelSpinning) return;
  wheelSpinning = true;
  const winnerIndex = Math.floor(Math.random() * wheelLabels.length);
  const slice = (Math.PI * 2) / wheelLabels.length;
  const fullTurns = Math.PI * 2 * (5 + Math.floor(Math.random() * 3));
  const desired = Math.PI / 2 - (winnerIndex * slice + slice / 2);
  animateWheel(wheelRotation + fullTurns + desired - (wheelRotation % (Math.PI * 2)), winnerIndex);
});

drawWheel();
