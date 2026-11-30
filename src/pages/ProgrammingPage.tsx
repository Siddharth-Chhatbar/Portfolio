import { useEffect, useState } from "react";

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
  title: "Oracle-to-b→dash ETL pipeline",
  category: "Data engineering",
  result: "20M+ rows in the initial load",
  description:
    "Built a configuration-driven VB.NET pipeline that exports data from 12+ Oracle datasets, packages split CSVs into ZIP files, and delivers them to b→dash over SFTP. Daily runs include retries, row-count reconciliation, and failure alerts.",
};

const work = [
  {
    title: "E-commerce disclosure publishing tool",
    category: "Workflow automation",
    result: "30 min → 1 min per update",
    steps: [
      "Upload a plain-text file",
      "Convert the text to HTML",
      "Publish to test or production",
    ],
    description:
      "Replaced a manual publishing process with a self-service tool. Staff upload a plain-text file, and the tool converts it to HTML for one-click publishing to test or production.",
  },
  {
    title: "SQL Server exports for Google Ads",
    category: "Data integration",
    result: "Daily CSV files",
    steps: [
      "Export SQL Server records to CSV in C#",
      "Store the CSVs in Google Cloud Storage",
      "Agencies import the files into Google Ads",
    ],
    description:
      "Built a scheduled C# workflow that reads SQL Server records and generates daily CSVs. Agencies import the files into Google Ads from Google Cloud Storage.",
  },
];

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;
const githubUrl = "https://github.com/Siddharth-Chhatbar";
const emailUrl = "mailto:siddharth3901@gmail.com";

export default function ProgrammingPage() {
  const [theme, setTheme] = useState(getInitialTheme);
  const dark = theme === "mocha";
  const logoUrl = `${import.meta.env.BASE_URL}logo-${theme}.png`;

  useEffect(() => {
    document.querySelector("link[rel='icon']")?.setAttribute("href", logoUrl);
  }, [logoUrl]);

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
            <img src={logoUrl} alt="" width={24} height={24} />
            Siddharth Chhatbar
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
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
              I build .NET data pipelines and internal tools that automate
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
                  I paginated the initial export and used timestamps to pick up
                  changed records on daily runs. After delivery, I reconciled
                  row counts between Oracle and b→dash.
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
                  Built a networked Pong game that uses TCP sockets to
                  synchronize game state, paddle movement, and scoring across
                  clients.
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
