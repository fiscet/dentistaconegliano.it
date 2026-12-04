import type { Metadata } from "next";
import Image from "next/image";
import { BeforeAfter } from "@/components/landing/before-after";
import { LandingEffects } from "@/components/landing/effects";
import { HelloBar } from "@/components/landing/hello-bar";
import { LeadForm } from "@/components/landing/lead-form";
import { OpenStatusProvider, OrariTable, Stato } from "@/components/landing/open-status";
import { VideoCard } from "@/components/landing/video-card";
import { LANDING_PATH, PHONE_DISPLAY, PHONE_HREF, TESTIMONIANZE } from "@/lib/landing/config";
import type { CSSProperties } from "react";

// Landing di campagna (marketer esterno, layout approvato dal cliente).
// Per farla indicizzare da Google impostare INDEXABLE = true e, se serve,
// aggiungerla a app/sitemap.ts.
const INDEXABLE = false;

const TITLE = "Denti fissi a Conegliano, anche se hai paura del dentista | Studio Dott. Gianluca Marin";
const DESCRIPTION =
  "Implantologia a carico immediato in sedazione cosciente a Conegliano. Denti fissi provvisori in 24 ore e un piano di cura scritto prima di iniziare. Studio Dentistico Dott. Gianluca Marin.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: LANDING_PATH },
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: LANDING_PATH,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/gianluca-marin-home.jpg" }],
  },
};

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

