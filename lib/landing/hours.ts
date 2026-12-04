import { GIORNI, ORARI } from "./config";

export type OpenState = {
  /** classe CSS dello stato: ok (aperto), warn (chiude presto), no (chiuso) */
  cls: "ok" | "warn" | "no";
  text: string;
  /** giorno corrente (0 = domenica), per evidenziare la riga in tabella */
  day: number;
};

export function hm(minutes: number): string {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
}

// Giorno e minuti dalla mezzanotte in ora italiana, anche se il visitatore
// e' in un altro fuso orario.
function romeNow(date: Date): { day: number; minutes: number } {
  const parts: Record<string, string> = {};
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
    .formatToParts(date)
    .forEach((p) => {
      parts[p.type] = p.value;
    });
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  return { day, minutes: (parseInt(parts.hour, 10) % 24) * 60 + parseInt(parts.minute, 10) };
}

function nextOpening(day: number, minutes: number): string {
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7;
    const o = ORARI[d];
    if (o && (i > 0 || minutes < o[0])) {
      const when = i === 0 ? "oggi" : i === 1 ? "domani" : GIORNI[d];
      return `${when} alle ${hm(o[0])}`;
    }
  }
  return "";
}

export function openState(date: Date): OpenState {
  const { day, minutes } = romeNow(date);
  const o = ORARI[day];
  if (o && minutes >= o[0] && minutes < o[1]) {
    const left = o[1] - minutes;
    if (left <= 60) {
      return { cls: "warn", text: `Chiude tra ${left} min (alle ${hm(o[1])})`, day };
    }
    return { cls: "ok", text: `Aperto ora · chiude alle ${hm(o[1])}`, day };
  }
  return { cls: "no", text: `Chiuso · riapre ${nextOpening(day, minutes)}`, day };
}
