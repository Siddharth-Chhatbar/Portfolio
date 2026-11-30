import { projects } from "../assets/gitcommands.json";

export default function GitCommand() {
  return (
    <div className="space-y-3">
      <div className="text-terminal-accent">$ git</div>
      <ul className="space-y-4">
        {projects.map(({ title, link, description, technologies, summary }) => (
          <li key={title}>
            {link ? (
              <a href={link} className="font-bold">
                {title}
              </a>
            ) : (
              <p className="font-bold">{title}</p>
            )}
            <p>{description}</p>
            <p className="text-terminal-muted">{technologies.join(" · ")}</p>
            <details>
              <summary>Project details</summary>
              <p>{summary}</p>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
