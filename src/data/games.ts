// Published on Sekai by @29448710. All media comes from the original games.
export interface Game {
  slug: string;
  title: string;
  shortTitle: string;
  gameplay: string;
  description: [string, string];
  playUrl: string;
  thumbnail: string;
  video?: string;
  screenshots: string[];
}

export const games: Game[] = [
  {
    slug: "starpatch",
    title: "Starpatch: Cats vs Bugs!",
    shortTitle: "Starpatch",
    gameplay: "Lane defense",
    description: [
      "Place cats in four lanes to defend your ship.",
      "Choose between more firepower now and more energy for the next wave.",
    ],
    playUrl: "https://sekai.ai/play/9fd08a82-8ff9-4cb0-b069-e2dcbf342ca8",
    thumbnail: "/games/starpatch.webp",
    video: "/games/starpatch.mp4",
    screenshots: ["/games/fight.webp", "/games/brief.webp"],
  },
  {
    slug: "frostbite",
    title: "Frostbite: Run for Your Life!",
    shortTitle: "Frostbite",
    gameplay: "Endless runner",
    description: [
      "Steer a fox down an icy trail to outrun a wolf.",
      "Watch for barriers before you follow a line of coins.",
    ],
    playUrl: "https://sekai.ai/play/869cf6a8-10b6-4461-93f4-32080412df04",
    thumbnail: "/games/frostbite.webp",
    video: "/games/frostbite.mp4",
    screenshots: ["/games/ride.webp", "/games/guide.webp"],
  },
];
