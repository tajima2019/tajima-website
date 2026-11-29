type Props = {
  current: number;
  total: number;
  onChange: (index: number) => void;
};

const buttonClass =
  "flex size-11 items-center justify-center rounded-full border border-line bg-surface aria-disabled:opacity-40";

export function CarouselControls({ current, total, onChange }: Props) {
  const isFirst = current === 0;
  const isLast = current === total - 1;

  return (
    <div className="flex items-center justify-center gap-6 lg:hidden">
      <button
        type="button"
        className={buttonClass}
        aria-label="前の成果物"
        aria-disabled={isFirst}
        onClick={() => !isFirst && onChange(current - 1)}
      >
        ←
      </button>
      <p className="text-sm text-muted" aria-live="polite" aria-atomic="true">
        {current + 1} / {total}
      </p>
      <button
        type="button"
        className={buttonClass}
        aria-label="次の成果物"
        aria-disabled={isLast}
        onClick={() => !isLast && onChange(current + 1)}
      >
        →
      </button>
    </div>
  );
}
