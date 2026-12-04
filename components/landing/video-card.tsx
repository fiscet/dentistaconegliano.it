"use client";

import { useRef, useState } from "react";
import { VIDEO_BASE } from "@/lib/landing/config";

// Un solo video alla volta: quando ne parte uno, quello precedente va in pausa.
let pauseActive: (() => void) | null = null;

/**
 * Testimonianza video verticale: poster e play, il file si scarica solo al
 * click (preload="none"). A fine video torna al poster.
 */
export function VideoCard({
  name,
  title,
  tag,
}: {
  /** nome file senza estensione (t1-terrore -> t1-terrore.mp4 / .jpg) */
  name: string;
  /** testo accessibile del pulsante play */
  title: string;
  /** didascalia sovrapposta al poster */
  tag?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  function start() {
    const v = ref.current;
    if (!v || on) return;
    pauseActive?.();
    pauseActive = () => v.pause();
    setOn(true);
    void v.play();
  }

  return (
    <div className={on ? "vcard on" : "vcard"}>
      <video
        ref={ref}
        playsInline
        preload="none"
        poster={`${VIDEO_BASE}${name}.jpg`}
        src={`${VIDEO_BASE}${name}.mp4`}
        controls={on}
        onEnded={() => {
          setOn(false);
          ref.current?.load();
        }}
      />
      <button type="button" className="play" onClick={start} aria-label={`Guarda il video: ${title}`}>
        <b />
      </button>
      {tag && <div className="tag">{tag}</div>}
    </div>
  );
}
