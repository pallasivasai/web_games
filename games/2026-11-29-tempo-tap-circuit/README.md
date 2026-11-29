# Tempo Tap Circuit

A rhythm-enhanced click-counter challenge built with plain HTML, CSS, and JavaScript. It runs directly in a modern browser and works offline.

## Objective

Earn the highest score possible during a 30-second tapping round. Fast taps build your total, while steady timing creates rhythm streaks and bonus points.

## How to play

1. Open `index.html` in a modern browser.
2. Select **Start challenge**.
3. Tap or click the large **Tap!** circuit button as often as you can for 30 seconds.
4. Try to keep accepted taps between 180 and 520 milliseconds apart to build a rhythm streak.
5. Every fifth consecutive rhythm tap awards 3 bonus points.
6. When the timer reaches zero, review your score and rhythm accuracy. Choose **Play again** or **Restart round** for another attempt.

## Rules and scoring

- Every accepted tap earns **1 point**.
- A tap less than 100 milliseconds after the previous accepted tap is ignored. It earns no points and does not reset the previous accepted tap time.
- A tap 180–520 milliseconds after the previous accepted tap counts toward the rhythm streak.
- A tap outside the rhythm window still earns its base point but resets the rhythm streak.
- Every fifth consecutive rhythm tap awards **3 bonus points**.
- The round lasts **30 seconds**. The timer ends the round and disables the tap button.
- The personal best is saved in this browser with local storage when available. If storage is blocked, the game remains playable but the record will not persist.

## Controls

- **Mouse:** Click the large Tap button.
- **Touch:** Tap the large Tap button.
- **Keyboard:** Tab to the Tap button and press Enter or Space. Use the Start challenge, Restart round, or Play again button to control the round.

## Accessibility and compatibility

- Responsive layout with large touch targets.
- Native buttons support keyboard activation and visible focus.
- Round feedback is announced through a live status region.
- Reduced-motion preferences are respected.
- No external assets, libraries, APIs, network calls, or build tools are used.

## Files

- `index.html` — complete game markup, styling, timing, scoring, rhythm streaks, timer, restart, and personal-best storage.
