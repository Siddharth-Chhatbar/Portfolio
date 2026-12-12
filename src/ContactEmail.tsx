import { useEffect, useState } from "react";

const email = "siddharth3901@gmail.com";

export default function ContactEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <div className="email-row">
        <a className="contact-email" href={`mailto:${email}`}>{email}</a>
        <button className="action action-secondary" type="button" onClick={copy}>
          <span aria-live="polite">{status === "copied" ? "Copied!" : "Copy email"}</span>
        </button>
      </div>
      {status === "failed" && (
        <p role="status">Clipboard unavailable. Select the address above and copy it manually.</p>
      )}
    </>
  );
}
