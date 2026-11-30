const commands = [
  ["about", "Read my bio (also whoami)"],
  ["git", "Browse projects and code links"],
  ["resume", "Open the résumé PDF"],
  ["contact", "Get my email address"],
  ["link", "See my profiles"],
  ["help", "List available commands"],
  ["clear", "Clear the terminal"],
] as const;

export default function ManCommand() {
  return (
    <div className="space-y-2">
      <div className="text-terminal-accent">$ help</div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        {commands.map(([command, description]) => (
          <div key={command} className="contents">
            <dt className="font-bold">{command}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
