const noteForm = document.getElementById("note-form");
const unlockForm = document.getElementById("unlock-form");
const shareResult = document.getElementById("share-result");
const noteStatus = document.getElementById("note-status");
const unlockStatus = document.getElementById("unlock-status");
let privatePayload = "";

function setNoteStatus(element, message, isError = false) {
  element.textContent = message;
  element.dataset.error = String(isError);
}

function syncNoteView() {
  const isPrivateLink = window.location.hash.startsWith("#private=");
  if (isPrivateLink) privatePayload = window.location.hash.slice("#private=".length);

  noteForm.hidden = Boolean(isPrivateLink);
  unlockForm.hidden = !isPrivateLink;
  if (isPrivateLink && !privatePayload) {
    setNoteStatus(unlockStatus, "الرابط لا يحتوي على رسالة مشفّرة.", true);
  }
}

window.addEventListener("hashchange", syncNoteView);
syncNoteView();

noteForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = document.getElementById("note-message").value.trim();
  const passwordInput = document.getElementById("note-password");
  const password = passwordInput.value;
  const submitButton = noteForm.querySelector("button[type=submit]");
  shareResult.hidden = true;
  if (!message) {
    setNoteStatus(noteStatus, "اكتب رسالة أولًا.", true);
    return;
  }

  submitButton.disabled = true;
  setNoteStatus(noteStatus, "عم نشفّر الرسالة على جهازك…");
  try {
    const payload = await PrivateVault.seal({ type: "abrar-note", message }, password);
    const link = `${window.location.href.split("#")[0]}#private=${payload}`;
    document.getElementById("share-link").value = link;
    shareResult.hidden = false;
    passwordInput.value = "";
    setNoteStatus(noteStatus, "صار الرابط جاهزًا. ابعثه، وأرسل الرمز برسالة ثانية.");
  } catch (error) {
    console.error("Could not encrypt the private note.", error);
    setNoteStatus(noteStatus, "تعذّر تشفير الرسالة؛ تحقّق من المتصفح وجرّب مرة ثانية.", true);
  } finally {
    submitButton.disabled = false;
  }
});

document.getElementById("copy-link").addEventListener("click", async () => {
  const linkInput = document.getElementById("share-link");
  try {
    await navigator.clipboard.writeText(linkInput.value);
    setNoteStatus(noteStatus, "تم نسخ الرابط. لا ترسل الرمز معه.");
  } catch (error) {
    console.error("Could not copy the encrypted note link.", error);
    linkInput.focus();
    linkInput.select();
    setNoteStatus(noteStatus, "حدّدنا الرابط؛ انسخه يدويًا.");
  }
});

unlockForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const passwordInput = document.getElementById("unlock-password");
  const noteOutput = document.getElementById("decrypted-note");
  noteOutput.hidden = true;
  setNoteStatus(unlockStatus, "عم نفتح الرسالة…");
  try {
    const note = await PrivateVault.open(privatePayload, passwordInput.value);
    if (note.type !== "abrar-note" || typeof note.message !== "string") {
      throw new Error("The decrypted content is not a private note.");
    }
    noteOutput.textContent = note.message;
    noteOutput.hidden = false;
    passwordInput.value = "";
    setNoteStatus(unlockStatus, "هاي الرسالة إلكما.");
  } catch (error) {
    if (!(error instanceof DOMException && error.name === "OperationError")) {
      console.error("Could not open the private note.", error);
    }
    setNoteStatus(unlockStatus, "الرمز غير صحيح أو الرابط غير مكتمل.", true);
  }
});
