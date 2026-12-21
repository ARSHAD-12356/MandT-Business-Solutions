"use client";

import { useEffect, useState } from "react";

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-current">
      <path d="M5.25 3.8a.7.7 0 0 1 1.06-.6l9.1 5.92a1.05 1.05 0 0 1 0 1.76l-9.1 5.92a.7.7 0 0 1-1.06-.6V3.8Z" />
    </svg>
  );
}

export default function CompanyOverviewButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-[55px] items-center justify-center gap-3 rounded-full border-[1.5px] border-navy px-[30px] text-[16px] font-semibold text-navy transition-all duration-200 hover:border-gold hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold"
      >
        <PlayIcon />
        Company Overview
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/45 p-5 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="overview-title"
            className="w-full max-w-lg rounded-2xl border border-gold/60 bg-white p-7 shadow-2xl sm:p-9"
          >
            <div className="mb-4 flex items-start justify-between gap-5">
              <div>
                <p className="mb-2 text-xs font-bold tracking-[0.2em] text-gold">M&amp;T BUSINESS SOLUTIONS</p>
                <h2 id="overview-title" className="text-2xl font-bold tracking-tight text-navy">Company Overview</h2>
              </div>
              <button
                type="button"
                aria-label="Close company overview"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-navy transition-colors hover:bg-gold-light"
              >
                <span aria-hidden="true" className="text-2xl leading-none">×</span>
              </button>
            </div>
            <p className="text-base leading-7 text-ink">
              A diversified business group delivering fashion retail, global trade and technology-driven solutions for businesses and consumers worldwide.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
