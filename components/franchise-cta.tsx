import Image from "next/image";
import ScrollReveal from "@/components/scroll-reveal";

function PartnershipSpark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 28" className="h-6 w-6 shrink-0 text-navy" fill="currentColor">
      <path d="M12.2 1.8c1 5.1 3.7 7.8 8.8 8.8-5.1 1-7.8 3.7-8.8 8.8-1-5.1-3.7-7.8-8.8-8.8 5.1-1 7.8-3.7 8.8-8.8Z" />
      <path d="M22 17c.55 2.8 2.05 4.3 4.85 4.85-2.8.55-4.3 2.05-4.85 4.85-.55-2.8-2.05-4.3-4.85-4.85C19.95 21.3 21.45 19.8 22 17Z" />
    </svg>
  );
}

function StoreIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8" fill="none">
      <path d="M5 13.5h22l-2-7H7l-2 7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6.5 13.5v12h19v-12M5 13.5c0 2 1.2 3.2 3 3.2s3-1.2 3-3.2c0 2 1.2 3.2 3 3.2s3-1.2 3-3.2c0 2 1.2 3.2 3 3.2s3-1.2 3-3.2c0 2 1.2 3.2 3 3.2s3-1.2 3-3.2M12 25.5v-6h7v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8" fill="none">
      <path d="M4.5 26.5h23M8 23v-5h4v5m4 0v-9h4v9m4 0V9h4v14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m5.5 15 7-5 5 2 9-7m-5 0h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HandshakeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8" fill="none">
      <path d="m3.5 12 5-5 5 1.2 3-1.2 4.4 1.2 7.6 6.1-3.2 3.2-3.4-2.6m-17 1.1 3.5 3.5 3 2.8c1.3 1.2 3.3-.4 2.2-1.8l2.1 1.8c1.4 1.2 3.3-.6 2.1-2l1.3 1c1.4 1.1 3.1-.8 1.9-2.1l2 1.3c1.6 1 3.1-1 1.6-2.2l-5.8-4.5-3.1 1.7c-2.1 1.1-4.3-.7-3.1-2.4l2.6-3.1-3.4.7-4.8-1.2-5.4 5.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m3.5 12 3.7 3.7m21.3-2.4-3.2 3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:translate-x-1" fill="none">
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const benefits = [
  { label: <>Own a<br />Retail Store</>, icon: StoreIcon },
  { label: <>Expand<br />with Us</>, icon: GrowthIcon },
  { label: <>Long-Term<br />Partnership</>, icon: HandshakeIcon },
];

export default function FranchiseCTA() {
  return (
    <section id="franchise-cta" aria-labelledby="franchise-cta-title" className="bg-white px-[clamp(1rem,1.75vw,2.375rem)] py-[clamp(2rem,3.5vw,3.75rem)]">
      <div className="mx-auto max-w-[2100px] rounded-[26px] border-2 border-[#d9a526] bg-white px-[clamp(1.25rem,4.3vw,5.9rem)] py-[clamp(1.5rem,2vw,2rem)] sm:rounded-[30px]">
        <div className="grid items-center gap-8 xl:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] xl:gap-[clamp(1.5rem,2.8vw,3.75rem)]">
          <div className="min-w-0">
            <ScrollReveal delay={30}>
              <div className="inline-flex min-h-[46px] items-center gap-3 rounded-full border border-gold bg-gold-light px-4 py-2 text-[clamp(0.9rem,1.15vw,1.25rem)] font-extrabold tracking-[-0.02em] text-navy">
                <PartnershipSpark />
                <span>RETAIL PARTNERSHIP</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={110}>
              <h2 id="franchise-cta-title" className="mt-5 text-[clamp(2.2rem,3.45vw,5.15rem)] font-extrabold leading-[0.99] tracking-[-0.06em] text-navy">
                <span className="block xl:whitespace-nowrap">Become a MeAniTu or</span>
                <span className="block xl:whitespace-nowrap">FOS Franchise <span className="text-gold">Partner</span></span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={310}>
              <p className="mt-4 max-w-[850px] text-[clamp(1rem,1.28vw,1.7rem)] leading-[1.4] tracking-[-0.018em] text-ink">
                Interested in owning a fashion retail franchise? Partner with our retail brands and explore franchise opportunities, store expansion and business collaboration.
              </p>
            </ScrollReveal>

            <div className="mt-6 grid grid-cols-1 gap-y-3 min-[600px]:grid-cols-3 min-[600px]:gap-y-0">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <ScrollReveal key={index} delay={400 + index * 90} className="min-w-0">
                    <div className={`group flex min-h-[68px] items-center gap-3 min-[600px]:justify-center min-[600px]:px-2 xl:justify-start xl:px-0 ${index < benefits.length - 1 ? "min-[600px]:border-r min-[600px]:border-gold min-[600px]:pr-3 xl:pr-5" : "xl:pl-1"}`}>
                      <span className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-gold-light text-navy transition-transform duration-200 group-hover:scale-105 sm:h-[64px] sm:w-[64px]">
                        <Icon />
                      </span>
                      <span className="text-[clamp(0.95rem,1.08vw,1.25rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-navy">
                        {benefit.label}
                      </span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal delay={700} className="mt-7">
              <button
                type="button"
                disabled
                title="Franchise enquiry link is not configured yet"
                aria-label="Enquire About Franchise — link not configured yet"
                className="group inline-flex min-h-[66px] w-full items-center justify-center gap-4 rounded-full border-[3px] border-gold bg-navy px-7 text-[clamp(1rem,1.25vw,1.55rem)] font-extrabold text-white shadow-[0_4px_7px_rgba(8,38,79,0.16)] transition-all duration-250 disabled:cursor-default disabled:opacity-100 sm:w-fit sm:min-h-[76px] sm:px-[clamp(2rem,3vw,3.4rem)]"
              >
                Enquire About Franchise
                <ArrowRight />
              </button>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={170} threeDimensional className="min-w-0">
            <Image
              src="/franchise-storefront.webp"
              alt="MeAniTu and FOS fashion storefronts with clothing displays, mannequins, plants and warm retail lighting"
              width={1070}
              height={607}
              sizes="(min-width: 1280px) 48vw, (min-width: 640px) calc(100vw - 80px), calc(100vw - 64px)"
              className="block h-auto w-full"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
