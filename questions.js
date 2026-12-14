const questions = [
  "لو فينا نرجع لأول مرة التقينا فيها، شو أول شي بتحبي تحكيلي؟",
  "شو أكتر تفصيل صغير بعمله وبيفرّح قلبك؟",
  "أي ذكرى إلنا بتضحكك كل ما تتذكريها؟",
  "لو علاقتنا كانت أغنية، شو الأغنية اللي بتختاريها؟",
  "شو المكان اللي بتحبي نزوره سوا ولو مرة؟",
  "شو أكتر صفة فيّ بتحسيها بتكمّل شخصيتك؟",
  "لو معنا يوم كامل بلا مسؤوليات، كيف بتحبي نقضيه؟",
  "شو أحلى مفاجأة بسيطة ممكن أعملها إلك؟",
  "بأي لحظة حسّيتي إنك مرتاحة تكوني على طبيعتك معي؟",
  "شو أكلة بتحبي نطبخها أو نطلبها سوا؟",
  "أي كلمة أو جملة مني بتضل ببالك؟",
  "شو أكتر شي بتحبيه ببداية السنة الجديدة؟",
  "لو نكتب قائمة أمنيات إلنا، شو أول أمنية بتحطيها؟",
  "شو الشي اللي بتتمني نجرّبه سوا لأول مرة؟",
  "أي صورة إلنا بتحبيها وليش؟",
  "شو لون أو ريحة بتذكّرك فيني؟",
  "أي فيلم بتحبي نعيده سوا مهما شفناه؟",
  "شو أكتر موقف حسّيتي فيه إني فهمتك من دون كلام؟",
  "كيف بتحبي أواسيكي لما يكون يومك صعب؟",
  "شو أحلى مجاملة بتحبي تسمعيها مني؟",
  "لو سافرنا بكرا، بتختاري البحر ولا الجبل؟",
  "شو أغرب شي مشترك اكتشفناه عن بعض؟",
  "شو عادة حلوة بتحبي نعملها كل أسبوع؟",
  "أي فصل من السنة بتحسيه بيشبهنا؟",
  "شو أول انطباع أخدتيه عني؟ وهل تغيّر؟",
  "شو أكتر موقف بسيط حسّسك إني مهتم فيكي؟",
  "لو علاقتنا إلها عنوان كتاب، شو بيكون؟",
  "شو مهارة جديدة بتحبي نتعلمها سوا؟",
  "شو نوع المواعيد اللي بتحبيها: هادية ولا مليانة مغامرة؟",
  "أي مدينة بتحلمي نتمشى بشوارعها سوا؟",
  "شو الشي اللي بيخليكي تحسي بالأمان والطمأنينة؟",
  "شو تفصيل بتحبي الناس ينتبهوا له فيكي؟",
  "لو فينا نحتفظ بذكرى وحدة بصندوق، أي ذكرى بتختاري؟",
  "شو أكتر شي بتفتخري فيه بنفسك هالسنة؟",
  "شو إنجاز صغير حابة نحتفل فيه سوا؟",
  "أي حلوى بتشبه مزاجك اليوم؟",
  "لو اخترنا اسم لوردة خاصة فينا، شو بتسميها؟",
  "شو أكتر شي بيخلي ضحكتك تطلع من قلبك؟",
  "كيف بتتخيلي سهرة مثالية إلنا؟",
  "شو مجاملة بتستحي تسمعيها بس بتفرحك؟",
  "لو فينا نعيش يوم من فيلم، أي فيلم بتختاري؟",
  "شو الشي اللي بتحبي أتعلمه عن عالمك أكتر؟",
  "أي ذكرى بتحبي نعيدها بطريقة أحلى؟",
  "شو نشاط بسيط بتحبي نعمله حتى بأيام الانشغال؟",
  "لو نهرب من الروتين لساعات، لوين منروح؟",
  "شو أكتر هدية وصلتك وكانت معناها أكبر من حجمها؟",
  "أي شخصية كرتونية بتشبهني؟",
  "شو لقب لطيف بتحبي أناديكي فيه؟",
  "شو أكثر شي بتتمني أضل أعمله حتى بعد سنين؟",
  "لو كتبنا رسالة للمستقبل نفتحها السنة الجاية، شو بتكتبي فيها؟",
  "شو الشي اللي تعلمتيه عن الحب من علاقتنا؟",
  "شو أكتر وقت بتحبي نحكي فيه سوا؟",
  "أي وجبة بتختاريها لعشاء احتفالنا بالسنة الجديدة؟",
  "لو بنزرع شي سوا، وردة ولا شجرة ولا نبتة ريحان؟",
  "شو قرار صغير ممكن يخلي أيامنا أحلى؟",
  "أي صوت أو موسيقى بيريّحك؟",
  "شو تفصيل من طفولتك بتحبي تحكيلي عنه؟",
  "شو أكتر شي بتحبي أسمعك إياه لما تشكيلي؟",
  "لو معنا كاميرا ليوم واحد، شو اللحظات اللي بتصوريها؟",
  "أي هدية ما بتنشرى بتحبي أهديكي ياها؟",
  "شو النشاط اللي بيخلينا ننسى الوقت؟",
  "شو أكتر شي بتحبيه بطريقة تفكيري؟",
  "كيف بتعرفي إنك محتاجة وقت لنفسك؟",
  "أي عادة جديدة ممكن نبدأها من أول السنة؟",
  "شو الشي اللي بتتمني يصير أسهل بحياتك هالسنة؟",
  "لو نختار رمز صغير يمثل علاقتنا، شو بيكون؟",
  "أي لحظة حسّيتي فيها إننا فريق واحد؟",
  "شو أكتر شي بتحبي نعمله بإيدينا بدل ما نشتريه؟",
  "لو فينا نعيد أول موعد، شو بتغيّري فيه؟",
  "شو موضوع بتحبي نحكي فيه لساعات؟",
  "أي نوع مغامرة بتحمّسك حتى لو كانت بسيطة؟",
  "شو الشي اللي بتحبي تحتفلي فيه بنفسك أكتر؟",
  "كيف بتتخيلي بيت أحلامك أو زاويتك المفضلة؟",
  "أي ذكرى من هالسنة بدك تاخديها معك للسنة الجديدة؟",
  "شو أمنية بتتمني تتحقق إلي؟",
  "شو أكثر شيء بتحبيه في الأيام الهادية؟",
  "لو نكتب وصفة ليوم سعيد، شو مكوناتها؟",
  "أي تحدي لطيف ممكن نعمله سوا لمدة أسبوع؟",
  "شو طريقة الاعتذار اللي بتحسيها صادقة ومريحة؟",
  "شو أكتر شي بتحبي نضحك عليه سوا؟",
  "أي كلمة بتوصف شعورك لما نكون مع بعض؟",
  "شو أول مكان بتحبي أفرجيكي ياه لو زرت مدينتي؟",
  "شو تفصيل صغير من يومك بتحبي تشاركيني فيه؟",
  "أي صفة فيكي بتتمني أشوفها وأقدّرها أكتر؟",
  "شو الشي اللي بيخليكي تحسي إنك مسموعة؟",
  "لو إلنا تقليد خاص بالسنة الجديدة، شو بتحبي يكون؟",
  "شو مفاجأة بتفرحك من غير مناسبة؟",
  "أي وقت من اليوم بتحسيه إلك وحدك؟",
  "شو أجمل شي ممكن نعمله لما نختلف؟",
  "شو موقف خلّاك تحسي إنك أقوى مما كنتِ متوقعة؟",
  "لو أكتبلك بيت شعر من عندي، شو بتحبي يكون موضوعه؟",
  "أي مكان بتحبي نرجعله مرة ثانية؟",
  "أي أمنية صغيرة بدك نحققها بأول شهر من السنة؟",
  "شو الشي اللي بتحبي أذكّرك فيه لما تنسي قديش إنتِ مميزة؟",
  "كيف بتحبي نحتفل بأيامنا الخاصة؟",
  "شو أكثر شي بتتمني نضحك عليه لما نتذكر هالسنة؟",
  "لو فينا نضيف ساعة لليوم، كيف بنقضيها سوا؟",
  "شو أول كلمة بتخطر ببالك لما تسمعي اسمي؟",
  "شو وعد لطيف بتحبي نوعده لبعض للسنة الجديدة؟",
  "بعد كل هالأسئلة، شو سؤال بتحبي تسأليني إياه؟"
];

