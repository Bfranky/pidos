import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative bg-deep text-white">
      <svg
        className="absolute left-0 top-0 h-16 w-full -translate-y-[99%] md:h-28"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#1b1464"
          d="M0,70 C180,130 360,10 540,50 C720,90 900,130 1080,60 C1220,10 1340,30 1440,70 L1440,120 L0,120 Z"
        />
      </svg>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-10 pt-6 md:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold">
            Pidos<span className="text-coral">.</span>
          </p>
          <p className="mt-2 text-sm text-white/70">{site.name}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="hover:text-coral">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="text-sm text-white/70">
          <p>{site.address1}</p>
          <p className="mt-2">{site.phone}</p>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
