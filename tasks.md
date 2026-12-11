# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [ ] Task 1 (R1, R6): In logic.js, add createClinic and book: trim name and phone, refuse when either is empty, and give the next token as highest + 1. Check: open tests.html — T1 and T2 pass, and booking with a blank name is refused.
- [ ] Task 2 (R2): Refuse a booking when the same phone (exact match after trimming) already has a waiting token. Check: T3 passes.
- [ ] Task 3 (R3): Count waiting + called tokens against the limit and ignore cancelled ones. Check: T4 and T6 pass.
- [ ] Task 4 (R4): cancel(token) works only for a waiting token; the row stays as "cancelled" and its number is not used again. Check: T5 passes, and cancelling a called token is refused.
- [ ] Task 5 (R5, R6): callNext() marks the lowest waiting token as "called", and refuses with "Nobody is waiting." when there is none. Check: T7 and T8 pass.
- [ ] Task 6 (R7): Write index.html (form, message area, Call next button, token list) and ui.js (draw the list, load and save localStorage, limit 20). Check: book two tokens, refresh the page — both are still shown.
- [ ] Task 7 (R4, R6, R7): Add a Cancel button on waiting rows only and connect it; connect the Call next button and its message. Check: cancelling a waiting row shows "cancelled" and removes its button; call next shows "Now calling token N."
- [ ] Task 8 (R8, R6): In logic.js, check formats in book before numbering: name starts with a letters-only word and each later word is all letters or all numbers, phone only digits and dashes with at least one digit, using the exact spec messages. Check: T1 to T8 still pass; name "12345" or "Ali123" is refused with "Enter a valid name."; name "Patient 1" is accepted; phone "03ab-123" or "---" is refused with "Phone number can only contain digits and dashes."; nothing is added to the list.
