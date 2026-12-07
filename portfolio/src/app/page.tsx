import Image from "next/image";
import { ArrowRight, ArrowUpRight, Asterisk } from "lucide-react";
import SwarmLayer from "@/components/SwarmLayer";
import ProjectIndex from "@/components/ProjectIndex";
import StudioHero from "@/components/StudioHero";
import { education, experiences, publications } from "@/lib/portfolio";

const github = "https://github.com/CoderFatherBB";
const linkedin = "https://www.linkedin.com/in/bhavin-baldota-103553234/";
const email = "mailto:bhavinbaldota15@gmail.com";


function OrganizationLogo({ id }: { id: string }) {
  return <span className="organization-logo"><Image src={`/logos/${id}.png`} alt="" width={72} height={56} /></span>;
}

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
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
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
            <p>I’m an applied AI engineer at Persistent Systems. I build tools that let people ask a question in plain language and explore the data behind the answer.</p>
            <p>Before working on conversational analytics, I used computer vision to check deliveries at Provilac and studied how to locate sounds at DRDO.</p>
          </div>
        </section>

        <section id="experience" className="field-section field-wrap">
          <div className="section-heading"><SwarmLayer tool="Type" /><h2>Experience<span>.</span></h2></div>
          <ol className="life-timeline">
            {experiences.map((entry) => (
              <li key={entry.id}>
                <details open={entry.id === "persistent"}>
                  <summary>
                    <span className="timeline-date">{entry.date}</span>
                    <span className="timeline-org"><OrganizationLogo id={entry.logoId} /><span className="timeline-info"><strong>{entry.role}</strong><span>{entry.company}</span></span></span>
                    <span className="timeline-expand" aria-hidden="true">+</span>
                    <SwarmLayer tool="Index" />
                  </summary>
                  <div className="timeline-detail">
                    <SwarmLayer tool="Type" />
                    <p>{entry.description}</p>
                    {entry.metrics.length > 0 && <ul>{entry.metrics.map((item) => <li key={item}>{item}</li>)}</ul>}
                    <p className="timeline-skills">{entry.skills.join(" · ")}</p>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" className="field-section field-wrap education-section">
          <div className="section-heading"><SwarmLayer tool="Type" /><h2>Education<span>.</span></h2></div>
          <div className="school-list">
            {education.map((school) => (
              <article key={school.institution}>
                <OrganizationLogo id={school.logoId} />
                <div>
                  <small className="timeline-date">{school.date}</small>
                  <h3>{school.institution}</h3>
                  <p>{school.degree}</p>
                  <strong>{school.grade}</strong>
                  <p className="timeline-skills">{school.skills.join(" · ")}</p>
                </div>
                <SwarmLayer tool="Index" />
              </article>
            ))}
          </div>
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
