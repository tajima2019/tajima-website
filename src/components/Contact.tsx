import { contacts } from "../data/contacts";

export function Contact() {
  return (
    <section id="contact" className="bg-foreground">
      <div className="mx-auto flex max-w-292 flex-col gap-4 px-6 py-10 lg:gap-6 lg:py-16">
        <h2 className="text-2xl font-display font-normal text-surface lg:text-[2rem]">
          Contact
        </h2>
        <ul className="flex flex-col gap-2 lg:grid lg:grid-cols-4 lg:gap-8">
          {contacts.map((contact) => (
            <li key={contact.label}>
              <a
                href={contact.url}
                className="flex h-12 items-center justify-between rounded-xl bg-surface px-4 text-sm font-medium text-foreground lg:h-14 lg:px-5 lg:text-base"
              >
                <span className="flex items-center gap-3">
                  <contact.icon aria-hidden="true" className="size-5" />
                  {contact.label}
                </span>

                <span aria-hidden="true" className="text-muted">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
