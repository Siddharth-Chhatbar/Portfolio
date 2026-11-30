export default function ResumeCommand() {
  return (
    <div className="space-y-2">
      <div className="text-terminal-accent">$ resume</div>
      <a
        href={`${import.meta.env.BASE_URL}resume.pdf`}
        target="_blank"
        rel="noreferrer"
      >
        Open my résumé (PDF, new tab)
      </a>
    </div>
  );
}
