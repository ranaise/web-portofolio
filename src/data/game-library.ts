export type LibraryEntry = {
  title: string;
  genres: string[];
  gameplay: string[];
  modes?: string[];
  theme?: string;
  mechanic?: string;
  current?: boolean;
  url?: string;
  highestRank?: string;
  platform?: boolean;
  includes?: string[];
};

export const currentGames = {
  mobileLegends: {
    title: "Mobile Legends: Bang Bang", genres: ["MOBA", "Strategy"],
    gameplay: ["Competitive", "Team play"], modes: ["Multiplayer"],
    url: "https://www.mobilelegends.com/", highestRank: "Mythical Honor",
  },
  sekai: { title: "Sekai", genres: [], gameplay: [], platform: true, url: "https://sekai.ai/" },
  roblox: { title: "Roblox", genres: [], gameplay: [], platform: true, url: "https://www.roblox.com/" },
} satisfies Record<string, LibraryEntry>;

export const library: LibraryEntry[] = [
  ...Object.values(currentGames).map(game => ({ ...game, current: true })),
  { title: "Plato", genres: ["Casual"], gameplay: ["Social"], platform: true, includes: ["Werewolf", "Ludo", "Bowling", "Draw It", "Table Soccer"] },
  { title: "Finch", genres: ["Cozy"], gameplay: ["Self-care"], mechanic: "Completing daily goals" },
  { title: "Chess / Chess.com", genres: ["Strategy"], gameplay: ["Competitive", "Turn-based"] },
  { title: "PUBG Mobile", genres: ["Battle royale", "Survival"], gameplay: ["Competitive"] },
  { title: "Honor of Kings", genres: ["MOBA", "Strategy"], gameplay: ["Competitive", "Team play"] },
  { title: "Hay Day", genres: ["Simulation", "Cozy"], gameplay: ["Management"], theme: "Farming" },
  { title: "Brawl Stars", genres: ["Action"], gameplay: ["Competitive", "Team play"] },
  { title: "Among Us", genres: ["Social deduction"], gameplay: ["Social", "Team play"], modes: ["Multiplayer"] },
  { title: "It Takes Two", genres: ["Adventure", "Puzzle"], gameplay: ["Co-op"], modes: ["Two players"] },
  { title: "A Way Out", genres: ["Adventure", "Action"], gameplay: ["Co-op"], modes: ["Two players"] },
  { title: "Block Blast", genres: ["Puzzle", "Casual"], gameplay: ["Placement"] },
  { title: "Candy Crush", genres: ["Puzzle", "Casual"], gameplay: ["Matching"] },
  { title: "Cooking Mama", genres: ["Simulation", "Casual"], gameplay: ["Mini-games"] },
  { title: "Good Pizza, Great Pizza", genres: ["Simulation"], gameplay: ["Management"], theme: "Cooking" },
  { title: "GTA", genres: ["Action", "Adventure"], gameplay: ["Exploration"] },
  { title: "Plants vs. Zombies", genres: ["Strategy"], gameplay: ["Lane defense"] },
  { title: "UNO", genres: ["Card"], gameplay: ["Turn-based", "Social"] },
  { title: "Subway Surfers", genres: ["Arcade", "Casual"], gameplay: ["Endless runner"] },
  { title: "Pou", genres: ["Simulation", "Casual"], gameplay: ["Pet care", "Mini-games"] },
  { title: "Hago", genres: ["Casual"], gameplay: ["Social", "Mini-games"], platform: true },
  { title: "Worms Zone", genres: ["Arcade"], gameplay: ["Competitive"] },
  { title: "Infinity Nikki", genres: ["Adventure", "Cozy"], gameplay: ["Exploration", "Collecting"] },
  { title: "Animal Crossing", genres: ["Simulation", "Cozy"], gameplay: ["Collecting"] },
  { title: "Homescapes", genres: ["Puzzle", "Casual"], gameplay: ["Matching"] },
  { title: "Gartic.io", genres: ["Party"], gameplay: ["Social", "Drawing"] },
  { title: "Temple Run", genres: ["Arcade"], gameplay: ["Endless runner"] },
  { title: "Fruit Ninja", genres: ["Arcade", "Casual"], gameplay: ["Timing"] },
  { title: "2048", genres: ["Puzzle"], gameplay: ["Matching"], mechanic: "Sliding and merging tiles" },
  { title: "Sudoku", genres: ["Puzzle"], gameplay: ["Logic"] },
  { title: "Little Nightmares", genres: ["Adventure", "Horror", "Puzzle"], gameplay: ["Platforming"] },
  { title: "Terraria", genres: ["Adventure", "Survival"], gameplay: ["Exploration", "Crafting", "Co-op"] },
  { title: "Cookie Run", genres: [], gameplay: [] },
  { title: "Project SEKAI", genres: ["Rhythm"], gameplay: ["Timing"] },
  { title: "Piano Tiles", genres: ["Rhythm", "Arcade"], gameplay: ["Timing"] },
  { title: "Magic Tiles 3", genres: ["Rhythm"], gameplay: ["Timing"] },
  { title: "Diner Dash", genres: ["Casual"], gameplay: ["Management", "Timing"] },
  { title: "Cooking Fever", genres: ["Simulation"], gameplay: ["Management", "Timing"] },
  { title: "Cats & Soup", genres: ["Cozy", "Simulation"], gameplay: ["Idle", "Collecting"] },
  { title: "Ludo King", genres: ["Board"], gameplay: ["Turn-based", "Social"] },
  { title: "Monopoly GO!", genres: ["Board", "Casual"], gameplay: ["Collecting", "Social"] },
];
