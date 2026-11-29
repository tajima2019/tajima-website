import { histories } from "../data/history";
import { HistoryItem } from "./HistoryItem";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto flex max-w-292 flex-col gap-4 px-6 py-6 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-8 lg:py-12"
    >
      <h2 className="text-2xl font-display font-normal lg:text-[2rem]">
        About
      </h2>
      <ol>
        {histories.map((history) => (
          <HistoryItem key={history.id} history={history} />
        ))}
      </ol>
    </section>
  );
}
