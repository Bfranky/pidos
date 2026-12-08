import Image from "next/image";
import { waLink } from "@/lib/site";

const items = [
  {
    img: "/images/hatchery.jpg",
    tag: "Seed Supply",
    title: "Catfish Hatchery",
    text: "High-survival, fast-growing African catfish fingerlings, post-fingerlings, and juveniles raised in clean oxygenated water.",
    bullets: [
      "Uniform size grading to reduce cannibalism",
      "Strong feed response & verified survival rates",
      "Safe oxygenation packaging for transport",
    ],
    msg: "Hello Pidos, I would like to order catfish fingerlings/juveniles.",
    cta: "Order Fingerlings",
  },
  {
    img: "/images/pond.jpg",
    tag: "Farm Engineering",
    title: "Pond Preparation & Construction",
    text: "Complete pond engineering tailored to your land, water table, and production target—built to last.",
    bullets: [
      "Tarpaulin, concrete & earthen pond construction",
      "Soil testing, liming & pre-stocking water treatment",
      "Clean inlet, drainage & aeration plumbing",
    ],
    msg: "Hello Pidos, I need help with pond construction or preparation.",
    cta: "Request Pond Setup",
  },
  {
    img: "/images/consultancy.jpg",
    tag: "Technical Advisory",
    title: "Agribusiness Consultancy",
    text: "Practical, numbers-driven advisory to improve growth rates, cut feed waste, and protect your harvest.",
    bullets: [
      "Feasibility studies & farm profitability planning",
      "Feeding schedules, FCR tracking & water checks",
      "Disease prevention & on-site troubleshooting",
    ],
    msg: "Hello Pidos, I want to book an aquaculture consultation.",
    cta: "Book Consultation",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24">
      <Image
        src="/images/services-bg.jpg"
        alt=""
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-deep/92" />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-coral">
            What We Do
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            End-to-End Aquaculture Services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
            From sourcing resilient juvenile stock to constructing ponds and
            optimizing feed conversion, every service is built around real farm
            results.
          </p>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {items.map((s) => (
            <article
              key={s.title}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-2xl transition hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-deep/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  {s.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-deep">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-deep/75">
                  {s.text}
                </p>

                <ul className="mt-4 space-y-2 border-t border-deep/10 pt-4 text-xs font-medium text-deep/85">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-2">
                  <a
                    href={waLink(s.msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-mist px-5 py-2.5 text-sm font-semibold text-deep transition hover:bg-coral hover:text-white"
                  >
                    {s.cta}
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
