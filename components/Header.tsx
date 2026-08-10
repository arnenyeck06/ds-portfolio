const links = [
  { label: "GitHub", href: "https://github.com/arnenyeck06" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arne-nyeck-nyeck-539369ba/" },
  { label: "Email", href: "mailto:arnenyeck06@gmail.com" },
];

export default function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="text-mono text-sm font-medium text-foreground">
          arne<span className="text-accent">.</span>nyeck
        </span>
        <nav className="flex items-center gap-5 text-sm text-muted">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noreferrer" : undefined}
              className="transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
