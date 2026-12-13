import { useOutletContext } from "react-router";
import ContactEmail from "../ContactEmail";
import explorerDark from "../assets/file-explorer-dark.png";
import explorerLight from "../assets/file-explorer-light.png";
import type { Theme } from "../SiteLayout";

const oracleWork = {
  title: "Oracle to b→dash ETL pipeline",
  category: "Data engineering",
  result: "20M+ rows in the initial load",
  description:
    "I built a configurable VB.NET pipeline that syncs Oracle data with b→dash. After the initial load, daily runs export only new and changed records.",
};

const work = [
  {
    title: "E-commerce disclosure publishing tool",
    category: "Workflow automation",
    result: "30 min → 1 min per update",
    description:
      "Staff can now upload plain text and publish disclosures to test or production with one click. The tool handles the HTML conversion.",
  },
  {
    title: "SQL Server exports for Google Ads",
    category: "Data integration",
    result: "Daily offline conversion exports",
    description:
      "I built a scheduled C# job that turns SQL Server records into CSV files. Agencies pick them up from Google Cloud Storage for import into Google Ads.",
  },
];

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;
const githubUrl = "https://github.com/Siddharth-Chhatbar";

export default function ProgrammingPage() {
  const theme = useOutletContext<Theme>();
  const explorerScreenshot = theme === "mocha" ? explorerDark : explorerLight;

  return (
    <>
      <main id="main" className="site-width" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-role text-terminal-accent">
              Backend .NET developer
            </p>
            <h1 id="hero-title">
              Siddharth
              <br />
              Chhatbar<span className="text-terminal-accent">.</span>
            </h1>
            <p className="hero-intro">
              I build backend systems that move millions of records and turn
              repetitive tasks into one-click workflows.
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
          tabIndex={-1}
          className="site-section"
          aria-labelledby="work-title"
        >
          <div className="work-heading">
            <h2 id="work-title" className="section-title">
              Selected work
            </h2>
            <a href="#public-work">
              Public projects <span aria-hidden="true">↓</span>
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
                <summary>How I handled 50 decimal places in Oracle</summary>
                <p>
                  During rollout, a new dataset contained values with 50 decimal
                  places, beyond what the pipeline’s VB.NET types could represent.
                  I worked with a systems engineer to sanitize those values at
                  ingestion.
                </p>
                <p>
                  I paginated the initial export and used timestamps for daily
                  updates. The pipeline retries failed transfers and reconciles
                  row counts after delivery.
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
            {work.map(({ title, category, result, description }) => (
              <article key={title} className="work-card">
                <p className="mono-label text-terminal-muted">{category}</p>
                <h3>{title}</h3>
                <p className="work-result">{result}</p>
                <p className="work-description">{description}</p>
              </article>
            ))}
          </div>
          <div id="public-work" className="public-projects">
            <h3 className="public-projects-title">Public projects</h3>
            <article className="project-row explorer-project">
              <div>
                <h4>File Explorer for macOS</h4>
                <p>
                  A native macOS file manager for people used to Windows Explorer.
                  Open folders in tabs, jump between directories using breadcrumbs,
                  and preview files with Quick Look.
                </p>
                <p>
                  I built the first version in a day with Codex. Daily use
                  exposed issues with drag selection, and I used screen
                  recordings and performance logs to verify UI fixes.
                </p>
                <a
                  className="action action-secondary"
                  href="https://github.com/Siddharth-Chhatbar/FileExplorer-MacOS"
                >
                  View repository <span aria-hidden="true">↗</span>
                  <span className="sr-only"> for File Explorer for macOS</span>
                </a>
              </div>
              <a href={explorerScreenshot} target="_blank" rel="noopener">
                <img
                  src={explorerScreenshot}
                  alt="File Explorer showing a sample project folder in Details view"
                  width="1920"
                  height="1160"
                  loading="lazy"
                />
                <span className="sr-only">Open full screenshot in a new tab</span>
              </a>
            </article>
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
          tabIndex={-1}
          className="site-section contact-section"
          aria-labelledby="contact-title"
        >
          <div>
            <h2 id="contact-title" className="section-title">
              Get in touch
            </h2>
            <ContactEmail />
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
    </>
  );
}
