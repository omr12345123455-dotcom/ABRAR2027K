const canvas = document.getElementById("shared-drawing");
const context = canvas.getContext("2d");
const colorInput = document.getElementById("draw-color");
const widthInput = document.getElementById("draw-width");
const status = document.getElementById("drawing-status");
let strokes = [];
let currentStroke = null;
let drawing = false;
let pollTimer = null;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.round(rect.width * ratio));
  canvas.height = Math.max(1, Math.round(rect.height * ratio));
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  redraw();
}

function redraw() {
  const rect = canvas.getBoundingClientRect();
  context.clearRect(0, 0, rect.width, rect.height);
  context.fillStyle = "#f4ede4";
  context.fillRect(0, 0, rect.width, rect.height);
  strokes.forEach((stroke) => {
    if (!stroke.points || stroke.points.length === 0) return;
    context.beginPath();
    context.strokeStyle = stroke.color;
    context.lineWidth = stroke.width;
    context.lineCap = "round";
    context.lineJoin = "round";
    stroke.points.forEach((point, index) => {
      const x = point.x * rect.width;
      const y = point.y * rect.height;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.stroke();
  });
}

function pointFromEvent(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
    y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
  };
}

async function saveDrawing(message = "") {
  try {
    const response = await fetch("/api/drawing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ strokes })
    });
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    if (message) status.textContent = message;
  } catch (error) {
    try {
      localStorage.setItem("abrar-drawing-v1", JSON.stringify({ strokes }));
      if (message) status.textContent = `${message} (محفوظ على هذا الجهاز)`;
    } catch (storageError) {
      console.error("Could not save drawing.", storageError);
      status.textContent = "تعذّر حفظ الرسم؛ جرّبي بعد ثانية.";
      status.dataset.error = "true";
    }
  }
}

function sameDrawing(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

async function loadDrawing() {
  try {
    const response = await fetch("/api/drawing", { cache: "no-store" });
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    const payload = await response.json();
    if (Array.isArray(payload.strokes) && !sameDrawing(strokes, payload.strokes)) {
      strokes = payload.strokes;
      redraw();
    }
  } catch (error) {
    try {
      const stored = localStorage.getItem("abrar-drawing-v1");
      if (stored) {
        const payload = JSON.parse(stored);
        if (Array.isArray(payload.strokes) && !sameDrawing(strokes, payload.strokes)) {
          strokes = payload.strokes;
          redraw();
        }
      }
    } catch (storageError) {
      console.error("Could not load drawing.", storageError);
    }
  }
}

canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  drawing = true;
  currentStroke = {
    color: colorInput.value,
    width: Number(widthInput.value),
    points: [pointFromEvent(event)]
  };
  strokes.push(currentStroke);
  redraw();
});

canvas.addEventListener("pointermove", (event) => {
  if (!drawing || !currentStroke) return;
  currentStroke.points.push(pointFromEvent(event));
  redraw();
});

async function finishDrawing(event) {
  if (!drawing) return;
  drawing = false;
  if (event.pointerId !== undefined && canvas.hasPointerCapture(event.pointerId)) {
    canvas.releasePointerCapture(event.pointerId);
  }
  currentStroke = null;
  await saveDrawing("الرسم محفوظ ومشترك مباشرة 🤍");
}

canvas.addEventListener("pointerup", finishDrawing);
canvas.addEventListener("pointercancel", finishDrawing);

document.getElementById("undo-drawing").addEventListener("click", async () => {
  strokes.pop();
  redraw();
  await saveDrawing("تم التراجع.");
});

document.getElementById("clear-drawing").addEventListener("click", async () => {
  if (!window.confirm("تمسحوا الرسم المشترك كامل؟")) return;
  strokes = [];
  redraw();
  await saveDrawing("مسحنا اللوحة.");
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
loadDrawing();
pollTimer = window.setInterval(loadDrawing, 700);
