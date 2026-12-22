import Image from "next/image";
import ScrollReveal from "@/components/scroll-reveal";

type IconName = "retail" | "technology" | "trade" | "workforce";

type BusinessVertical = {
  id: string;
  number: string;
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  features: string[];
  cta: string;
  icon: IconName;
};

const verticals: BusinessVertical[] = [
  {
    id: "vertical-retail",
    number: "01",
    title: "Retail",
    image: "/vertical-retail.webp",
    imageAlt: "MeAniTu and FOS fashion storefronts with mannequins and shopping bags",
    description: "Fashion and lifestyle retail brands with online and offline shopping experiences.",
    features: [
      "Apparel & Lifestyle Products",
      "Online & Offline Retail",
      "Own Brands: MeAniTu | FOS",
      "Customer-centric Shopping",
    ],
    cta: "Explore Retail",
    icon: "retail",
  },
  {
    id: "vertical-technology",
    number: "02",
    title: "Technology Services",
    image: "/vertical-technology.webp",
    imageAlt: "Laptop with cloud computing and digital service icons",
    description: "Technology-driven business solutions, platforms and digital services by ARBORDY.",
    features: [
      "Business Automation",
      "CRM & Customer Engagement",
      "Marketing & Growth Tools",
      "HRMS, ATS & More",
    ],
    cta: "Explore Technology",
    icon: "technology",
  },
  {
    id: "vertical-trade",
    number: "03",
    title: "Import & Export",
    image: "/vertical-trade.webp",
    imageAlt: "Cargo ship and airplane moving goods through an international port",
    description: "Global trade, product sourcing and cross-border supply solutions.",
    features: [
      "Product Sourcing",
      "Import & Export Operations",
      "Logistics & Supply Chain",
      "Global Business Partnerships",
    ],
    cta: "Explore Trade",
    icon: "trade",
  },
  {
    id: "vertical-workforce",
    number: "04",
    title: "Workforce",
    image: "/vertical-workforce.webp",
    imageAlt: "A diverse professional team with connected people and talent symbols",
    description: "Recruitment, talent sourcing, workforce coordination, skill development and career support.",
    features: [
      "Recruitment & Talent Sourcing",
      "Workforce Coordination",
      "Skill Development",
      "Career Support",
    ],
    cta: "Explore Workforce",
    icon: "workforce",
  },
];

