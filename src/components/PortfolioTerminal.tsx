import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import useTerminalCommands from "../hooks/useTerminalCommands";

const shortcuts = [
  ["about", "About"],
  ["git", "Projects"],
  ["man", "Help"],
  ["clear", "Clear"],
] as const;

export default function PortfolioTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const draft = useRef("");
  const { output, handleCommand } = useTerminalCommands();
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const container = outputRef.current;
    const newest = container?.lastElementChild;
    if (container && newest instanceof HTMLElement)
      container.scrollTop = newest.offsetTop;
  }, [output]);

  function run(command: string) {
    const normalized = command.trim().toLowerCase();
    if (!normalized) return;
    handleCommand(normalized);
    setHistory((previous) =>
      previous[previous.length - 1] === normalized
        ? previous
        : [...previous, normalized],
    );
    setHistoryIndex(null);
    setInput("");
  }

  function browseHistory(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    const current = historyIndex ?? history.length;
    const direction = event.key === "ArrowUp" ? -1 : 1;
    const next = Math.max(0, Math.min(history.length, current + direction));
    if (next === current) return;
    event.preventDefault();
    if (historyIndex === null) draft.current = input;
    setHistoryIndex(next === history.length ? null : next);
    setInput(history[next] ?? draft.current);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    run(input);
    inputRef.current?.focus();
  }

  return (
    <div className="terminal-panel">
      <div className="terminal-toolbar">
        <span className="font-terminal text-sm text-terminal-muted">
          ~/portfolio
        </span>
        <div
          aria-label="Terminal shortcuts"
          role="group"
          className="flex flex-wrap gap-1"
        >
          {shortcuts.map(([command, label]) => (
            <button
              key={command}
              type="button"
              className="terminal-shortcut"
              onClick={() => run(command)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div
        className="terminal-output"
        role="log"
        aria-label="Terminal output"
        ref={outputRef}
        tabIndex={0}
      >
        {output.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>
      <form className="terminal-form" onSubmit={submit}>
        <label className="terminal-entry">
          <span aria-hidden="true" className="font-bold text-terminal-accent">
            &gt;
          </span>
          <input
            ref={inputRef}
            name="commands"
            aria-label="Terminal command"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={browseHistory}
            placeholder="Type a command"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <button
          className="terminal-shortcut"
          type="submit"
          disabled={!input.trim()}
        >
          Run
        </button>
      </form>
    </div>
  );
}
