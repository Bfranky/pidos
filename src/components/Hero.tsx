import Image from "next/image";
import { waLink } from "@/lib/site";

const highlights = [
  { value: "Since 2020", label: "Rooted in Ugbokodo-Okpe" },
  { value: "2 Facilities", label: "Warri, Delta State" },
  { value: "Healthy Seed", label: "Fingerlings & Juveniles" },
  { value: "Full Advisory", label: "Pond Setup to Harvest" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden"
    >
      <Image
        src="/images/hero.jpg"
        alt="Outdoor catfish aquaculture tanks at Pidos Fish Farm"
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-deep-dark/95 via-deep/80 to-deep/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep-dark/90 via-transparent to-deep-dark/40" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-5 pb-12 pt-32">
        <div className="max-w-2xl text-white">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-coral" />
            Ugbokodo-Okpe · Warri, Delta State
          </p>

          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Reliable Catfish Hatchery, Pond Setup &amp; Aquaculture Consultancy
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Helping fish farmers in Delta State and across Nigeria start, scale,
            and maximize yields with healthy fingerlings, durable ponds, and
            practical farm advisory.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
            <a
              href={waLink("Hello Pidos, I want to book a consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-coral px-7 py-3.5 text-center text-sm font-semibold text-white shadow-xl transition hover:opacity-90 sm:text-base"
            >
              Book a Consultation
            </a>
            <a
              href={waLink("Hello Pidos, I want to order fingerlings.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/50 bg-white/10 px-7 py-3.5 text-center text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-base"
            >
              Order Fingerlings
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/15 bg-deep-dark/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 py-5 md:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.value} className="border-l-2 border-coral/80 pl-3.5">
              <p className="text-sm font-bold text-white sm:text-base">
                {item.value}
              </p>
              <p className="text-xs text-white/70">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
