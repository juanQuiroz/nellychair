"use client";

import { useRef, useState } from "react";
import { MIN_BOXES, varieties, whatsappLink } from "@/lib/site";

type Counts = Record<string, number>;

function buildMessage(counts: Counts) {
  const lines = varieties
    .filter((v) => counts[v.id] > 0)
    .map((v) => `• ${v.name}: ${counts[v.id]} ${counts[v.id] === 1 ? "caja" : "cajas"}`);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return [
    "Hola Deyssi, quiero cotizar este pedido:",
    ...lines,
    `Total: ${total} cajas.`,
    "¿Me confirmas precio y fecha de entrega?",
  ].join("\n");
}

export function OrderBuilder() {
  const [counts, setCounts] = useState<Counts>({});
  const [preview, setPreview] = useState({ id: varieties[0].id, top: 0 });
  const listRef = useRef<HTMLUListElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const chosen = varieties.filter((v) => counts[v.id] > 0);
  const kgKnown = chosen.length > 0 && chosen.every((v) => v.boxKg);
  const kgMin = chosen.reduce((s, v) => s + (v.boxKg?.[0] ?? 0) * counts[v.id], 0);
  const kgMax = chosen.reduce((s, v) => s + (v.boxKg?.[1] ?? 0) * counts[v.id], 0);
  const missing = Math.max(0, MIN_BOXES - total);

  const change = (id: string, delta: number) =>
    setCounts((c) => ({ ...c, [id]: Math.min(99, Math.max(0, (c[id] ?? 0) + delta)) }));

  const showPreview = (id: string, row: HTMLElement) => {
    const list = listRef.current;
    const frame = frameRef.current;
    if (!list || !frame) return;
    // Keep the frame level with the row without running past the list.
    const max = Math.max(0, list.offsetHeight - frame.offsetHeight);
    setPreview({ id, top: Math.min(row.offsetTop - list.offsetTop, max) });
  };

  const href = total > 0 ? whatsappLink(buildMessage(counts)) : whatsappLink();

  return (
    <div className="order-sheet">
      <div className="order-sheet__body">
        <ul
          ref={listRef}
          className="order-index"
        >
          {varieties.map((v) => {
            const n = counts[v.id] ?? 0;
            return (
              <li
                key={v.id}
                className="order-row"
                data-active={preview.id === v.id || undefined}
                onMouseEnter={(e) => showPreview(v.id, e.currentTarget)}
                onFocus={(e) => showPreview(v.id, e.currentTarget)}
              >
                <img
                  className="order-row__thumb"
                  src={v.image}
                  alt=""
                  width={128}
                  height={128}
                  loading="lazy"
                />
                <div className="order-row__text">
                  <span className="order-row__name">{v.name}</span>
                  <span className="order-row__meta">{v.box}</span>
                </div>
                <div className="stepper" role="group" aria-label={`Cajas de ${v.name}`}>
                  <button
                    type="button"
                    className="stepper__btn"
                    onClick={() => change(v.id, -1)}
                    disabled={n === 0}
                    aria-label={`Quitar una caja de ${v.name}`}
                  >
                    −
                  </button>
                  <output className="stepper__count" aria-live="polite">
                    {n}
                  </output>
                  <button
                    type="button"
                    className="stepper__btn"
                    onClick={() => change(v.id, 1)}
                    aria-label={`Agregar una caja de ${v.name}`}
                  >
                    +
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <div
          ref={frameRef}
          className="order-frame"
          style={{ transform: `translateY(${preview.top}px)` }}
          aria-hidden="true"
        >
          {varieties.map((v) => (
            <img
              key={v.id}
              src={v.image}
              alt=""
              loading="lazy"
              data-shown={preview.id === v.id || undefined}
            />
          ))}
        </div>
      </div>

      <div className="order-sheet__total">
        <div>
          <p className="order-total">
            {total === 0
              ? "Aún no eliges cajas"
              : `${total} ${total === 1 ? "caja" : "cajas"}${kgKnown ? ` · aprox. ${kgMin}–${kgMax} kg` : ""}`}
          </p>
          <p className="order-note">
            {total === 0
              ? `El pedido mínimo es de ${MIN_BOXES} cajas, combinando las frutas que quieras.`
              : missing > 0
                ? `${missing === 1 ? "Te falta 1 caja" : `Te faltan ${missing} cajas`} para el pedido mínimo de ${MIN_BOXES}.`
                : "Listo: tu pedido cumple el mínimo. Te confirmamos precio y fecha por WhatsApp."}
          </p>
          <div className="order-meter" aria-hidden="true">
            <span style={{ transform: `scaleX(${Math.min(1, total / MIN_BOXES)})` }} />
          </div>
        </div>
        <a className="btn btn--accent" href={href} target="_blank" rel="noopener noreferrer">
          {total > 0 ? "Enviar pedido por WhatsApp" : "Escribir por WhatsApp"}
        </a>
      </div>
    </div>
  );
}
