import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./games.css";

export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return <><Navbar /><main className="route-page games-page">{children}</main><Footer /></>;
}
