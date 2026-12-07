import { ArrowRight, ArrowUpRight, Asterisk } from "lucide-react";
import SwarmLayer from "@/components/SwarmLayer";
import ProjectIndex from "@/components/ProjectIndex";
import StudioHero from "@/components/StudioHero";
import { education, experiences, publications } from "@/lib/portfolio";

const github = "https://github.com/CoderFatherBB";
const linkedin = "https://www.linkedin.com/in/bhavin-baldota-103553234/";
const email = "mailto:bhavinbaldota15@gmail.com";


const timeline = [
  ...experiences.map((job) => ({
    title: job.role, subtitle: job.company, kind: "Experience", date: job.date,
    start: job.start, current: job.id === "persistent", description: job.description,
    highlights: job.metrics, skills: job.skills,
  })),
  ...education.map((school) => ({
    title: school.degree, subtitle: school.institution, kind: "Education", date: school.date,
    start: school.start, current: false, description: school.grade,
    highlights: [], skills: school.skills,
  })),
].sort((a, b) => b.start.localeCompare(a.start));

export default function Home() {
  return (
    <div className="field-site" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="field-header field-wrap">
              <SwarmLayer tool="Link" />
        <a className="field-brand" href="#top">
          <span className="brand-mark"><Asterisk size={26} strokeWidth={2.4} aria-hidden /></span>
          <span>Bhavin Baldota</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Timeline</a>
          <a href="#research">Research</a>
          <a href="#projects">Projects</a>
        </nav>
        <a className="header-contact" href={email}>Get in touch <ArrowUpRight size={15} aria-hidden /></a>
      </header>

      <main id="main">
        <StudioHero />

        <section id="about" className="field-wrap about-section">
          <div className="section-heading"><SwarmLayer tool="Type" /><h2>About me<span>.</span></h2></div>
          <div className="about-copy">
            <SwarmLayer tool="Compose" />
            <p>My published datasets document river potholes and coconut tree diseases. I’ve also worked with sound at DRDO, delivery images at Provilac, and enterprise databases at Persistent Systems.</p>
            <p>Today I build conversational analytics tools. My work connects the question someone asks to the database schema, the SQL query, and the chart they use to understand the answer.</p>
          </div>
        </section>

        <section id="experience" className="field-section field-wrap">
          <div className="section-heading"><SwarmLayer tool="Type" /><h2>Experience &amp; education<span>.</span></h2></div>
          <ol className="life-timeline">
            {timeline.map((entry) => (
              <li key={entry.title + entry.date}>
                <details open={entry.current}>
                  <summary>
                    <span className="timeline-date">{entry.date}</span>
                    <span className="timeline-info"><small>{entry.kind}</small><strong>{entry.title}</strong><span>{entry.subtitle}</span></span>
                    <span className="timeline-expand" aria-hidden="true">+</span>
                    <SwarmLayer tool="Index" />
                  </summary>
                  <div className="timeline-detail">
                    <SwarmLayer tool="Type" />
                    <p>{entry.description}</p>
                    {entry.highlights.length > 0 && <ul>{entry.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
                    <p className="timeline-skills">{entry.skills.join(" · ")}</p>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </section>

        <section id="research" className="research-band">
          <div className="field-section field-wrap">
            <div className="section-heading">
              <SwarmLayer tool="Type" />
              <h2>Research<span>.</span></h2>
            </div>
            {publications.map((publication, index) => (
              <article className="research-row" key={publication.link}>
              <SwarmLayer tool="Index" />
                <div className="research-count">
                  <strong>{index === 0 ? "3,992" : "5,798"}</strong>
                  <span className="field-label">Dataset images</span>
                </div>
                <div>
                  <p className="field-label">{publication.publisher} / {publication.date}</p>
                  <h3>{publication.title}</h3>
                  <details className="paper-abstract"><summary>Dataset notes</summary><p>{publication.description}</p></details>
                </div>
                <a className="field-text-link" href={publication.link}>Read paper <ArrowUpRight size={16} aria-hidden /></a>
              </article>
            ))}
          </div>
        </section>

        <div className="field-wrap field-section"><ProjectIndex /></div>
      </main>

      <footer className="field-footer" id="contact">
        <div className="field-wrap">
              <SwarmLayer tool="Link" />
          <p className="field-label">Contact</p>
          <h2>Let’s talk<span>.</span></h2>
          <a className="footer-mail" href={email}>bhavinbaldota15@gmail.com <ArrowRight size={20} aria-hidden /></a>
          <div className="footer-links">
            <a href={linkedin}>LinkedIn <ArrowUpRight size={15} aria-hidden /></a>
            <a href={github}>GitHub <ArrowUpRight size={15} aria-hidden /></a>
            <a href="https://www.youtube.com/@YourFatherAI">YouTube <ArrowUpRight size={15} aria-hidden /></a>
            <a href="https://www.instagram.com/yourfather_ai/">Instagram <ArrowUpRight size={15} aria-hidden /></a>
            <a className="back-link" href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
