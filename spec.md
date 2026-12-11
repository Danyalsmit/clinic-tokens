# spec.md: WHAT we are building

## Goal
Patients at a small clinic crowd the desk and argue about their turn. We will build a one-page app that gives token numbers and calls the next patient.

## Features
- Book a token (name, phone) through two fields
- Cancel a token
- Call the next patient
- Show all tokens with their status: waiting, called or cancelled

## Rules

- R1: A booking needs a name and a phone. Both are trimmed; if either is empty after trimming, the booking is refused. Tokens start at 1, and each new token is the highest token ever issued + 1.
- R2: One phone number can have only one waiting token. The phone is compared as exact text after trimming (no other normalization). After a token is called or cancelled, that phone can book again.
- R3: The daily limit is 20 patients. A booking is refused when the number of waiting + called tokens already equals the limit. Cancelled tokens do not count; called ones do.
- R4: Only a waiting token can be cancelled. A cancelled token stays in the list with status "cancelled", and its number is never used again.
- R5: "Call next" picks the lowest waiting token and marks it "called". It does not have to be the next number in sequence.
- R6: Every refusal changes nothing and shows one exact message from the Messages list. Nobody waiting is also a refusal.
- R7: The data is still there after refreshing the page (saved in the browser).
- R8: Name and phone validation. The name must start with a word made of letters; each later word must be either all letters or all numbers, otherwise the booking is refused with "Enter a valid name." The phone can contain only digits and dashes, with at least one digit, otherwise the booking is refused with "Phone number can only contain digits and dashes."

## Messages
Refusals from logic.js, returned as `{ ok: false, error: "..." }`:
- Name is required.
- Phone number is required.
- This phone already has a waiting token.
- Daily limit reached.
- Token not found.
- Only a waiting token can be cancelled.
- Nobody is waiting.
- Enter a valid name.
- Phone number can only contain digits and dashes.

Success text shown by ui.js:
- Token N booked.
- Token N cancelled.
- Now calling token N.

## Edge cases
- Empty name, or only spaces → refused: "Name is required." Nothing changes.
- Empty phone, or only spaces → refused: "Phone number is required." Nothing changes.
- The same phone already has a waiting token → refused: "This phone already has a waiting token." Nothing changes.
- Limit reached (waiting + called = 20) → refused: "Daily limit reached." Nothing changes.
- Booking after a cancel → allowed; the new token is highest + 1, not the cancelled number.
- Booking after being called → allowed; the patient gets a new, higher number.
- Cancel a token number that does not exist → refused: "Token not found."
- Cancel a called token → refused: "Only a waiting token can be cancelled."
- Cancel an already-cancelled token → refused: "Only a waiting token can be cancelled."
- Call next when nobody is waiting → refused: "Nobody is waiting." Nothing changes.
- Call next after a refresh → works on the saved list.
- All tokens cancelled → the next booking gets highest token ever issued + 1.
- Refresh at any point → the list and the next number are the same as before.
- Name "12345" or "Ali123" → refused: "Enter a valid name." Nothing changes.
- Name "Patient 1", "Ali Khan" or "Ali 2 Khan" → accepted: first word letters, later words letters or all numbers.
- Phone "---" → refused: "Phone number can only contain digits and dashes."
- Phone "03ab-123": refuse, nothing changes.

## Not included

- Login, SMS, automatic new day. This version is for one day only.

## Change log
- Version 1: first version
- Version 2: added R8, name and phone validation
