const celebrationButton = document.getElementById("celebrate-button");
const celebrationLayer = document.getElementById("celebration-layer");

celebrationButton.addEventListener("click", () => {
  celebrationButton.innerHTML = 'أنتِ فرحتِي <span aria-hidden="true">🤍</span>';
  window.setTimeout(() => {
    celebrationButton.innerHTML = 'لحظة فرح <span aria-hidden="true">✦</span>';
  }, 2400);
  if ("speechSynthesis" in window) {
    const greeting = new SpeechSynthesisUtterance("أبرار حبيبي، أنت سبب فرحي، والله أحبك قد الكون.");
    greeting.lang = "ar-SA";
    greeting.rate = 0.88;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(greeting);
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let index = 0; index < 18; index += 1) {
    const dot = document.createElement("span");
    dot.className = "celebration-dot";
    dot.style.left = `${8 + Math.random() * 84}%`;
    dot.style.top = `${28 + Math.random() * 45}%`;
    dot.style.animationDelay = `${Math.random() * 0.3}s`;
    celebrationLayer.append(dot);
    dot.addEventListener("animationend", () => dot.remove(), { once: true });
  }
  for (let index = 0; index < 12; index += 1) {
    const heart = document.createElement("span");
    heart.className = "celebration-heart";
    heart.textContent = ["♥", "🤍", "✦", "أبرار"][index % 4];
    heart.style.left = `${10 + Math.random() * 80}%`;
    heart.style.animationDelay = `${Math.random() * 0.6}s`;
    celebrationLayer.append(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }
});

const loveNoButton = document.getElementById("love-no");
const loveYesButton = document.getElementById("love-yes");
const loveQuestion = document.getElementById("love-question");
const loveStage = document.getElementById("love-stage");
const loveStages = [
  { icon: "🌊", text: "بحبك قد عمق البحر" },
  { icon: "🏔️", text: "بحبك قد علو الجبال" },
  { icon: "🌌", text: "بحبك قد اتساع الفضاء" },
  { icon: "🪐", text: "بحبك قد كل الكواكب" },
  { icon: "♥", text: "قد الكون أحبك" }
];
let loveStageIndex = -1;
const randomLoveStages = [
  { icon: "🌊", text: "بحبك قد عمق البحر" },
  { icon: "🏔️", text: "بحبك قد علو الجبال" },
  { icon: "🌌", text: "بحبك قد اتساع الفضاء" },
  { icon: "🪐", text: "بحبك قد كل الكواكب" },
  { icon: "🌠", text: "بحبك قد كل النجوم" },
  { icon: "♥", text: "قد الكون أحبك" }
];
let lastRandomLoveIndex = -1;

loveNoButton.addEventListener("click", () => {
  let stageIndex;
  do {
    stageIndex = Math.floor(Math.random() * randomLoveStages.length);
  } while (randomLoveStages.length > 1 && stageIndex === lastRandomLoveIndex);
  lastRandomLoveIndex = stageIndex;
  loveStageIndex = stageIndex;
  const stage = randomLoveStages[stageIndex];
  loveStage.innerHTML = `<span>${stage.icon}</span><strong>${stage.text}</strong>`;
  loveStage.classList.remove("love-stage-pop");
  void loveStage.offsetWidth;
  loveStage.classList.add("love-stage-pop");
  loveQuestion.textContent = loveStageIndex === loveStages.length - 1
    ? "ولا حب الكون بيكفي لوصفك..."
    : "لا؟ تمام… جربي مرة ثانية";
  if (loveStageIndex === loveStages.length - 1) loveNoButton.hidden = true;
});

loveYesButton.addEventListener("click", () => {
  loveStageIndex = loveStages.length - 1;
  const stage = loveStages[loveStageIndex];
  loveStage.innerHTML = `<span>${stage.icon}</span><strong>${stage.text}</strong>`;
  loveStage.classList.remove("love-stage-pop");
  void loveStage.offsetWidth;
  loveStage.classList.add("love-stage-pop");
  loveQuestion.textContent = "وإنتِ أكتر حدا مستحق الحب 🤍";
  loveNoButton.hidden = true;
  loveYesButton.hidden = true;
  loveQuestion.textContent = "أنتِ سبب فرحي، والله أحبك قد الكون 🤍";
  if ("speechSynthesis" in window) {
    const greeting = new SpeechSynthesisUtterance("أبرار حبيبي، يا أجمل حكاية بحياتي.");
    greeting.lang = "ar-SA";
    greeting.rate = 0.88;
    window.speechSynthesis.speak(greeting);
  }
});

document.querySelectorAll("[data-love]").forEach((button) => {
  button.addEventListener("click", () => {
    loveStageIndex = Number(button.dataset.love);
    const stage = loveStages[loveStageIndex];
    loveStage.innerHTML = `<span>${stage.icon}</span><strong>${stage.text}</strong>`;
    loveStage.classList.remove("love-stage-pop");
    void loveStage.offsetWidth;
    loveStage.classList.add("love-stage-pop");
    loveQuestion.textContent = loveStageIndex === loveStages.length - 1
      ? "ولا حب الكون بيكفي لوصفك..."
      : "بحبك أكتر وأكتر…";
  });
});

const memoryUploader = document.getElementById("memory-uploader");
const memoryFiles = document.getElementById("memory-files");
const memoryStatus = document.getElementById("memory-status");
const memoriesGrid = document.getElementById("memories-grid");

async function loadMemories() {
  try {
    const response = await fetch("/api/memories");
    if (!response.ok) return;
    const payload = await response.json();
    renderMemories(Array.isArray(payload.photos) ? payload.photos : []);
  } catch (error) {
    console.error("Could not load memories.", error);
  }
}

function renderMemories(photos) {
  memoriesGrid.replaceChildren();
  for (let index = 0; index < 3; index += 1) {
    const card = document.createElement("figure");
    card.className = "memory-card";
    if (photos[index]) {
      const image = document.createElement("img");
      image.src = photos[index];
      image.alt = `ذكرى حلوة لأبرار وزعمران ${index + 1}`;
      card.append(image);
    } else {
      const empty = document.createElement("div");
      empty.className = "memory-empty";
      empty.textContent = ["+", "+ صورة أبرار", "+ لحظة لنا"][index];
      card.append(empty);
    }
    memoriesGrid.append(card);
  }
}

memoryUploader.addEventListener("submit", async (event) => {
  event.preventDefault();
  const files = Array.from(memoryFiles.files).slice(0, 3);
  if (files.length === 0) {
    memoryStatus.textContent = "اختاري صورة واحدة على الأقل.";
    memoryStatus.dataset.error = "true";
    return;
  }

  memoryStatus.textContent = "عم نضيف الذكريات…";
  memoryStatus.dataset.error = "false";
  try {
    const photos = await Promise.all(files.map((file) => compressMemoryPhoto(file)));

    const response = await fetch("/api/memories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photos })
    });
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    renderMemories(photos);
    memoryFiles.value = "";
    memoryStatus.textContent = "صارت ذكرياتكم على الموقع! 🤍";
  } catch (error) {
    console.error("Could not save memories.", error);
    memoryStatus.textContent = "ما قدرنا نضيف الصور. تأكدي أن حجم كل صورة أقل من 8 ميغابايت.";
    memoryStatus.dataset.error = "true";
  }
});

function compressMemoryPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Unsupported photo"));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Invalid photo"));
      image.onload = () => {
        const maxSize = 1600;
        const scale = Math.min(1, maxSize / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Canvas unavailable"));
          return;
        }
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

loadMemories();
