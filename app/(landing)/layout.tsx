import "./landing.css";

// Gruppo di route per le landing di campagna. Eredita dal root layout font,
// analytics e banner cookie, ma NON header/footer/Sanity del sito: ogni
// landing ha la propria testata. Tutto il CSS e' sotto .landing (landing.css).
export default function LandingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="landing">{children}</div>;
}