const storageKey = "abrar-gift-answers-v1";
const questionNumber = document.getElementById("question-number");
const questionProgress = document.getElementById("question-progress");
const questionText = document.getElementById("question-text");
const answerInput = document.getElementById("answer-input");
const saveState = document.getElementById("save-state");
const previousButton = document.getElementById("previous-question");
const nextButton = document.getElementById("next-question");
let currentIndex = 0;
let storageAvailable = true;
let answers = Array(questions.length).fill("");

function formatArabicNumber(value) {
  const digits = "٠١٢٣٤٥٦٧٨٩";
  return String(value).replace(/\d/g, (digit) => digits[Number(digit)]);
}

function showSaveState(message, isError = false) {
  saveState.textContent = message;
  saveState.dataset.error = String(isError);
}

try {
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed) || parsed.length !== questions.length || parsed.some((answer) => typeof answer !== "string")) {
      throw new Error("Saved answers have an unexpected format.");
    }
    answers = parsed;
  }
} catch (error) {
  storageAvailable = false;
  console.error("Could not read saved answers.", error);
  showSaveState("تعذّر قراءة الإجابات المحفوظة؛ جرّبي فتح الصفحة في متصفح آخر.", true);
}

function renderQuestion() {
  questionNumber.textContent = `السؤال ${formatArabicNumber(currentIndex + 1)} من ${formatArabicNumber(questions.length)}`;
  questionProgress.value = currentIndex + 1;
  questionText.textContent = questions[currentIndex];
  answerInput.value = answers[currentIndex];
  previousButton.disabled = currentIndex === 0;
  nextButton.innerHTML = currentIndex === questions.length - 1
    ? 'إلى التصدير <span>↓</span>'
    : 'السؤال التالي <span>←</span>';
}

