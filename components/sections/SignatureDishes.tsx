import Image from "next/image";

const dishes = [
  {
    title: "Seafood Pasta",
    image: "/images/seafood-pasta.jpg",
  },
  {
    title: "Chicken Alfredo",
    image: "/images/chicken-alfredo.jpg",
  },
  {
    title: "Jollof Rice",
    image: "/images/jollof-rice.jpg",
  },
  {
    title: "Seafood Rice",
    image: "/images/seafood-rice.jpg",
  },
  {
    title: "Asun Rice",
    image: "/images/asun-rice.jpg",
  },
  {
    title: "Buffalo Wings",
    image: "/images/buffalo-wings.jpg",
  },
];

export default function SignatureDishes() {
  return (
    <section id="signature"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="uppercase tracking-[6px] text-yellow-500">
            Signature Dishes
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            A Taste of My Kitchen
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {dishes.map((dish) => (
            <div
              key={dish.title}
              className="overflow-hidden rounded-3xl border border-yellow-500/20 bg-neutral-900 transition hover:-translate-y-2"
            >
             <div className="relative h-64">
  <Image
    src={dish.image}
    alt={dish.title}
    fill
    className="object-cover"
  />
</div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold">
                  {dish.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}