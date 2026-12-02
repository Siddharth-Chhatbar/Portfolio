import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigationType } from "react-router";
import moonIcon from "./assets/theme-moon.svg?url";
import sunIcon from "./assets/theme-sun.svg?url";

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

export default function SiteLayout() {
  const [theme, setTheme] = useState(getInitialTheme);
  const { pathname, hash, key } = useLocation();
  const linkHistory = useRef(new Map<string, string>());
  const lastLocationKey = useRef(key);
  const navigationType = useNavigationType();
  const photography = pathname.replace(/\/$/, "") === "/photography";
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
    document.title = photography
      ? "Photography · Siddharth Chhatbar"
      : "Siddharth Chhatbar";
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
              data-restore-focus
            >
              <img src={logoUrl} alt="" width={24} height={24} />
              Siddharth Chhatbar
            </Link>
            <nav aria-label="Main navigation">
              <a href="#work">Work</a>
              <Link to="/photography" target="_blank" rel="noopener">
                Photography <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </Link>
              <a href="#contact">Contact</a>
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
      <Outlet />
    </div>
  );
}
