const answerForm = document.getElementById("answer-import");
const answerStatus = document.getElementById("answer-status");
const resultsSection = document.getElementById("answers-results");
const answerList = document.getElementById("answer-list");

function setAnswerStatus(message, isError = false) {
  answerStatus.textContent = message;
  answerStatus.dataset.error = String(isError);
}

function formatArabicNumber(value) {
  const digits = "٠١٢٣٤٥٦٧٨٩";
  return String(value).replace(/\d/g, (digit) => digits[Number(digit)]);
}

function renderAnswers(entries) {
  answerList.replaceChildren();
  entries.forEach((entry, index) => {
    const item = document.createElement("li");
    item.className = "answer-item";

    const number = document.createElement("p");
    number.className = "answer-empty";
    number.textContent = `إجابة السؤال ${formatArabicNumber(index + 1)}`;
    item.append(number);

    const question = document.createElement("p");
    question.className = "answer-text";
    question.textContent = entry.question;
    item.append(question);

    if (entry.answer.trim()) {
      const answer = document.createElement("p");
      answer.className = "answer-text";
      answer.textContent = entry.answer;
      item.append(answer);
    } else {
      const empty = document.createElement("p");
      empty.className = "answer-empty";
      empty.textContent = "ما كتبت إجابة لهذا السؤال.";
      item.append(empty);
    }

    answerList.append(item);
  });
  resultsSection.hidden = false;
}

answerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const codeInput = document.getElementById("answer-code");
  const submitButton = answerForm.querySelector("button[type=submit]");
  if (codeInput.value !== "44") {
    setAnswerStatus("الرمز غير صحيح.", true);
    return;
  }

  submitButton.disabled = true;
  setAnswerStatus("عم نجيب أجوبتها مباشرة…");
  try {
    const response = await fetch("/api/answers?code=44");
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload.answers)) throw new Error("Invalid answers response.");
    const validEntries = payload.answers.every((entry) =>
      entry && typeof entry.question === "string" && typeof entry.answer === "string"
    );
    if (!validEntries) throw new Error("The answer response contains invalid entries.");
    renderAnswers(payload.answers);
    setAnswerStatus("انفتحت أجوبتها مباشرة.");
  } catch (error) {
    try {
      const stored = localStorage.getItem("abrar-gift-answers-v1");
      const sharedResponse = await fetch("./shared-answers.json", { cache: "no-store" });
      const sharedPayload = sharedResponse.ok ? await sharedResponse.json() : null;
      if (stored) {
        const answers = JSON.parse(stored);
        if (sharedResponse.ok) {
          if (Array.isArray(sharedPayload.answers) && Array.isArray(answers)) {
            const entries = sharedPayload.answers.map((entry, index) => ({
              question: entry.question,
              answer: typeof answers[index] === "string" ? answers[index] : entry.answer
            }));
            renderAnswers(entries);
            setAnswerStatus("انفتحت إجاباتكِ المحفوظة على هذا الجهاز.");
            return;
          }
        }
      }
      if (sharedPayload && Array.isArray(sharedPayload.answers)) {
        renderAnswers(sharedPayload.answers);
        setAnswerStatus("انفتحت الإجابات المحفوظة في النسخة.");
        return;
      }
      throw error;
    } catch (fallbackError) {
      console.error("Could not load saved answers.", fallbackError);
      setAnswerStatus("تعذّر جلب الإجابات على هذا الرابط.", true);
    }
  } finally {
    submitButton.disabled = false;
  }
});
