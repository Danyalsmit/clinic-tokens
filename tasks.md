# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [ ] Task 1 (R1, R6): In logic.js, add createClinic and book: trim name and phone, refuse when either is empty, and give the next token as highest + 1. Check: open tests.html — T1 and T2 pass, and booking with a blank name is refused.
- [ ] Task 2 (R2): Refuse a booking when the same phone (exact match after trimming) already has a waiting token. Check: T3 passes.
- [ ] Task 3 (R3): Count waiting + called tokens against the limit and ignore cancelled ones. Check: T4 and T6 pass.
- [ ] Task 4 (R4): cancel(token) works only for a waiting token; the row stays as "cancelled" and its number is not used again. Check: T5 passes, and cancelling a called token is refused.
- [ ] Task 5 (R5, R6): callNext() marks the lowest waiting token as "called", and refuses with "Nobody is waiting." when there is none. Check: T7 and T8 pass.
- [ ] Task 6 (R7): Write index.html (form, message area, Call next button, token list) and ui.js (draw the list, load and save localStorage, limit 20). Check: book two tokens, refresh the page — both are still shown.
- [ ] Task 7 (R4, R6, R7): Add a Cancel button on waiting rows only and connect it; connect the Call next button and its message. Check: cancelling a waiting row shows "cancelled" and removes its button; call next shows "Now calling token N."
- [ ] Task 8 (R2, R4): Add my 3 tests at the bottom of tests.js: rebooking after a cancel, cancelling a called token is refused, rebooking after being called. Check: T1 to T8 unchanged, and all 11 tests pass.
