// Independent selections and reviews. Publisher sources are in GAME-MEDIA.md.
export const collections = [
  {
    title: "One more round",
    cover: { src: "/games/library/brawl-stars.webp", title: "Brawl Stars", width: 720, height: 542 },
    intro: "Short rounds with room to try a new tactic.",
    picks: [
      ["Brawl Stars", "A rematch is a chance to try a different route through the same map."],
      ["2048", "One swipe can trap your biggest tile. On the next board, try keeping it in a corner."],
      ["Fruit Ninja", "Wait a beat and a single slice can catch three pieces of fruit."],
      ["Subway Surfers", "Once you know when to jump, you can start chasing the trickier coin trails."],
    ],
  },
  {
    title: "Game night",
    cover: { src: "/games/library/among-us.webp", title: "Among Us", width: 920, height: 517 },
    intro: "For friends who like talking their way through a game.",
    picks: [
      ["Among Us", "Ask two friends where they were when the lights went out. See if their stories match."],
      ["It Takes Two", "You each have different tools, so it helps to describe what you can do before you try a puzzle."],
      ["A Way Out", "You can see both sides of the escape on screen. A quick countdown helps you move together."],
      ["Gartic.io", "A wildly wrong guess sometimes tells the artist exactly what’s missing."],
    ],
  },
  {
    title: "At my own pace",
    cover: { src: "/games/library/hay-day.webp", title: "Hay Day", width: 920, height: 483 },
    intro: "Small routines I can fit into a quiet break.",
    picks: [
      ["Hay Day", "I’d start with planting and harvesting. Timed deliveries can wait."],
      ["Cats & Soup", "Pick a cooking station to upgrade and watch the cats get back to work."],
      ["Animal Crossing", "A short walk to look for something new to collect is enough for one visit."],
    ],
  },
] as const;

export const reviews = [
  {
    title: "Among Us",
    image: "/games/library/among-us-task.webp",
    alt: "The card swipe task in Among Us",
    genre: "Social deduction",
    mechanic: "Compare stories and vote on suspected impostors",
    theme: "Sabotage aboard a spaceship",
    mode: "Multiplayer",
    audience: "Check the chat settings for games with strangers. Players can deceive and eliminate each other.",
    rationale: "Swiping a card looks like a routine co-op task. The catch is that an impostor can stand at the reader and pretend. I’d lead with social deduction because you have to decide who to trust.",
  },
  {
    title: "Good Pizza, Great Pizza",
    image: "/games/library/good-pizza-great-pizza.webp",
    alt: "The storefront in Good Pizza, Great Pizza",
    genre: "Restaurant simulation",
    mechanic: "Read orders, portion toppings and manage costs",
    theme: "A neighborhood pizzeria",
    mode: "Single player",
    audience: "Some orders take careful reading, and customers lose patience while they wait.",
    rationale: "The art feels cozy, but each topping costs money and customers are waiting. I’d list it under restaurant simulation and keep cozy as a mood tag.",
  },
] as const;
