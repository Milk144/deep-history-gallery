// All the words in the gallery live here, so you can edit text without touching the game code.
// Text in [square brackets] is a placeholder still to be filled in.

window.CONTENT = {
  title: "From Predators to Monsters",
  subtitle: "A Deep History gallery",

  wallText:
    "For most of human history, our ancestors were also prey. For millions of years, big cats, birds of prey, " +
    "and snakes were real dangers to early humans, shaping the primate brain. When people began to imagine " +
    "monsters, they built them from the animals that once hunted them. A lion’s head, an eagle’s talons or " +
    "wings, and a snake’s body were combined into hybrid creatures that carried over the old predators into new " +
    "forms. Those monsters did not stay the same. As humans settled into villages, then cities, then states, they " +
    "put walls between themselves and the predators outside. And similarly, their relationship began to change. " +
    "Monsters who were once only feared became dangers to be warded off, guardians, and symbols of royal and " +
    "divine power. Today, they have even become companions and mascots. This gallery follows that " +
    "transformation across three rooms.",

  characters: {
    dan: { name: "Dan", sprite: "dan", image: null },
    matt: { name: "Matt", sprite: "matt", image: null }
  },

  // Each object: tombstone lines (first line is the title), the description, and its photos.
  // `photos` lists paths inside assets/photos; more than one shows as a carousel in the close-up.
  objects: {
    taung: {
      tombstone: [
        "Taung Child (Taung 1)",
        "<i>Australopithecus africanus</i>",
        "Taung, South Africa",
        "~2.8 mya",
        "Fossilized face, lower jaw, and natural brain endocast",
        "University of the Witwatersrand, Taung 1"
      ],
      description:
        "This small skull belonged to a child of about three years old from roughly 2.8 million years ago. " +
        "In 1924, it was found in a South African limestone quarry, making it the first early human ancestor " +
        "discovered in Africa. At the bottom of the eye sockets, there are small punctures and gouges that " +
        "scientists have matched to damage eagles leave on monkeys they hunt today. Eggshells and a mix of small " +
        "animal bones were also found with the skull, suggesting that the Taung Child was likely carried off by a " +
        "large bird of prey and that our ancestors were once hunted.",
      photos: ["assets/photos/taung.jpg"]
    },
    pyxis: {
      tombstone: [
        "Mycenaean Ivory Pyxis with griffins",
        "Mycenaean, Late Bronze Age",
        "Athens, Greece",
        "~1400 BCE",
        "Ivory",
        "H. 16 cm | Diam. 11.2 cm",
        "Museum of the Ancient Agora, Athens BI 511"
      ],
      description:
        "This circular box was carved from a single piece of ivory in around 1400 BCE. It has handles shaped as " +
        "a fawn and a lion. Around its sides, two griffins attack a herd of deer while another leaps away. The " +
        "griffins were built from the body of a lion and the head and wings of an eagle, both animals that once " +
        "hunted our ancestors. The box was found alongside other luxury goods in 1939 in a richly furnished tomb " +
        "in Athens, likely belonging to a woman in elite society.",
      photos: ["assets/photos/pyxis-1.jpg", "assets/photos/pyxis-2.jpg"]
    },
    lamashtu: {
      tombstone: [
        "Amulet with a Lamashtu demon",
        "Neo-Assyrian or Neo-Babylonian period",
        "Mesopotamia or Iran",
        "Early 1st millennium BCE",
        "Obsidian",
        "5.7 × 4.7 × 0.9 cm",
        "The Metropolitan Museum of Art 1984.348"
      ],
      description:
        "This small obsidian plaque shows Lamashtu who was a Mesopotamian demon believed to attack pregnant women " +
        "and newborns. She has the head of a lion and talons of an eagle. Although she was a feared monster, this " +
        "amulet was protective. A cuneiform spell around her and across the back calls her an “exalted lady” and " +
        "calls upon the gods to drive her away while carved offerings like a comb and spindle were meant to appease " +
        "and send her away. The top has a tab that is broken off, suggesting it was hung or worn on the body. " +
        "The demon Lamashtu was feared, but her image can be harnessed as a tool for protection.",
      photos: ["assets/photos/lamashtu-front.jpg", "assets/photos/lamashtu-back.jpg"]
    },
    ishtar: {
      tombstone: [
        "Mušḫuššu dragon",
        "Neo-Babylonian, reign of Nebuchadnezzar II",
        "Ishtar Gate, Babylon, Iraq",
        "604 BCE - 562 BCE",
        "Molded and glazed baked brick",
        "115.6 × 167 cm",
        "Detroit Institute of Arts 31.25"
      ],
      description:
        "This brick panel originally belonged to Ishtar’s Gate, the ceremonial entrance to Babylon that King " +
        "Nebuchadnezzar II (r. 604–562 BCE) built. On it are mušḫuššu, the sacred animal of the city’s main god, " +
        "Marduk. The mušḫuššu has the head and scales of a snake, the forelegs of a lion, the talons of an eagle, " +
        "and the tail of a scorpion. Their image was repeated across a five-story-tall gate and was a symbol of the " +
        "state’s power.",
      photos: ["assets/photos/ishtar-mushhushshu.jpg", "assets/photos/ishtar-gate.jpg"]
    },
    pokemon: {
      tombstone: [
        "Pokémon Red",
        "Game Freak / Nintendo",
        "Japan",
        "1998 (first released in Japan, 1996)",
        "Plastic, printed paper",
        "6.5 × 5.7 cm"
      ],
      description:
        "This Game Boy cartridge was released in North America in 1998 after debuting in Japan in 1996. It features " +
        "Charizard, a winged, fire-breathing dragon. In the game, players catch wild “pocket monsters” after which " +
        "they can train and battle alongside them. Two Game Boys linked by cable could trade the creatures in order " +
        "to finish a collection of 151, called the Pokédex. Creator Satoshi Tajiri said the game was inspired by his " +
        "childhood of collecting insects in the fields in Tokyo. Here, the predator-hybrid monster is no longer " +
        "something to fear, but a companion and friend.",
      photos: ["assets/photos/pokemon-red.jpg", "assets/photos/pokemon-red-playing.jpg"]
    }
  }
};
