const points = [
  {
    t: "Local expertise",
    d: "Tailored to Niger Delta climate and water conditions.",
  },
  {
    t: "End-to-end support",
    d: "From pond preparation all the way to harvest.",
  },
  {
    t: "Direct access",
    d: "Talk straight to experienced consultants, no middlemen.",
  },
];

export default function Why() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-extrabold sm:text-4xl">Why Choose Pidos</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {points.map((p) => (
          <div key={p.t} className="rounded-3xl bg-mist p-7">
            <div className="mb-4 h-2 w-12 rounded-full bg-coral" />
            <h3 className="text-lg font-bold">{p.t}</h3>
            <p className="mt-2 text-sm text-deep/75">{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
