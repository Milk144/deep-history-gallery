# From Predators to Monsters

A pixel-art museum game for GENED 1044 (Deep History). Plain HTML, CSS and JavaScript: no installs, no build step.

## Run it

Double-click `index.html` to open it in a browser. That's it.

(If a browser ever blocks local images, run `python3 -m http.server` in this folder and open http://localhost:8000.)

## How it plays

Title → character select (Dan or Matt) → how-to screen → loading → lobby (side view, wall text) → Room 1 → Room 2 (long hall, camera follows) → Room 3 → exit → end screen.

| Key | Action |
| --- | --- |
| WASD / arrows | Move |
| W (lobby) | Go through the door |
| Hover | Shows an object's tombstone |
| Click or E | Opens the close-up |
| Esc | Back out of a close-up |
| Click VIEWED (top right) | Toggles a minimap: a dot per object, gold once you've seen it |

Leaving through Room 3's exit with objects unseen lists what you missed and lets you go back.

## Where things live

| File | What to edit |
| --- | --- |
| `js/content.js` | All text: title, wall text, tombstones, descriptions, photo paths |
| `js/rooms.js` | Layout: walkable floor, plinths that block you, doors, where each object stands |
| `js/sprites.js` | Pixel art for the 5 objects and the big front view of each character (rect lists) |
| `js/characters.js` | Walking sprites as text grids: small front/back/side views for the rooms, big side view for the lobby |
| `js/room-art.js` | Pixel art for each room's walls and floor |
| `assets/photos/` | Close-up photos |
| `js/game.js` | The engine (you shouldn't need to touch it) |

## Using your own art

The game works in "game pixels": 1 game pixel = 6 screen pixels. Rooms are 160×100 game pixels (Room 2 is 320×100), objects are 24×24 (drawn at 60%, or their own `scale` in rooms.js), characters are 16×28 in the lobby and 10×15 in the rooms.

Draw at those sizes (1 PNG pixel = 1 game pixel) and point the game at your file:

- **Character:** in `content.js`, set `characters.dan.image: "assets/sprites/dan.png"`
- **Object:** in `rooms.js`, add `image: "assets/sprites/taung.png"` to that object
- **Room:** in `rooms.js`, add `background: "assets/rooms/room1.png"` to that room

Anything without an `image` falls back to the built-in pixel art, so you can swap pieces one at a time. If your art changes where plinths or doors are, update `blocks` and `doors` in `rooms.js` to match.

## Publishing

For the gallery link, push this folder to a GitHub repo and turn on GitHub Pages, or drag the folder onto Netlify Drop.
