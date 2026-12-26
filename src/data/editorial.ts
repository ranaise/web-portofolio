// Independent portfolio samples.
export const collections = [
  {
    title: "One More Round",
    image: "/games/art/fruit.webp",
    intro: "Quick retries when you know exactly which move you’d change.",
    picks: [
      ["2048", "A crowded board makes the cost of one careless swipe obvious."],
      ["Fruit Ninja", "Missing a combo gives you a reason to change the angle of your next slice."],
      ["Subway Surfers", "A collision tells you exactly which jump you timed too late."],
    ],
  },
  {
    title: "Better Together",
    image: "/games/art/together.webp",
    intro: "For friends who like solving puzzles or guessing each other’s drawings.",
    picks: [
      ["It Takes Two", "Different abilities give each partner a piece of the solution."],
      ["A Way Out", "A split screen lets you watch your partner and time a shared escape."],
      ["Gartic.io", "The first few guesses tell the artist what to draw next."],
    ],
  },
  {
    title: "Time to Unwind",
    image: "/games/art/farm.webp",
    intro: "Quiet routines you can pick up again whenever you like.",
    picks: [
      ["Cats & Soup", "Watch the cats cook, upgrade a station and let the kitchen run."],
      ["Animal Crossing", "A walk to find something new for your collection can be enough for one visit."],
      ["Hay Day", "Plant a crop and come back when it’s ready. Timed deliveries can stay optional."],
    ],
  },
] as const;

export const reviews = [
  {
    title: "Among Us",
    image: "/games/art/clues.webp",
    genre: "Social deduction",
    mechanic: "Discuss evidence and vote on suspected impostors",
    theme: "Sabotage aboard a spaceship",
    mode: "Multiplayer",
    audience: "Check how chat is configured when strangers can join. Deception and cartoon eliminations are part of play.",
    rationale: "The task list looks like co-op. But in a meeting, the person who helped you might be lying. That’s why I’d lead with social deduction.",
  },
  {
    title: "Good Pizza, Great Pizza",
    image: "/games/art/pizza.webp",
    genre: "Restaurant simulation",
    mechanic: "Interpret orders, portion toppings and manage costs",
    theme: "A neighborhood pizzeria",
    mode: "Single player",
    audience: "Flag reading and time pressure for players looking for a completely unhurried session.",
    rationale: "I’d use cozy for the art style. You still have to read orders quickly and watch what each topping costs, so restaurant simulation fits the play itself.",
  },
] as const;
