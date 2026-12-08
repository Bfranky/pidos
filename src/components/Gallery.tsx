import Image from "next/image";

const photos = [
  {
    src: "/images/gallery-tanks.jpg",
    title: "Outdoor Tank Operations",
    caption:
      "Plumbed holding and grow-out tanks arranged for rapid water exchange and daily inspection.",
    span: "md:col-span-2",
  },
  {
    src: "/images/gallery-sorting.jpg",
    title: "Careful Stock Grading",
    caption:
      "Hands-on sorting with soft nursery nets to ensure uniform sizing before dispatch.",
    span: "",
  },
  {
    src: "/images/gallery-ponds.jpg",
    title: "Breeding & Nursery Ponds",
    caption:
      "Protected hapa nursery nets in managed earthen ponds for healthy early development.",
    span: "",
  },
  {
    src: "/images/feeding.jpg",
    title: "Vigorous Feed Response",
    caption:
      "Active catfish surface-feeding on floating pellets—evidence of healthy stock and good water.",
    span: "md:col-span-2",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-20">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-coral">
            Inside Our Operations
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            From Hatchery Tanks to Grow-Out Ponds
          </h2>
        </div>
        <p className="max-w-md text-sm text-deep/75">
          Real aquaculture workflows—clean tank plumbing, careful grading,
          nursery management, and active feeding practices.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {photos.map((photo) => (
          <figure
            key={photo.title}
            className={`group relative overflow-hidden rounded-3xl bg-deep shadow-lg ${photo.span}`}
          >
            <div className="relative h-64 w-full sm:h-72">
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-dark/90 via-deep-dark/25 to-transparent" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h3 className="text-lg font-bold">{photo.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/80">
                {photo.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
