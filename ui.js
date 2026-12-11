// ui.js: the page, the buttons, and saving with localStorage.

const CLINIC_LIMIT = 20;
const STORAGE_KEY = "clinic-tokens";

const form = document.getElementById("book-form");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const messageBox = document.getElementById("message");
const listBody = document.getElementById("token-list");
const emptyNote = document.getElementById("empty");
const callNextButton = document.getElementById("call-next");

let clinic;

// R7: load the saved list, or start empty.
function loadTokens() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

// R7: save after every change.
function saveTokens() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clinic.getTokens()));
}

function showMessage(text, isError) {
  messageBox.textContent = text;
  messageBox.classList.toggle("error", Boolean(isError));
}

function render() {
  const tokens = clinic.getTokens();
  listBody.replaceChildren();
  tokens.forEach(function (t) {
    const row = document.createElement("tr");
    row.className = "status-" + t.status;
    [t.token, t.name, t.phone, t.status].forEach(function (value) {
      const cell = document.createElement("td");
      cell.textContent = String(value);
      row.appendChild(cell);
    });
    const actionCell = document.createElement("td");
    if (t.status === "waiting") {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cancel";
      button.textContent = "Cancel";
      button.addEventListener("click", function () {
        cancelToken(t.token);
      });
      actionCell.appendChild(button);
    }
    row.appendChild(actionCell);
    listBody.appendChild(row);
  });
  emptyNote.hidden = tokens.length > 0;
}

// R4, R6: cancel a waiting token, then save and redraw.
function cancelToken(token) {
  const result = clinic.cancel(token);
  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }
  saveTokens();
  render();
  showMessage("Token " + token + " cancelled.", false);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const result = clinic.book({ name: nameInput.value, phone: phoneInput.value });
  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }
  saveTokens();
  render();
  showMessage("Token " + result.token + " booked.", false);
  form.reset();
  nameInput.focus();
});

// R5, R6: call the lowest waiting token and show it.
callNextButton.addEventListener("click", function () {
  const result = clinic.callNext();
  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }
  saveTokens();
  render();
  showMessage("Now calling token " + result.token + ".", false);
});

clinic = createClinic({ limit: CLINIC_LIMIT, tokens: loadTokens() });
render();
