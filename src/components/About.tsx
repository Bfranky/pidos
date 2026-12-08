import Image from "next/image";
import { waLink } from "@/lib/site";

const pillars = [
  "Disease-free, fast-growing African catfish (Clarias) seed",
  "Practical, hands-on pond engineering & water management",
  "Direct farmer support across Warri, Delta State & Nigeria",
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-24"
    >
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl">
          <Image
            src="/images/about.jpg"
            alt="Aquaculture specialist holding a healthy catfish inside the hatchery"
            fill
            className="object-cover"
          />
        </div>

        <div className="mt-4 flex items-center gap-4 rounded-2xl border border-deep/10 bg-white p-4 shadow-lg sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-coral/15 text-coral">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2v4" />
              <path d="m16.2 7.8 2.9-2.9" />
              <path d="M18 12h4" />
              <path d="m16.2 16.2 2.9 2.9" />
              <path d="M12 18v4" />
              <path d="m4.9 19.1 2.9-2.9" />
              <path d="M2 12h4" />
              <path d="m4.9 4.9 2.9 2.9" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-extrabold text-deep">Established 2020</p>
            <p className="text-xs text-deep/70">
              Serving commercial &amp; starter farms from Ugbokodo-Okpe, Warri
            </p>
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-coral">
          About Pidos
        </p>
        <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
          Rooted in Ugbokodo-Okpe since 2020
        </h2>
        <p className="mt-4 text-base leading-relaxed text-deep/80">
          Pidos Fish Farm &amp; Consultancy bridges the gap between quality fish
          seed production and practical farm management, so every farmer we work
          with can stock, feed, and harvest with confidence.
        </p>
        <p className="mt-3 text-base leading-relaxed text-deep/80">
          Whether you are launching your first backyard tarpaulin pond or
          scaling a commercial concrete farm, our Warri team pairs proven
          hatchery genetics with down-to-earth technical guidance.
        </p>

        <ul className="mt-6 space-y-3">
          {pillars.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm font-medium text-deep/90"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coral/15 text-coral">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#services"
            className="rounded-full bg-deep px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
          >
            Explore Services
          </a>
          <a
            href={waLink("Hello Pidos, I'd like to visit or speak with your team.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-deep/20 bg-white px-6 py-3 text-sm font-semibold text-deep transition hover:border-coral hover:text-coral"
          >
            Talk to Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
