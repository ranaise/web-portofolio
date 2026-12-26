import { ArrowUp } from "lucide-react";

export function Footer() {
  return <>
    <a href="#top" className="back-to-top-float" aria-label="Back to top" title="Back to top"><ArrowUp /></a>
    <footer className="site-footer">
      <p className="site-footer-signature">Learning through what I build</p>
      <p className="site-footer-copyright">© 2026 Rafa&apos;na&apos;ilah Septia</p>
    </footer>
  </>;
}