answerInput.addEventListener("input", () => {
  answers[currentIndex] = answerInput.value;
  if (!storageAvailable) {
    showSaveState("لم تُحفظ إجابتك؛ تحقّقي من إعدادات المتصفح.", true);
    return;
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify(answers));
    showSaveState("تم الحفظ على هذا الجهاز");
  } catch (error) {
    storageAvailable = false;
    console.error("Could not save an answer.", error);
    showSaveState("تعذّر الحفظ؛ ابقي الصفحة مفتوحة حتى ينتهي الحفظ التلقائي.", true);
  }
});

previousButton.addEventListener("click", () => {
  if (currentIndex === 0) return;
  currentIndex -= 1;
  renderQuestion();
});

nextButton.addEventListener("click", () => {
  if (currentIndex === questions.length - 1) {
    document.querySelector(".autosave-panel").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  currentIndex += 1;
  renderQuestion();
});

document.getElementById("clear-answers").addEventListener("click", () => {
  if (!window.confirm("هل أنتِ متأكدة من مسح كل الإجابات المحفوظة على هذا الجهاز؟")) return;
  answers = Array(questions.length).fill("");
  currentIndex = 0;
  try {
    localStorage.removeItem(storageKey);
    storageAvailable = true;
    showSaveState("تم مسح الإجابات");
    renderQuestion();
    saveAnswersToServer();
  } catch (error) {
    console.error("Could not clear saved answers.", error);
    showSaveState("تعذّر مسح الإجابات من المتصفح.", true);
  }
});

let autosaveTimer = null;
const autosaveStatus = document.getElementById("export-status");

async function saveAnswersToServer() {
  const answeredCount = answers.filter((answer) => answer.trim().length > 0).length;
  autosaveStatus.textContent = "عم نحفظ إجاباتكِ الآن…";
  autosaveStatus.dataset.error = "false";
  try {
    const response = await fetch("/api/answers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: "44",
        answers: questions.map((question, index) => ({
          question,
          answer: answers[index]
        }))
      })
    });
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    autosaveStatus.textContent = `حُفظت مباشرة — ${formatArabicNumber(answeredCount)} إجابة جاهزة للعرض بالرمز 44.`;
  } catch (error) {
    console.error("Could not save answers to the shared server.", error);
    autosaveStatus.textContent = "الإجابات محفوظة على هذا الجهاز، لكن الخادم غير متصل الآن.";
    autosaveStatus.dataset.error = "true";
  }
}

function scheduleAnswersSave() {
  window.clearTimeout(autosaveTimer);
  autosaveTimer = window.setTimeout(saveAnswersToServer, 450);
}

answerInput.addEventListener("input", scheduleAnswersSave);

renderQuestion();
saveAnswersToServer();
