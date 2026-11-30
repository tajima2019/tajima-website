import { useEffect, useState } from "react";

export function useCurrentSection(ids: string[]) {
  const [currentId, setCurrentId] = useState(ids[0]);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight / 3;

      let current = ids[0];
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < line) {
          current = id;
        }
      }

      const isBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;

      setCurrentId(isBottom ? ids[ids.length - 1] : current);
    };

    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return currentId;
}
