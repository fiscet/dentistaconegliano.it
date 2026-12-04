"use client";

import { useEffect } from "react";

const $$ = <T extends Element = HTMLElement>(sel: string) =>
  Array.from(document.querySelectorAll<T>(`.landing ${sel}`));

/**
 * Effetti decorativi della landing, applicati agli elementi gia' presenti nel
 * DOM tramite data-attribute (come nella versione originale): comparsa allo
 * scorrimento, box che si illuminano, passi in sequenza, numeri che contano
 * e tracciamento dei click su telefono e WhatsApp.
 */
export function LandingEffects() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const observe = (
      el: Element,
      cb: (e: IntersectionObserverEntry, o: IntersectionObserver) => void,
      opts: IntersectionObserverInit,
    ) => {
      const o = new IntersectionObserver((es) => es.forEach((e) => cb(e, o)), opts);
      o.observe(el);
      cleanups.push(() => o.disconnect());
    };

    // Comparsa allo scorrimento
    $$(".reveal").forEach((el) =>
      observe(
        el,
        (e, o) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            o.unobserve(e.target);
          }
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
      ),
    );

    // Box che si illuminano uno dopo l'altro
    $$("[data-lit]").forEach((grid) => {
      const items = Array.from(grid.children);
      let k = 0;
      let timer: ReturnType<typeof setInterval> | null = null;
      const clear = () => items.forEach((it) => it.classList.remove("lit"));
      const stop = () => {
        if (timer) clearInterval(timer);
        timer = null;
      };
      observe(
        grid,
        (e) => {
          if (e.isIntersecting && !timer) {
            timer = setInterval(() => {
              items.forEach((it, i) => it.classList.toggle("lit", i === k));
              k = (k + 1) % items.length;
            }, 1600);
          }
          if (!e.isIntersecting && timer) {
            stop();
            clear();
          }
        },
        { threshold: 0.25 },
      );
      const onEnter = () => {
        clear();
        stop();
      };
      grid.addEventListener("mouseenter", onEnter);
      cleanups.push(() => {
        stop();
        grid.removeEventListener("mouseenter", onEnter);
      });
    });

    // Passi che si accendono in sequenza
    $$("[data-steps]").forEach((ol) =>
      observe(
        ol,
        (e, o) => {
          if (!e.isIntersecting) return;
          o.disconnect();
          Array.from(ol.children).forEach((li, i) => {
            const t = setTimeout(() => li.classList.add("lit"), 350 * i);
            cleanups.push(() => clearTimeout(t));
          });
        },
        { threshold: 0.3 },
      ),
    );

    // Numeri che contano
    $$("[data-count]").forEach((b) => {
      const end = parseFloat(b.dataset.count ?? "0");
      const suffix = b.dataset.suf ?? "";
      const plain = b.dataset.plain === "1";
      const decimals = String(end).includes(".");
      const fmt = (v: number) => {
        if (plain) return String(Math.round(v));
        const x = decimals
          ? v.toFixed(1).replace(".", ",")
          : Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        return x + suffix;
      };
      observe(
        b,
        (e, o) => {
          if (!e.isIntersecting) return;
          o.disconnect();
          const from = plain ? end - 22 : 0;
          let t0: number | null = null;
          let raf = 0;
          const step = (t: number) => {
            if (t0 === null) t0 = t;
            const p = Math.min(1, (t - t0) / 1800);
            b.textContent = fmt(from + (end - from) * (1 - Math.pow(1 - p, 3)));
            if (p < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
          cleanups.push(() => cancelAnimationFrame(raf));
        },
        { threshold: 0.5 },
      );
    });

    // Conversioni: click su telefono e WhatsApp (Consent Mode gestito dal sito)
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element).closest<HTMLAnchorElement>("a");
      if (!a || !a.closest(".landing")) return;
      if (a.getAttribute("href")?.startsWith("tel:")) window.gtag?.("event", "click_to_call");
      else if (a.hasAttribute("data-wa") && a.href.startsWith("https://wa.me/"))
        window.gtag?.("event", "click_whatsapp");
    };
    document.addEventListener("click", onClick);
    cleanups.push(() => document.removeEventListener("click", onClick));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