function VerticalIcon({ name }: { name: IconName }) {
  const common = {
    "aria-hidden": true as const,
    className: "h-[30px] w-[30px]",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.65,
    viewBox: "0 0 32 32",
  };

  if (name === "retail") {
    return (
      <svg {...common}>
        <path d="M6 12h20l1.4 15H4.6L6 12Z" />
        <path d="M10.5 12V9a5.5 5.5 0 0 1 11 0v3" />
      </svg>
    );
  }

  if (name === "technology") {
    return (
      <svg {...common}>
        <rect x="5.5" y="5" width="21" height="15" rx="1.8" />
        <path d="M3.5 26h25l-2.2-4H5.7l-2.2 4Zm10.5-4v4" />
      </svg>
    );
  }

  if (name === "trade") {
    return (
      <svg {...common}>
        <circle cx="16" cy="16" r="12" />
        <path d="M4.5 16h23M16 4c3 3.2 4.5 7.2 4.5 12S19 24.8 16 28M16 4c-3 3.2-4.5 7.2-4.5 12S13 24.8 16 28M6.8 9.3h18.4M6.8 22.7h18.4" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="11" r="4.2" />
      <circle cx="22.5" cy="12.2" r="3.4" />
      <path d="M3.8 26v-2.6a8.2 8.2 0 0 1 16.4 0V26H3.8ZM20.4 19a6.3 6.3 0 0 1 7.8 6.1V26h-5.1" />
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

export default function BusinessVerticals() {
  return (
    <section
      id="business-verticals"
      aria-labelledby="business-verticals-title"
      className="relative isolate w-full overflow-hidden bg-white pb-20 pt-[26px] sm:pt-[34px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[285px] -top-[410px] h-[650px] w-[650px] rounded-full border-[35px] border-[#f4ead7]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[365px] top-[80px] h-[640px] w-[640px] rounded-full border-[35px] border-[#f4ead7]/40"
      />
      <div className="relative mx-auto w-full max-w-[1668px] px-[clamp(1.25rem,3.35vw,3.5rem)]">
        <header className="mx-auto max-w-[1050px] text-center">
          <ScrollReveal delay={30}>
            <p className="text-[15px] font-extrabold tracking-[0.28em] text-navy sm:text-[17px]">
              OUR BUSINESS VERTICALS
            </p>
            <span aria-hidden="true" className="mx-auto mt-[14px] block h-[5px] w-[110px] rounded-full bg-gold" />
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <h2
              id="business-verticals-title"
              className="mt-[20px] text-[clamp(2.25rem,4.1vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.055em] text-navy"
            >
              Four Pillars. <span className="text-gold">One Vision.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="mx-auto mt-[11px] max-w-[940px] text-[clamp(1rem,1.25vw,1.25rem)] leading-[1.5] tracking-[-0.02em] text-ink">
              Explore our diversified business operations across retail, technology services, international trade and workforce solutions.
            </p>
          </ScrollReveal>
        </header>

        <nav aria-label="Business verticals" className="mt-[30px] grid grid-cols-2 gap-3 sm:gap-5 xl:mt-[34px] xl:grid-cols-4 xl:gap-8">
          {verticals.map((vertical, index) => (
            <ScrollReveal key={vertical.id} delay={index * 65}>
              <a
                href={`#${vertical.id}`}
                className="group flex min-h-[47px] items-center gap-2.5 rounded-full border border-[#e6a300] bg-white/90 px-3.5 transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#fffdf7] hover:shadow-[0_7px_18px_rgba(217,165,38,0.13)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:min-h-[49px] sm:gap-4 sm:px-6"
              >
                <span className="shrink-0 text-[16px] font-extrabold text-[#e6a300] sm:text-[19px]">{vertical.number}</span>
                <span className="text-[13px] font-bold tracking-[-0.02em] text-navy sm:text-[16px] xl:text-[17px]">{vertical.title}</span>
              </a>
            </ScrollReveal>
          ))}
        </nav>

        <div className="mt-[27px] grid grid-cols-1 gap-4 min-[640px]:grid-cols-2 xl:mt-[29px] xl:grid-cols-4 xl:gap-[15px]">
          {verticals.map((vertical, index) => (
            <ScrollReveal key={vertical.id} delay={index * 95} threeDimensional className="h-full">
              <article
                id={vertical.id}
                className="vertical-card flex h-full min-h-[535px] flex-col rounded-[28px] border border-[#f0e4cb] bg-white p-[9px] shadow-[0_13px_26px_rgba(113,84,29,0.075)] xl:h-[562px]"
              >
                <div className="relative aspect-[1.68] w-full shrink-0 overflow-hidden rounded-[21px] bg-[#f7f4ed]">
                  <Image
                    src={vertical.image}
                    alt={vertical.imageAlt}
                    width={720}
                    height={429}
                    sizes="(min-width: 1280px) 24vw, (min-width: 640px) 47vw, calc(100vw - 56px)"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col px-[14px] pb-[12px] pt-[10px] sm:px-[15px]">
                  <div className="flex min-h-[52px] items-center gap-3">
                    <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-[#fff0bf] text-navy">
                      <VerticalIcon name={vertical.icon} />
                    </span>
                    <h3 className="text-[clamp(1.08rem,1.27vw,1.48rem)] font-extrabold leading-[1.14] tracking-[-0.045em] text-navy">
                      {vertical.title}
                    </h3>
                  </div>

                  <p className="mt-[8px] min-h-[43px] text-[14px] leading-[1.42] tracking-[-0.015em] text-[#111827] 2xl:text-[15px]">
                    {vertical.description}
                  </p>

                  <ul className="mt-[11px] space-y-[5px] text-[14px] leading-[1.35] tracking-[-0.02em] text-[#111827] 2xl:text-[15px]">
                    {vertical.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-[9px]">
                        <span aria-hidden="true" className="mt-px shrink-0 text-[19px] leading-[1.05] text-[#e6a300]">✦</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`#${vertical.id}`}
                    className="mt-auto inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full border-2 border-gold bg-navy px-4 text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-deep hover:shadow-[0_8px_18px_rgba(8,38,79,0.18)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold sm:w-fit sm:min-w-[220px] sm:px-6 2xl:text-[16px]"
                  >
                    {vertical.cta}
                    <ArrowRight />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
