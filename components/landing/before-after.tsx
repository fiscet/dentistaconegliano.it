"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { CASI } from "@/lib/landing/config";

/** Confronto prima/dopo: l'input range trasparente sopra le immagini sposta il cursore. */
export function BeforeAfter() {
  const [idx, setIdx] = useState(0);
  const [x, setX] = useState(50);
  const caso = CASI[idx];

  return (
    <div className="cmpbox reveal" style={{ "--d": ".15s" } as CSSProperties}>
      <div className="cmp" style={{ "--x": `${x}%` } as CSSProperties}>
        <Image
          key={caso.prima}
          className="before"
          src={caso.prima}
          alt="Prima del trattamento"
          fill
          sizes="(max-width: 900px) 90vw, 520px"
        />
        <Image
          key={caso.dopo}
          className="after"
          src={caso.dopo}
          alt="Dopo il trattamento"
          fill
          sizes="(max-width: 900px) 90vw, 520px"
        />
        <span className="lab l">Prima</span>
        <span className="lab r">Dopo</span>
        <div className="bar" />
        <div className="knob" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={x}
          onChange={(e) => setX(Number(e.target.value))}
          aria-label="Trascina per confrontare prima e dopo"
        />
      </div>
      <p className="cap">
        <b>{caso.titolo}</b> {caso.testo}
      </p>
      <div className="cmp-tabs">
        {CASI.map((c, i) => (
          <button
            key={c.etichetta}
            type="button"
            className={i === idx ? "on" : undefined}
            aria-pressed={i === idx}
            onClick={() => {
              setIdx(i);
              setX(50);
            }}
          >
            {c.etichetta}
          </button>
        ))}
      </div>
      <p className="hint">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
        </svg>
        Trascina la freccia a destra e a sinistra
      </p>
    </div>
  );
}
