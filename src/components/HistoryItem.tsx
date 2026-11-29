import type { History } from "../data/history";

type Props = {
  history: History;
};

export function HistoryItem({ history }: Props) {
  return (
    <li className="relative border-l border-line pb-8 pl-6 before:absolute before:top-1.5 before:left-[5.5px] before:size-2.5 before:rounded-full before:bg-accent last:pb-0">
      <p className="text-sm text-muted">{history.period}</p>
      <h3 className="font-bold">{history.title}</h3>
      <p className="mt-1 text-sm text-muted">{history.description}</p>
    </li>
  );
}
