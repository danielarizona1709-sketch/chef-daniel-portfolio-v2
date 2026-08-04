import Image from "next/image";

const dishes = [
  {
    title: "Seafood Pasta",
    image: "/images/signature/seafood-pasta.jpg",
  },
  {
    title: "Chicken Alfredo",
    image: "/images/signature/chicken-alfredo.jpg",
  },
  {
    title: "Jollof Rice",
    image: "/images/signature/jollof-rice.jpg",
  },
  {
    title: "Seafood Rice",
    image: "/images/signature/seafood-rice.jpg",
  },
  {
    title: "Asun Rice",
    image: "/images/signature/asun-rice.jpg",
  },
  {
    title: "Buffalo Wings",
    image: "/images/signature/buffalo-wings.jpg",
  },
];

export default function SignatureDishes() {
  return (
    <section id="signature" className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="uppercase tracking-[6px] text-yellow-500">
            Signature Dishes
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            A Taste of My Kitchen
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {dishes.map((dish) => (
            <div
              key={dish.title}
              className="overflow-hidden rounded-3xl border border-yellow-500/20 bg-neutral-900 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-yellow-500/20"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-500 hover:scale-110"
                  priority
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white">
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