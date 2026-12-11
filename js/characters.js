// Character art drawn as text grids: each letter is one game pixel, "." is empty.
// Letters map to colors through each character's palette. Edit a grid to change the look.
//
// small: used inside the museum rooms (10 wide x 15 tall), with front, back and side views.
// bigSide: used in the lobby when walking sideways (16 wide x 27 tall).
// The big front view (standing still in the lobby, character select) is in sprites.js.

(function () {
  const SMALL_LEGS = {
    front: [
      ["..PPPPPP..", "..PP..PP..", "..PP..PP..", "..PP..PP..", "..KK..KK.."],   // standing
      ["..PPPPPP..", "..PP..PP..", "..PP..PP..", "..KK..PP..", "......KK.."],   // step 1
      ["..PPPPPP..", "..PP..PP..", "..PP..PP..", "..PP..KK..", "..KK......"]    // step 2
    ],
    side: [
      ["...PPPP...", "....PP....", "....PP....", "....PP....", "....KKK..."],   // standing / passing
      ["...PPPP...", "...PP.PP..", "..PP...PP.", "..PP...PP.", ".KK....KKK"]    // stride
    ]
  };

  const BIG_LEGS = [
    [".......PPP......", ".......PPP......", ".......PPP......", ".......PPP......",
     ".......PPP......", ".......PPP......", ".......KKKK....."],
    ["......PPPPP.....", ".....PP...PP....", ".....PP...PP....", "....PP.....PP...",
     "....PP.....PP...", "...PP.......PP..", "...KK.......KKK."]
  ];

  window.CHARACTER_ART = {
    smallLegs: SMALL_LEGS,
    // sitting on a bench: knees forward, feet tucked (shown facing you)
    sitLegs: ["..PPPPPP..", "..PPPPPP..", "..KK..KK.."],
    // sitting seen from behind: the bench hides the legs
    sitLegsBack: ["..PPPPPP.."],
    bigLegs: BIG_LEGS,

    dan: {
      palette: {
        H: "#5a5a5a", S: "#e9c19b", s: "#e0b48c", E: "#2a2019", M: "#a0524a",
        A: "#7ea6cc", X: "#8fb4d8", C: "#4a4a50", L: "#5c5c64", G: "#4a4a50",
        P: "#3a3a44", K: "#2a2019"
      },
      small: {
        down: [
          "..HHHHHH..",
          ".HHHHHHHH.",
          ".HSSSSSSH.",
          ".sSESSESs.",
          "..SSMMSS..",
          ".ACXXXXCA.",
          ".ACCXXCCA.",
          ".ACCCCCCA.",
          ".ACLCCCCA.",
          ".SCCCCCCS."
        ],
        up: [
          "..HHHHHH..",
          ".HHHHHHHH.",
          ".HHHHHHHH.",
          ".sHHHHHHs.",
          "..HHHHHH..",
          ".AXXXXXXA.",
          ".ACCCCCCA.",
          ".ACCCCCCA.",
          ".ACCCCCCA.",
          ".SCCCCCCS."
        ],
        side: [
          "...HHHH...",
          "..HHHHHH..",
          "..HHSSSS..",
          "..HsSESS..",
          "...SSSM...",
          "...CCCX...",
          "...CAAX...",
          "...CAAC...",
          "...CAAC...",
          "...CSSC..."
        ]
      },
      bigSide: [
        "................",
        ".....HHHHHH.....",
        "....HHHHHHHH....",
        "....HHHHHHHH....",
        "....HHHSSSSSS...",
        "....HHSSSSESS...",
        "....HsSSSSSSS...",
        "....HsSSSSSSSS..",
        ".....SSSSSMSS...",
        "......XXXXX.....",
        "......CCCCXX....",
        "......CAACX.....",
        "......CAACX.....",
        "......CAACX.....",
        "......CAACC.....",
        "......CAACC.....",
        "......CAACC.....",
        "......CSSCC.....",
        "......CCCCC.....",
        "......PPPPP....."
      ]
    },

    matt: {
      palette: {
        H: "#555555", S: "#e2b48e", s: "#d8a882", E: "#2a2019", M: "#a0524a",
        A: "#1f2a44", X: "#b8c8e8", C: "#1f2a44", L: "#2e3c5e", G: "#4a3420",
        P: "#3f5f8a", K: "#3a2a1a"
      },
      small: {
        down: [
          "...HHHH...",
          ".HHHHHHHH.",
          ".HSSSSSSH.",
          ".sSESSESs.",
          "..SSMMSS..",
          ".ALCXXCLA.",
          ".ACLXXLCA.",
          ".ACCXXCCA.",
          ".ACCXXCCA.",
          ".SCCGGCCS."
        ],
        up: [
          "...HHHH...",
          ".HHHHHHHH.",
          ".HHHHHHHH.",
          ".sHHHHHHs.",
          "..SSSSSS..",
          ".AXCCCCXA.",
          ".ACCCCCCA.",
          ".ACCCCCCA.",
          ".ACCCCCCA.",
          ".SCCCCCCS."
        ],
        side: [
          "...HHHH...",
          "..HHHHHH..",
          "..HSSSSS..",
          "..HsSESS..",
          "...SSSM...",
          "...CCXX...",
          "...CLLX...",
          "...CLLX...",
          "...CLLC...",
          "...CSSG..."
        ]
      },
      bigSide: [
        "................",
        "................",
        ".....HHHHHH.....",
        "....HHHHHHHH....",
        "....HHSSSSSSS...",
        "....HSSSSSESS...",
        "....sSSSSSSSS...",
        "....sSSSSSSSSS..",
        ".....SSSSSMSS...",
        "......CCXXX.....",
        "......CCCXX.....",
        "......CLLCX.....",
        "......CLLCX.....",
        "......CLLCX.....",
        "......CLLCX.....",
        "......CLLCC.....",
        "......CLLCC.....",
        "......CSSCC.....",
        "......CCGGC.....",
        "......PPPPP....."
      ]
    }
  };
})();
