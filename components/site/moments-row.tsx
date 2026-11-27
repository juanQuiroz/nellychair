"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { moments } from "@/lib/site";

export function MomentsRow() {
  const rowRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      setProgress(max > 0 ? row.scrollLeft / max : 1);
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const item = row.querySelector("li");
    const width = item ? item.getBoundingClientRect().width + 32 : 300;
    row.scrollBy({ left: dir * width, behavior: "smooth" });
  };

  return (
    <>
      <div className="frame moments__top">
        <h2 className="t-head" data-reveal>
          Del árbol a tu puesto
        </h2>
        <div className="moments__nav">
          <button
            type="button"
            className="square-btn"
            onClick={() => step(-1)}
            disabled={progress <= 0.001}
            aria-label="Ver paso anterior"
          >
            ←
          </button>
          <button
            type="button"
            className="square-btn"
            onClick={() => step(1)}
            disabled={progress >= 0.999}
            aria-label="Ver paso siguiente"
          >
            →
          </button>
        </div>
      </div>
      <div className="frame">
        <div className="moments__bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
        </div>
      </div>
      <ol ref={rowRef} className="moments__row" tabIndex={0} aria-label="Pasos de la fruta, de Yauyos a tu negocio">
        {moments.map((m, i) => (
          <li key={m.title} className="moment" style={{ "--gap": `${[96, 40, 132, 64, 112, 48][i]}px` } as CSSProperties}>
            <h3 className="moment__title">{m.title}</h3>
            <p className="moment__text">{m.text}</p>
            <div className="moment__pic">
              <img src={m.image} alt={m.alt} width={560} height={700} loading="lazy" />
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
