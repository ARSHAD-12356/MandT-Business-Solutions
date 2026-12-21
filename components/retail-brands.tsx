import Image from "next/image";
import RetailBrandDots from "@/components/retail-brand-dots";
import ScrollReveal from "@/components/scroll-reveal";

function ArrowRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[20px] w-[20px] shrink-0" fill="none">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.7" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function BrandAction({
  label,
  kind,
}: {
  label: string;
  kind: "primary" | "social";
}) {
  const baseClass = "group inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full px-4 text-[15px] font-bold transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold";

  return (
    <button
      type="button"
      disabled
      title="Brand link is not configured yet"
      aria-label={`${label} — link not configured yet`}
      className={`${baseClass} cursor-default ${
        kind === "primary"
          ? "border-2 border-gold bg-navy text-white"
          : "border border-navy bg-white text-navy"
      }`}
    >
      {kind === "social" && <InstagramIcon />}
      {label}
      {kind === "primary" ? <ArrowRight /> : <span aria-hidden="true" className="text-[17px] leading-none">↗</span>}
    </button>
  );
}

type BrandCardProps = {
  id: string;
  banner: string;
  bannerAlt: string;
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  name: string;
  description: string;
  primaryAction: string;
  socialFirst?: boolean;
  delay: number;
};

function BrandCard({
  id,
  banner,
  bannerAlt,
  logo,
  logoAlt,
  logoWidth,
  logoHeight,
  name,
  description,
  primaryAction,
  socialFirst = false,
  delay,
}: BrandCardProps) {
  const primary = <BrandAction key="primary" label={primaryAction} kind="primary" />;
  const social = <BrandAction key="social" label="Instagram" kind="social" />;

  return (
    <ScrollReveal delay={delay} threeDimensional className="h-full">
      <article id={id} className="retail-brand-card group flex h-full min-h-[520px] flex-col overflow-hidden rounded-[32px] border-2 border-[#e6a300] bg-white shadow-[0_15px_28px_rgba(86,63,22,0.1)] xl:h-[594px]">
        <div className="retail-brand-banner relative aspect-[2.14] w-full shrink-0 overflow-hidden bg-[#f4efe7]">
          <Image
            src={banner}
            alt={bannerAlt}
            fill
            sizes="(min-width: 1280px) 45vw, (min-width: 1024px) 46vw, (min-width: 640px) 90vw, calc(100vw - 40px)"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>

        <div className="flex flex-1 flex-col px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6 xl:px-9">
          <div className="mx-auto flex w-full max-w-[555px] flex-1 items-center gap-7 max-[520px]:flex-col max-[520px]:gap-3 max-[520px]:text-center sm:gap-8">
            <div className="flex h-[104px] w-[138px] shrink-0 items-center justify-center max-[520px]:h-[86px]">
              <Image
                src={logo}
                alt={logoAlt}
                width={logoWidth}
                height={logoHeight}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <span aria-hidden="true" className="hidden h-[76px] w-px shrink-0 bg-navy/85 min-[521px]:block" />
            <span aria-hidden="true" className="block h-px w-14 shrink-0 bg-navy/70 min-[521px]:hidden" />
            <div className="min-w-0 flex-1">
              <h3 className="text-[clamp(1.25rem,1.55vw,1.65rem)] font-extrabold leading-tight tracking-[-0.04em] text-navy">
                {name}
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.4] tracking-[-0.015em] text-ink sm:text-[16px]">
                {description}
              </p>
            </div>
          </div>

          <div className="mx-auto mt-5 flex w-full max-w-[520px] flex-col gap-3 min-[521px]:flex-row min-[521px]:gap-4 xl:mt-4 xl:gap-7">
            {socialFirst ? [social, primary] : [primary, social]}
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export default function RetailBrands() {
  return (
    <section id="retail-brands" aria-labelledby="retail-brands-title" className="w-full bg-white pb-[72px] pt-[40px] sm:pt-[52px]">
      <div className="mx-auto w-full max-w-[1717px] px-[clamp(1.25rem,4.5vw,4.8rem)]">
        <header className="mx-auto max-w-[1120px] text-center">
          <ScrollReveal delay={30}>
            <p className="text-[14px] font-extrabold tracking-[0.38em] text-navy sm:text-[16px]">
              M &amp; T&nbsp; R E T A I L
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 id="retail-brands-title" className="mt-3 text-[clamp(2.6rem,4.3vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.055em] text-navy">
              Our Retail <span className="text-gold">Brands</span>
            </h2>
            <span aria-hidden="true" className="mx-auto mt-3 block h-[4px] w-[84px] rounded-full bg-gold" />
          </ScrollReveal>
          <ScrollReveal delay={190}>
            <p className="mt-[14px] text-[clamp(1rem,1.2vw,1.25rem)] leading-[1.5] tracking-[-0.02em] text-ink">
              Discover our fashion and lifestyle brands, built around style, quality and customer experience.
            </p>
          </ScrollReveal>
        </header>

        <div className="mt-[38px] grid grid-cols-1 gap-6 lg:grid-cols-2 xl:mt-[43px] xl:gap-[30px]">
          <BrandCard
            id="retail-meanitu"
            banner="/meanitu-retail-banner.webp"
            bannerAlt="MeAniTu fashion banner with a model in a teal floral outfit and the original brand wordmark"
            logo="/meanitu-brand-mark.webp"
            logoAlt="MeAniTu brand logo"
            logoWidth={129}
            logoHeight={104}
            name="MeAniTu"
            description="Fashion and lifestyle for everyday expression—discover our collections online."
            primaryAction="Shop MeAniTu"
            delay={0}
          />
          <BrandCard
            id="retail-fos"
            banner="/fos-retail-banner.webp"
            bannerAlt="FOS Freedom Of Style banner with male and female fashion models and the original gold brand artwork"
            logo="/fos-brand-mark.webp"
            logoAlt="FOS Freedom Of Style brand mark"
            logoWidth={149}
            logoHeight={92}
            name="FOS — Freedom Of Style"
            description="A fashion brand celebrating personal style, confidence and freedom of expression."
            primaryAction="Explore FOS"
            socialFirst
            delay={120}
          />
        </div>

        <ScrollReveal delay={250} className="mt-5 flex justify-center">
          <RetailBrandDots />
        </ScrollReveal>
      </div>
    </section>
  );
}
