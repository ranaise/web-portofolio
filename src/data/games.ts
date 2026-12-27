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

// Each folder uses the first eight characters of the published Sekai version ID.
const starpatchMedia = "/games/starpatch-b26daf99";
const frostbiteMedia = "/games/frostbite-70691d1c";

export const games: Game[] = [
  {
    slug: "starpatch",
    title: "Starpatch: Cats vs Bugs!",
    shortTitle: "Starpatch",
    gameplay: "Lane defense",
    description: [
      "Line up a crew of cats to stop waves of bugs.",
      "Bolt fires down a single lane, while Sunny generates energy for your next recruit.",
    ],
    playUrl: "https://sekai.ai/play/9fd08a82-8ff9-4cb0-b069-e2dcbf342ca8",
    thumbnail: `${starpatchMedia}/cover.webp`,
    video: `${starpatchMedia}/gameplay.mp4`,
    screenshots: [
      `${starpatchMedia}/arcade.webp`,
      `${starpatchMedia}/story-map.webp`,
      `${starpatchMedia}/crew.webp`,
    ],
  },
  {
    slug: "frostbite",
    title: "Frostbite: Run for Your Life!",
    shortTitle: "Frostbite",
    gameplay: "Endless runner",
    description: [
      "Snowboard down Frozen Summit as Ember, an Arctic fox on the run from a yeti.",
      "Duck under gates, lean into sharp turns and ride zip lines across the gaps.",
    ],
    playUrl: "https://sekai.ai/play/869cf6a8-10b6-4461-93f4-32080412df04",
    thumbnail: `${frostbiteMedia}/cover.webp`,
    video: `${frostbiteMedia}/gameplay.mp4`,
    screenshots: [
      `${frostbiteMedia}/jump.webp`,
      `${frostbiteMedia}/zipline.webp`,
      `${frostbiteMedia}/ember.webp`,
    ],
  },
];
