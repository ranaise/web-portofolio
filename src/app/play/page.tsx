import { pageMetadata } from "@/lib/seo";
import { OrcaGame } from "./orca-game";

export const metadata = pageMetadata({
  path: "/play",
  title: "Orca Drift | Play on Ranaise",
  description: "Play as an orca in an endless Arctic adventure. Leap over fishing nets, dive under boats and slide across the ice in your browser.",
  image: { url: "/games/orca-drift.webp", alt: "Orca Drift, an orca leaping from an Arctic sea at sunrise" },
});

export default function PlayPage() {
  return <OrcaGame />;
}
