import Image from "next/image";
import { waLink } from "@/lib/site";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center">
      <Image
        src="/images/hero.svg"
        alt="Catfish pond at Pidos Fish Farm"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-deep/95 via-deep/75 to-coral/30" />

      <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-32 text-white">
        <p className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest">
          Warri, Delta State
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          Reliable Catfish Hatchery, Pond Setup &amp; Aquaculture Consultancy in
          Warri
        </h1>
        <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
          Helping fish farmers in Delta State and across Nigeria start, scale
          and maximize yields with healthy fingerlings and expert farm advisory.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={waLink("Hello Pidos, I want to book a consultation.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-coral px-7 py-3 text-center font-semibold text-white shadow-lg transition hover:opacity-90"
          >
            Book a Consultation
          </a>
          <a
            href={waLink("Hello Pidos, I want to order fingerlings.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/60 px-7 py-3 text-center font-semibold text-white transition hover:bg-white/10"
          >
            Order Fingerlings
          </a>
        </div>
      </div>
    </section>
  );
}
