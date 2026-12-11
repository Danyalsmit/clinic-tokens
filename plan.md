# plan.md: HOW we will build it

## Files
- index.html: the page. A heading, a message area, a book form (name and phone), a "Call next" button, and a list of all tokens. Each row shows token number, name, phone and status. Waiting rows also get a "Cancel" button.
- ui.js: connects the page to logic.js. Reads the form, shows messages, draws the token list, and loads/saves the data with localStorage. The limit is a constant 20 here and is passed into createClinic.
- logic.js: the rules only (R1 to R8). It must not touch the page or localStorage.
- tests.html, tests.js, test-tool.js: given files, not changed. T1 to T8 stay exactly as they are.
- The page loads logic.js and then ui.js with normal script tags, not type="module".

## Data
- localStorage key: `clinic-tokens`
- Value: a JSON list like `[{ token: 1, name: "Ali", phone: "0300-1", status: "waiting" }]`
- Status is "waiting", "called" or "cancelled". A cancelled token stays in the list.
- Only trimmed, format-valid values are saved (R8): name starts with a letters-only word and each later word is all letters or all numbers; phone digits/dashes only with at least one digit.
- Next token number = highest token in the list + 1, so a cancelled number is never used again.
- `createClinic({ limit, tokens })` gets the limit (20 from ui.js) and the saved list. `getTokens()` returns a copy that the page draws and saves.

## Functions
- `createClinic({ limit = 20, tokens = [] })`: keeps the token list inside itself and returns the functions below.
- `book({ name, phone })`: trims name and phone; refuses if empty (R1), if the name breaks the word rule — first word letters only, each later word all letters or all numbers (R8), if the phone has anything other than digits and dashes or has no digit at all (R8), if that phone has a waiting token (R2), or if waiting + called = limit (R3). Otherwise saves the trimmed values with status "waiting" and token = highest + 1.
- `cancel(token)`: refuses if the token is missing or not waiting (R4). Otherwise sets its status to "cancelled" and keeps the row.
- `callNext()`: refuses when nothing is waiting (R5, R6). Otherwise sets the lowest waiting token to "called".
- `getTokens()`: returns the list with token, name, phone and status (R7 and the page).
- Every refusal checks first and changes nothing, and returns `{ ok: false, error: "..." }` using the exact messages in spec.md.

## How we will test
- Open tests.html in the browser: the given tests T1 to T8 must pass.
- Manual check in index.html: book two tokens, refresh the page — both are still shown.
- Manual check: cancel a waiting row — it stays in the list as "cancelled" and its Cancel button is gone.
- Manual check: "Call next" marks the lowest waiting token and shows "Now calling token N."
- Manual check: blank name, blank phone, same phone twice, cancel a called token, cancel a missing token — each shows its exact message and nothing changes.
- Manual check: name "12345" or "Ali123" → "Enter a valid name."; name "Patient 1" is accepted; phone "03ab-123" or "---" → "Phone number can only contain digits and dashes."; the list does not change on a refusal.
- The given tests use names like "Patient 1" and phones like "0300-1", which pass the new format rules, so T1 to T8 stay green.
