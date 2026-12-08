import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
        <Image
          src="/images/about.svg"
          alt="Pidos hatchery team at work"
          fill
          className="object-cover"
        />
      </div>
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-coral">
          About Us
        </p>
        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
          Rooted in Ugbokodo-Okpe since 2020
        </h2>
        <p className="mt-4 text-deep/80">
          Pidos Fish Farm &amp; Consultancy bridges the gap between quality fish
          seed production and practical farm management, so every farmer we
          work with can grow with confidence.
        </p>
      </div>
    </section>
  );
}
