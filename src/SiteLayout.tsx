import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigationType } from "react-router";
import moonIcon from "./assets/theme-moon.svg?url";
import sunIcon from "./assets/theme-sun.svg?url";

const themeKey = "portfolio-theme";
export type Theme = "latte" | "mocha";

function getInitialTheme(): Theme {
  try {
    const savedTheme = localStorage.getItem(themeKey);
    if (savedTheme === "latte" || savedTheme === "mocha") return savedTheme;
  } catch {
    // Storage may be unavailable depending on browser settings.
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "mocha" : "latte";
}

export default function SiteLayout() {
  const [theme, setTheme] = useState(getInitialTheme);
  const { pathname, hash, key } = useLocation();
  const linkHistory = useRef(new Map<string, string>());
  const lastLocationKey = useRef(key);
  const navigationType = useNavigationType();
  const photography = pathname.replace(/\/$/, "") === "/photography";
  const [section, setSection] = useState("");
  const wasPhotography = useRef(false);
  const dark = theme === "mocha";
  const logoUrl = `${import.meta.env.BASE_URL}logo-${theme}.png`;
  const themeAction = dark
    ? "Use light theme (Latte)"
    : "Use dark theme (Mocha)";

  useEffect(() => {
    document.querySelector("link[rel='icon']")?.setAttribute("href", logoUrl);
  }, [logoUrl]);

  useEffect(() => {
    const changedEntry = lastLocationKey.current !== key;
    lastLocationKey.current = key;
    // Photo changes share a page. Keep its scroll position and viewer focus.
    const withinGallery = photography && wasPhotography.current;
    wasPhotography.current = photography;
    if (withinGallery) return;
    document.title = photography
      ? "Photography · Siddharth Chhatbar"
      : "Siddharth Chhatbar | Backend .NET Developer";
    const previousLinkId = linkHistory.current.get(key);
    const previousLink =
      previousLinkId && document.getElementById(previousLinkId);
    if (navigationType === "POP" && previousLink) {
      previousLink.focus();
      return;
    }

    const target = document.getElementById(hash.slice(1) || "main");
    if (hash) {
      target?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    if (changedEntry || navigationType !== "POP") {
      target?.focus({ preventScroll: true });
    }
  }, [hash, key, photography, navigationType]);

  useEffect(() => {
    if (photography) return;
    const work = document.getElementById("work");
    const contact = document.getElementById("contact");
    const header = document.querySelector(".portfolio-header");
    if (!work || !contact || !header) return;

    const updateSection = () => {
      const marker = header.clientHeight + 32;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atEnd || contact.getBoundingClientRect().top <= marker) setSection("contact");
      else if (work.getBoundingClientRect().top <= marker) setSection("work");
      else setSection("");
    };

    updateSection();
    const observer = new ResizeObserver(updateSection);
    observer.observe(work);
    observer.observe(document.body);
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, [photography]);

  function rememberNavigationLink(event: MouseEvent<HTMLDivElement>) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a[data-restore-focus]");
    if (link?.id) linkHistory.current.set(key, link.id);
  }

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
      onClickCapture={rememberNavigationLink}
      data-theme={photography ? undefined : theme}
      className={photography ? "portfolio portfolio--photography" : "portfolio"}
    >
      <button
        type="button"
        className="skip-link"
        onClick={() => {
          const main = document.getElementById("main");
          if (!main) return;
          main.focus({ preventScroll: true });
          main.scrollIntoView();
        }}
      >
        Skip to content
      </button>
      {photography ? (
        <header className="photography-header">
          <div className="site-width photography-header-inner">
            <span>Siddharth Chhatbar</span>
            <Link
              className="photography-return"
              to="/portfolio"
              id="photography-return"
              data-restore-focus
            >
              <span aria-hidden="true">←</span>
              <span className="photography-return-label">
                Back to portfolio
              </span>
            </Link>
          </div>
        </header>
      ) : (
        <header className="portfolio-header border-b border-terminal-border">
          <div className="site-width site-header">
            <Link
              to="/portfolio"
              className="wordmark"
              id="portfolio-home"
              aria-label="Siddharth Chhatbar, portfolio home"
              data-restore-focus
            >
              <img src={logoUrl} alt="" width={24} height={24} />
              <span className="sr-only md:not-sr-only">Siddharth Chhatbar</span>
            </Link>
            <nav aria-label="Main navigation">
              <a href="#work" aria-current={section === "work" ? "location" : undefined}>
                <svg
                  className="site-nav-icon md:hidden"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width={22}
                  height={22}
                >
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 13h18m-9 0v2" />
                </svg>
                <span className="sr-only md:not-sr-only">Work</span>
              </a>
              <Link
                to="/photography"
                target="_blank"
                rel="noopener"
                className="relative"
              >
                <svg
                  className="site-nav-icon md:hidden"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width={22}
                  height={22}
                >
                  <path d="M5 7h3l1.5-2h5L16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
                  <circle cx="12" cy="13" r="3.25" />
                </svg>
                <span
                  className="site-nav-external md:hidden"
                  aria-hidden="true"
                >
                  ↗
                </span>
                <span className="sr-only md:not-sr-only">
                  Photography <span aria-hidden="true">↗</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </Link>
              <a href="#contact" aria-current={section === "contact" ? "location" : undefined}>
                <svg
                  className="site-nav-icon md:hidden"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width={22}
                  height={22}
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                <span className="sr-only md:not-sr-only">Contact</span>
              </a>
            </nav>
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={themeAction}
              title={themeAction}
            >
              <img
                src={dark ? sunIcon : moonIcon}
                alt=""
                width={24}
                height={24}
              />
            </button>
          </div>
        </header>
      )}
      <Outlet context={theme} />
    </div>
  );
}
