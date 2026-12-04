"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { GIORNI, GIORNI_TABELLA, ORARI } from "@/lib/landing/config";
import { hm, openState, type OpenState } from "@/lib/landing/hours";

// Lo stato aperto/chiuso dipende dall'ora del visitatore: sul server non si
// puo' calcolare, quindi il primo render e' vuoto e il valore compare dopo
// l'idratazione (come nella landing originale). Si aggiorna ogni 15 secondi.
const TICK_MS = 15_000;

function subscribe(cb: () => void) {
  const id = setInterval(cb, TICK_MS);
  return () => clearInterval(id);
}
const getTick = () => Math.floor(Date.now() / TICK_MS);
const getServerTick = () => 0;

const OpenContext = createContext<OpenState | null>(null);

export function OpenStatusProvider({ children }: { children: React.ReactNode }) {
  const tick = useSyncExternalStore(subscribe, getTick, getServerTick);
  const state = useMemo(() => (tick ? openState(new Date(tick * TICK_MS)) : null), [tick]);
  return <OpenContext.Provider value={state}>{children}</OpenContext.Provider>;
}

export function useOpenState() {
  return useContext(OpenContext);
}

/** Pallino + testo: "Aperto ora · chiude alle 19:00". */
export function Stato() {
  const s = useOpenState();
  return (
    <span className={s ? `stato ${s.cls}` : "stato"}>
      {s && (
        <>
          <i />
          {s.text}
        </>
      )}
    </span>
  );
}

/** Pallino di stato sulla foto del dottore (barra in basso). */
export function StatoDot() {
  const s = useOpenState();
  return <i className={s?.cls} />;
}

/** Tabella orari generata da ORARI, con il giorno corrente evidenziato. */
export function OrariTable() {
  const s = useOpenState();
  return (
    <table>
      <tbody>
        {GIORNI_TABELLA.map((g) => {
          const o = ORARI[g];
          const nome = GIORNI[g].charAt(0).toUpperCase() + GIORNI[g].slice(1);
          return (
            <tr key={g} className={s?.day === g ? "oggi" : undefined}>
              <td>{nome}</td>
              <td>{o ? `${hm(o[0])} - ${hm(o[1])}` : "Chiuso"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
