"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PHONE_HREF, whatsappHref } from "@/lib/landing/config";
import { Stato, StatoDot } from "./open-status";

/** Barra fissa in basso: entra dopo un attimo e resta sempre disponibile. */
export function HelloBar() {
  const [show, setShow] = useState(false);
  const wa = whatsappHref();
  const waExternal = wa.startsWith("http");

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={show ? "hello show" : "hello"} id="hello">
      <div className="in">
        <div className="av">
          <Image src="/landing/img/marin-avatar-160.jpg" alt="Dott. Gianluca Marin" width={160} height={160} />
          <StatoDot />
        </div>
        <div className="txt">
          <b>Sono il Dott. Gianluca Marin e ti aspetto in studio</b>
          <Stato />
        </div>
        <div className="acts">
          <a className="btn btn-o" href={PHONE_HREF}>
            <svg><use href="#i-tel" /></svg>Chiama
          </a>
          <a
            className="btn btn-w"
            data-wa
            href={wa}
            {...(waExternal ? { target: "_blank", rel: "noopener" } : {})}
          >
            <svg><use href="#i-wa" /></svg>WhatsApp
          </a>
          <a className="btn btn-p" href="#prenota">
            <svg><use href="#i-cal" /></svg>Prenota
          </a>
        </div>
      </div>
    </div>
  );
}
