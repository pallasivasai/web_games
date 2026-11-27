# RPS Arena — Best-of-Five Duel

A strategic Rock Paper Scissors tournament built with plain HTML, CSS, and JavaScript. It runs locally in a modern browser with no installation, external assets, network requests, APIs, or build tools.

## Objective

Beat your rival by winning three rounds before they win three. Vary your throws, watch the round history, and try to outsmart the Pattern Reader.

## How to play

1. Open `index.html` in a modern browser.
2. Choose **Casual — random throws** or **Pattern Reader — studies your habits**.
3. Select **Start match**.
4. Choose Rock, Paper, or Scissors each round. The rival reveals its throw immediately.
5. The first side to earn **3 points** wins the match. Tied rounds award no points and the match continues.
6. Select **Play again** after a match, or **Restart match** during a match to reset the current series.

## Rules

- Rock beats Scissors, Scissors beats Paper, and Paper beats Rock.
- Matching throws create a tie; neither side receives a point.
- A match ends as soon as the player or rival reaches 3 points.
- **Casual:** the rival chooses each throw randomly.
- **Pattern Reader:** after observing at least two of your throws, the rival identifies your most-used move. It counters that move 70% of the time and chooses randomly the other 30% to remain less predictable. If your most-used moves are tied, it selects one of the tied moves at random.
- Career wins and losses are saved in this browser with local storage when available. If storage is blocked, the match remains fully playable but the career record will not persist.

## Controls

- **Mouse/touch:** Select one of the three large move buttons.
- **Keyboard:** Press `R` for Rock, `P` for Paper, or `S` for Scissors while the page is focused.
- **Start match / Play again:** Begin a fresh best-of-five series.
- **Restart match:** Reset the current series without changing your career record.
- **Rival selector:** Choose a rival before starting a match.

## Accessibility and compatibility

- Responsive layout with large touch targets.
- Buttons and the rival selector are keyboard accessible with visible focus styles.
- Round and match updates are announced through live regions.
- Reduced-motion preferences are respected.
- No external fonts, images, libraries, network calls, or APIs are used.

## Files

- `index.html` — page structure, responsive styling, accessible controls, and game entry point.
- `game.js` — round resolution, rival strategies, match state, keyboard input, history, and local career record.
