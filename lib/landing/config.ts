// Configurazione e contenuti della landing "impianti-dentali-conegliano".
// Qui stanno i valori che cambiano spesso (telefono, WhatsApp, orari, casi,
// testimonianze): i componenti in components/landing/* li leggono da qui.

export const LANDING_PATH = "/impianti-dentali-conegliano";

export const PHONE_DISPLAY = "0438 415356";
export const PHONE_HREF = "tel:+390438415356";

// Numero WhatsApp in formato internazionale, senza "+" e senza spazi
// (es. "393331234567"). Se vuoto, i pulsanti WhatsApp portano al modulo.
// Si imposta con la variabile d'ambiente NEXT_PUBLIC_LANDING_WHATSAPP.
export const WHATSAPP = process.env.NEXT_PUBLIC_LANDING_WHATSAPP ?? "";
export const WHATSAPP_MESSAGE =
  "Buongiorno, vorrei informazioni sulla prima visita per gli impianti.";

// Cartella dei video di testimonianza (t1-terrore.mp4 + t1-terrore.jpg, ...).
// Per spostarli su un CDN basta cambiare questo percorso.
export const VIDEO_BASE = "/landing/media/";

// Orari: giorno (0 = domenica) -> [apertura, chiusura] in minuti dalla
// mezzanotte, ora italiana. Ferie e festivi non sono gestiti.
export const ORARI: Record<number, [number, number]> = {
  1: [540, 1140],
  2: [540, 1140],
  3: [540, 1140],
  4: [540, 1140],
  5: [540, 1140],
  6: [540, 780],
};

export const GIORNI = [
  "domenica",
  "lunedì",
  "martedì",
  "mercoledì",
  "giovedì",
  "venerdì",
  "sabato",
] as const;

// Ordine di visualizzazione della tabella orari (lunedì ... domenica).
export const GIORNI_TABELLA = [1, 2, 3, 4, 5, 6, 0] as const;

export type Testimonianza = {
  video: string;
  titolo: string;
  citazione: string;
};

export const TESTIMONIANZE: Testimonianza[] = [
  {
    video: "t1-terrore",
    titolo: "Aveva il terrore del dentista",
    citazione: "Se lo sapevo, lo facevo dieci anni fa.",
  },
  {
    video: "t6-gianni",
    titolo: "La storia di Gianni",
    citazione: "Ho pianto per la liberazione, non per il dolore.",
  },
  {
    video: "t5-maria-irreale",
    titolo: "La storia di Maria",
    citazione: "Mi sembrava una cosa irreale. Non avrei mai pensato.",
  },
  {
    video: "t2-massimo-fobia",
    titolo: "La storia di Massimo",
    citazione: "Non ho mai sentito male, mai.",
  },
  {
    video: "t4-maria-paura",
    titolo: "Maria, la paura da bambina",
    citazione: "Se dovessero dirmi di rifarlo, lo faccio subito.",
  },
  {
    video: "t3-massimo-belluno",
    titolo: "Massimo, da Belluno",
    citazione: "Posso ridere.",
  },
];

export type CasoPrimaDopo = {
  etichetta: string;
  prima: string;
  dopo: string;
  titolo: string;
  testo: string;
};

export const CASI: CasoPrimaDopo[] = [
  {
    etichetta: "Denti mobili",
    prima: "/landing/img/caso1-prima.jpg",
    dopo: "/landing/img/caso1-dopo.jpg",
    titolo: "Denti mobili e doloranti.",
    testo: "Estrazioni, impianti e corone in ceramica: protesi fissa su impianti.",
  },
  {
    etichetta: "Denti persi",
    prima: "/landing/img/caso2-prima.jpg",
    dopo: "/landing/img/caso2-dopo.jpg",
    titolo: "Denti persi.",
    testo: "Sostituiti con impianti e corone fisse.",
  },
];

export const SITUAZIONI = [
  "Ho denti che si muovono o fanno male",
  "Mi mancano molti denti",
  "Ho una dentiera e non mi trovo bene",
  "Mi manca un dente solo",
  "Vorrei un secondo parere",
  "Altro",
] as const;

export const QUANDO = ["Mattina (9-13)", "Pomeriggio (14-19)", "Indifferente"] as const;

export function whatsappHref(): string {
  return WHATSAPP
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
    : "#modulo";
}
