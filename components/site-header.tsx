"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type NavLink = {
  label: string;
  href: string;
  id: string;
};

const links: NavLink[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About Us", href: "#about-us", id: "about-us" },
  { label: "Our Businesses", href: "#business-verticals", id: "businesses" },
  { label: "Careers", href: "#careers", id: "careers" },
  { label: "Contact Us", href: "#contact-us", id: "contact" },
];

const ecosystemLinks = ["Retail", "Technology", "Trade", "Workforce"];

function ChevronDown() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
      <path d="m3.5 5.75 4.5 4.5 4.5-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ecosystemOpen, setEcosystemOpen] = useState(false);
  const [active, setActive] = useState("home");
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setEcosystemOpen(false);
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setMobileOpen(false);
        setEcosystemOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  function navigate(id: string) {
    setActive(id);
    setMobileOpen(false);
    setEcosystemOpen(false);
  }

  function renderLink(link: NavLink, mobile = false) {
    const selected = active === link.id;
    return (
      <Link
        key={link.id}
        href={link.href}
        onClick={() => navigate(link.id)}
        aria-current={selected ? "page" : undefined}
        className={mobile
          ? `block rounded-lg px-3 py-2.5 text-[15px] transition-colors hover:bg-gold-light ${selected ? "font-bold text-navy" : "font-medium text-ink"}`
          : `relative flex h-[87px] items-center whitespace-nowrap text-[15px] transition-colors hover:text-gold ${selected ? "font-bold text-navy" : "font-medium text-ink"}`}
      >
        {link.label}
        {!mobile && selected && (
          <span aria-hidden="true" className="absolute left-[-9px] right-[-13px] bottom-[10px] h-[3px] rounded-full bg-gold" />
        )}
      </Link>
    );
  }

  function renderEcosystem(mobile = false) {
    return (
      <div className={mobile ? "" : "relative"}>
        <button
          type="button"
          aria-expanded={ecosystemOpen}
          onClick={() => setEcosystemOpen((value) => !value)}
          className={mobile
            ? "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[15px] font-medium text-ink transition-colors hover:bg-gold-light"
            : `relative flex h-[87px] items-center gap-1.5 whitespace-nowrap text-[15px] transition-colors hover:text-gold ${active === "ecosystem-menu" ? "font-bold text-navy" : "font-medium text-ink"}`}
        >
          <span>Our Ecosystem</span>
          <span className={`transition-transform duration-200 ${ecosystemOpen ? "rotate-180" : ""}`}>
            <ChevronDown />
          </span>
          {!mobile && active === "ecosystem-menu" && (
            <span aria-hidden="true" className="absolute left-[-9px] right-[-13px] bottom-[10px] h-[3px] rounded-full bg-gold" />
          )}
        </button>
        {ecosystemOpen && (
          <div
            className={mobile
              ? "mb-1 ml-3 mt-1 space-y-1 border-l border-gold/50 pl-2"
              : "absolute left-1/2 top-[calc(100%-5px)] z-50 min-w-[190px] -translate-x-1/2 rounded-xl border border-line bg-white p-2 shadow-[0_14px_38px_rgba(8,38,79,0.12)]"}
          >
            {ecosystemLinks.map((label) => (
              <Link
                key={label}
                href="#business-verticals"
                onClick={() => navigate("businesses")}
                className={mobile
                  ? "block rounded-md px-3 py-2 text-sm text-ink transition-colors hover:bg-gold-light hover:text-navy"
                  : "block rounded-lg px-3 py-2.5 text-sm text-ink transition-colors hover:bg-gold-light hover:text-navy"}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <header ref={rootRef} className="relative z-50 border-b border-line bg-white motion-safe:animate-enter-down motion-reduce:animate-none">
      <div className="mx-auto flex h-[87px] w-full items-center justify-between pl-[clamp(1.5rem,4.75vw,4.75rem)] pr-[clamp(1.5rem,3.5vw,3.5rem)]">
        <Link href="#home" onClick={() => navigate("home")} className="flex shrink-0 items-center text-navy" aria-label="M&T Business Solutions home">
          <span className="relative -ml-3 h-[86px] w-[84px] shrink-0 overflow-hidden">
            <Image src="/logo-display.png" alt="" width={84} height={84} priority className="absolute left-0 top-1/2 h-[84px] w-[84px] -translate-y-1/2 object-contain" />
          </span>
          <span className="ml-[14px] flex flex-col leading-none">
            <span className="whitespace-nowrap text-[23px] font-extrabold tracking-[-0.8px]">M&amp;T Business</span>
            <span className="mt-1 whitespace-nowrap text-[11px] font-bold tracking-[2.2px]">BUSINESS SOLUTIONS</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 xl:flex 2xl:-translate-x-[39px] 2xl:gap-9">
          {renderLink(links[0])}
          {renderLink(links[1])}
          {renderEcosystem()}
          {renderLink(links[2])}
          {renderLink(links[3])}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            href="#contact-us"
            onClick={() => navigate("contact")}
            className="inline-flex h-[47px] items-center gap-3 rounded-full border-2 border-gold bg-navy px-[14px] text-[14px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold"
          >
            Get In Touch
            <ArrowRight />
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy transition-colors hover:border-gold hover:bg-gold-light xl:hidden"
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute left-4 right-4 top-[calc(100%-1px)] rounded-b-2xl border border-t-0 border-line bg-white p-3 shadow-[0_18px_42px_rgba(8,38,79,0.12)] xl:hidden"
        >
          {renderLink(links[0], true)}
          {renderLink(links[1], true)}
          {renderEcosystem(true)}
          {renderLink(links[2], true)}
          {renderLink(links[3], true)}
          <Link
            href="#contact-us"
            onClick={() => navigate("contact")}
            className="mt-2 flex h-11 items-center justify-center gap-2 rounded-full border-2 border-gold bg-navy px-5 text-sm font-bold text-white transition-colors hover:bg-navy-deep"
          >
            Get In Touch
            <ArrowRight />
          </Link>
        </nav>
      )}
    </header>
  );
}
