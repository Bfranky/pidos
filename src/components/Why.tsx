const points = [
  {
    num: "01",
    t: "Local Niger Delta Expertise",
    d: "Pond engineering, water treatment, and stocking densities tailored specifically to Delta State soil, rainfall, and water conditions.",
  },
  {
    num: "02",
    t: "End-to-End Farm Support",
    d: "From site inspection and pond preparation to stocking, feed monitoring, and market-size harvest planning.",
  },
  {
    num: "03",
    t: "Direct Consultant Access",
    d: "Speak straight with experienced hatchery specialists and farm consultants—clear answers, zero middlemen.",
  },
];

const steps = [
  {
    step: "1",
    title: "Consultation",
    desc: "Share your budget, space, and production goal via WhatsApp or site visit.",
  },
  {
    step: "2",
    title: "Pond & Water Prep",
    desc: "Build or prepare tarpaulin, concrete, or earthen ponds with balanced water.",
  },
  {
    step: "3",
    title: "Stocking Healthy Seed",
    desc: "Receive graded, oxygenated fingerlings or juveniles ready for rapid growth.",
  },
  {
    step: "4",
    title: "Harvest Advisory",
    desc: "Ongoing feeding, sorting, and health check-ins up to profitable harvest.",
  },
];

export default function Why() {
  return (
    <section id="why" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-coral">
            Why Choose Pidos
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Built for Higher Survival &amp; Reliable Harvests
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {points.map((p) => (
            <div
              key={p.t}
              className="rounded-3xl border border-deep/10 bg-mist/60 p-7 transition hover:border-coral/40 hover:bg-mist"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-coral text-sm font-extrabold text-white shadow-sm">
                {p.num}
              </span>
              <h3 className="mt-5 text-lg font-bold text-deep">{p.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-deep/75">
                {p.d}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-sand p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-widest text-coral">
            How We Work
          </p>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.step} className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-deep text-xs font-bold text-white">
                    {s.step}
                  </span>
                  <h4 className="font-bold text-deep">{s.title}</h4>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-deep/75">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
