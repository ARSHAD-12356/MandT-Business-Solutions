"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function BrandLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const displayTime = reducedMotion ? 450 : 1380;
    const fadeTime = reducedMotion ? 120 : 500;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const leaveTimer = window.setTimeout(() => setLeaving(true), displayTime);
    const removeTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = previousOverflow;
    }, displayTime + fadeTime);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="brand-loader"
      data-leaving={leaving ? "true" : "false"}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-label="Loading M&T Business Solutions"
    >
      <div className="brand-loader__content">
        <div className="brand-loader__emblem" aria-hidden="true">
          <span className="brand-loader__orbit brand-loader__orbit--outer" />
          <span className="brand-loader__orbit brand-loader__orbit--inner" />
          <Image
            src="/logo-display.png"
            alt=""
            width={110}
            height={110}
            priority
            className="brand-loader__logo"
          />
        </div>

        <p className="brand-loader__name" aria-hidden="true">
          <span className="brand-loader__word brand-loader__word--first">M&amp;T</span>
          <span className="brand-loader__word brand-loader__word--second">Business</span>
        </p>
        <p className="brand-loader__tagline" aria-hidden="true">SOLUTIONS</p>

        <div className="brand-loader__progress" aria-hidden="true">
          <span className="brand-loader__progress-fill" />
        </div>
        <p className="sr-only">Loading M&amp;T Business Solutions</p>
      </div>
    </div>
  );
}
