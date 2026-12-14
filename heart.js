const heartButtons = document.querySelectorAll("[data-heart-love]");
const heartResult = document.getElementById("heart-love-result");
let heartStages = [
  "بحبك قد عمق البحر 🌊",
  "بحبك قد علو الجبال 🏔️",
  "بحبك قد اتساع الفضاء 🌌",
  "بحبك قد الكون وكل الكواكب 🪐"
];
let heartStageIndex = -1;
let lastHeartStage = -1;

document.getElementById("love-no").addEventListener("click", () => {
  do {
    heartStageIndex = Math.floor(Math.random() * heartStages.length);
  } while (heartStages.length > 1 && heartStageIndex === lastHeartStage);
  lastHeartStage = heartStageIndex;
  heartResult.textContent = heartStages[heartStageIndex];
  heartResult.classList.remove("love-stage-pop");
  void heartResult.offsetWidth;
  heartResult.classList.add("love-stage-pop");
});

document.getElementById("love-yes").addEventListener("click", () => {
  heartResult.textContent = "أنا بعرف… قد الكون بحبني إنتِ 🤍";
  heartResult.classList.remove("love-stage-pop");
  void heartResult.offsetWidth;
  heartResult.classList.add("love-stage-pop");
});
