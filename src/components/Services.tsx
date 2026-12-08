import Image from "next/image";

const items = [
  {
    img: "/images/hatchery.svg",
    title: "Catfish Hatchery",
    text: "High-survival, fast-growing fingerlings and juveniles.",
  },
  {
    img: "/images/pond.svg",
    title: "Pond Preparation & Construction",
    text: "Soil testing, liming, water treatment, and tarpaulin, earthen or concrete pond setup.",
  },
  {
    img: "/images/consultancy.svg",
    title: "Agribusiness Consultancy",
    text: "Feasibility studies, feed formulation guidance, disease prevention and farm troubleshooting.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-20">
      <Image
        src="/images/services-bg.svg"
        alt=""
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-deep/90" />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="text-sm font-bold uppercase tracking-widest text-coral">
          What we do
        </p>
        <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          Our Services
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((s) => (
            <article
              key={s.title}
              className="overflow-hidden rounded-3xl bg-white shadow-xl"
            >
              <div className="relative h-48">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-deep/75">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
