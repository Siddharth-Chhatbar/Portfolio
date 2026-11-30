import { useReducer, type ReactElement } from "react";
import AboutCommand from "../components/AboutCommand";
import ClearCommand from "../components/ClearCommand";
import ContactCommand from "../components/ContactCommand";
import GitCommand from "../components/GitCommand";
import LinksCommand from "../components/LinksCommand";
import ManCommand from "../components/ManCommand";
import ResumeCommand from "../components/ResumeCommand";
import UnknownCommand from "../components/UnknownCommand";

function reducer(state: ReactElement[], command: string): ReactElement[] {
  switch (command) {
    case "about":
    case "whoami":
      return [...state, <AboutCommand />];
    case "clear":
      return [];
    case "contact":
      return [...state, <ContactCommand />];
    case "git":
    case "projects":
    case "work":
      return [...state, <GitCommand />];
    case "link":
      return [...state, <LinksCommand />];
    case "man":
    case "help":
      return [...state, <ManCommand />];
    case "resume":
      return [...state, <ResumeCommand />];
    default:
      return [...state, <UnknownCommand command={command} />];
  }
}

const emptyOutput = [<ClearCommand />];

export default function useTerminalCommands() {
  const [output, handleCommand] = useReducer(reducer, []);
  return { output: output.length === 0 ? emptyOutput : output, handleCommand };
}
