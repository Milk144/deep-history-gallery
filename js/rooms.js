// Room layout: where you can walk, what blocks you, where doors lead, where objects stand.
// All numbers are game pixels (1 game pixel = 6 screen pixels). Rooms are 100 tall.
// For top-down rooms, the player's position is their feet.
// Objects are drawn at 60% size unless they set `scale` (rough relative size: the tiny amulet and
// Game Boy are smaller, the gate panel bigger), centered on their 24x24 box with the bottom edge kept.

window.ROOMS = {
  lobby: {
    name: "LOBBY",
    view: "side",
    width: 160,
    floorY: 80,            // feet line in the side view
    minX: 6, maxX: 154,
    start: { x: 121 },
    doors: [
      // Stand in front of the doorway and press W
      { x1: 126, x2: 148, to: "room1", spawn: { x: 133, y: 84 }, label: "ROOM 1", labelAt: { x: 137, y: 35 } }
    ],
    objects: []
  },

  room1: {
    name: "ROOM 1",
    view: "top",
    width: 160,
    floor: { x1: 9, y1: 22, x2: 151, y2: 89 },
    blocks: [
      { x: 71, y: 50, w: 18, h: 10 }        // Taung Child plinth
    ],
    doors: [
      { x1: 21, x2: 32, side: "top", to: "room2", spawn: { x: 23, y: 82 }, label: "↑ ROOM 2", labelAt: { x: 26, y: 3 } },
      { x1: 128, x2: 139, side: "bottom", to: "lobby", spawn: { x: 132 }, label: "↓ LOBBY", labelAt: { x: 133, y: 91 } }
    ],
    objects: [
      { id: "taung", sprite: "taung", x: 68, y: 29 }
    ]
  },

  room2: {
    name: "ROOM 2",
    view: "top",
    width: 320,             // the long hall: the camera follows you sideways
    floor: { x1: 9, y1: 22, x2: 311, y2: 89 },
    blocks: [
      { x: 55, y: 50, w: 18, h: 10 },       // pyxis plinth
      { x: 152, y: 50, w: 16, h: 10 },      // Lamashtu plinth
      { x: 246, y: 50, w: 20, h: 10 }       // Ishtar Gate plinth
    ],
    doors: [
      { x1: 18, x2: 29, side: "bottom", to: "room1", spawn: { x: 26, y: 26 }, label: "↓ ROOM 1", labelAt: { x: 23, y: 91 } },
      { x1: 291, x2: 302, side: "bottom", to: "room3", spawn: { x: 133, y: 26 }, label: "↓ ROOM 3", labelAt: { x: 296, y: 91 } }
    ],
    objects: [
      { id: "pyxis", sprite: "pyxis", x: 52, y: 29 },
      { id: "lamashtu", sprite: "lamashtu", x: 148, y: 29, scale: 0.533 },
      { id: "ishtar", sprite: "ishtar", x: 244, y: 29, scale: 0.667 }
    ]
  },

  room3: {
    name: "ROOM 3",
    view: "top",
    width: 160,
    floor: { x1: 9, y1: 22, x2: 151, y2: 89 },
    blocks: [
      { x: 73, y: 50, w: 14, h: 12 },       // glass case
      { x: 60, y: 76, w: 40, h: 5 }         // bench
    ],
    seat: { x1: 62, x2: 98, y: 79, standAbove: 74, standBelow: 86 },   // (no hint in the game: walk into the bench to sit)
    doors: [
      { x1: 128, x2: 139, side: "top", to: "room2", spawn: { x: 296, y: 82 }, label: "ROOM 2 ↑", labelAt: { x: 133, y: 3 } },
      { x1: 18, x2: 29, side: "bottom", to: "END", label: "↓ EXIT", labelAt: { x: 23, y: 91 }, exit: true }
    ],
    objects: [
      { id: "pokemon", sprite: "pokemon", x: 68, y: 31, scale: 0.533 }
    ]
  }
};

// The order objects are counted in for the tracker and map.
window.OBJECT_ORDER = ["taung", "pyxis", "lamashtu", "ishtar", "pokemon"];
window.OBJECT_ROOM = { taung: "room1", pyxis: "room2", lamashtu: "room2", ishtar: "room2", pokemon: "room3" };
