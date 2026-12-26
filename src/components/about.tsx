import { educationDetails, quickFacts } from "@/data";
import { Reveal } from "@/components/reveal";

const focusAreas = ["Backend APIs", "AI and LLM tools", "Database design", "Real-time systems", "Cybersecurity", "Mobile applications"];

export function About() {
  return <section id="about" className="section-shell about-section"><header className="about-section-bar"><p className="section-kicker"><span>Profile</span></p></header><div className="about-layout"><Reveal className="about-intro-card"><div><p className="chapter-label">How I work</p><p className="about-lead">I build the APIs behind interactive apps and test what happens on screen.</p></div><div className="about-stat-row"><div><strong>{educationDetails.gpa.split("/")[0]}</strong><span>GPA</span></div><div><strong>7th</strong><span>Semester</span></div><div><strong>AI</strong><span>Focus</span></div></div></Reveal><Reveal delay={.08} className="about-fact-panel"><div className="about-fact-top"><p className="chapter-label">Education</p><span>Telkom University</span></div><h2>{educationDetails.degree}</h2><p className="about-education">S1 Informatika</p><ul>{quickFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul></Reveal></div><Reveal className="about-focus-list"><div className="about-focus-heading"><p className="chapter-label">Core focus</p><p>What I keep practicing through coursework and projects.</p></div><div className="about-focus-pills">{focusAreas.map((item, index) => <span key={item}><small>0{index + 1}</small>{item}</span>)}</div></Reveal></section>;
}
