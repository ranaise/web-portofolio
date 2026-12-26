// Verified against the published list for Sekai @29448710. Media captured
// from the creator's game builds. Only use public share links for playUrl.
export const creator = { name: "RAFA'NA'ILAH SEPTIA", account: "@29448710", platform: "Sekai" };

export interface Game {
  slug: string;
  title: string;
  description: [string, string];
  playUrl?: string;
  thumbnail: string;
  video?: string;
  screenshots: { src: string; caption: string }[];
  genre: string;
  gameplay: string;
  theme: string;
  mode: string;
  mechanic: string;
  considerations: string;
  controls: string;
  loop: string;
  design: string;
  progression: string;
  testing?: string;
  iteration?: string;
}

export const games: Game[] = [
  {
    slug: "starpatch",
    playUrl: "https://sekai.ai/play/9fd08a82-8ff9-4cb0-b069-e2dcbf342ca8",
    title: "Starpatch: Cats vs Bugs!",
    description: [
      "Place cats in the path of incoming bugs to protect the last seed ship.",
      "Spend energy on a shooter now or save it for Volt, a cat that generates more energy for later waves.",
    ],
    thumbnail: "/games/starpatch.webp",
    video: "/games/starpatch.mp4",
    screenshots: [
      { src: "/games/brief.webp", caption: "The first mission pairs a Mite with its counter, Blitz." },
      { src: "/games/fight.webp", caption: "Volt supplies energy while Blitz guards two of the four lanes." },
    ],
    genre: "Strategy",
    gameplay: "Lane defense",
    theme: "A feline crew in space",
    mode: "Single player",
    mechanic: "Placing and upgrading units with a shared energy supply",
    considerations: "Cartoon combat and several lanes to watch at once.",
    controls: "Tap a crew card, then an empty tile. Select a deployed cat to upgrade, move or sell it.",
    loop: "Scout the incoming swarm, pick a crew and cover the threatened lanes. Defeating bugs charges Pulse, which hits and slows the whole swarm.",
    design: "The forecast shows a counter for each bug before launch. In the first mission, Blitz shoots straight up a lane. A warning on a different lane turns that simple rule into a choice about where to spend energy.",
    progression: "The story spans 15 missions across three chapters. New recruits expand the crew, but only five can launch together. Endless Arcade replaces the story objectives with successive waves.",
  },
  {
    slug: "frostbite",
    playUrl: "https://sekai.ai/play/869cf6a8-10b6-4461-93f4-32080412df04",
    title: "Frostbite: Run for Your Life!",
    description: [
      "Steer a fox down a snowy trail, jumping barriers and collecting coins.",
      "Chasing a trail of coins can leave you in the wrong lane for a sharp turn or a sudden barrier.",
    ],
    thumbnail: "/games/frostbite.webp",
    video: "/games/frostbite.mp4",
    screenshots: [
      { src: "/games/guide.webp", caption: "The controls guide pairs each gesture with its effect." },
      { src: "/games/ride.webp", caption: "The coin trail leads toward a jump on Pine Pass." },
    ],
    genre: "Arcade",
    gameplay: "Endless runner",
    theme: "Winter chase",
    mode: "Single player",
    mechanic: "Timing jumps and lane changes on a moving course",
    considerations: "Fast forward motion, sudden obstacles and a wolf chase.",
    controls: "Drag to steer or swipe sideways to turn. Swipe up to jump, again to jump higher, or down to slide or land early.",
    loop: "Read the arrows, line up with a gap and collect coins on the way through. A full meter of 24 coins lets you trigger Boost.",
    design: "The same downward swipe has two uses. On the ground it sends the fox into a slide. In the air it cuts a jump short, giving the player a way to recover before the next barrier.",
    progression: "Speed builds with distance. When the wolf gives chase, clearing three obstacles without help puts space between you and the wolf again.",
  },
];
