"use client";

import { useState } from "react";

const brands = [
  { id: "retail-meanitu", name: "MeAniTu" },
  { id: "retail-fos", name: "FOS" },
];

export default function RetailBrandDots() {
  const [active, setActive] = useState(brands[0].id);

  return (
    <nav aria-label="Retail brand cards" className="flex items-center justify-center gap-1.5">
      {brands.map((brand) => (
        <a
          key={brand.id}
          href={`#${brand.id}`}
          aria-label={`Go to ${brand.name} card`}
          aria-current={active === brand.id ? "location" : undefined}
          onClick={() => setActive(brand.id)}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <span
            aria-hidden="true"
            className={`block h-[13px] w-[13px] rounded-full transition-colors duration-200 ${
              active === brand.id ? "bg-gold" : "bg-[#ddd9d2]"
            }`}
          />
        </a>
      ))}
    </nav>
  );
}
