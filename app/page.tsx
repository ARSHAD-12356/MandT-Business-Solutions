import Image from "next/image";
import type { ReactNode } from "react";
import SiteHeader from "@/components/site-header";
import CompanyOverviewButton from "@/components/company-overview-button";

function ArrowRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M4 20V6.8c0-.6.4-1 1-1h8c.6 0 1 .4 1 1V20M14 10h5c.6 0 1 .4 1 1v9M8 9h2m-2 4h2m-2 4h2m6-3h2m-2 3h2M2.5 20h19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.5 12h17M12 3c2.1 2.4 3.2 5.4 3.2 9s-1.1 6.6-3.2 9c-2.1-2.4-3.2-5.4-3.2-9S9.9 5.4 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function NetworkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <circle cx="12" cy="5" r="2.1" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="5.2" cy="17.5" r="2.1" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="18.8" cy="17.5" r="2.1" stroke="currentColor" strokeWidth="1.7" />
      <path d="m10.9 6.8-4.6 8m6.8-8 4.6 8m-10.3 2.7h9.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function Stat({
  icon,
  number,
  label,
}: {
  icon: ReactNode;
  number: string;
  label: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold-light text-navy">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="whitespace-nowrap text-[20px] font-extrabold tracking-[-0.4px] text-navy">{number}</span>
        <span className="mt-1 whitespace-nowrap text-[13px] font-medium text-ink">{label}</span>
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-hidden bg-white text-navy">
        <section id="home" aria-label="M&T Business Solutions introduction" className="mx-auto w-full pt-[38px]">
          <div className="grid min-w-0 grid-cols-1 gap-8 pl-[clamp(1.5rem,7.1vw,8.5rem)] pr-[clamp(1.5rem,2.375vw,2.375rem)] lg:grid-cols-[0.78fr_1fr] lg:gap-[3.125vw]">
            <div className="min-w-0">
              <span className="inline-flex h-[39px] items-center gap-2.5 rounded-full border border-gold bg-[#fffdf7] px-3.5 text-[14px] font-bold tracking-[0.045em] text-navy shadow-[inset_0_0_0_1px_rgba(217,165,38,0.14)] motion-safe:animate-enter-up motion-reduce:animate-none [animation-delay:100ms]">
                <span aria-hidden="true" className="text-[18px] leading-none text-gold">✦</span>
                A MULTI-BUSINESS ENTERPRISE
              </span>

              <h1 id="about-us" className="mt-[16px] flex flex-col text-[clamp(3.35rem,5.1vw,5.15rem)] font-extrabold leading-[0.93] tracking-[-0.065em] text-navy motion-safe:animate-enter-up motion-reduce:animate-none [animation-delay:190ms]">
                <span className="inline-block w-fit origin-left scale-x-[0.94] whitespace-nowrap">M&amp;T Business</span>
                <span className="inline-block w-fit origin-left scale-x-[1.055] text-gold">Solutions</span>
              </h1>

              <p className="mt-[25px] max-w-[590px] text-[clamp(1.05rem,1.25vw,1.25rem)] leading-[1.43] tracking-[-0.025em] text-ink motion-safe:animate-enter-up motion-reduce:animate-none [animation-delay:300ms]">
                <span className="hidden 2xl:block">A diversified business group delivering fashion retail,</span>
                <span className="hidden 2xl:block">global trade and technology-driven solutions for businesses</span>
                <span className="hidden 2xl:block">and consumers worldwide.</span>
                <span className="2xl:hidden">A diversified business group delivering fashion retail, global trade and technology-driven solutions for businesses and consumers worldwide.</span>
              </p>

              <div className="mt-[24px] flex flex-wrap items-center gap-5 motion-safe:animate-enter-up motion-reduce:animate-none [animation-delay:410ms]">
                <a
                  href="#business-verticals"
                  className="inline-flex h-[55px] items-center justify-center gap-3 rounded-full border-2 border-gold bg-navy px-[31px] text-[16px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold"
                >
                  Explore Our Businesses
                  <ArrowRight />
                </a>
                <CompanyOverviewButton />
              </div>

              <div className="mt-[32px] grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2 2xl:flex 2xl:items-center 2xl:gap-0 motion-safe:animate-enter-up motion-reduce:animate-none [animation-delay:520ms]">
                <Stat icon={<BuildingIcon />} number="4+" label="Businesses Pillars" />
                <span aria-hidden="true" className="hidden h-[50px] w-px shrink-0 bg-gold 2xl:mx-[20px] 2xl:block" />
                <Stat icon={<GlobeIcon />} number="6+" label="Platforms" />
                <span aria-hidden="true" className="hidden h-[50px] w-px shrink-0 bg-gold 2xl:mx-[20px] 2xl:block" />
                <Stat icon={<NetworkIcon />} number="Global" label="Trade Network" />
              </div>
            </div>

            <div className="min-w-0 pt-0 lg:pt-[25px] 2xl:pt-[17px] motion-safe:animate-enter-up motion-reduce:animate-none [animation-delay:240ms]">
              <Image
                src="/retail-hero.png"
                alt="MeAnTu and FQS retail storefronts, fashion displays, shopping bags and retail business services"
                width={1672}
                height={941}
                priority
                sizes="(max-width: 1023px) calc(100vw - 48px), (max-width: 1279px) 50vw, 48vw"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          <div id="business-verticals" className="mt-[51px] pb-8 text-center 2xl:mt-[48px] motion-safe:animate-enter-up motion-reduce:animate-none [animation-delay:680ms]">
            <h2 className="text-[15px] font-extrabold leading-5 tracking-[0.24em] text-navy">OUR BUSINESS VERTICALS</h2>
            <span aria-hidden="true" className="mx-auto mt-[10px] block h-[3px] w-16 rounded-full bg-gold" />
          </div>
        </section>
      </main>
    </>
  );
}
