const links = [
  { href: "#works", label: "Works" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="flex h-16 items-center justify-center px-4 lg:h-20">
      <nav>
        <ul className="flex gap-4 lg:gap-12">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group flex h-11 items-center gap-1.5 px-1 font-display text-base text-muted hover:text-foreground focus-visible:text-foreground lg:text-lg"
              >
                <svg
                  viewBox="0 0 6 10"
                  aria-hidden="true"
                  className="h-2.5 w-1.5 fill-accent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <path d="M0 0H2V2H4V4H6V6H4V8H2V10H0Z" />
                </svg>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
