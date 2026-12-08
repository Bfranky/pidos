import Image from "next/image";
import { site, waLink } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="relative pb-40 pt-20">
      <Image
        src="/images/contact-bg.svg"
        alt=""
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-deep/85" />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 text-white md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Let&apos;s talk fish
          </h2>
          <p className="mt-4 text-white/80">{site.address1}</p>
          <p className="mt-2 text-white/80">{site.address2}</p>
          <a
            href={`tel:${site.phone.replace(/ /g, "")}`}
            className="mt-5 block text-xl font-bold text-coral"
          >
            {site.phone}
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-coral px-7 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Chat on WhatsApp
          </a>
        </div>
        <iframe
          title="Pidos location map"
          src="https://www.google.com/maps?q=Ugbokodo-Okpe,Warri,Delta+State&output=embed"
          loading="lazy"
          className="h-72 w-full rounded-3xl border-0 shadow-xl md:h-full"
        />
      </div>
    </section>
  );
}
