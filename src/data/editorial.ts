// Independent portfolio samples.
export const collections = [
  {
    title: "One More Round",
    intro: "For a few spare minutes, I’d pick a game where you can spot the move you want to try next time.",
    picks: [
      ["2048", "A crowded board makes the cost of one careless swipe obvious."],
      ["Fruit Ninja", "Missing a combo gives you a reason to change the angle of your next slice."],
      ["Subway Surfers", "A collision tells you exactly which jump you timed too late."],
    ],
  },
  {
    title: "Better Together",
    intro: "Three ways to communicate with friends, from planning a move together to trying to read a very rough sketch.",
    picks: [
      ["It Takes Two", "Different abilities give each partner a piece of the solution."],
      ["A Way Out", "A split screen lets you watch your partner and time a shared escape."],
      ["Gartic.io", "The first few guesses tell the artist what to draw next."],
    ],
  },
  {
    title: "A Little Time to Unwind",
    intro: "Small routines that can wait for you. Each of these offers a natural stopping point without a score to chase.",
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
    genre: "Social deduction",
    mechanic: "Discuss evidence and vote on suspected impostors",
    theme: "Sabotage aboard a spaceship",
    mode: "Multiplayer",
    audience: "Check how chat is configured when strangers can join. Deception and cartoon eliminations are part of play.",
    rationale: "A space setting and a list of shared tasks suggest co-op. That tag alone hides the conflict between roles. What matters in a meeting is whether the group trusts your account of the round.",
  },
  {
    title: "Good Pizza, Great Pizza",
    genre: "Restaurant simulation",
    mechanic: "Interpret orders, portion toppings and manage costs",
    theme: "A neighborhood pizzeria",
    mode: "Single player",
    audience: "Flag reading and time pressure for players looking for a completely unhurried session.",
    rationale: "The illustrations make cozy a useful mood tag. Customers lose patience while you work, though, and the cost of each topping affects your earnings. Simulation better describes what the player manages.",
  },
] as const;
