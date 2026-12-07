import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk } from "lucide-react";
import QueryLab from "@/components/QueryLab";
import { education, experiences, projects, publications } from "@/lib/portfolio";

const featured = [projects[1], projects[2], projects[5]];
const projectTopics = ["Computer vision · Logistics", "NLP · Offline inference", "Computer vision · Edge ML"];
const github = "https://github.com/CoderFatherBB";
const linkedin = "https://www.linkedin.com/in/bhavin-baldota-103553234/";
const email = "mailto:bhavinbaldota15@gmail.com";

export default function Home() {
  return (
    <div className="field-site" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="field-header field-wrap">
        <a className="field-brand" href="#top">
          <span className="brand-mark"><Asterisk size={26} strokeWidth={2.4} aria-hidden /></span>
          <span>Bhavin Baldota</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#research">Research</a>
          <a href="#experience">Experience</a>
        </nav>
        <a className="header-contact" href={email}>Get in touch <ArrowUpRight size={15} aria-hidden /></a>
      </header>

      <main id="main">
        <div className="field-hero field-wrap">
          <div className="hero-copy">
            <p className="field-label hero-label"><span /> Applied AI / Engineering</p>
            <h1>Bhavin<br />Baldota<span>.</span></h1>
            <p className="hero-statement">I build AI systems people can <em>actually use.</em></p>
            <p className="hero-description">Lead Software Engineer at <strong>Persistent Systems</strong>, working on multi-agent systems, conversational analytics, and applied ML.</p>
            <div className="hero-actions">
              <a className="field-primary" href="#work">Explore my work <ArrowDown size={16} aria-hidden /></a>
              <a className="field-text-link" href={github}>GitHub <ArrowUpRight size={15} aria-hidden /></a>
            </div>
          </div>
          <QueryLab />
        </div>

        <div className="field-index field-wrap" aria-label="Areas of work">
          <span className="field-label">Areas of work</span>
          <a href="#case-study">01 <span>Agentic systems</span></a>
          <a href="#projects">02 <span>Applied ML</span></a>
          <a href="#research">03 <span>Published research</span></a>
        </div>

        <section id="work" className="field-section field-wrap">
          <div className="section-heading">
            <p className="field-label">01 / Portfolio</p>
            <h2>Selected work<span>.</span></h2>
          </div>
          <article id="case-study" className="case-study">
            <div className="case-copy">
              <p className="field-label">Persistent Systems / Enterprise GenAI</p>
              <h3>From a question<br />to a chart.</h3>
              <p>How do you give business teams access to useful answers when the data they need lives in a database? I helped build a conversational analytics workflow that turns a plain-language question into SQL and visualizes the result.</p>
              <a className="field-text-link" href="#lab">Try the sample workflow <ArrowUpRight size={16} aria-hidden /></a>
            </div>
            <div className="case-architecture">
              <p className="field-label">Workflow / My contributions</p>
              <dl>
                <div><dt>01</dt><dd><strong>Ground the question</strong><span>Interpret the request and retrieve relevant schema context.</span></dd></div>
                <div><dt>02</dt><dd><strong>Generate the query</strong><span>Use database-aware prompts to produce SQL through a FastAPI service.</span></dd></div>
                <div><dt>03</dt><dd><strong>Explain the result</strong><span>Summarize returned data and generate charts with a Python visualization engine.</span></dd></div>
              </dl>
            </div>
          </article>

          <div id="projects" className="project-grid">
            {featured.map((project, index) => (
              <article className="project-card" key={project.repo}>
                <div className={`project-figure project-figure-${index}`} aria-hidden="true">
                  {index === 0 && <><i /><i /><i /><b>GPS</b></>}
                  {index === 1 && <><i /><i /><i /><b>Aa</b></>}
                  {index === 2 && <><i /><i /><i /><b>CV</b></>}
                </div>
                <div className="project-copy">
                  <p className="field-label">{projectTopics[index]}</p>
                  <h3><a href={project.repo}>{project.name} <ArrowUpRight size={18} aria-hidden /></a></h3>
                  <p>{project.description}</p>
                  <small>{project.tech.join(" / ")}</small>
                </div>
              </article>
            ))}
          </div>
          <details className="project-archive">
            <summary>More projects</summary>
            {projects.filter((project) => !featured.includes(project)).map((project) => (
              <article key={project.repo}>
                <h3><a href={project.repo}>{project.name} <ArrowUpRight size={15} aria-hidden /></a></h3>
                <p>{project.description}</p>
              </article>
            ))}
          </details>
        </section>

        <section id="research" className="research-band">
          <div className="field-section field-wrap">
            <div className="section-heading">
              <p className="field-label">02 / Publications</p>
              <h2>Research<span>.</span></h2>
            </div>
            {publications.map((publication, index) => (
              <article className="research-row" key={publication.link}>
                <div className="research-count">
                  <strong>{index === 0 ? "3,992" : "5,798"}</strong>
                  <span className="field-label">Dataset images</span>
                </div>
                <div>
                  <p className="field-label">{publication.publisher} / {publication.date}</p>
                  <h3>{publication.title}</h3>
                  <p>{publication.description}</p>
                </div>
                <a className="field-text-link" href={publication.link}>Read paper <ArrowUpRight size={16} aria-hidden /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="field-section field-wrap">
          <div className="section-heading">
            <p className="field-label">03 / Background</p>
            <h2>Experience<span>.</span></h2>
          </div>
          <div className="career-list">
            {experiences.map((experience, index) => (
              <details key={experience.id} open={index === 0}>
                <summary><span>{experience.company}</span><span>{experience.role}</span><time>{experience.date}</time></summary>
                <div className="career-detail">
                  <p>{experience.description}</p>
                  <ul>{experience.metrics.map((metric) => <li key={metric}>{metric}</li>)}</ul>
                  <p className="field-label">{experience.skills.join(" / ")}</p>
                </div>
              </details>
            ))}
          </div>
          <details className="project-archive" id="education">
            <summary>Education</summary>
            {education.map((entry) => (
              <article key={entry.institution}>
                <h3>{entry.institution}</h3>
                <p>{entry.degree} · {entry.date} · {entry.grade}</p>
              </article>
            ))}
          </details>
        </section>
      </main>

      <footer className="field-footer" id="contact">
        <div className="field-wrap">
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
