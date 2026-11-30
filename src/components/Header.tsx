import { useCurrentSection } from "../hooks/useCurrentSection";

const links = [
  { id: "works", label: "Works" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
const sectionIds = links.map((link) => link.id);

export function Header() {
  const currentId = useCurrentSection(sectionIds);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-center bg-background px-4 lg:h-20">
      <nav>
        <ul className="flex gap-4 lg:gap-12">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={currentId === link.id ? "location" : undefined}
                className="group flex h-11 items-center gap-1.5 px-1 font-display text-base text-muted hover:text-foreground focus-visible:text-foreground aria-[current=location]:text-foreground lg:text-lg"
              >
                <svg
                  viewBox="0 0 6 10"
                  aria-hidden="true"
                  className="h-2.5 w-1.5 fill-accent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=location]:opacity-100"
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
