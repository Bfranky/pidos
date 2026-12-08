import { nav, site, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative bg-deep text-white">
      <svg
        className="absolute left-0 top-0 h-16 w-full -translate-y-[99%] md:h-24"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#1b1464"
          d="M0,70 C180,130 360,10 540,50 C720,90 900,130 1080,60 C1220,10 1340,30 1440,70 L1440,120 L0,120 Z"
        />
      </svg>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-12 pt-6 md:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold">
            Pidos<span className="text-coral">.</span>
          </p>
          <p className="mt-2 text-sm font-medium text-white/85">{site.name}</p>
          <p className="mt-2 text-xs leading-relaxed text-white/65">
            Reliable catfish hatchery, pond construction, and practical
            aquaculture consultancy in Warri, Delta State since 2020.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-coral">
            Navigation
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/80">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition hover:text-coral">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-sm text-white/75">
          <p className="text-xs font-bold uppercase tracking-widest text-coral">
            Contact &amp; Addresses
          </p>
          <p className="mt-3 text-xs leading-relaxed">{site.address1}</p>
          <p className="mt-1.5 text-xs leading-relaxed">{site.address2}</p>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <a
              href={`tel:${site.phone.replace(/ /g, "")}`}
              className="text-white transition hover:text-coral"
            >
              {site.phone}
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-coral underline-offset-4 hover:underline"
            >
              WhatsApp Enquiry →
            </a>
          </div>
        </div>
      </div>

      <p className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
