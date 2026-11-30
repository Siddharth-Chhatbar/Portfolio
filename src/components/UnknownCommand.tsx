export default function UnknownCommand({ command }: { command: string }) {
  return (
    <div className="space-y-2">
      <div className="text-terminal-accent">$ {command}</div>
      <p>Command not found. Type help to see available commands.</p>
    </div>
  );
}
