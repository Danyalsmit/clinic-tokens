// logic.js: the rules only. No page, no localStorage.

function createClinic({ limit = 20, tokens = [] } = {}) {
  let list = Array.isArray(tokens)
    ? tokens.map(t => ({ token: t.token, name: t.name, phone: t.phone, status: t.status }))
    : [];

  function highestToken() {
    return list.reduce((max, t) => Math.max(max, Number(t.token) || 0), 0);
  }

  // R8: first word letters only; each later word all letters or all numbers.
  // Extra spaces between words are allowed.
  function isValidName(name) {
    const words = name.split(/\s+/).filter(Boolean);
    if (words.length === 0) return false;
    if (!/^[A-Za-z]+$/.test(words[0])) return false;
    return words.slice(1).every(w => /^[A-Za-z]+$/.test(w) || /^[0-9]+$/.test(w));
  }

  // R8: digits and dashes only, and at least one digit.
  function isValidPhone(phone) {
    return /^[0-9-]+$/.test(phone) && /[0-9]/.test(phone);
  }

  // R1, R2, R6, R8: trim name and phone, refuse empty or badly formed ones or a
  // phone that is already waiting, then token = highest + 1.
  function book({ name, phone } = {}) {
    const cleanName = String(name ?? "").trim();
    const cleanPhone = String(phone ?? "").trim();
    if (!cleanName) return { ok: false, error: "Name is required." };
    if (!cleanPhone) return { ok: false, error: "Phone number is required." };
    if (!isValidName(cleanName)) return { ok: false, error: "Enter a valid name." };
    if (!isValidPhone(cleanPhone)) {
      return { ok: false, error: "Phone number can only contain digits and dashes." };
    }
    if (list.some(t => t.status === "waiting" && t.phone === cleanPhone)) {
      return { ok: false, error: "This phone already has a waiting token." };
    }
    // R3: waiting + called count against the limit; cancelled ones do not.
    const activeCount = list.filter(t => t.status === "waiting" || t.status === "called").length;
    if (activeCount >= limit) return { ok: false, error: "Daily limit reached." };

    const token = highestToken() + 1;
    list.push({ token, name: cleanName, phone: cleanPhone, status: "waiting" });
    return { ok: true, token };
  }

  function getTokens() {
    return list.map(t => ({ token: t.token, name: t.name, phone: t.phone, status: t.status }));
  }

  // R4, R6: only a waiting token can be cancelled. The row stays and the
  // number is never reused, because highest token is still counted.
  function cancel(token) {
    const found = list.find(t => t.token === Number(token));
    if (!found) return { ok: false, error: "Token not found." };
    if (found.status !== "waiting") {
      return { ok: false, error: "Only a waiting token can be cancelled." };
    }
    found.status = "cancelled";
    return { ok: true };
  }

  // R5, R6: call the lowest waiting token; if nobody waits, change nothing.
  function callNext() {
    const waiting = list
      .filter(t => t.status === "waiting")
      .sort((a, b) => a.token - b.token);
    if (waiting.length === 0) return { ok: false, error: "Nobody is waiting." };
    waiting[0].status = "called";
    return { ok: true, token: waiting[0].token };
  }

  return { book, cancel, callNext, getTokens };
}