function Icon({ id }: { id: "i-tel" | "i-wa" | "i-cal" }) {
  return (
    <svg aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

const FEATURES = [
  {
    title: "Sedazione cosciente",
    text: "Il Dott. Marin la insegna ai Master dell'Università Cattolica di Roma e della Federico II di Napoli.",
    path: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  },
  {
    title: "Casi complessi",
    text: "Anche con poco osso. Master in Implantologia Zigomatica all'Università di Pisa.",
    path: <path d="M12 2l3 6 6 .9-4.5 4.3 1 6.3L12 16.6 6.5 19.5l1-6.3L3 8.9 9 8z" />,
  },
  {
    title: "Denti fissi in 24 ore",
    text: "Un'unica seduta, poi esci con i denti fissi provvisori. Niente mesi con la dentiera mobile.",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: "Pianificazione 3D",
    text: "Radiografie e scansione 3D creano un modello della tua bocca. Tutto si decide prima, al computer.",
    path: (
      <>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
      </>
    ),
  },
  {
    title: "Piano scritto e costi chiari",
    text: "Un fascicolo con fasi, tecniche, costi e garanzie. Lo porti a casa e decidi con calma.",
    path: (
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </>
    ),
  },
  {
    title: "Prima ti ascoltiamo",
    text: "Nessun giudizio su come hai trascurato la bocca. Quasi tutti hanno una storia: partiamo da quella.",
    path: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />,
  },
];

const STEPS = [
  ["Compila il modulo, chiamaci o scrivici", "Ti richiamiamo per capire la tua situazione e cosa hai già provato."],
  ["La prima visita", "Foto, radiografie e scansione 3D, che guardiamo insieme su un grande schermo."],
  ["Il piano scritto", "Fasi, tecniche, tempi, costi e garanzie, nero su bianco. Puoi pagare in anticipo con uno sconto o a rate."],
  ["L'intervento in sedazione cosciente", "Un'unica seduta, invece di tante tappe."],
  ["Denti fissi in 24 ore", "Poi i denti definitivi e i controlli nel tempo."],
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Studio+Dentistico+Marin+Via+Maggiore+Giovanni+Piovesana+159+Conegliano";

export default function ImpiantiLanding() {
  return (
    <OpenStatusProvider>
      {/* sprite delle icone usate nei pulsanti */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="i-tel" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
        </symbol>
        <symbol id="i-wa" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.7 11.5 11.5 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
        </symbol>
        <symbol id="i-cal" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
        </symbol>
      </svg>

      <header className="top">
        <div className="wrap">
          <Image
            className="logo"
            src="/landing/img/logo.png"
            alt="Studio Dentistico dott. Gianluca Marin"
            width={800}
            height={162}
            priority
          />
          <div className="right">
            <div className="addr">
              Via M. G. Piovesana 159, <b>Conegliano</b>
              <br />
              <Stato />
            </div>
            <a className="btn btn-p" href="#prenota">
              Prenota la prima visita
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <div>
              <h1>
                Denti fissi a carico immediato, <span>anche se hai paura del dentista</span>
              </h1>
              <p className="intro">
                Per chi ha denti che si muovono, una bocca compromessa o una dentiera che non sopporta più.
              </p>
              <ul className="ticks">
                <li>Intervento in sedazione cosciente: sei tranquillo e rilassato, senza anestesia generale</li>
                <li>Denti fissi provvisori in 24 ore: non resti mai senza denti davanti agli altri</li>
                <li>Casi complessi, anche con poco osso, gestiti da oltre 20 anni</li>
                <li>Un piano scritto con fasi, tempi e costi prima di iniziare, anche a rate</li>
              </ul>
              <div className="ctas">
                <a className="btn btn-p" href="#prenota">
                  <Icon id="i-cal" />
                  Richiedi la prima visita
                </a>
                <a className="btn btn-o" href={PHONE_HREF}>
                  <Icon id="i-tel" />
                  {PHONE_DISPLAY}
                </a>
                <Stato />
              </div>
            </div>
            <div className="hero-v reveal" style={delay(".2s")}>
              <VideoCard
                name="t1-terrore"
                title="Aveva il terrore del dentista"
                tag={'"Se lo sapevo, lo facevo dieci anni fa"'}
              />
              <div className="badge24">
                <b>24h</b>
                <span>denti fissi</span>
              </div>
              <div className="doc-chip">
                <Image src="/landing/img/marin-avatar-120.jpg" alt="Dott. Gianluca Marin" width={120} height={120} />
                <span>
                  <b>Dott. Gianluca Marin</b>Chirurgo implantologo
                </span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="center reveal">
              <span className="eyebrow">Perché scegliere lo Studio Marin</span>
              <h2>Oltre 12.000 impianti inseriti, e un metodo che non lascia niente al caso</h2>
              <p className="sub">
                Trattiamo ogni settimana le situazioni che altri rimandano: bocche compromesse, denti mobili, dentiere che non tengono.
              </p>
            </div>
            <div className="feat" data-lit>
              {FEATURES.map((f) => (
                <div key={f.title}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {f.path}
                  </svg>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
            <div className="gal">
              <figure className="reveal">
                <Image src="/landing/img/studio-radiografie.webp" alt="Il Dott. Marin spiega le radiografie a una paziente sul grande schermo" width={1200} height={800} sizes="(max-width: 900px) 100vw, 640px" />
                <figcaption>La tua bocca, spiegata su un grande schermo</figcaption>
              </figure>
              <figure className="reveal" style={delay(".12s")}>
                <Image src="/landing/img/team.webp" alt="Il Dott. Marin con il suo team" width={800} height={533} sizes="(max-width: 900px) 100vw, 480px" />
                <figcaption>Un team che si forma insieme</figcaption>
              </figure>
              <figure className="reveal" style={delay(".24s")}>
                <Image src="/landing/img/studio.webp" alt="Lo studio del Dott. Marin a Conegliano" width={800} height={533} sizes="(max-width: 900px) 100vw, 480px" />
                <figcaption>Nello studio di Conegliano dal 2004</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="ci">
          <div className="wrap">
            <div>
              <span className="eyebrow">Torna a sorridere</span>
              <h2>Carico immediato: cos&apos;è e se fa per te, te lo spieghiamo in prima visita</h2>
              <p>
                È il protocollo nato a Lisbona nel 2001 e oggi documentato su migliaia di pazienti. In{" "}
                <strong>un&apos;unica seduta in sedazione</strong> si tolgono i denti compromessi e si inseriscono gli impianti, e{" "}
                <strong>entro 24 ore hai i denti fissi provvisori</strong>.
              </p>
              <p>
                Quando l&apos;osso è guarito realizziamo i denti definitivi. Poi ti seguiamo con controlli e igiene professionale, perché il lavoro duri nel tempo.
              </p>
              <p>
                Non andiamo &quot;un po&apos; alla volta&quot; e non improvvisiamo: come in una ricetta, ogni passaggio ha un motivo preciso.
              </p>
              <a className="btn btn-p" href="#prenota">
                Richiedi la prima visita
              </a>
            </div>
            <BeforeAfter />
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="center reveal">
              <span className="eyebrow">Sorrisi che raccontano</span>
              <h2>Ecco cosa dicono i nostri pazienti</h2>
              <p className="sub">Persone che avevano paura come te. Le loro parole, senza copione.</p>
            </div>
            <div className="stories">
              {TESTIMONIANZE.map((t) => (
                <div className="story reveal" key={t.video}>
                  <VideoCard name={t.video} title={t.titolo} />
                  <h3>{t.titolo}</h3>
                  <p>&quot;{t.citazione}&quot;</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="doc">
          <div className="wrap">
            <Image className="reveal" src="/landing/img/marin-ritratto.webp" alt="Il Dott. Gianluca Marin" width={800} height={1000} sizes="(max-width: 900px) 100vw, 440px" />
            <div>
              <h2>Dott. Gianluca Marin</h2>
              <p className="role">Direttore sanitario e chirurgo implantologo</p>
              <p>
                Laureato in <strong>Odontoiatria e Protesi Dentaria a Padova nel 2001</strong>, ha fondato lo studio a Conegliano nel 2004. Perfezionamento in Implantologia Osteointegrata al San Raffaele e <strong>Master in Implantologia Zigomatica</strong>{" "}all&apos;Università di Pisa.
              </p>
              <p>
                È <strong>docente ai Master di Sedazione Cosciente</strong>{" "}dell&apos;Università Cattolica di Roma e della Federico II di Napoli, e socio fondatore dell&apos;Associazione Italiana di Anestesia in Odontoiatria, le cui linee guida sono accreditate al Ministero della Salute.
              </p>
              <blockquote>
                &quot;La gente non viene dal dentista per comprare delle viti di titanio. Viene per tornare a vivere bene.&quot;
              </blockquote>
              <a className="btn btn-p" href="#prenota">
                Richiedi la prima visita
              </a>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Un solo studio, un team multidisciplinare</h2>
            <p className="sub">
              Ogni paziente è seguito dal professionista più indicato, dentro un piano di cura coordinato dal Dott. Marin.
            </p>
            <div className="nums reveal">
              <div>
                <b data-count="12000" data-suf="+">12.000+</b>
                <span>impianti inseriti</span>
              </div>
              <div>
                <b data-count="99.4" data-suf="%">99,4%</b>
                <span>impianti riusciti</span>
              </div>
              <div>
                <b data-count="2004" data-plain="1">2004</b>
                <span>l&apos;anno di apertura a Conegliano</span>
              </div>
            </div>
          </div>
        </section>

        <section className="book" id="prenota">
          <div className="wrap">
            <div>
              <span className="eyebrow">Siamo pronti a prenderci cura anche di te</span>
              <h2>Richiedi la tua prima visita</h2>
              <ol className="steps" data-steps>
                {STEPS.map(([title, text]) => (
                  <li key={title}>
                    <div>
                      <b>{title}</b>
                      <span>{text}</span>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="hours reveal">
                <div className="head">
                  <b>Orari dello studio</b>
                  <Stato />
                </div>
                <OrariTable />
                <div className="addr">
                  Via Maggiore Giovanni Piovesana 159, 31015 Conegliano (TV) ·{" "}
                  <a href={MAPS_URL} target="_blank" rel="noopener">
                    Indicazioni stradali
                  </a>
                </div>
              </div>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>
            <b>Studio Dentistico Dott. Gianluca Marin</b> · Via Maggiore G. Piovesana 159, 31015 Conegliano (TV) · Tel. {PHONE_DISPLAY}
          </span>
          <span>
            Direttore sanitario: Dott. Gianluca Marin ·{" "}
            <a href="https://www.iubenda.com/privacy-policy/29730377" target="_blank" rel="noopener">
              Privacy
            </a>{" "}
            ·{" "}
            <a href="https://www.iubenda.com/privacy-policy/29730377/cookie-policy" target="_blank" rel="noopener">
              Cookie
            </a>
          </span>
        </div>
      </footer>

      <HelloBar />
      <LandingEffects />
    </OpenStatusProvider>
  );
}
