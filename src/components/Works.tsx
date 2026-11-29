import { useRef, useState } from "react";
import { works } from "../data/works";
import { CarouselControls } from "./CarouselControls";
import { WorkCard } from "./WorkCard";

export function Works() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const getCenterX = (element: Element) => {
    const rect = element.getBoundingClientRect();
    return rect.left + rect.width / 2;
  };

  const handleScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const distances = Array.from(list.children, (item) =>
      Math.abs(getCenterX(item) - getCenterX(list)),
    );
    setCurrentIndex(distances.indexOf(Math.min(...distances)));
  };

  const scrollToIndex = (index: number) => {
    const list = listRef.current;
    const item = list?.children[index];
    if (!list || !item) return;
    list.scrollBy({ left: getCenterX(item) - getCenterX(list) });
  };

  return (
    <section
      id="works"
      className="mx-auto flex max-w-292 flex-col gap-4 py-6 lg:gap-8 lg:py-12"
    >
      <h2 className="px-6 text-2xl font-display font-normal lg:text-[2rem]">
        Works
      </h2>
      <ul
        ref={listRef}
        onScroll={handleScroll}
        className="motion-safe:scroll-smooth flex snap-x snap-mandatory gap-3 overflow-x-auto px-9 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-6"
      >
        {works.map((work) => (
          <li key={work.id} className="w-full shrink-0 snap-center">
            <WorkCard work={work} />
          </li>
        ))}
      </ul>
      <CarouselControls
        current={currentIndex}
        total={works.length}
        onChange={scrollToIndex}
      />
    </section>
  );
}
