import { useEffect, useState } from "react";
import PortfolioTerminal from "../components/PortfolioTerminal";

const themeKey = "portfolio-theme";
type Theme = "latte" | "mocha";

function getInitialTheme(): Theme {
  try {
    const savedTheme = localStorage.getItem(themeKey);
    if (savedTheme === "latte" || savedTheme === "mocha") return savedTheme;
  } catch {
    // Storage may be unavailable depending on browser settings.
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "mocha" : "latte";
}

const oracleWork = {
  title: "Oracle data integration",
  category: "Data engineering",
  result: "20M+ rows",
  description:
    "Built a VB.NET ETL pipeline that streamed Oracle data across 12+ datasets, delivered exports over SFTP, and reconciled row counts on daily runs with retries and failure alerts.",
};

const work = [
  {
    title: "E-commerce disclosure publishing",
    category: "Workflow automation",
    result: "30 min → 1 min",
    steps: [
      "Upload a plain-text file",
      "Convert the text to HTML",
      "Publish to test or production",
    ],
    description:
      "The previous publishing workflow took about 30 minutes. I built a tool that converts an uploaded plain-text file to HTML and lets staff publish it to test or production with a button.",
  },
  {
    title: "SQL Server data exports",
    category: "Data integration",
    result: "Daily CSV files",
    steps: [
      "Export SQL Server records to CSV in C#",
      "Store the CSVs in Google Cloud Storage",
      "Agencies import the files into Google Ads",
    ],
    description:
      "Built a daily C# workflow that turns SQL Server records into CSVs. The files are uploaded to Google Cloud Storage so agencies can import them into Google Ads.",
  },
];

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;
const githubUrl = "https://github.com/Siddharth-Chhatbar";
const emailUrl = "mailto:siddharth3901@gmail.com";

export default function ProgrammingPage() {
  const [theme, setTheme] = useState(getInitialTheme);
  const dark = theme === "mocha";

  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    document.getElementById(sectionId)?.scrollIntoView();
  }, []);

  function toggleTheme() {
    const nextTheme = dark ? "latte" : "mocha";
    setTheme(nextTheme);
    try {
      localStorage.setItem(themeKey, nextTheme);
    } catch {
      // The theme still works for the current page.
    }
  }

  return (
    <div
      data-theme={theme}
      className="portfolio min-h-dvh bg-terminal-crust text-terminal-text"
    >
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="portfolio-header border-b border-terminal-border">
        <div className="site-width site-header">
          <a href="#main" className="wordmark">
            <span aria-hidden="true">&gt;_</span> Siddharth Chhatbar
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#terminal">Terminal</a>
            <a href="#contact">Contact</a>
          </nav>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={`Theme: ${dark ? "Mocha. Switch to Latte (light)" : "Latte. Switch to Mocha (dark)"}`}
          >
            <span aria-hidden="true">{dark ? "☾" : "☀"}</span>{" "}
            {dark ? "Mocha" : "Latte"}
          </button>
        </div>
      </header>

      <main id="main" className="site-width" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-role text-terminal-accent">
              Backend .NET developer
            </p>
            <h1 id="hero-title">
              Siddharth
              <br />
              Chhatbar<span>.</span>
            </h1>
            <p className="hero-intro">
              I build .NET data integrations and e-commerce tools that cut
              manual work.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                className="action action-primary"
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                View résumé <span aria-hidden="true">↗</span>
                <span className="sr-only"> (PDF, new tab)</span>
              </a>
              <a className="action action-secondary" href="#work">
                Selected work <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <aside className="profile-panel" aria-label="Developer profile">
            <div className="panel-bar">
              <span aria-hidden="true" className="text-terminal-accent">
                $
              </span>{" "}
              whoami
            </div>
            <dl>
              <div>
                <dt>Current role</dt>
                <dd>Software Developer, TechnoPro IT</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Takamatsu, Japan · Open to relocation</dd>
              </div>
              <div>
                <dt>Core stack</dt>
                <dd>C# · VB.NET · Oracle · SQL Server</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section
          id="work"
          className="site-section"
          aria-labelledby="work-title"
        >
          <div className="work-heading">
            <h2 id="work-title" className="section-title">
              Selected work
            </h2>
            <a href="#public-work">
              Multiplayer Pong <span aria-hidden="true">↓</span>
            </a>
          </div>
          <article className="work-card featured-work">
            <div>
              <p className="mono-label text-terminal-muted">
                {oracleWork.category}
              </p>
              <h3>{oracleWork.title}</h3>
              <p className="work-result">{oracleWork.result}</p>
              <p className="work-description">{oracleWork.description}</p>
              <details className="project-detail">
                <summary>How daily exports worked</summary>
                <p>
                  I configured full and filtered exports across datasets and
                  paginated the initial load. Daily runs used timestamps to find
                  changes. After delivery, I reconciled row counts between
                  Oracle and the destination.
                </p>
              </details>
            </div>
            <figure className="pipeline">
              <figcaption>Oracle export pipeline</figcaption>
              <ol>
                <li>
                  <strong>Read</strong>
                  <span>
                    Oracle
                    <br />
                    12+ datasets
                  </span>
                </li>
                <li>
                  <strong>Package</strong>
                  <span>
                    Split CSVs
                    <br />
                    ZIP files
                  </span>
                </li>
                <li>
                  <strong>Deliver</strong>
                  <span>
                    SFTP
                    <br />
                    b→dash
                  </span>
                </li>
              </ol>
              <p>
                <span aria-hidden="true">↳</span> Verify row counts and alert on
                failure
              </p>
            </figure>
          </article>
          <div className="work-grid">
            {work.map(({ title, category, result, description, steps }) => (
              <article key={title} className="work-card">
                <p className="mono-label text-terminal-muted">{category}</p>
                <h3>{title}</h3>
                <p className="work-result">{result}</p>
                <p className="work-description">{description}</p>
                <ol className="work-steps" aria-label={`${title} workflow`}>
                  {steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
          <div id="public-work" className="public-projects">
            <h3 className="public-projects-title">Public project</h3>
            <article className="project-row">
              <div>
                <h4>Multiplayer Pong</h4>
                <p>
                  Used TCP sockets to synchronize game state, paddle movement,
                  and scoring across clients.
                </p>
                <ul className="project-flow" aria-label="Multiplayer network">
                  <li>Client</li>
                  <li>TCP server</li>
                  <li>Client</li>
                </ul>
              </div>
              <a
                className="action action-secondary"
                href="https://github.com/Siddharth-Chhatbar/Multiplayer-Pong"
              >
                View repository <span aria-hidden="true">↗</span>
                <span className="sr-only"> for Multiplayer Pong</span>
              </a>
            </article>
          </div>
        </section>

        <section
          id="terminal"
          className="site-section"
          aria-labelledby="terminal-title"
        >
          <h2 id="terminal-title" className="section-title">
            Terminal
          </h2>
          <PortfolioTerminal />
        </section>

        <section
          id="contact"
          className="site-section contact-section"
          aria-labelledby="contact-title"
        >
          <div>
            <h2 id="contact-title" className="section-title">
              Get in touch
            </h2>
            <a className="contact-email" href={emailUrl}>
              siddharth3901@gmail.com
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              className="action action-secondary"
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Résumé <span aria-hidden="true">↗</span>
              <span className="sr-only"> (PDF, new tab)</span>
            </a>
            <a
              className="action action-secondary"
              href="https://www.linkedin.com/in/siddharth-chhatbar-74591a1a4/"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a className="action action-secondary" href={githubUrl}>
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="border-t border-terminal-border">
        <div className="site-width site-footer">
          <span>Siddharth Chhatbar</span>
          <span>
            Computing Science, University of Alberta · AWS Certified Cloud
            Practitioner
          </span>
        </div>
      </footer>
    </div>
  );
}
