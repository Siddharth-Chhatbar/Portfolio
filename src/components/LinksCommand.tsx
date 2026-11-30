const links = [
  ["LinkedIn", "https://www.linkedin.com/in/siddharth-chhatbar-74591a1a4/"],
  ["GitHub", "https://github.com/Siddharth-Chhatbar"],
  ["YouTube", "https://youtube.com/@siddharthchhatbar1188"],
  [
    "World Cube Association",
    "https://www.worldcubeassociation.org/persons/2014CHHA02",
  ],
] as const;

export default function LinksCommand() {
  return (
    <div className="space-y-2">
      <div className="text-terminal-accent">$ link</div>
      <ul className="space-y-1">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
