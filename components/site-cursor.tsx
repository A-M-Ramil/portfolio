"use client";
import { useEffect, useState } from "react";
import SwarmCursor from "@/components/SwarmCursor";

/*
  Site-wide swarm cursor, tuned for the black / noise / Playfair look and for performance:
  - ~150 particles instead of the default 800
  - monochrome (#E5E5E5 with a #A3A3A3 tint), small soft dots
  - stays as a quiet halo around the pointer; fades out ("hide") when the mouse leaves the window
  - subtle "pulse" on click instead of the "burst"
  - only on devices with a real mouse, and off for prefers-reduced-motion
*/
export default function SiteCursor() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  if (!enabled) return null;

  return (
    <SwarmCursor
      aria-hidden="true"
      className="!fixed inset-0 pointer-events-none z-[99990]"
      count={150}
      size={1.6}
      shape="dot"
      color="#E5E5E5"
      accentColor="#A3A3A3"
      spread={46}
      speed={1}
      swirl={0.5}
      tail={0.35}
      trail={0.5}
      wander={0.3}
      depth={0.5}
      idle="hide"
      clickEffect="pulse"
      hideCursor={false}
      intro
      dpr={1.5}
    />
  );
}
