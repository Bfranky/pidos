import Image from "next/image";
import { site, waLink } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden pb-36 pt-24">
      <Image
        src="/images/feeding.jpg"
        alt=""
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-deep-dark/90" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 text-white lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-coral">
            Get in Touch
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Let&apos;s Talk Fish Farming
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
            Visit either of our Ugbokodo-Okpe locations in Warri, call us
            directly, or send a WhatsApp message to book a consultation or
            reserve fingerlings.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-coral">
                Location 1
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                {site.address1}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-coral">
                Location 2
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                {site.address2}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-white/60">
                Direct Phone · {site.hours}
              </p>
              <a
                href={`tel:${site.phone.replace(/ /g, "")}`}
                className="mt-1 block text-xl font-extrabold text-coral transition hover:opacity-85"
              >
                {site.phone}
              </a>
            </div>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-coral px-6 py-3 text-center text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl">
          <iframe
            title="Pidos Fish Farm location map in Ugbokodo-Okpe, Warri"
            src="https://www.google.com/maps?q=Ugbokodo-Okpe,Warri,Delta+State&output=embed"
            loading="lazy"
            className="h-80 w-full border-0 lg:h-full lg:min-h-[380px]"
          />
        </div>
      </div>
    </section>
  );
}
